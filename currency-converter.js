(()=>{"use strict";
const $=s=>document.querySelector(s);
const currencies=[
["USD","US Dollar"],["EUR","Euro"],["GBP","British Pound"],["RUB","Russian Ruble"],["CNY","Chinese Yuan"],["INR","Indian Rupee"],["JPY","Japanese Yen"],["CAD","Canadian Dollar"],["AUD","Australian Dollar"],["CHF","Swiss Franc"],["NZD","New Zealand Dollar"],["SGD","Singapore Dollar"],["AED","UAE Dirham"],["SAR","Saudi Riyal"],["TRY","Turkish Lira"],["BRL","Brazilian Real"],["MXN","Mexican Peso"],["KRW","South Korean Won"],["IDR","Indonesian Rupiah"],["BDT","Bangladeshi Taka"],["PKR","Pakistani Rupee"],["UAH","Ukrainian Hryvnia"],["PLN","Polish Zloty"],["SEK","Swedish Krona"],["NOK","Norwegian Krone"]
];
const symbols={USD:"$",EUR:"€",GBP:"£",RUB:"₽",CNY:"¥",INR:"₹",JPY:"¥",CAD:"$",AUD:"$",CHF:"Fr",NZD:"$",SGD:"$",AED:"د.إ",SAR:"﷼",TRY:"₺",BRL:"R$",MXN:"$",KRW:"₩",IDR:"Rp",BDT:"৳",PKR:"₨",UAH:"₴",PLN:"zł",SEK:"kr",NOK:"kr"};
const fromEl=$("#currencyFrom"),toEl=$("#currencyTo"),amountEl=$("#converterAmount");
const out=$("#convertedAmount"),rateLine=$("#rateLine"),dateLine=$("#rateDate"),statusEl=$("#converterStatus");
const copyBtn=$("#copyConversion"),refreshBtn=$("#refreshRate"),swapBtn=$("#swapCurrencies");
const CACHE_TTL=15*60*1000;
let currentRate=null,currentDate=null,currentPair="",requestNumber=0,lastOutput="";
const t=s=>window.SmartCalcI18n?.t(s)||s;
const locale=()=>window.SmartCalcI18n?.locale()||"en-US";
const cacheKey=(from,to)=>"smartcalc-fx-v1:"+from+":"+to;
function populate(select){
  select.innerHTML="";
  currencies.forEach(([code,name])=>{
    const option=document.createElement("option");
    option.value=code;
    let localizedName=name;try{localizedName=new Intl.DisplayNames([locale()],{type:"currency"}).of(code)||name}catch(_){}option.textContent=code+" · "+(symbols[code]||"")+" — "+localizedName;
    select.appendChild(option);
  });
}
function money(value,code){
  try{return new Intl.NumberFormat(locale(),{style:"currency",currency:code,maximumFractionDigits:code==="JPY"||code==="KRW"?0:2}).format(value)}
  catch(_){return value.toLocaleString(locale(),{maximumFractionDigits:2})+" "+code}
}
function number(value,max=6){
  return new Intl.NumberFormat(locale(),{maximumFractionDigits:max}).format(value);
}
function setStatus(message,kind=""){
  statusEl.textContent=message;
  statusEl.dataset.state=kind;
}
function showSameCurrency(){
  refreshBtn.disabled=false;refreshBtn.classList.remove("is-loading");
  currentRate=1;currentDate=new Date().toISOString().slice(0,10);currentPair=fromEl.value+"/"+toEl.value;
  rateLine.textContent="1 "+fromEl.value+" = 1 "+toEl.value;
  dateLine.textContent=t("Reference rate as of")+" "+t("Same currency");
  updateOutput();
  setStatus(t("Same currency — no exchange is needed."),"success");
}
function updateOutput(){
  const amount=Number(amountEl.value);
  if(amountEl.value.trim()===""||!Number.isFinite(amount)||amount<0){
    out.textContent="—";copyBtn.disabled=true;lastOutput="";
    setStatus(t("Enter a valid amount"),"error");
    return;
  }
  if(!Number.isFinite(currentRate))return;
  const converted=amount*currentRate;
  out.textContent=money(converted,toEl.value);
  rateLine.textContent="1 "+fromEl.value+" = "+number(currentRate,8)+" "+toEl.value;
  lastOutput=money(amount,fromEl.value)+" = "+money(converted,toEl.value)+" ("+number(currentRate,8)+" "+toEl.value+"/"+fromEl.value+")";
  copyBtn.disabled=false;
}
function formatDate(value){
  if(!value)return "—";
  const d=new Date(value+"T12:00:00Z");
  return Number.isNaN(d.getTime())?value:(window.SmartCalcI18n?.formatDate(d,{dateStyle:"medium"})||d.toLocaleDateString(locale()));
}
function readCache(from,to){
  try{
    const item=JSON.parse(sessionStorage.getItem(cacheKey(from,to))||"null");
    if(item&&Number.isFinite(item.rate)&&item.date&&Date.now()-item.fetchedAt<CACHE_TTL)return item;
  }catch(_){}
  return null;
}
function writeCache(from,to,data){
  try{sessionStorage.setItem(cacheKey(from,to),JSON.stringify({...data,fetchedAt:Date.now()}))}catch(_){}
}
async function getRate(from,to,force=false){
  const pair=from+"/"+to;
  if(from===to){showSameCurrency();return}
  const id=++requestNumber;
  currentRate=null;currentPair=pair;copyBtn.disabled=true;out.textContent="—";rateLine.textContent=t("Loading exchange rate…");dateLine.textContent=t("Reference rate as of")+" —";lastOutput="";
  setStatus(t("Loading exchange rate…"),"loading");
  if(!force){
    const cached=readCache(from,to);
    if(cached){
      if(id!==requestNumber)return;
      currentRate=cached.rate;currentDate=cached.date;
      dateLine.textContent=t("Reference rate as of")+" "+formatDate(cached.date);
      updateOutput();setStatus(t("Rate updated"),"success");return;
    }
  }
  refreshBtn.disabled=true;refreshBtn.classList.add("is-loading");
  try{
    const response=await fetch("https://api.frankfurter.dev/v2/rate/"+encodeURIComponent(from)+"/"+encodeURIComponent(to),{headers:{Accept:"application/json"},cache:"no-store"});
    if(!response.ok)throw new Error("HTTP "+response.status);
    const data=await response.json();
    if(id!==requestNumber)return;
    if(!data||!Number.isFinite(Number(data.rate))||Number(data.rate)<=0||!data.date)throw new Error("Invalid rate response");
    currentRate=Number(data.rate);currentDate=String(data.date);writeCache(from,to,{rate:currentRate,date:currentDate});
    dateLine.textContent=t("Reference rate as of")+" "+formatDate(currentDate);
    updateOutput();setStatus(t("Rate updated"),"success");
  }catch(error){
    if(id!==requestNumber)return;
    currentRate=null;currentDate=null;out.textContent="—";rateLine.textContent=t("Rate unavailable for this currency pair");dateLine.textContent=t("Reference rate as of")+" —";lastOutput="";copyBtn.disabled=true;
    setStatus(t("Could not load the exchange rate. Please try again."),"error");
  }finally{
    if(id===requestNumber){refreshBtn.disabled=false;refreshBtn.classList.remove("is-loading")}
  }
}
function loadPair(force=false){getRate(fromEl.value,toEl.value,force)}
populate(fromEl);populate(toEl);
let preferred="USD";try{preferred=localStorage.getItem("smartcalc-currency")||"USD"}catch(_){}
fromEl.value="USD";toEl.value=currencies.some(x=>x[0]===preferred)&&preferred!=="USD"?preferred:"EUR";
amountEl.addEventListener("input",updateOutput);
fromEl.addEventListener("change",()=>loadPair());
toEl.addEventListener("change",()=>loadPair());
swapBtn.addEventListener("click",()=>{
  const old=fromEl.value;fromEl.value=toEl.value;toEl.value=old;loadPair();
});
refreshBtn.addEventListener("click",()=>loadPair(true));
copyBtn.addEventListener("click",async()=>{
  if(!lastOutput)return;
  try{await navigator.clipboard.writeText(lastOutput);setStatus(t("Copied ✓"),"success")}
  catch(_){setStatus(t("Copy failed. Select the result to copy it."),"error")}
});
window.addEventListener("smartcalc:languagechange",()=>{
  const selectedFrom=fromEl.value,selectedTo=toEl.value;populate(fromEl);populate(toEl);fromEl.value=selectedFrom;toEl.value=selectedTo;
  if(Number.isFinite(currentRate))updateOutput();
  if(currentDate)dateLine.textContent=t("Reference rate as of")+" "+formatDate(currentDate);
});
loadPair();
})();
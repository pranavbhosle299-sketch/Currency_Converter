let baseURL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

let dropdowns=document.querySelectorAll(".dropdown select");
let fromCurr=document.querySelector(".from select");
let toCurr=document.querySelector(".to select");
let msg=document.querySelector(".info");


//appending all options in select tag.
for(select of dropdowns){
    for(currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        
        if(select.name==="currency-from" && currCode==="USD"){
            newOption.selected="selected";
        }
        else if(select.name==="currency-to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
}

//change of flag 
let selectFrom=document.querySelector(".from select");
let selectTo=document.querySelector(".to select");
selectFrom.addEventListener("change", ()=>{
    let img=document.querySelector(".from img");
    img.src=`https://flagsapi.com/${countryList[selectFrom.value]}/shiny/64.png`;
});
selectTo.addEventListener("change", ()=>{
    let img=document.querySelector(".to img");
    img.src=`https://flagsapi.com/${countryList[selectTo.value]}/shiny/64.png`;
});

//calculate rate of exchange
const updateExchgRate = async ()=>{
    let amount=document.querySelector(".amount input");
    let amountVal=amount.value;
    if(amountVal=="" || amountVal<0){
        amount.value=1;
        amountVal=1;
    }
    const newURL=`${baseURL}${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(newURL);
    let data=await response.json();
    console.log(data);
    let rate=data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalVal=amountVal*rate;

    msg.innerText=`${amountVal} ${fromCurr.value} = ${finalVal} ${toCurr.value}`;
}

let button=document.querySelector(".button button");
button.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateExchgRate();
});

window.addEventListener("load",()=>{
    updateExchgRate();
});

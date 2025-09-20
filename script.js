const btn=document.querySelector('button')
const bill=document.querySelector('#bill')
const tip=document.querySelector('#tip')
const calculatedTotalSpan = document.querySelector('#calculatedTotal');


btn.addEventListener('click',(e)=>{
    e.preventDefault()
     if (bill.value=="" || tip.value=="") {
    return;
  }
  else{
    const billAmt=Number(bill.value)
   const tipPer=(billAmt*tip.value)/100
  const total=Number(billAmt+tipPer)
  
   
    calculatedTotalSpan.textContent = total.toFixed(2);
  }


})

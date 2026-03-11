const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function checkout() {
    let buyerName = PARAMS.get("buyerName");
    document.getElementById("greetings").innerText = `Thank you for buying, ${buyerName}!`;
    let amountOfFruitWatermelons = Number(PARAMS.get("amountOfFruitWatermelons"));
    let amountOfFruitMangoes = Number(PARAMS.get("amountOfFruitMangoes"));
    let moneyAmount = Number(PARAMS.get("payment"));

    document.getElementById("confirmationAmountItems").innerText = `You bought ${amountOfFruitWatermelons} pieces of watermelons and ${amountOfFruitMangoes} pieces Mangoes.`;
    let totalPayment = (amountOfFruitWatermelons*50)+(amountOfFruitMangoes*20);

    document.getElementById("paymentDisplay").innerText = `the total payment will be ${totalPayment}. You currently have ${moneyAmount}php.`;
    
    let change =  moneyAmount - Number(totalPayment);
    if(change < 0){
          document.getElementById("change").innerText = `Sorry! You have insufficient money. You are in dept of ${change}php if you opt to take the items. Otherwise, Please leave the store. `;
    }else{
         document.getElementById("change").innerText = `Thank you for purchasing! heres your change. (${change}php). `;
    }
  

   
}
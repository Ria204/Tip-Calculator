const inputBill = document.getElementById("bill");
const inputTip = document.getElementById("tip");
const calculateValue = document.getElementById("calculate");
const totalSpan = document.getElementById("total");

function tipCalculator() {
    const billValue = inputBill.value;
    const tipValue = inputTip.value;
    const totalValue = billValue * (1 + tipValue/100);
    totalSpan.innerText = totalValue.toFixed(0);
}

calculateValue.addEventListener("click", tipCalculator);
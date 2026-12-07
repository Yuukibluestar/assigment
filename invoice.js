// Calculates the invoice totals using variables and math
const amountInputs = document.querySelectorAll(".amount");
const taxRateInput = document.getElementById("taxRate");
const otherCostsInput = document.getElementById("otherCosts");
const subtotalOutput = document.getElementById("subtotal");
const totalOutput = document.getElementById("total");

function toNumber(value) {
    const n = parseFloat(value);
    return isNaN(n) || n < 0 ? 0 : n;
}

function money(n) {
    return "$" + n.toFixed(2);
}

function updateTotals() {
    let subtotal = 0;
    amountInputs.forEach(function (input) {
        subtotal += toNumber(input.value);
    });

    const taxRate = toNumber(taxRateInput.value);      // percent, e.g. 8.875
    const otherCosts = toNumber(otherCostsInput.value);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax + otherCosts;

    subtotalOutput.textContent = money(subtotal);
    totalOutput.textContent = money(total);
}

document.getElementById("invoiceForm").addEventListener("input", updateTotals);
document.getElementById("invoiceForm").addEventListener("submit", function (e) { e.preventDefault(); });
updateTotals();

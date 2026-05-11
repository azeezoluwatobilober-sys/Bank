// NOTIFICATION

let dropDown = document.getElementById("dropDown");
let notify = document.getElementById("notify");

dropDown.addEventListener("click", function closee(){
  notify.style.display = "none";
});

// FOR TRANSFER
const balanceElement = document.getElementById("balance");
const formTransfer = document.getElementById("formTransfer");

// let toggleBalance = document.getElementById("toggleBalance");

// FOR TOGGLE EYE HIDDEN
let isHidden = false;

balanceElement.addEventListener("click", function () {

    if (isHidden) {
        balanceElement.innerHTML = "$50,100.00";
        isHidden = false;
    } else {
        balanceElement.innerHTML = "**********";
        isHidden = true;
    }

});
// //////////////////////////////////////////////////////////

// 📦 Helper: format numbers as USD
function formatUSD(amount) {
    return amount.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2
    });
}

// 🚀 Initialize balance on page load
document.addEventListener("DOMContentLoaded", function () {
    let savedBalance = localStorage.getItem("availableBalance");

    if (savedBalance) {
        // Use saved value
        savedBalance = parseFloat(savedBalance);
    } else {
        // Clean HTML value and save it
        let initialHTMLBalance = balanceElement.textContent.replace(/[$,]/g, '');
        savedBalance = parseFloat(initialHTMLBalance);
        localStorage.setItem("availableBalance", savedBalance);
    }

    balanceElement.textContent = formatUSD(savedBalance);
});

// 🔁 ON TRANSFER
formTransfer.addEventListener("submit", function (event) {
    event.preventDefault();

     
    let formName = document.getElementById("formName").value;
    let formBank = document.getElementById("formBank").value;
    let formNumber = document.getElementById("formNumber").value;
    let formAmount = document.getElementById("formAmount").value;
    let formEmail = document.getElementById("formEmail").value;
    let rawAmount = document.getElementById("formAmount").value;
    let currentBalance = parseFloat(localStorage.getItem("availableBalance"));

     // 💰 Clean & format amount
    let cleanAmount = parseFloat(rawAmount.replace(/,/g, ''));

    if (isNaN(cleanAmount)) {
        alert("Enter a valid amount");
        return;
    }

    let formattedAmount = cleanAmount.toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });

    // EMAIL JS
emailjs.send("service_84cpua9", "template_uyayeyg", {
    to_email: formEmail,
    to_name: formName,
    bank_name: formBank,
    amount: formattedAmount,
    from_name: "DISCOVER BANK"
}).then(function(response) {
    alert(`You have successfully transferred ${formattedAmount} to ${formName} at ${formBank}.`);
    let successMessage = document.getElementById("successMessage");
        successMessage.innerHTML = `
            You have successfully transferred ${formattedAmount} to ${formName} at ${formBank}.
        `;
    let formTransfer = document.getElementById("formTransfer");
formTransfer.style.display = "none";
let successCard = document.getElementById("successCard");
successCard.style.display = "block";
    console.log("Email sent successfully:", response.status, response.text);
}, function(error) {
    alert("❌ Transaction Failed, please check your Internet connection...");
    console.error("Email error:", error);
});

// //////////////////////////////////////////////////////



    if (isNaN(formAmount) || formAmount <= 0) {
        alert("Enter a valid transfer amount.");
        return;
    }

    if (formAmount > currentBalance) {
        alert("Insufficient funds.");
        return;
    }

    // 💸 Deduct
    let newBalance = currentBalance - formAmount;

    // 🔄 Update UI and localStorage
    balanceElement.textContent = formatUSD(newBalance);
    localStorage.setItem("availableBalance", newBalance);
});


let successCard = document.getElementById("successCard");
    successCard.style.display = "none";

// SHOW THE TRANSSFER FORM ONCE THE TRANSFER IS CLICKED
 let transfer = document.getElementById("transfer");
 transfer.addEventListener("click", () =>{
  let formTransfer = document.getElementById("formTransfer");
  let successCard = document.getElementById("successCard");
  successCard.style.display = "none"
    formTransfer.style.display = "block";
    
 });




let toastMessage = document.getElementById("toastMessage");
toastMessage.style.display = "none";










  


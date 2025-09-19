const bankName = "Super Bank";
const contactDetails = "789423";
const safetySettings = "safe😎";
const password = "123456";

let transactionLimit;
let interestRate;
let accountBalance;
let sessionStatus = "inactive";
let loggingInAmount;


function logIn(p) { //"p" to haslo jak cos🤠🤠🤠🤠
    loggingInAmount++;
    if (p === password) {
        console.log("correct password");
        sessionStatus = "active";
    }
    else {
        console.log("Incorrect password");
    }
}
function logOut() {
    if (sessionStatus === "active") {
        sessionStatus = "inactive";
        console.log("logged out");
    }
    else {
        console.log("error");
    }
}
function changeBalance(amount, type) {
    if(amount >= 0 && sessionStatus === "active") {
        if(type === "add") {
            accountBalance = accountBalance + amount;
            console.log("changing balance...");
            console.log("account balance: " + accountBalance);
        }
        else if(type === "subtract") {
            accountBalance = accountBalance - amount;
            console.log("changing balance...");
            console.log("account balance: " + accountBalance);
        }
        else {
            console.log("error");
        }
    }
    else {
        console.log("Error");
    }

}
function setInterestRate(amount) {
    if(amount >= 0 && sessionStatus === "active") {
        interestRate = amount;
        console.log("setting interest rate...");
        console.log("interest rate: " + interestRate);
    }
    else {
        console.log("Error");
    }
}
function setTransactionLimit(amount) {
    if(amount > 0 && sessionStatus === "active") {
        transactionLimit = amount;
        console.log("setting transaction limit...");
        console.log("transaction limit: " + transactionLimit);
    }
    else {
        console.log("Error");
    }
}
function resetLoggingInAmount() {
    if (loggingInAmount >= 1 && sessionStatus === "inactive") {
        loggingInAmount = 0;
    }
    else {
        console.log("Nothing to reset");
    }
}
function takeLoan(amount) {
    if(amount > 0 && sessionStatus === "active") {
        changeBalance(amount);
        console.log("Taking loan at ", interestRate, "% interest rate.");
        console.log("account balance: " + accountBalance);
    }
    else {
        console.log("Error");
    }
}
function sendMoney(amount) {
    if(amount > 0 && sessionStatus === "active" && transactionLimit > amount) {
        changeBalance(amount, "subtract");
        console.log("sending money...");
        console.log("account balance: " + accountBalance);
    }
    else {
        console.log("Error");
    }
}






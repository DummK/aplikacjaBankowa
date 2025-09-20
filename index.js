const bankName = "Super Bank";
const contactDetails = "789423";
const safetySettings = "safe😎";
const password = "123456";

let transactionLimit = Number();
let interestRate = Number();
let accountBalance = Number();
let sessionStatus = "inactive";
let loggingInAmount = Number();


function logIn(p) { //"p" to haslo jak cos🤠🤠🤠🤠
    loggingInAmount++;
    if (p === password) {
        console.log("correct password. Logged in.");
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
        console.log("error, session inactive");
    }
}
function changeBalance(amount, type) {
    if(amount >= 0 && sessionStatus === "active") {
        if(type === "add") {
            accountBalance = accountBalance + amount;
            console.log("changing balance...");
            console.log("account balance: ", accountBalance);
        }
        else if(type === "subtract") {
            accountBalance = accountBalance - amount;
            console.log("changing balance...");
            console.log("account balance: ", accountBalance);
        }
        else {
            console.log("error, wrong action");
        }
    }
    else {
        console.log("Error, wrong amount or session inactive");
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
    if (loggingInAmount >= 1 && sessionStatus === "active") {
        loggingInAmount = 0;
        console.log("reseting logging in amount...");
        console.log("logging in amount: ", loggingInAmount);
    }
    else {
        console.log("Nothing to reset or session is inactive");
    }
}
function takeLoan(amount) {
    if(amount > 0 && sessionStatus === "active") {
        console.log(`Taking ${amount} loan at `, interestRate, "% interest rate. Safety setting: ", safetySettings);
        changeBalance(amount, "add");
    }
    else {
        console.log("Error");
    }
}
function sendMoney(amount) {
    if(amount > 0 && sessionStatus === "active" && transactionLimit > amount) {
        console.log(`sending ${amount} money... Safety setting: `, safetySettings);
        changeBalance(amount, "subtract");
    }
    else {
        console.log("Error");
    }
}
function showBankInfo() {
    console.log(`bank name: ${bankName}\ncontact details: ${contactDetails}\n`);
}
function showSessionInfo() {
    if(sessionStatus === "active") {
        console.log("---session info---");
        console.log(`transaction limit: ${transactionLimit}\ninterest rate: ${interestRate}\naccount balance: ${accountBalance}\nloggingInAmount: ${loggingInAmount}\n------`);
    }
    else {
        console.log("Error, Session inactive");
    }
}

logIn("123456");
    showBankInfo();
    changeBalance(326000, "add");
    showSessionInfo();
    setTransactionLimit(2000);
    sendMoney(700)
logOut();

console.log("XXXXXXXXXXXXXXXXXXXXXXXXX");

logIn("12666456");
    showSessionInfo();
    changeBalance(326000, "subtract");
logOut();

console.log("XXXXXXXXXXXXXXXXXXXXXXXXX");

logIn("123456");
    showSessionInfo();
    setInterestRate(4);
    takeLoan(80000);
logOut();

console.log("XXXXXXXXXXXXXXXXXXXXXXXXX");

logIn("123456");
    showSessionInfo();
    resetLoggingInAmount();
logOut();




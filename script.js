let pin = "6767";
let bal = 370;

let mode = "pin";
let count = 0;
let input = document.getElementById("atm-input");
let screen = document.getElementById("screen-text");

function pressNum(n) {
    input.value += n;
}

function clearInput() {
    input.value = "";
}

function submitInput() {

    if (mode == "pin") {

        if (input.value == pin) {

            screen.innerHTML = "PIN Correct!<br>Continue your transaction";

            document.getElementById("btn-balance").disabled = false;
            document.getElementById("btn-deposit").disabled = false;
            document.getElementById("btn-withdraw").disabled = false;

        } else {
            if(count == 2){
                screen.innerHTML = "Your account is locked for 2 hours";
            }
            else{

            screen.innerHTML = `Wrong PIN! ${2-count} tries left`;
            count++;}

        }

        input.value = "";
        return;
    }

    if (mode == "deposit") {
        let amt = Number(input.value);
        if (amt > 0) {
            bal = bal + amt;
            screen.innerHTML = "Money Deposited<br>Balance : ₹" + bal;
        } else {
            screen.innerHTML = "Invalid Amount";
        }

        input.value = "";
        mode = "menu";
        return;
    }

    if (mode == "withdraw") {

        let amt = Number(input.value);

        if(amt <= 0){
            screen.innerHTML = "Invalid Amount";}
        else if(amt > bal){
            screen.innerHTML = "Not Enough Balance";}
        else{
            bal = bal - amt;
            screen.innerHTML = "Take Your Cash<br>Balance : ₹" + bal;}

        input.value = "";
        mode = "menu";
    }
}

function checkBalance() {
    screen.innerHTML = "Current Balance<br>₹" + bal;
}

function depositMoney() {
    mode = "deposit";
    input.value = "";
    screen.innerHTML = "Enter Amount<br>Press Enter";
}

function withdrawMoney() {
    mode = "withdraw";
    input.value = "";
    screen.innerHTML = "Enter Amount<br>Press Enter";
}
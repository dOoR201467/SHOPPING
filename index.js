let points = Number(localStorage.getItem("points")) || 0;
let shopped = Number(localStorage.getItem("shopped")) || 1;
let cartBought = localStorage.getItem("cartBought") === "true";
let motorBought = localStorage.getItem("motorBought") === "true";
let workerBought = localStorage.getItem("workerBought") === "true";
let managerBought = localStorage.getItem("managerBought") === "true";
document.getElementById("points").textContent = "Shopping points: " + points;
function onClick() {
    points += shopped
    document.getElementById("points").textContent = "Shopping points: " + points;
    localStorage.setItem("points", points);
    localStorage.setItem("shopped", shopped);
}
function cartClick() {
    if (cartBought) {
        showPopup("You already own this!");
        return;
    }
    else {
        if (points < 200) {
            showPopup("Can't afford!")
            return;
        }
        cartBought = true;
        localStorage.setItem("cartBought", true);
        shopped = 2;
        points = points - 200
        showPopup("You just bought the cart!")
    }
    localStorage.setItem("points", points);
    localStorage.setItem("shopped", shopped);
}

function motorClick() {
    if (motorBought) {
        showPopup("You already own this!");
        return;
    }
    else {
        if (points < 500) {
            showPopup("Can't afford!")
            return;
        }
        motorBought = true;
        localStorage.setItem("motorBought", true);
        shopped = 5;
        points = points - 500
        showPopup("You just bought the motor!")
    }
    localStorage.setItem("points", points);
    localStorage.setItem("shopped", shopped);
}

function workerClick() {
    if (workerBought) {
        showPopup("You already own this!");
        return;
    }
    else {
        if (points < 1000) {
            showPopup("Can't afford!")
            return;
        }
        workerBought = true;
        localStorage.setItem("workerBought", true);
        shopped = 10;
        points = points - 1000
        showPopup("You just bought the worker!")
    }
    localStorage.setItem("points", points);
    localStorage.setItem("shopped", shopped);
}

function managerClick() {
    if (managerBought) {
        showPopup("You already own this!");
        return;
    }
    else {
        if (points < 5000) {
            showPopup("Can't afford!")
            return;
        }
        managerBought = true;
        localStorage.setItem("managerBought", true);
        shopped = 20;
        points = points - 5000
        showPopup("You just bought the manager!")
    }
    localStorage.setItem("points", points);
    localStorage.setItem("shopped", shopped);
}

function winClick() {
    if (cartBought && motorBought && workerBought && managerBought && points >= 10000) {
        showPopup("Congratulations! You've beat the game!");
        points = points - 10000;
        localStorage.setItem("points", points);
    } else if (cartBought && motorBought && workerBought && managerBought && points < 10000) {
        showPopup("You don't have enough points to buy this!");
    } else {
        showPopup("You need to buy all items to beat the game!");
    }
}

function reset() {
    localStorage.clear()
    location.reload();
}

function popText() {
    let text = document.createElement("div");
    document.getElementById("container").appendChild(text);
    text.textContent = "+" + shopped;
    text.className = "pop";
    setTimeout(() => {
        text.remove();
    }, 1000);
}

function showPopup(message) {
    document.getElementById("popupText").textContent = message;
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
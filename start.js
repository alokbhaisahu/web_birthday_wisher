function startCountDown(e) {

    // Make start button disappear
    this.style.display = "none";

    // Set redirect
    setInterval(function() {
        window.location = "candle.html"; // only url path works!
    }, 3000);

    // Show count down
    let countDownDisplay = document.querySelector("#countDownDisplay");
    countDownDisplay.style.display = "visible";
    for (let i=0; i<3; i++) {
        setTimeout(function () {
            countDownDisplay.innerText = 3 - i;
        }, i*1000);
    }
}


document.querySelector("button").addEventListener("click", startCountDown);

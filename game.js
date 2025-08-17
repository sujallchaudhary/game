let RandomNum = Math.floor(Math.random() * 100);
let score = 0;


function checkNumber() {
    let inputNum = parseInt(document.getElementById("userInput").value);
    let messageElement = document.getElementById("message");
    let scoreElement = document.getElementById("score");

    if (isNaN(inputNum)) {
        messageElement.innerText = "Wrong input. Try again.";
        return;
    }

    if (inputNum > RandomNum) {
        messageElement.innerText = `${inputNum} is greater than the random number.`;
        score++;
    } else if (inputNum < RandomNum) {
        messageElement.innerText = `${inputNum} is less than the random number.`;
        score++;
    } else if (inputNum === RandomNum) {
        messageElement.innerText = "Number Matched!";
        scoreElement.innerText = "Your score is " + (100 - score);
        
        return;
    }
}

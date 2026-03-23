function play(playerChoice) {

    const choices = ["rock","paper","scissors"];
    const compsChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("playerChoice").textContent = "You chose: " + playerChoice;

    document.getElementById("compsChoice").textContent = "comps chose: " + compsChoice;

    let result = "";

    if(playerChoice === compsChoice) {
        result = "Draw";
    }
    else if(
        (playerChoice === "rock" && compsChoice === "scissors") ||
        (playerChoice === "paper" && compsChoice === "rock") ||
        (playerChoice === "scissors" && compsChoice === "paper")
    ) {
        result = "It's a Win!🥇"
    }
    else {
        result = "It's a Lose!"
    }

    document.getElementById("winner").textContent = result;
} 
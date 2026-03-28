let playerScore=0;
let computerScore=0;

function play(userChoice){
    const choices=["rock","paper","scissors"];
    const computerChoice=choices[Math.floor(Math.random()*3)];

    document.getElementById("user-choice").innerText="Your choice: "+userChoice;
    document.getElementById("computer-choice").innerText="Computer choice: "+computerChoice;

    let result="";

    if(userChoice===computerChoice){
        result="Draw";
    }
    else if(
        (userChoice==="rock" && computerChoice==="scissors") ||
        (userChoice==="paper" && computerChoice==="rock") ||
        (userChoice==="scissors" && computerChoice==="paper")
    ){
        result="You Win!";
        playerScore++;
    }
    else{
        result="You Lose!";
        computerScore++;
    }

    document.getElementById("result-text").innerText="Result: "+result;
    document.getElementById("player-score").innerText=playerScore;
    document.getElementById("computer-score").innerText=computerScore;
}
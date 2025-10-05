let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];

};

const drawgame = () => {
    msg.innerText = "it's a draw";
    msg.style.backgroundColor = "grey";
};

const showwinner = (userwin, userchoice, CompChoice) => {
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
    
        msg.innerText = `you win! your ${userchoice} beats ${CompChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = `you lose! ${CompChoice} beats ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};


const playGame = (userchoice) => {
   
    // generate computer choice
    const CompChoice = genCompChoice();

       if(userchoice === CompChoice){
        drawgame();
       }else{
        let userwin = true;
        if(userchoice === "rock"){
            //scissors, paper
            userwin = CompChoice === "paper" ? false : true;
        } else if(userchoice === "paper"){
            //rock, scissor
            userwin = CompChoice === "scissors" ? false : true;
        }
        else{
            // rock, paper
            userwin = CompChoice === "rock" ? false : true;
        }
        showwinner(userwin, userchoice, CompChoice);
       }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    })
})
let HumScore = 0;
let CompScore = 0;

function getComputerChoice(){
    let CompChoice = Math.floor(Math.random()*100);
    
    if (CompChoice <= 33){
        return "Rock";
    }
    else if (CompChoice > 33 & CompChoice <= 66){
        return "Paper";
    }
    else {
        return "Scissor";
    }
}

function playRound(HC, CC){

    console.log(`Nice!!! you have selected: ${HC}`);
    console.log(`The computer have selected: ${CC}`);

    switch(true){

        // cases human win
        case (HC === "Rock" && CC === "Scissor"):
            HumScore++;
            console.log(`You WIN the round ${HC} beats ${CC}!!!`);
            break;
            
        case (HC === "Paper" && CC === "Rock"):
            HumScore++;
            console.log(`You WIN the round ${HC} beats ${CC}!!!
Score: You ${HumScore}    Computer ${CompScore}

                `);
        break;
        case (HC === "Scissor" && CC === "Paper"):
            HumScore++;
            console.log(`You WIN the round ${HC} beats ${CC}!!!
Score: You ${HumScore}    Computer ${CompScore}
                
                `);
        break;

        // cases computer win
        case (CC === "Rock" && HC === "Scissor"):
            CompScore++;
            console.log(`You LOSE the round ${CC} beats ${HC}!!!
Score: You ${HumScore}    Computer ${CompScore}
                
                `);
        break;
        case (CC === "Paper" && HC === "Rock"):
            CompScore++;
            console.log(`You LOSE the round ${CC} beats ${HC}!!!
Score: You ${HumScore}    Computer ${CompScore}
                
                `);
        break;
        case (CC === "Scissor" && HC === "Paper"):
            CompScore++;
            console.log(`You LOSE the round ${CC} beats ${HC}!!!
Score: You ${HumScore}    Computer ${CompScore}
                
                `);
        break;

        //cases where both choises are the same
        default:
            console.log(`TIE!! Shoot again...
                
                `)
    }
}


const btn1 = document.querySelector("#but1");
btn1.addEventListener("click", () => { 
    alert("but1 was cliked");
})

const btn2 = document.querySelector("#but2");
btn2.addEventListener("click", () => { 
    alert("but2 was cliked");
})

const btn3 = document.querySelector("#but3");
btn3.addEventListener("click", () => { 
    alert("but3 was cliked");
})
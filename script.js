let user_score = 0;
let comp_score = 0;
function random() {

    let n = ["🪨", "📄", "✂️"];
    
    let c = Math.floor(Math.random() * 3);
    let computer = n[c];
    
    let u = Math.floor(Math.random() * 3);
    let user = n[u];
    
    let result = document.getElementById("result");
    
    if (user == computer) {
        result.innerHTML = "It's a Draw";
        label.classList.remove("win");
        anti.classList.remove("win");
    } else if (
        (user == "🪨" && computer == "✂️") ||
        (user == "📄" && computer == "🪨") ||
        (user == "✂️" && computer == "📄")
    ) {
        result.innerHTML = "You Win";
        label.classList.add("win");
        anti.classList.remove("win");
        usInc();
      
    } else {
        result.innerHTML = "You Lose";
        anti.classList.add("win");
        label.classList.remove("win");  
        csInc();
    }
    document.getElementById("user").innerHTML = user;
    document.getElementById("computer").innerHTML = computer;
}

document.getElementById("play").addEventListener("click", () => {
    random();
});
document.getElementById("user_score").innerHTML = user_score;
document.getElementById("comp_score").innerHTML = comp_score;
function usInc() {
    user_score = user_score + 1;
    document.getElementById("user_score").innerHTML = user_score;
}
function csInc() {
    comp_score = comp_score + 1;
    document.getElementById("comp_score").innerHTML = comp_score;
    
}
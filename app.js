let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","green","purple"];

let started=false;
let level=0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {

    if(started===false){
       
        started=true;
        levelUp();
    }

})

function btnFlash(btn){

btn.classList.add("flash");
setTimeout(function(){
    btn.classList.remove("flash");

}, 300);
}

function userFlash(btn){

btn.classList.add("userflash");
setTimeout(function(){
    btn.classList.remove("userflash");

}, 300);
}

function lavelUp(){
     level++;
      h2.innerText = `Level ${level}`;

      let randIdx = Math.floor(Math.random()*3);
      let randColor = btns[randIdx];
      let randBtn = document.querySelector(`.${randColor}`);
      gameSeq.push(randColor);
      btnFlash(randBtn);
}

function checkAns(){
       
     if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(function(){
                lavelUp();
            }, 1000);
        }else{

        h2.innerText ="Game Over, Press Any Key to Restart";
         
     }

}}

function btnPress(){
    let btn=this;

    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAnswer(userSeq.length-1);
}

let altbtns=document.querySelectorAll(".btn");
for (btn of altbtns){
 btn.addEventListener("click", btnPress);
}
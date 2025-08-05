let gameSeq=[];
let userSeq=[];
let started=false;
let level=0;
let highsc=0;
let high=document.createElement("h2");
high.innerText=`High score : ${highsc}`;
document.body.appendChild(high);
let btns=["red","green","orange","blue"];
let p=document.querySelector("p");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    p.innerText=`Level ${level}`;

    //random button choose
    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`); 
    gameSeq.push(randColor);
    console.log(gameSeq);
    // console.log(randBtn);
    btnFlash(randBtn);
}

function checkAns(idx){
    // console.log("curr level=",level);
    // let idx=level-1;
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            if(level>highsc){
                highsc=level;
                high.innerText=`High score : ${highsc}`;
            }
            setTimeout(levelUp,850);
        }
    }
    else{
        p.innerHTML=`Game Over !Your score was <b>${level}</b><br>Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },200);
        reset();
    }
}

function btnPress(){
    let btn=this;
    btnFlash(btn);
    let userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}

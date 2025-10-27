let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-game");
let newbtn=document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let cnt=0;
let turnO=true; // playerX,playerO


const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];


const resetgame = () => {
    turnO=true;
    cnt=0;
    anableboxes();
    msgcontainer.classList.add("hide");
}



boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if(turnO){
            //playerO
            box.innerText="O";
            turnO=false;
        }else {
            //playerX
            box.innerText="X";
            turnO=true;
        }
        box.disabled = true;
        
        cnt++;
        let iswinner=checkwinner();
        if(cnt===9 && !iswinner){
            gamedraw();
        }

    });
});

const gamedraw = () => {
    msg.innerText=`match draw`;
    msgcontainer.classList.remove("hide");
    disableboxes();
};



const anableboxes = () => {
    for(let box of boxes){
        box.disabled =false;
        box.innerText=""; 
    }
};

const disableboxes = () => {
    for(let box of boxes){
        box.disabled =true;
    }
};




const showwinner = (winner) => {
    msg.innerText=`congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
};




const checkwinner =() => {
    for(let pattern of winpattern){
    let pos0 = boxes[pattern[0]].innerText;
    let pos1 = boxes[pattern[1]].innerText;
    let pos2 = boxes[pattern[2]].innerText;

    if(pos0 != "" && pos1 !="" && pos2 != ""){
        if(pos0 === pos1 && pos1 === pos2){
        console.log("winner", pos1);
        showwinner(pos1);
        return true;
        }
    }
}
};

newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
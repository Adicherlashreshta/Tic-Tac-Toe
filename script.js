let boxes=document.querySelectorAll(".box")
let newbtn=document.querySelector("#new-btn")
let resetbtn=document.querySelector("#reset-btn")
let msgcontainer=document.querySelector(".msg-container")
let msg=document.querySelector(".msg")

let turnO=true

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
]

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
       if(turnO===true){
        box.innerText="O"
        turnO=false
       }
       else{
        box.innerText="X"
        turnO=true
       }
       box.disabled=true

       checkWinner();
    })
})

let showWinner=(winner)=>{
    msg.innerText=`🏅Congratulations Winner is ${winner}🏅`
    msgcontainer.classList.remove("hide")
}

let disablebox=()=>{
    for(box of boxes){
        box.disabled=true
    }
}

let resetgame=()=>{
    turnO=true
    enablebox()
    msgcontainer.classList.add("hide")
}

let enablebox=()=>{
    for(box of boxes){
        box.disabled=false
        box.innerText=""
    }
}

let checkWinner=()=>{
    for(pattern of winpatterns){
        // console.log(pattern[0],pattern[1],pattern[2])

        pos1val=boxes[pattern[0]].innerText
        pos2val=boxes[pattern[1]].innerText
        pos3val=boxes[pattern[2]].innerText

        // console.log(pattern[0],pattern[1],pattern[2])
        // console.log(pos1val,pos2val,pos3val)

        if(pos1val!=="" && pos2val!=="" && pos3val!==""){
            if(pos1val===pos2val && pos2val===pos3val){
                console.log(`Winner is ${pos1val}`)
                disablebox()
                showWinner(pos1val)
            }
        }
    }
}

newbtn.addEventListener("click",resetgame)
resetbtn.addEventListener("click",resetgame)
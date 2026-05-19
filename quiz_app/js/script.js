const myBtn=document.querySelector(".myBtn button")
const rulesBox=document.querySelector(".RulesBox")

const exitButtons=document.querySelector(".Buttons .ExitButton")

const continueButtons=document.querySelector(".Buttons .ContinueButton")
const questionsBox=document.querySelector(".Questions");
const option_list=document.querySelector(".MyOptions")


const timeCount= document.querySelector(".TimeCount .Seconds");

const timeLine=document.querySelector(".QuestionHeader .TimeLines")

myBtn.addEventListener("click",()=>{
    rulesBox.classList.add("activeInfo")
})

exitButtons.addEventListener("click",()=>{
    rulesBox.classList.remove("activeInfo")
})
continueButtons.addEventListener("click",()=>{
    rulesBox.classList.remove("activeInfo")
    questionsBox.classList.add("activeQuiz")
    showQuestions(0)
    startTimer(15)
    startTimerLine(0)
})


const nxtBtn=document.querySelector(".nextBtn");

const result_box=document.querySelector(".result_box")
const restart_quiz=document.querySelector(".buttons .restart1");
const quit_quiz=document.querySelector(".buttons .quit")



let que_cnt=0;
let counter;
let timeValue=15;
let counterLine;
let widthValue=0;
let userScore=0;

quit_quiz.addEventListener("click",()=>{
    window.location.reload();
})


nxtBtn.addEventListener("click",()=>{
    if(que_cnt < questions.length-1){
        que_cnt++;
        showQuestions(que_cnt);
        clearInterval(counter);
        startTimer(timeValue);

        clearInterval(counterLine);
        startTimerLine(widthValue)
        
        nxtBtn.style.display="none";
    }else{
        console.log("You have completed your task😍😍");
        showResultBox()
    }

})



function showQuestions(index){
    const que_text=document.querySelector(".text")
    
    let option_tag = '<div class="options"><span>'+ questions[index].option[0] +'</span></div>'
                    +'<div class="options"><span>'+ questions[index].option[1] +'</span></div>'
                    +'<div class="options"><span>'+ questions[index].option[2] +'</span></div>'
                    +'<div class="options"><span>'+ questions[index].option[3] +'</span></div>';

    let que_tag="<span>"+questions[index].num +"."+ questions[index].question +"</span>"
    que_text.innerHTML=que_tag;
    option_list.innerHTML=option_tag;

    let total_que=document.querySelector('.total_que');
    let total_queTag="<p>"+ questions[index].num +" of 5 Questions</p>"
    total_que.innerHTML=total_queTag;
    let option= option_list.querySelectorAll(".options")
    for(let i=0;i<option.length;i++){
      option[i].setAttribute("onclick","optionSelected(this)");  
        // optionSelected(option[i])
    }
}

let tickIcon = '<div class="tickIcon"><i class="fa-solid fa-check"></i></div>'
let crossIcon =  ' <div class="cross"><i class="fa-solid fa-circle-xmark"></i> </div> '
  
function optionSelected(answer)
{
    clearInterval(counter)
    clearInterval(counterLine)

    let userAnswer=answer.textContent
    let correctAns=questions[que_cnt].answer;

  
    let allOptions = option_list.children.length;

    if(userAnswer==correctAns){
        answer.classList.add("correct")
        console.log("anss is corr😍😍")
        answer.insertAdjacentHTML("beforeend",tickIcon);
        userScore++;
    }else{
    
        answer.classList.add("Incorrect")
        console.log("ans wrong🥹")
        answer.insertAdjacentHTML("beforeend",crossIcon);

        for(let i=0;i<allOptions;i++){
            if(option_list.children[i].textContent==correctAns){
                option_list.children[i].setAttribute("class","options correct")
                option_list.children[i].insertAdjacentHTML("beforeend",tickIcon);
            }
        }
    }

    for(let i=0; i<allOptions;i++){
        option_list.children[i].classList.add("disabled");
    }
    nxtBtn.style.display="block";
}

function showResultBox()
{
     rulesBox.classList.remove("activeInfo")
    questionsBox.classList.remove("activeQuiz")
    result_box.classList.add("activeResult")
    const scoreText=document.querySelector(".score_text")
    if(userScore>3){
        let scoreTag='<span>Congratulations👍 You got <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p> </span>'

        scoreText.innerHTML=scoreTag;
    } else if(userScore>1){
        let scoreTag='<span>Carry on👌 You got <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p> </span>'

        scoreText.innerHTML=scoreTag;
    }else{
        let scoreTag='<span>I\'m sorry😥  You got <p>'+ userScore +'</p> out of <p>'+ questions.length +'</p> </span>'
        scoreText.innerHTML=scoreTag;
    }
}

function startTimer(time){
    counter = setInterval(Timer , 1000)
    function Timer(){

        timeCount.textContent=time;
        time--;
        // 
        if(time<9){
            let addZero=timeCount.textContent;
            timeCount.textContent="0" + addZero;
        }
        // 

        if(time<0){
            clearInterval(counter);
            timeCount.innerHTML="00";
        }
    }
}


function startTimerLine(time)
{
    counterLine = setInterval(timer,40)
    function timer(){
        time+=1;
        timeLine.style.width = time+"px";
        if(time>400){
            clearInterval(counterLine)
        }
        
    }
}




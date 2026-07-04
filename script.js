const quizData = [

{
type:"single",
question:"Which language is used for web page styling?",
options:["HTML","CSS","JavaScript","Python"],
answer:"CSS"
},

{
type:"multi",
question:"Select JavaScript Frameworks:",
options:["React","Angular","Python","Vue"],
answer:["React","Angular","Vue"]
},

{
type:"fill",
question:"HTML stands for ____________",
answer:"HyperText Markup Language"
}

];

let currentQuestion=0;
let score=0;

const quiz=document.getElementById("quiz");
const nextBtn=document.getElementById("nextBtn");
const result=document.getElementById("result");

loadQuestion();

function loadQuestion(){

let q=quizData[currentQuestion];

quiz.innerHTML=`<div class="question">${q.question}</div>`;

if(q.type==="single"){

q.options.forEach(option=>{

quiz.innerHTML+=`
<div class="option">
<label>
<input type="radio" name="answer" value="${option}">
${option}
</label>
</div>`;
});

}

else if(q.type==="multi"){

q.options.forEach(option=>{

quiz.innerHTML+=`
<div class="option">
<label>
<input type="checkbox" value="${option}">
${option}
</label>
</div>`;
});

}

else{

quiz.innerHTML+=`
<input type="text" id="fillAnswer" placeholder="Type your answer">
`;

}

}

nextBtn.onclick=function(){

let q=quizData[currentQuestion];

if(q.type==="single"){

let selected=document.querySelector("input[name='answer']:checked");

if(selected && selected.value===q.answer)
score++;

}

else if(q.type==="multi"){

let checked=[...document.querySelectorAll("input[type='checkbox']:checked")].map(c=>c.value);

checked.sort();
let ans=[...q.answer].sort();

if(JSON.stringify(checked)===JSON.stringify(ans))
score++;

}

else{

let value=document.getElementById("fillAnswer").value.trim().toLowerCase();

if(value===q.answer.toLowerCase())
score++;

}

currentQuestion++;

if(currentQuestion<quizData.length){

loadQuestion();

}

else{

quiz.style.display="none";
nextBtn.style.display="none";

result.innerHTML=`
<h2>Quiz Completed!</h2>
<h3>Your Score: ${score}/${quizData.length}</h3>
`;

}

}
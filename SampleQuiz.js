const questions = [
    {
        q: "Which language runs in a browser?",
        options: ["Java","C","Python","Javascript"],
        answer: "Javascript"
    },
    {
        q: "HTML is used for?",
        options: ["Styling","Structure","Logic","Database"],
        answer: "Structure"
    },
    {
        q: "CSS is stands for?",
        options: ["Cascading Style Sheets","Creative Style System","Color Style Sheet","Computer Style sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        q: "Which tag links Javascript file?",
        options: ["<js>","<script>","<javascript>","<linkjs>"],
        answer: "<script>"
    }
]

let index = 0;
let score = 0;
let selected = false;

const questionE1 = document.getElementById('question');
const optionsList = document.getElementById('optionsList');
const nextBtn = document.getElementById('nextBtn');
const resultE1 = document.getElementById('result');
const progressE1 = document.getElementById('progress');

function loadquestion(){
    selected = false;
    let current = questions[index];
    progressE1.textContent = `Question ${index+1} of ${questions.length}`;
    questionE1.textContent = current.q;
    optionsList.innerHTML ='';
    current.options.forEach(option =>{
        let li = document.createElement('li');
        li.textContent = option;
        li.onclick = function(){
            if (selected) return;
            selected = true;
            if(option === current.answer){
                li.classList.add('correct');
                score++
            } else {
                li.classList.add('wrong');
            }
        }    
        optionsList.appendChild(li);
    })
}
function nextQuestion(){
    index++;
    if(index < questions.length){
        loadquestion();
    } else {
        showResult();
    }
}
function showResult(){
    questionE1.textContent = 'Quiz Finished';
    optionsList.innerHTML = '';
    progressE1.innerHTML = '';
    resultE1.textContent =`Your Score: ${score}/${questions.length}`;
    nextBtn.style.display = 'none';
    let restartBtn = document.createElement('button');
    restartBtn.textContent = 'Restart Quiz';
    resultE1.appendChild(document.createElement("br"));
    resultE1.appendChild(restartBtn);
    restartBtn.onclick = function(){
        index = 0;
        score = 0;
        nextBtn.style.display = 'block';
        resultE1.textContent = '';
        loadquestion();
    }
}
loadquestion();
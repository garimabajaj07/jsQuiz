//QUIZ

const data = [
  {
    question: "Q1: What is the capital of Australia?",
    answer: "Canberra",
    options: ["Sydney", "Canberra", "Queensland", "Perth"],
  },

  {
    question: "Q2: What is the capital of India?",
    answer: "New Delhi",
    options: ["New Delhi", "Jaipur", "Ahmedabad", "Mumbai"],
  },

  {
    question: "Q3: What is the capital of Israel?",
    answer: "Jerusalem",
    options: ["Tel Aviv", "Jerusalem", "Queensland", "Perth"],
  },

  {
    question: "Q4: What is the capital of Japan?",
    answer: "Tokyo",
    options: ["Okaido", "Kyoto", "Tokyo", "Nagasaki"],
  },
];

const quiz = document.querySelector("#quiz");
const question = document.querySelector(".question");
const ansOptions = document.querySelectorAll(".option");
const startButton = document.querySelector("#start");
const divOption = document.querySelector(".options");
const para = document.querySelector("#para");
const score = document.querySelector('.score')
const totalQues = document.querySelector('.totalQues')
const printQuestions = document.querySelectorAll('.printQuestions')
const yourAns = document.querySelectorAll('#yourAns')
const correctAns = document.querySelectorAll('#correctAns')

let i = 0;
let count = 5;
let selectOption = []
let totatlScore = 0

startButton.addEventListener("click", startQuiz);
function startQuiz() {
  startButton.style.display = "none";
  quiz.style.display = "block";
  displayQuiz()
  const myInterval = setInterval(displayQuiz, 1000);
}
function displayQuiz() {

  if (i < data.length) {
    question.innerText = data[i].question;
    for (let j = 0; j < ansOptions.length; j++) {
      ansOptions[j].innerText = data[i].options[j];
    }
    para.innerText = count--;
    if (count < 1) {
      count = 5;
      i++
    }

  }
  else {
    for (let p = 0; p < printQuestions.length; p++) {
      printQuestions[p].innerText = data[p].question
      totalQues.style.display = 'block'
    }
    // for(let x=0;x<correctAns.length;x++){
    //   correctAns[x].innerText=data[i].answer
    //   correctAns.style.display='block'
    // }


    score.style.display = 'block'
    quiz.style.display = 'none'
    para.style.display = 'none'

  }

}

for (let k = 0; k < ansOptions.length; k++) {
  ansOptions[k].addEventListener('click', selectAnswer)
}

function selectAnswer(e) {
  selectOption.push(e.target.innerText)
  if (e.target.innerText == data[i].answer) {
    score.innerHTML = "You have scored:" + ++totatlScore
  }
}

console.log(selectOption);

















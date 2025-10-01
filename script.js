// Проста вікторина
const quizQuestions = [
    {
        question: "Який птах може літати назад?",
        options: ["Орел", "Колібрі", "Папуга", "Качка"],
        answer: 1
    },
    {
        question: "Який птах живе до 80 років?",
        options: ["Горобець", "Папуга", "Орел", "Лелека"],
        answer: 1
    }
];

let currentQuestion = 0;

function startQuiz() {
    document.querySelector('.games-container').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const questionElem = document.getElementById('quiz-question');
    const optionsElem = document.getElementById('quiz-options');
    
    questionElem.textContent = quizQuestions[currentQuestion].question;
    optionsElem.innerHTML = '';
    
    quizQuestions[currentQuestion].options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.className = 'btn option-btn';
        button.onclick = () => checkAnswer(index);
        optionsElem.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    const correct = selectedIndex === quizQuestions[currentQuestion].answer;
    alert(correct ? 'Правильно! 🎉' : 'Неправильно 😔');
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        alert('Вікторину завершено! 🏆');
        document.getElementById('quiz').style.display = 'none';
        document.querySelector('.games-container').style.display = 'grid';
        currentQuestion = 0;
    }
}

function startMemoryGame() {
    alert('Гра "Пам\'ять" буде додана найближчим часом! 🎮');
}
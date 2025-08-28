const quizData = [
  {
    question: "1. O que significa ADS?",
    answers: ["Análise de Desenvolvimento de Sistemas", "Administração de Dados e Sistemas", "Aplicações Digitais e Softwares"],
    correct: 0
  },
  {
    question: "2. Qual linguagem é mais utilizada no front-end?",
    answers: ["Java", "CSS", "HTML & JavaScript"],
    correct: 2
  },
  {
    question: "3. O que é um banco de dados relacional?",
    answers: ["Armazena dados em tabelas relacionadas", "Armazena apenas imagens", "Armazena arquivos de texto"],
    correct: 0
  },
  {
    question: "4. Qual é a função do GitHub?",
    answers: ["Hospedar sites", "Controle de versão e colaboração de código", "Banco de dados"],
    correct: 1
  },
  {
    question: "5. Qual é o objetivo do React?",
    answers: ["Gerenciar banco de dados", "Construir interfaces de usuário", "Executar comandos no terminal"],
    correct: 1
  },
  {
    question: "6. Qual destas é uma soft skill importante em TI?",
    answers: ["Comunicação", "Cálculo Matemático", "Digitação Rápida"],
    correct: 0
  },
  {
    question: "7. O que significa API?",
    answers: ["Aplicação de Programação de Interface", "Interface de Programação de Aplicações", "Associação de Programadores Internacionais"],
    correct: 1
  },
  {
    question: "8. Qual é a linguagem base para páginas da web?",
    answers: ["HTML", "Python", "C++"],
    correct: 0
  },
  {
    question: "9. O que significa CSS?",
    answers: ["Cascading Style Sheets", "Central System Software", "Computer Style Setup"],
    correct: 0
  },
  {
    question: "10. O que é versionamento de código?",
    answers: ["Guardar diferentes versões de programas", "Traduzir linguagens de programação", "Executar códigos em servidores"],
    correct: 0
  },
  {
    question: "11. O que é SQL usado para?",
    answers: ["Manipular dados em banco de dados", "Criar design de interface", "Gerar gráficos"],
    correct: 0
  },
  {
    question: "12. Qual destas é uma linguagem orientada a objetos?",
    answers: ["Java", "HTML", "CSS"],
    correct: 0
  },
  {
    question: "13. O que é metodologia ágil?",
    answers: ["Gestão de projetos baseada em ciclos curtos", "Técnica de programação avançada", "Modelo de banco de dados"],
    correct: 0
  },
  {
    question: "14. O que é um framework?",
    answers: ["Conjunto de ferramentas para facilitar o desenvolvimento", "Um tipo de banco de dados", "Um editor de código"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultsEl = document.getElementById("results");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="answer" value="${index}"> ${answer}`;
    answersEl.appendChild(label);
  });
}

function getSelected() {
  const selected = document.querySelector('input[name="answer"]:checked');
  return selected ? parseInt(selected.value) : null;
}

nextBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (answer === null) {
    alert("Selecione uma resposta!");
    return;
  }

  if (answer === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  document.getElementById("quiz").classList.add("hidden");
  resultsEl.classList.remove("hidden");
  resultsEl.textContent = `Você acertou ${score} de ${quizData.length} questões!`;
}

// Carrega a primeira pergunta
loadQuestion();



/* ============================================================
   1. LÓGICA DO QUIZ (Para a página quiz.html)
   ============================================================ */

const questions = [
    {
        text: "A Síndrome de Ehlers-Danlos afeta apenas a flexibilidade das articulações.",
        answer: false,
        explanation: "Mito! A SED é sistêmica e pode afetar órgãos internos, vasos sanguíneos e o sistema digestivo."
    },
    {
        text: "O diagnóstico do tipo Hipermóvel (hSED) é feito principalmente por exames genéticos.",
        answer: false,
        explanation: "Mito! Atualmente, o diagnóstico da hSED é estritamente clínico, baseado em critérios específicos."
    },
    {
        text: "Pessoas com SED podem sofrer de fadiga crônica severa.",
        answer: true,
        explanation: "Verdade! O esforço extra que os músculos fazem para estabilizar as articulações gera exaustão física."
    },
    {
        text: "A SED é frequentemente chamada de 'doença invisível'.",
        answer: true,
        explanation: "Verdade! Muitos pacientes parecem saudáveis externamente, apesar da dor e instabilidade."
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Função para carregar a pergunta na tela
function loadQuestion() {
    const questionTextElement = document.getElementById("question-text");
    if (questionTextElement) {
        const q = questions[currentQuestionIndex];
        questionTextElement.innerText = q.text;
    }
}

// Função para verificar a resposta com Modal
function checkAnswer(userAnswer) {
    const q = questions[currentQuestionIndex];
    const modal = document.getElementById("feedback-modal");
    const modalIcon = document.getElementById("modal-icon");
    const modalTitle = document.getElementById("modal-title");
    const modalExp = document.getElementById("modal-explanation");

    if (userAnswer === q.answer) {
        score++;
        modalIcon.innerText = "✅";
        modalTitle.innerText = "Correto!";
        modalTitle.style.color = "green";
    } else {
        modalIcon.innerText = "❌";
        modalTitle.innerText = "Incorreto";
        modalTitle.style.color = "red";
    }

    modalExp.innerText = q.explanation;
    modal.classList.remove("hidden"); // Mostra a janelinha
}

// Função para fechar o modal e passar para a próxima pergunta
function closeModal() {
    document.getElementById("feedback-modal").classList.add("hidden");
    
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Função para mostrar o resultado final
function showResults() {
    const qCard = document.getElementById("question-card");
    const rCard = document.getElementById("result-card");
    
    if (qCard && rCard) {
        qCard.classList.add("hidden");
        rCard.classList.remove("hidden");
        
        document.getElementById("score-text").innerText = `Você acertou ${score} de ${questions.length}!`;
        
        let feedback = score === questions.length 
            ? "Incrível! Você é um verdadeiro aliado das Zebras! 🦓" 
            : "A conscientização é o primeiro passo para o apoio. Continue aprendendo!";
        
        document.getElementById("feedback-text").innerText = feedback;
    }
}

/* ============================================================
   2. INTERATIVIDADE GERAL (Para index.html)
   ============================================================ */

// Função de rolagem suave para o botão "Saiba Mais"
function scrollParaConteudo() {
    const sobreSection = document.getElementById("sobre");
    if (sobreSection) {
        sobreSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Efeito de boas-vindas no console (um toque para recrutadores que abrirem o F12)
console.log("%c🦓 ZebraHub: Desenvolvido por Thaís Vitória", "color: black; font-weight: bold; font-size: 20px;");
console.log("Conscientização sobre SED e Autismo através da tecnologia.");

/* ============================================================
   3. INICIALIZAÇÃO
   ============================================================ */

// Garante que o quiz comece assim que a página carregar
window.onload = () => {
    if (document.getElementById("question-text")) {
        loadQuestion();
    }
};
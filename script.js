
const questions = [
{
    title: "No cadastro, o caixa pergunta a idade do cliente.",
    code: 'idade = input("Idade: ")\nprint(type(idade))',
    options: ["int", "float", "str", "bool"],
    answer: 2,
    explanation: "A função input() sempre retorna um texto (string), mesmo quando o usuário digita números."
},
{
    title: "O sistema dá boas-vindas na tela do caixa.",
    code: 'print("Olá" + " " + "cliente")',
    options: ["Olá cliente", "Olácliente", "Olá + cliente", "Erro"],
    answer: 0,
    explanation: "O operador + concatena as strings. O espaço entre aspas separa as duas palavras."
},
{
    title: "Uma conta de R$ 10 será dividida entre 4 amigos.",
    code: "print(10 / 4)",
    options: ["2", "2.5", "3", "2.0"],
    answer: 1,
    explanation: "O operador / realiza divisão comum. 10 dividido por 4 resulta em 2.5."
},
{
    title: "Uma pilha tem 2 caixas na base e cada nível usa 2 vezes mais caixas, em 3 níveis.",
    code: "print(2 ** 3)",
    options: ["6", "5", "8", "23"],
    answer: 2,
    explanation: "O operador ** representa potência. 2 elevado a 3 é igual a 8."
},
{
    title: "A etiqueta da prateleira precisa do nome do produto em maiúsculas.",
    code: 'produto = "arroz"\nprint(produto.upper())',
    options: ["arroz", "Arroz", "ARROZ", "Erro"],
    answer: 2,
    explanation: "O método upper() transforma todas as letras de uma string em maiúsculas."
},
{
    title: "O desconto só vale para quem tem cartão e compra acima de R$ 4.",
    code: "tem_cartao = True\ntotal = 2\nprint(tem_cartao and total > 4)",
    options: ["True", "False", "None", "Erro"],
    answer: 1,
    explanation: "A primeira condição é verdadeira, mas total > 4 é falsa. Com and, ambas precisam ser verdadeiras."
},
{
    title: "O programa guarda as vendas do dia numa lista e quer ver a última.",
    code: "vendas = [10, 20, 30]\nprint(vendas[-1])",
    options: ["10", "20", "Erro", "30"],
    answer: 3,
    explanation: "O índice -1 acessa o último elemento da lista. Nesse caso, é 30."
},
{
    title: "O estoquista digita 12 caixas em texto e chegam mais 3.",
    code: 'print(int("12") + 3)',
    options: ["15", "123", "Erro", '"15"'],
    answer: 0,
    explanation: "int() converte o texto '12' em número inteiro. Depois, 12 + 3 resulta em 15."
},
{
    title: "As prateleiras ímpares do corredor serão numeradas.",
    code: "for i in range(1, 6, 2):\n    print(i)",
    options: ["1 2 3 4 5", "2 4 6", "1 3 5", "1 3 5 7"],
    answer: 2,
    explanation: "range(1, 6, 2) começa em 1, avança de 2 em 2 e para antes do 6. Resultado: 1, 3 e 5."
},
{
    title: "Havia 5 pacotes de café no estoque e chegaram mais 2.",
    code: "estoque = 5\nestoque += 2\nprint(estoque)",
    options: ["5", "7", "2", "52"],
    answer: 1,
    explanation: "O operador += soma 2 ao valor atual da variável. O estoque passa a ser 7."
},
{
    title: "Compra de 2 itens avulsos mais 3 pacotes de R$ 4.",
    code: "total = 2 + 3 * 4\nprint(total)",
    options: ["20", "24", "9", "14"],
    answer: 3,
    explanation: "A multiplicação acontece antes da soma. 3 × 4 = 12; 12 + 2 = 14."
},
{
    title: "O código do produto foi guardado como texto.",
    code: 'codigo = "5"\nprint(codigo * 3)',
    options: ["15", "555", "Erro", "8"],
    answer: 1,
    explanation: "Multiplicar uma string por um inteiro repete o texto. O resultado é 555."
},
{
    title: "O preço do pão foi cadastrado como 3.0.",
    code: "preco = 3.0\nprint(type(preco))",
    options: ["int", "str", "float", "bool"],
    answer: 2,
    explanation: "Números com casas decimais são do tipo float em Python."
},
{
    title: "A venda de bebida alcoólica depende da idade do cliente.",
    code: 'idade = 17\nif idade >= 18:\n    print("Liberado")\nelse:\n    print("Bloqueado")',
    options: ["Liberado", "Bloqueado", "Os dois", "Nada"],
    answer: 1,
    explanation: "Como 17 não é maior ou igual a 18, o programa executa o bloco else e imprime Bloqueado."
},
{
    title: "A máquina de senhas do atendimento gera três números.",
    code: "for i in range(3):\n    print(i)",
    options: ["1 2 3", "0 1 2 3", "0 1", "0 1 2"],
    answer: 3,
    explanation: "range(3) gera os números 0, 1 e 2. O limite final não é incluído."
},
{
    title: "São 7 pães para dividir em 2 sacolas iguais.",
    code: "print(7 // 2, 7 % 2)",
    options: ["3.5 1", "3 1", "4 1", "3 0"],
    answer: 1,
    explanation: "// faz a divisão inteira e % retorna o resto. 7 // 2 = 3 e 7 % 2 = 1."
},
{
    title: "O sistema mostra a inicial e o tamanho do nome do cliente.",
    code: 'nome = "Maria"\nprint(nome[0], len(nome))',
    options: ["M 5", "a 5", "M 4", "a 4"],
    answer: 0,
    explanation: "nome[0] acessa a primeira letra, M. len(nome) conta os caracteres e retorna 5."
},
{
    title: "Um cliente colocou 3 itens no carrinho e adicionou mais um.",
    code: 'carrinho = ["leite", "pão", "ovos"]\ncarrinho.append("café")\nprint(len(carrinho))',
    options: ["3", "5", "Erro", "4"],
    answer: 3,
    explanation: "append() adiciona um elemento ao final da lista. Agora ela possui 4 elementos."
},
{
    title: "O caixa calcula o dobro de um valor para uma promoção.",
    code: "def dobro(n):\n    return n * 2\nprint(dobro(5))",
    options: ["5", "25", "10", "None"],
    answer: 2,
    explanation: "A função recebe 5 e retorna 5 × 2, que é 10."
},
{
    title: "Três clientes entram na fila, um por vez.",
    code: "fila = 0\nwhile fila < 3:\n    fila += 1\nprint(fila)",
    options: ["2", "3", "4", "0"],
    answer: 1,
    explanation: "O while repete enquanto fila for menor que 3. Ao chegar a 3, o laço termina e imprime 3."
}
];

let current = 0;
let answers = new Array(questions.length).fill(null);
let studentName = "Aluno";

const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("previousBtn").addEventListener("click", () => move(-1));
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("restartBtn").addEventListener("click", restart);

function startQuiz() {
    studentName = document.getElementById("student").value.trim() || "Aluno";

    home.hidden = true;
    quiz.hidden = false;

    current = 0;
    renderQuestion();
    window.scrollTo(0, 0);
}

function renderQuestion() {
    const q = questions[current];

    document.getElementById("qNumber").textContent =
        "QUESTÃO " + String(current + 1).padStart(2, "0");

    document.getElementById("qTitle").textContent = q.title;
    document.getElementById("qCode").textContent = q.code;

    const optionsContainer = document.getElementById("options");
    optionsContainer.replaceChildren();

    q.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "option";

        if (answers[current] === index) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.checked = answers[current] === index;

        radio.addEventListener("change", () => {
            answers[current] = index;
            renderQuestion();
        });

        const span = document.createElement("span");
        span.textContent = option;

        label.append(radio, span);
        optionsContainer.appendChild(label);
    });

    const answered = answers.filter(a => a !== null).length;
    const percent = answered / questions.length * 100;

    document.getElementById("progressText").textContent =
        `Questão ${current + 1} de 20 • ${answered} respondidas`;

    document.getElementById("progressPercent").textContent =
        Math.round(percent) + "%";

    document.getElementById("progressFill").style.width =
        percent + "%";

    document.getElementById("previousBtn").disabled = current === 0;

    document.getElementById("nextBtn").textContent =
        current === questions.length - 1
            ? "Finalizar avaliação ✓"
            : "Próxima →";
}

function move(direction) {
    current += direction;
    renderQuestion();
    window.scrollTo(0, 0);
}

function nextQuestion() {
    if (answers[current] === null) {
        alert("Selecione uma alternativa antes de continuar.");
        return;
    }

    if (current === questions.length - 1) {
        finishQuiz();
        return;
    }

    move(1);
}

function finishQuiz() {
    const unanswered = answers.filter(a => a === null).length;

    if (unanswered > 0) {
        alert(`Você ainda precisa responder ${unanswered} questão(ões).`);
        return;
    }

    let hits = 0;

    questions.forEach((q, index) => {
        if (answers[index] === q.answer) {
            hits++;
        }
    });

    const errors = questions.length - hits;
    const percentage = hits * 5;

    quiz.hidden = true;
    result.hidden = false;

    document.getElementById("studentResult").textContent =
        "Resultado de " + studentName;

    document.getElementById("score").textContent = hits;
    document.getElementById("hits").textContent = hits;
    document.getElementById("errors").textContent = errors;

    document.getElementById("percentage").textContent =
        percentage + "% de aproveitamento";

    let classification;
    let emoji;
    let message;

    if (hits >= 18) {
        classification = "Excelente! Você é fera em Python!";
        emoji = "🏆";
        message = "Desempenho extraordinário! Seu Carlos está orgulhoso!";
    } else if (hits >= 15) {
        classification = "Muito bem! Ótimo desempenho!";
        emoji = "🥇";
        message = "Você demonstrou um excelente domínio dos conceitos.";
    } else if (hits >= 10) {
        classification = "Bom trabalho! Continue praticando!";
        emoji = "👏";
        message = "Você está no caminho certo para dominar Python.";
    } else {
        classification = "Continue estudando! Você consegue!";
        emoji = "📚";
        message = "Revise as explicações e tente novamente.";
    }

    document.getElementById("classification").textContent = classification;
    document.getElementById("resultEmoji").textContent = emoji;
    document.getElementById("resultMessage").textContent = message;

    showReview();

    window.scrollTo(0, 0);
}

function showReview() {
    const review = document.getElementById("reviewList");
    review.replaceChildren();

    questions.forEach((q, index) => {
        const correct = answers[index] === q.answer;

        const item = document.createElement("div");
        item.className = "review-item";

        const title = document.createElement("strong");
        title.textContent =
            `Questão ${index + 1} — ${correct ? "✓ Correta" : "✗ Incorreta"}`;
        title.className = correct ? "correct" : "wrong";

        const prompt = document.createElement("p");
        prompt.textContent = q.title;

        const yourAnswer = document.createElement("p");
        yourAnswer.textContent =
            "Sua resposta: " + q.options[answers[index]];

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            "Resposta correta: " + q.options[q.answer];
        correctAnswer.className = "correct";

        const explanation = document.createElement("p");
        explanation.textContent = "💡 Explicação: " + q.explanation;

        item.append(title, prompt, yourAnswer, correctAnswer, explanation);
        review.appendChild(item);
    });
}

function restart() {
    current = 0;
    answers = new Array(questions.length).fill(null);

    result.hidden = true;
    home.hidden = false;

    document.getElementById("student").value = "";

    window.scrollTo(0, 0);
}

Math.random(); // Gera um número aleatório
Math.floor(5.8); // Retorna 5

const perguntas = [
    "O que é HTML?",
    "Para que serve o CSS?",
    "O que é JavaScript?",
    "O que é um objeto?"
];

// Embaralha as perguntas
perguntas.sort(() => Math.random() - 0.5);

console.log(perguntas);

function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [lista[i], lista[j]] = [lista[j], lista[i]];
    }

    return lista;
}

const perguntas = [
    "O que é HTML?",
    "Para que serve o CSS?",
    "O que é JavaScript?",
    "O que é um objeto?"
];

console.log(embaralhar([...perguntas]));

const numero = Math.floor(Math.random() * 10) + 1;
console.log(numero);
  
export const perguntas = [
    {
        pergunta: "Qual linguagem estrutura páginas web?",
        resposta: "HTML"
    },
    {
        pergunta: "Qual linguagem estiliza páginas web?",
        resposta: "CSS"
    },
    {
        pergunta: "Qual linguagem adiciona interatividade?",
        resposta: "JavaScript"
    }
];

export function calcularPontos(acertos) {
    return acertos * 10;
}

import { perguntas } from "./modulos/perguntas.js";

import { calcularPontos } from "./modulos/pontuacao.js";

console.log(perguntas);

const pontos = calcularPontos(3);

console.log("Sua pontuação:", pontos);
export const nome = "Maria"

export function saudacao() {
    return "Olá!";
}import { nome, saudacao } from "./dados.js";export default function somar(a, b) {
    return a + b;
}import somar from "./somar.js";

let perguntaAtual = 0;
let acertos = 0;

function finalizarJogo() {
    document.getElementById("resultado").style.display = "block";

    document.getElementById("pontuacao").textContent =
        `Você acertou ${acertos} perguntas!`;
}

function reiniciarJogo() {
    perguntaAtual = 0;
    acertos = 0;

    document.getElementById("resultado").style.display = "none";

    mostrarPergunta();
}

const mensagem = document.getElementById("mensagem");

mensagem.textContent = "Você está no caminho certo!";

const numero = 3;

const romanos = ["I", "II", "III", "IV", "V"];

console.log("Pergunta " + romanos[numero - 1]);

export const perguntas = {
    inicio: {
        texto: "Você chegou a uma floresta misteriosa. Qual caminho deseja seguir?",
        alternativas: [
            {
                texto: "Entrar na caverna",
                proxima: "caverna"
            },
            {
                texto: "Seguir pelo rio",
                proxima: "rio"
            }
        ]
    },

    caverna: {
        texto: "Você encontrou um tesouro! O que deseja fazer?",
        alternativas: [
            {
                texto: "Guardar o tesouro",
                proxima: "finalTesouro"
            },
            {
                texto: "Compartilhar com alguém",
                proxima: "finalAliado"
            }
        ]
    },

    rio: {
        texto: "Você encontrou uma vila escondida! O que deseja fazer?",
        alternativas: [
            {
                texto: "Explorar a vila",
                proxima: "finalConhecimento"
            },
            {
                texto: "Ajudar os moradores",
                proxima: "finalHeroi"
            }
        ]
    },

    finalTesouro: {
        texto: "Você ficou com o tesouro e terminou sua aventura!",
        alternativas: []
    },

    finalAliado: {
        texto: "Você compartilhou o tesouro e ganhou um grande amigo!",
        alternativas: []
    },

    finalConhecimento: {
        texto: "Você descobriu os segredos da vila!",
        alternativas: []
    },

    finalHeroi: {
        texto: "Você ajudou os moradores e se tornou um herói!",
        alternativas: []
    }
};

import { perguntas } from "./perguntas.js";

let etapaAtual = "inicio";

function mostrarPergunta() {
    const pergunta = perguntas[etapaAtual];

    document.getElementById("pergunta").textContent =
        pergunta.texto;

    const alternativas =
        document.getElementById("alternativas");

    alternativas.innerHTML = "";

    pergunta.alternativas.forEach((alternativa) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa.texto;

        botao.addEventListener("click", () => {
            etapaAtual = alternativa.proxima;
            mostrarPergunta();
        });

        alternativas.appendChild(botao);
    });
}

mostrarPergunta();

import { perguntas } from "./perguntas.js";

const botaoEntrar = document.getElementById("entrar");

botaoEntrar.addEventListener("click", () => {

    document.getElementById("telaInicial").style.display = "none";

    document.getElementById("jogo").style.display = "block";

    mostrarPergunta();
});

let etapaAtual = "inicio";

function mostrarPergunta() {
    const pergunta = perguntas[etapaAtual];

    document.getElementById("pergunta").textContent =
        pergunta.texto;

    const alternativas = document.getElementById("alternativas");

    alternativas.innerHTML = "";

    pergunta.alternativas.forEach((alternativa) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa.texto;

        botao.addEventListener("click", () => {
            etapaAtual = alternativa.proxima;
            mostrarPergunta();
        });

        alternativas.appendChild(botao);
    });
}

document.getElementById("jogarNovamente")
    .addEventListener("click", reiniciarJogo);

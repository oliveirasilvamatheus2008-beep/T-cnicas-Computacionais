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

document.getElementById("jogarNovamente")
    .addEventListener("click", reiniciarJogo);

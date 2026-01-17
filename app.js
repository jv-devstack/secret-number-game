let listaNumerosSorteados = [];
let limiteNumeros = 10;
let secretNumber = gerarNumeroAleatorio();
let tentativa = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function exibirMensagemInicial() {
    exibirTextoNaTela("h1", "Secret Number Game");
    exibirTextoNaTela("p", "Escolha um número entre 1 e 10");
}

exibirMensagemInicial()

function verificarChute() {
    let chute = document.querySelector("input").value;
    
    if(chute == secretNumber) {
        exibirTextoNaTela("h1", "Você acertou");
        let palavraTentativa = tentativa > 1? "tentativas" : "tentativa";
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativa} ${palavraTentativa}!`;
        exibirTextoNaTela("p", mensagemTentativa);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
         if(chute > secretNumber) {
            exibirTextoNaTela("p", "O número é menor!");
         } else {
            exibirTextoNaTela("p", "O número é maior!");
         }
         tentativa++;
         // tentativa + 1
         limparCampo()
    }
}

function gerarNumeroAleatorio() {
   let numeroEscolhido = parseInt(Math.random() * limiteNumeros + 1);
   let quantidadeElementosLista = listaNumerosSorteados.length;

    if (quantidadeElementosLista == limiteNumeros) {
        listaNumerosSorteados = [];
    }
   if (listaNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio()
   } else {
    listaNumerosSorteados.push(numeroEscolhido);
    return numeroEscolhido;
   }
}

function limparCampo() {
    chute = document.querySelector("input");
    chute.value = "";
}

function reiniciarJogo() {
    secretNumber = gerarNumeroAleatorio();
    limparCampo();
    tentativa = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}
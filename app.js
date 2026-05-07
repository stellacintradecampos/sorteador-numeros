
function sortear() {
    let quantosNumeros = parseInt(document.getElementById("quantidade").value);
    let menorNumero = parseInt(document.getElementById("de").value);
    let maiorNumero = parseInt(document.getElementById("ate").value);

    let numerosSorteados = [];

let quantidadeDisponivel = maiorNumero - menorNumero + 1;

if (quantosNumeros > quantidadeDisponivel) {
    alert("A quantidade de números sorteados ultrapassa as possibilidades");
    return;
}

while (numerosSorteados.length < quantosNumeros) {

    let sorteio = Math.floor(Math.random() * (maiorNumero - menorNumero + 1)) + menorNumero;
     if (!numerosSorteados.includes(sorteio)) {
    numerosSorteados.push(sorteio);
    
}
    
    console.log(numerosSorteados)
    }

   let resultado = document.getElementById("resultado");
   resultado.innerHTML = ` <label class="texto__paragrafo">Números sorteados: ${numerosSorteados} </label> `


 mudarStatusBotao(true) ; 
}

function mudarStatusBotao(ativar) {
        let botao = document.getElementById("btn-reiniciar");

   if (ativar) {
        botao.classList.remove("container__botao-desabilitado");
        botao.classList.add("container__botao");
    } else {
        botao.classList.remove("container__botao");
        botao.classList.add("container__botao-desabilitado");
    }
}


function limparCampo() {
    document.getElementById("quantidade").value = '';
    document.getElementById("de").value = '';
    document.getElementById("ate").value = '';
}
    function reiniciar() {
    limparCampo();
    resultado = document.getElementById("resultado");
   resultado.innerHTML = ` <label class="texto__paragrafo">Números sorteados: nenhum até agora </label> `
    mudarStatusBotao(false) ;  
}
    

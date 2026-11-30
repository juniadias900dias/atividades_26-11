const caixa = document.querySelector("#caixa");
const btnAzul = document.querySelector("#azul");
const btnVerde = document.querySelector("#verde");
const btnVermelho = document.querySelector("#vermelho");
const btnRestaurar = document.querySelector("#restaurar");
const statusTexto = document.querySelector("#status");

function selecionarAzul() {
  caixa.style.backgroundColor = "blue";
  statusTexto.textContent = "Cor selecionada: Azul";
}

function selecionarVerde() {
  caixa.style.backgroundColor = "green";
  statusTexto.textContent = "Cor selecionada: Verde";
}

function selecionarVermelho() {
  caixa.style.backgroundColor = "red";
  statusTexto.textContent = "Cor selecionada: Vermelho";
}

function restaurarCor() {
  caixa.style.backgroundColor = "gray";
  statusTexto.textContent = "Nenhuma cor selecionada";
}

btnAzul.addEventListener("click", selecionarAzul);
btnVerde.addEventListener("click", selecionarVerde);
btnVermelho.addEventListener("click", selecionarVermelho);
btnRestaurar.addEventListener("click", restaurarCor);
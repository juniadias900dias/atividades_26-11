const numero = document.querySelector("#numero");
const btnAdicionar = document.querySelector("#adicionar");
const btnZerar = document.querySelector("#zerar");

let contador = 0;

function adicionarClique() {
  contador++;
  numero.textContent = contador;
}

function zerarContador() {
  contador = 0;
  numero.textContent = contador;
}

btnAdicionar.addEventListener("click", adicionarClique);
btnZerar.addEventListener("click", zerarContador);
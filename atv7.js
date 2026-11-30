const statusMaquina = document.querySelector("#status");
const indicador = document.querySelector("#indicador");
const btnLigar = document.querySelector("#ligar");
const btnDesligar = document.querySelector("#desligar");
const btnAlternar = document.querySelector("#alternar");

let ligada = false;

function ligarMaquina() {
  indicador.style.backgroundColor = "green";
  statusMaquina.textContent = "MÁQUINA LIGADA";
  ligada = true;
}

function desligarMaquina() {
  indicador.style.backgroundColor = "red";
  statusMaquina.textContent = "MÁQUINA DESLIGADA";
  ligada = false;
}

function alternarMaquina() {
  if (ligada === false) {
    ligarMaquina();
  } else {
    desligarMaquina();
  }
}

btnLigar.addEventListener("click", ligarMaquina);
btnDesligar.addEventListener("click", desligarMaquina);
btnAlternar.addEventListener("click", alternarMaquina);
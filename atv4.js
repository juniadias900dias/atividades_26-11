const mensagem = document.querySelector("#mensagem");
const btnAlternar = document.querySelector("#alternar");

let visivel = true;

function alternarMensagem() {
  if (visivel === true) {
    mensagem.style.display = "none";
    btnAlternar.textContent = "Mostrar";
    visivel = false;
  } else {
    mensagem.style.display = "block";
    btnAlternar.textContent = "Esconder";
    visivel = true;
  }
}

btnAlternar.addEventListener("click", alternarMensagem);
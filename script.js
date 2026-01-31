function mostrarEscolha() {
  document.getElementById("escolha").classList.remove("oculto");
}

/* BOTÃO NÃO IMPOSSÍVEL */
const botaoNao = document.getElementById("nao");

function fugir() {
  const maxX = window.innerWidth - botaoNao.offsetWidth;
  const maxY = window.innerHeight - botaoNao.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  botaoNao.style.left = x + "px";
  botaoNao.style.top = y + "px";
}

botaoNao.addEventListener("mouseenter", fugir);
botaoNao.addEventListener("touchstart", (e) => {
  e.preventDefault();
  fugir();
});

/* SIM */
function aceitou() {
  document.getElementById("modal").classList.remove("oculto");
}

function fecharModal() {
  document.getElementById("modal").classList.add("oculto");
}
function jogar(escolhaUsuario) {
  const opcoes = ['pedra', 'papel', 'tesoura'];

  const escolhaComputador = opcoes[Math.floor(Math.random() * 3)];

  let resultado = "";

  if (escolhaUsuario === escolhaComputador) {
    resultado = "Empate! 😐";
  } else if (
    (escolhaUsuario === 'pedra' && escolhaComputador === 'tesoura') ||
    (escolhaUsuario === 'papel' && escolhaComputador === 'pedra') ||
    (escolhaUsuario === 'tesoura' && escolhaComputador === 'papel')
  ) {
    resultado = `Você ganhou! 🎉 (${escolhaUsuario} vence ${escolhaComputador})`;
  } else {
    resultado = `Você perdeu! 😢 (${escolhaComputador} vence ${escolhaUsuario})`;
  }


const historico = document.getElementById("historico");

const item = document.createElement("li");
item.textContent = `Você: ${escolhaUsuario} | Computador: ${escolhaComputador} → ${resultado}`;


if (historico.children.length >= 10) {
  historico.removeChild(historico.firstChild);
}


historico.appendChild(item);
}

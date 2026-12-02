const alunos = [];

const inputNome = document.getElementById("nomeAluno");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnInverter = document.getElementById("btnInverter");
const btnRemoverUltimo = document.getElementById("btnRemoverUltimo");
const listaAlunos = document.getElementById("listaAlunos");
const feedback = document.getElementById("feedback");

function mostrarFeedback(texto, erro = false) {
  feedback.textContent = texto;
  feedback.style.color = erro ? "#dc2626" : "#16a34a";
  setTimeout(() => {
    feedback.textContent = "";
  }, 2500);
}

function atualizarLista() {
  listaAlunos.innerHTML = "";
  alunos.forEach((aluno, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${aluno}`;
    listaAlunos.appendChild(li);
  });
}

btnAdicionar.addEventListener("click", () => {
  const nome = inputNome.value.trim();
  if (!nome) {
    mostrarFeedback("Digite o nome de um aluno.", true);
    return;
  }
  alunos.push(nome);
  inputNome.value = "";
  atualizarLista();
  mostrarFeedback(`Aluno "${nome}" adicionado.`);
});

btnRemoverUltimo.addEventListener("click", () => {
  if (alunos.length === 0) {
    mostrarFeedback("A lista já está vazia.", true);
    return;
  }
  const removido = alunos.pop();
  atualizarLista();
  mostrarFeedback(`Aluno "${removido}" removido.`);
});

btnInverter.addEventListener("click", () => {
  if (alunos.length < 2) {
    mostrarFeedback("Adicione pelo menos dois alunos para inverter.", true);
    return;
  }
  alunos.reverse();
  atualizarLista();
  mostrarFeedback("Ordem da lista invertida.");
});

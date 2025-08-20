document.getElementById("form-agendamento").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;
  const servico = document.getElementById("servico").value;

  const agendamento = { nome, telefone, data, hora, servico };

  // Salva no localStorage
  let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
  agendamentos.push(agendamento);
  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));

  document.getElementById("mensagem").textContent = "Agendamento realizado com sucesso!";
  this.reset();

  mostrarAgendamentos();
});

function mostrarAgendamentos() {
  const lista = document.getElementById("lista-agendamentos");
  lista.innerHTML = "";

  const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

  agendamentos.slice(-5).reverse().forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.nome} - ${item.servico} em ${item.data} às ${item.hora}`;
    lista.appendChild(li);
  });
}

// Carrega ao iniciar
mostrarAgendamentos();

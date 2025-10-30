// Alternar modo escuro / claro
const modo = document.getElementById("modo");
const body = document.body;
let claro = false;

modo.addEventListener("click", () => {
  claro = !claro;
  body.classList.toggle("light", claro);
  modo.textContent = claro ? "☀️" : "🌙";
});

// Mensagem de envio do formulário
const form = document.getElementById("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  alert(`Obrigado pelo contato, ${nome}! 📨`);
  form.reset();
});

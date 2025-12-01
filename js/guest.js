// Pegar ID do evento via URL
const params = new URLSearchParams(window.location.search);
const eventId = params.get("id");

const events = JSON.parse(localStorage.getItem("events")) || [];
const event = events[eventId];



// Se não existir evento, bloqueia
if (!event) {
  document.body.innerHTML = "<h2>Evento não encontrado.</h2>";
}

// Preencher informações do evento
document.getElementById("event-name").innerText = event.nome;
document.getElementById("event-description").innerText = event.descricao;

const contribInfo = document.getElementById("event-contribution");

// SE tiver contribuição, mostra
if (event.contribui === "Sim" && event.contribuicaoDescricao) {
    contribInfo.style.display = "block";
    contribInfo.innerText = "Contribuição solicitada: " + event.contribuicaoDescricao;
}

// Se tiver contribuição → mostrar campo
if (event.contribui === "Sim") {
  document.getElementById("guest-contribution").style.display = "block";
}

// Garantir array de convidados
if (!event.convidados) {
  event.convidados = [];
}

// Formulário
document.getElementById("form-guest").addEventListener("submit", function(e) {
  e.preventDefault();

  const guestName = document.getElementById("guest-name").value;
  const guestContrib = document.getElementById("guest-contrib-text").value;

  const convidado = {
      nome: guestName,
      contribuicao: guestContrib
  };

  event.convidados.push(convidado);
  localStorage.setItem("events", JSON.stringify(events));

  alert("✅ Sua presença foi confirmada!");
  window.location.reload();
});

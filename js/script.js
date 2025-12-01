function formatarData(data) {
    if (!data) return "Data não definida";

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

function loadEvents() {
    return JSON.parse(localStorage.getItem("events")) || [];
}

function saveEvents(events) {
    localStorage.setItem("events", JSON.stringify(events));
}

function renderEvents() {
    const eventList = document.getElementById("event-list");
    eventList.innerHTML = "";

    const events = loadEvents();

    events.forEach((ev, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        let contribuicaoHTML = "";

        if (ev.contribui === "Sim") {
            contribuicaoHTML = `
                <p><strong>Contribuição:</strong> ${ev.contribuicaoDescricao}</p>
            `;
        }
        
        const link = `${window.location.origin}${window.location.pathname.replace("index.html","")}guest.html?id=${index}`;

        card.innerHTML = `
            <h3>${ev.nome}</h3>

            <p><strong>Tipo:</strong> ${ev.tipo}</p>
            <p><strong>Data:</strong> ${formatarData(ev.data)}</p>
            <p><strong>Horário:</strong> ${ev.hora || "Não informado"}</p>
            <p><strong>Local:</strong> ${ev.local}</p>
            <p class="share-link">
                <strong>Link para convidados:</strong>
                <a class="event-link" href="${link}" target="_blank">Entrar no evento</a>
            </p>

            <!-- BOTÕES BONITOS -->
            <div style="margin-top: 10px;">
                <button class="btn-card show-guests-btn">Ver convidados</button>
                <button class="btn-card see-details-btn">Ver detalhes</button>
            </div>

            <!-- DETALHES (AGORA SÓ PELO BOTÃO) -->
            <div class="event-details" style="display:none; margin-top: 10px;">
                <p><strong>Descrição:</strong> ${ev.descricao || "Sem descrição"}</p>

                ${
                    ev.contribui === "Sim"
                    ? `<p><strong>Contribuição:</strong> ${ev.contribuicaoDescricao}</p>`
                    : `<p><strong>Contribuição:</strong> Nenhuma</p>`
                }
            </div>

            <!-- LISTA DE CONVIDADOS -->
            <div class="guests-list" style="display:none; margin-top: 10px;">
                ${
                    ev.convidados && ev.convidados.length > 0 
                    ? ev.convidados.map((g, i) => `
                        <div class="guest-card">
                            <div>
                                <div class="guest-name">👤 ${g.nome}</div>
                                ${g.contribuicao ? `<div class="guest-contribution">Contribuição: ${g.contribuicao}</div>` : ""}
                            </div>

                            <button 
                                class="remove-guest" 
                                data-event="${index}" 
                                data-guest="${i}"
                            >
                                Remover
                            </button>
                        </div>
                    `).join("")
                    : "<p>Nenhum convidado confirmado.</p>"
                }
            </div>

            <!-- EXCLUIR -->
            <div class="actions">
                <button class="btn-action btn-delete" data-id="${index}">Excluir</button>
            </div>
        `;


        // Botão: Mostrar/ocultar convidados
        card.querySelector(".show-guests-btn").addEventListener("click", (e) => {
            e.stopPropagation(); // impede de abrir o card junto
            const list = card.querySelector(".guests-list");
            list.style.display = list.style.display === "none" ? "block" : "none";
        });

        // BOTÃO: Mostrar / ocultar detalhes
        card.querySelector(".see-details-btn").addEventListener("click", (e) => {
            e.stopPropagation();

            const details = card.querySelector(".event-details");
            const btn = e.target;

            if (details.style.display === "none" || details.style.display === "") {
                details.style.display = "block";
                btn.textContent = "Ocultar detalhes";
            } else {
                details.style.display = "none";
                btn.textContent = "Ver detalhes";
            }
        });


        card.querySelector(".btn-delete").addEventListener("click", (e) => {
            e.stopPropagation();

            if (confirm("Tem certeza que deseja excluir este evento?")) {
                deleteEvent(index);
            }
        });

        eventList.appendChild(card);
    });
}

document.getElementById("ordenarPor").addEventListener("change", function() {

    let eventos = loadEvents();
    const criterio = this.value;

    if (criterio === "data") {
        eventos.sort((a, b) => new Date(a.data) - new Date(b.data));
    }

    if (criterio === "nome") {
        eventos.sort((a, b) => a.nome.localeCompare(b.nome));
    }

    if (criterio === "tipo") {
        eventos.sort((a, b) => a.tipo.localeCompare(b.tipo));
    }

    saveEvents(eventos);
    renderEvents();
});

document.getElementById("btnFiltrar").addEventListener("click", () => {

    const campo = document.getElementById("campoFiltro").value;
    const valor = document.getElementById("valorFiltro").value.toLowerCase();

    let eventos = loadEvents();

    if (campo && valor) {
        eventos = eventos.filter(ev =>
            ev[campo].toLowerCase().includes(valor)
        );
    }

    const eventList = document.getElementById("event-list");
    eventList.innerHTML = "";

    eventos.forEach((ev, index) => {

        const card = document.createElement("div");
        card.classList.add("event-card");

        card.innerHTML = `
            <h3>${ev.nome}</h3>
            <p><strong>Tipo:</strong> ${ev.tipo}</p>
            <p><strong>Data:</strong> ${ev.data}</p>
            <p><strong>Local:</strong> ${ev.local}</p>
        `;

        eventList.appendChild(card);
    });

});


function deleteEvent(id) {
    const events = loadEvents();
    events.splice(id, 1);
    saveEvents(events);
    renderEvents();
}

document.addEventListener("click", function(e) {

    if (e.target.classList.contains("remove-guest")) {

        const eventIndex = e.target.dataset.event;
        const guestIndex = e.target.dataset.guest;

        const events = loadEvents();

        events[eventIndex].convidados.splice(guestIndex, 1);

        saveEvents(events);
        renderEvents();
    }

});

renderEvents();

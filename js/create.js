const selectContribuicao = document.getElementById("contribuicao");
const campoExtra = document.getElementById("campo-contribuicao");
const urlParams = new URLSearchParams(window.location.search);
const editIndex = urlParams.get("edit");

// Mostrar ou ocultar campo de contribuição
selectContribuicao.addEventListener("change", () => {
    
    // ========= MODO EDITAR =========
    if (editIndex !== null) {
        const eventos = JSON.parse(localStorage.getItem("events")) || [];
        const evento = eventos[editIndex];

        if (evento) {
            document.getElementById("nome").value = evento.nome;
            document.getElementById("tipo").value = evento.tipo;
            document.getElementById("data").value = evento.data;
            document.getElementById("local").value = evento.local;
            document.getElementById("descricao").value = evento.descricao;
            document.getElementById("contribuicao").value = evento.contribui;

            if (evento.contribui === "Sim") {
                campoExtra.style.display = "block";
                document.getElementById("descricaoContribuicao").value = evento.contribuicaoDescricao;
            }

            document.querySelector("h2").innerText = "Editar Evento";
            document.querySelector("button[type='submit']").innerText = "Salvar Alterações";
        }
    }


    if (selectContribuicao.value === "Sim") {
        campoExtra.style.display = "block";
    } else {
        campoExtra.style.display = "none";
        document.getElementById("descricaoContribuicao").value = "";
    }
});

document.getElementById("form-evento").addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const tipo = document.getElementById("tipo").value;
    const data = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;
    const local = document.getElementById("local").value;
    const contribui = document.getElementById("contribuicao").value;
    const descContrib = document.getElementById("descricaoContribuicao").value;
    const descricao = document.getElementById("descricao").value;

    const novoEvento = {
        nome,
        tipo,
        data,
        hora,
        local,
        contribui,
        contribuicaoDescricao: descContrib,
        descricao
    };

    const eventos = JSON.parse(localStorage.getItem("events")) || [];

    if (editIndex !== null) {
        // EDITAR EVENTO EXISTENTE (mantém convidados)
        eventos[editIndex] = {
            ...eventos[editIndex],
            ...novoEvento
        };
    } else {
        // CRIAR EVENTO
        novoEvento.convidados = [];
        eventos.push(novoEvento);
    }


    localStorage.setItem("events", JSON.stringify(eventos));

    alert("✅ Evento criado com sucesso!");

    window.location.href = "index.html";
});


// BATTLE-ARENA
// Interações iniciais da plataforma

document.addEventListener("DOMContentLoaded", function () {

    // Criar janela de acesso
    const modal = document.createElement("dialog");
    modal.className = "modal-arena";

    document.body.appendChild(modal);

    function abrirModal(tipo) {

        let conteudo = "";

        if (tipo === "entrar") {
            conteudo = `
                <h2>ENTRAR NA ARENA</h2>
                <p>Acesse sua conta de jogador.</p>

                <form id="form-acesso">
                    <input type="email" placeholder="E-mail" required>
                    <input type="password" placeholder="Senha" required>
                    <button type="submit">ENTRAR</button>
                </form>
            `;
        }

        if (tipo === "cadastro") {
            conteudo = `
                <h2>CRIAR CONTA</h2>
                <p>Prepare-se para entrar na competição.</p>

                <form id="form-acesso">
                    <input type="text" placeholder="Nome de jogador" required>
                    <input type="email" placeholder="E-mail" required>
                    <input type="password" placeholder="Criar senha" required>
                    <button type="submit">CRIAR CONTA</button>
                </form>
            `;
        }

        if (tipo === "solo") {
            conteudo = `
                <h2>CAMPEONATO SOLO</h2>
                <p>100 jogadores.</p>
                <p>Uma competição individual.</p>
                <p>Formato e regras em desenvolvimento.</p>
            `;
        }

        if (tipo === "squad") {
            conteudo = `
                <h2>CAMPEONATO SQUAD</h2>
                <p>25 equipes.</p>
                <p>4 jogadores por equipe.</p>
                <p>Formato e regras em desenvolvimento.</p>
            `;
        }

        modal.innerHTML = `
            <button class="fechar-modal" type="button">✕</button>
            ${conteudo}
            <p class="aviso-modal">
                Protótipo em desenvolvimento.
            </p>
            <p class="aviso-seguranca">
                Não informe senhas reais. O sistema de contas
                ainda não está conectado.
            </p>
        `;

        modal.showModal();

        modal.querySelector(".fechar-modal")
            .addEventListener("click", fecharModal);

        const formulario = modal.querySelector("#form-acesso");

        if (formulario) {
            formulario.addEventListener("submit", function(evento) {
                evento.preventDefault();

                alert(
                    "Tela demonstrativa!\n\n" +
                    "O cadastro e o login serão ativados " +
                    "quando conectarmos o sistema de contas."
                );
            });
        }
    }

    function fecharModal() {
        modal.close();
    }

    // Botão ENTRAR
    document.querySelector(".entrar")
        .addEventListener("click", function() {
            abrirModal("entrar");
        });

    // Botão CRIAR CONTA
    document.querySelector(".criar-conta")
        .addEventListener("click", function() {
            abrirModal("cadastro");
        });

    // Campeonatos
    document.querySelectorAll(".modo").forEach(function(modo) {

        modo.querySelector("button").addEventListener("click", function() {

            const nome = modo.querySelector("h3")
                .textContent.trim().toUpperCase();

            if (nome === "SOLO") {
                abrirModal("solo");
            }

            if (nome === "SQUAD") {
                abrirModal("squad");
            }

        });

    });

    // Fechar clicando fora da janela
    modal.addEventListener("click", function(evento) {
        if (evento.target === modal) {
            fecharModal();
        }
    });

});

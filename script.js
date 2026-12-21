
// BATTLE ARENA
// Primeiras interações da plataforma

document.addEventListener("DOMContentLoaded", function () {

    const botoes = document.querySelectorAll(".modo button");

    botoes.forEach(function (botao) {

        botao.addEventListener("click", function () {

            const modo = botao.closest(".modo");
            const nome = modo.querySelector("h3").textContent;

            if (nome === "SOLO") {

                alert(
                    "BATTLE ARENA - SOLO\n\n" +
                    "Inscrição: R$ 10,00\n" +
                    "Jogadores: 100\n" +
                    "Premiação: Top 5\n\n" +
                    "Sistema de inscrições em desenvolvimento."
                );

            } else if (nome === "SQUAD") {

                alert(
                    "BATTLE ARENA - SQUAD\n\n" +
                    "Inscrição: R$ 10,00 por jogador\n" +
                    "Equipes: 25\n" +
                    "Jogadores por equipe: 4\n" +
                    "Premiação: Top 5 equipes\n\n" +
                    "Sistema de inscrições em desenvolvimento."
                );

            }

        });

    });

});

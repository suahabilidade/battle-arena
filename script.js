
// ======================================
// BATTLE-ARENA | SISTEMA DE CONTAS
// ======================================

// CONEXÃO COM SUPABASE
const SUPABASE_URL = "https://fosldyugmietdogaypyx.supabase.co";

const SUPABASE_KEY = "sb_publishable_5gkxiwcADGOIKDSKrGcRpw_lUJnhqqP";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ELEMENTOS DA PLATAFORMA
document.addEventListener("DOMContentLoaded", async function () {

    const modal = document.createElement("dialog");
    modal.className = "modal-arena";
    document.body.appendChild(modal);

    // MOSTRAR MENSAGENS
    function mensagem(texto, erro = false) {
        let aviso = modal.querySelector(".mensagem-arena");

        if (!aviso) {
            aviso = document.createElement("p");
            aviso.className = "mensagem-arena";
            modal.appendChild(aviso);
        }

        aviso.textContent = texto;
        aviso.style.color = erro ? "#ff5555" : "#FF6A00";
    }

    // FECHAR JANELA
    function fecharModal() {
        modal.close();
    }

    // ABRIR JANELAS
    async function abrirModal(tipo) {

        let conteudo = "";

        if (tipo === "entrar") {
            conteudo = `
                <h2>ENTRAR NA ARENA</h2>
                <p>Acesse sua conta de jogador.</p>

                <form id="form-login">

                    <input
                        type="email"
                        id="email"
                        placeholder="E-mail"
                        autocomplete="email"
                        required
                    >

                    <input
                        type="password"
                        id="senha"
                        placeholder="Senha"
                        autocomplete="current-password"
                        required
                    >

                    <button type="submit">ENTRAR</button>

                </form>
            `;
        }

        if (tipo === "cadastro") {
            conteudo = `
                <h2>CRIAR CONTA</h2>
                <p>Prepare-se para entrar na competição.</p>

                <form id="form-cadastro">

                    <input
                        type="text"
                        id="nickname"
                        placeholder="Nome de jogador"
                        minlength="3"
                        maxlength="20"
                        required
                    >

                    <input
                        type="email"
                        id="email"
                        placeholder="E-mail"
                        autocomplete="email"
                        required
                    >

                    <input
                        type="password"
                        id="senha"
                        placeholder="Criar senha (mínimo 6 caracteres)"
                        minlength="6"
                        autocomplete="new-password"
                        required
                    >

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
if (tipo === "perfil") {
    conteudo = `
        <h2>PERFIL DO JOGADOR</h2>

        <p>Bem-vindo à sua área de jogador.</p>

        <div class="perfil-info">

            <p>JOGADOR:</p>
            <strong id="perfil-nickname">Carregando...</strong>

            <p>ID DO JOGADOR:</p>
            <strong id="perfil-id">Carregando...</strong>

            <p>DATA DE CADASTRO:</p>
            <strong id="perfil-data">Carregando...</strong>

        </div>
    `;
}
        modal.innerHTML = `
            <button class="fechar-modal" type="button">✕</button>

            ${conteudo}

            <p class="mensagem-arena"></p>

            <p class="aviso-modal">
                BATTLE-ARENA • COMPETIÇÃO E HABILIDADE
            </p>
        `;

        modal.showModal();
        // CARREGAR DADOS DO PERFIL
if (tipo === "perfil") {

    const { data: resultado } =
        await supabaseClient.auth.getUser();

    const usuario = resultado.user;

    if (usuario) {

        document.getElementById("perfil-id").textContent =
            usuario.id;

        const { data: perfil, error } =
            await supabaseClient
                .from("players")
                .select("nickname, created_at")
                .eq("user_id", usuario.id)
                .maybeSingle();

        if (error) {
            document.getElementById("perfil-nickname")
                .textContent = "Erro ao carregar";
            return;
        }

        document.getElementById("perfil-nickname")
            .textContent = perfil?.nickname || "Não encontrado";

        document.getElementById("perfil-data")
            .textContent = perfil?.created_at
                ? new Date(perfil.created_at).toLocaleDateString("pt-BR")
                : "Não disponível";
    }
}

        modal.querySelector(".fechar-modal")
            .addEventListener("click", fecharModal);

        // FORMULÁRIO DE CADASTRO
        const formularioCadastro =
            modal.querySelector("#form-cadastro");

        if (formularioCadastro) {
            formularioCadastro.addEventListener(
                "submit",
                async function (evento) {

                    evento.preventDefault();

                    const botao = formularioCadastro.querySelector("button");
                    botao.disabled = true;
                    botao.textContent = "CRIANDO CONTA...";

                    const nickname = document
                        .getElementById("nickname")
                        .value.trim();

                    const email = document
                        .getElementById("email")
                        .value.trim();

                    const senha = document
                        .getElementById("senha")
                        .value;

                    if (nickname.length < 3 || nickname.length > 20) {
                        mensagem(
                            "O apelido precisa ter entre 3 e 20 caracteres.",
                            true
                        );

                        botao.disabled = false;
                        botao.textContent = "CRIAR CONTA";
                        return;
                    }

                    if (senha.length < 6) {
                        mensagem(
                            "A senha precisa ter pelo menos 6 caracteres.",
                            true
                        );

                        botao.disabled = false;
                        botao.textContent = "CRIAR CONTA";
                        return;
                    }

                    const { data, error } =
                        await supabaseClient.auth.signUp({

                            email: email,
                            password: senha,

                            options: {
                                data: {
                                    nickname: nickname
                                }
                            }

                        });

                    if (error) {

                        mensagem(
                            "Erro no cadastro: " + error.message,
                            true
                        );

                    } else if (data.session) {

                        mensagem(
                            "Conta criada! Bem-vindo à BATTLE-ARENA."
                        );

                        setTimeout(fecharModal, 2000);

                        atualizarAcesso();

                    } else {

                        mensagem(
                            "Cadastro iniciado! Verifique seu e-mail para confirmar a conta."
                        );

                    }

                    botao.disabled = false;
                    botao.textContent = "CRIAR CONTA";

                }
            );
        }

        // FORMULÁRIO DE LOGIN
        const formularioLogin =
            modal.querySelector("#form-login");

        if (formularioLogin) {

            formularioLogin.addEventListener(
                "submit",
                async function (evento) {

                    evento.preventDefault();

                    const botao = formularioLogin.querySelector("button");
                    botao.disabled = true;
                    botao.textContent = "ENTRANDO...";

                    const email = document
                        .getElementById("email")
                        .value.trim();

                    const senha = document
                        .getElementById("senha")
                        .value;

                    const { data, error } =
                        await supabaseClient.auth.signInWithPassword({

                            email: email,
                            password: senha

                        });

                    if (error) {

                        mensagem(
                            "Não foi possível entrar: " + error.message,
                            true
                        );

                    } else {

                        mensagem(
                            "Bem-vindo de volta à arena!"
                        );

                        atualizarAcesso();

                        setTimeout(fecharModal, 1500);

                    }

                    botao.disabled = false;
                    botao.textContent = "ENTRAR";

                }
            );
        }
    }

    // ATUALIZAR BOTÕES DE ACESSO
    async function atualizarAcesso() {

        const { data } =
            await supabaseClient.auth.getSession();

        const sessao = data.session;

        const areaAcesso = document.querySelector(".acesso");

        if (!areaAcesso) return;

        if (sessao) {

            areaAcesso.innerHTML = `
                <button class="minha-conta">
                    MINHA CONTA
                </button>

                <button class="sair-conta criar-conta">
                    SAIR
                </button>
            `;

            areaAcesso.querySelector(".minha-conta")
                .addEventListener("click", async function () {

                    const { data: perfil } =
                        await supabaseClient
                            .from("players")
                            .select("nickname")
                            .eq("user_id", sessao.user.id)
                            .maybeSingle();

                    alert(
                        "BATTLE-ARENA\n\nJogador: " +
                        (perfil?.nickname || "Perfil em preparação")
                    );

                });

            areaAcesso.querySelector(".sair-conta")
                .addEventListener("click", async function () {

                    const { error } =
                        await supabaseClient.auth.signOut();

                    if (error) {
                        alert("Erro ao sair: " + error.message);
                        return;
                    }

                    atualizarAcesso();

                });

        } else {

            areaAcesso.innerHTML = `
                <button class="entrar">ENTRAR</button>
                <button class="criar-conta">CRIAR CONTA</button>
            `;

            areaAcesso.querySelector(".entrar")
                .addEventListener("click", function () {
                    abrirModal("entrar");
                });

            areaAcesso.querySelector(".criar-conta")
                .addEventListener("click", function () {
                    abrirModal("cadastro");
                });

        }
    }

    // BOTÕES INICIAIS
    document.querySelector(".entrar")
        ?.addEventListener("click", function () {
            abrirModal("entrar");
        });

    document.querySelector(".criar-conta")
        ?.addEventListener("click", function () {
            abrirModal("cadastro");
        });

    // CAMPEONATOS
    document.querySelectorAll(".modo").forEach(function (modo) {

        modo.querySelector("button")
            .addEventListener("click", function () {

                const nome = modo.querySelector("h3")
                    .textContent.trim().toLowerCase();

                if (nome === "solo") {
                    abrirModal("solo");
                }

                if (nome === "squad") {
                    abrirModal("squad");
                }

            });

    });

    // FECHAR CLICANDO FORA
    modal.addEventListener("click", function (evento) {

        if (evento.target === modal) {
            fecharModal();
        }

    });

    // VERIFICAR SESSÃO AO ABRIR O SITE
    await atualizarAcesso();

    supabaseClient.auth.onAuthStateChange(
        function () {
            atualizarAcesso();
        }
    );

});

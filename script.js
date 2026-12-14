// ==========================================================================
// CONFIGURAÇÃO PRINCIPAL — L'ENZZE EFFECTIVE COSMETICS
// ==========================================================================

const TELEFONE_WHATSAPP = "5599999999999"; // 55 + DDD + Número

const ICONE_WHATSAPP = `
    <svg class="wpp-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.07c-.24.68-1.4 1.3-1.92 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.24.6.82 2.01.89 2.16.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z"/>
    </svg>
`;

// ==========================================================================
// CATÁLOGO DE PRODUTOS (Basta adicionar novos objetos aqui conforme crescer)
// Categorias suportadas: "tratamento", "alinhamento", "descolorante", "finalizadores"
// ==========================================================================
const PRODUTOS = [
    {
        id: 1,
        nome: "Nome do Produto 01",
        categoria: "alinhamento",
        labelCategoria: "Alinhamento",
        volume: "1000ml • Linha Profissional",
        descricao: "Breve descrição dos benefícios principais do produto, ativos e indicação de uso no salão.",
        imagem: "https://placehold.co/400x400/E6F2EC/0D7347?text=Foto+Produto+1"
    },
    {
        id: 2,
        nome: "Nome do Produto 02",
        categoria: "tratamento",
        labelCategoria: "Tratamento",
        volume: "500g • Máscara Capilar",
        descricao: "Breve descrição dos benefícios principais do produto, ativos e indicação de uso no salão.",
        imagem: "https://placehold.co/400x400/E6F2EC/0D7347?text=Foto+Produto+2"
    },
    {
        id: 3,
        nome: "Nome do Descolorante 03",
        categoria: "descolorante",
        labelCategoria: "Descolorante",
        volume: "500g • Uso Profissional",
        descricao: "Clareamento uniforme e proteção da fibra capilar durante processos de descoloração no salão.",
        imagem: "https://placehold.co/400x400/E6F2EC/0D7347?text=Descolorante"
    },
    {
        id: 4,
        nome: "Nome do Produto 04",
        categoria: "finalizadores",
        labelCategoria: "Finalizadores",
        volume: "60ml • Óleo Reparador",
        descricao: "Breve descrição dos benefícios principais do produto, ativos e indicação de uso no salão.",
        imagem: "https://placehold.co/400x400/E6F2EC/0D7347?text=Foto+Produto+4"
    },
    {
        id: 5,
        nome: "Nome do Produto 05",
        categoria: "alinhamento",
        labelCategoria: "Alinhamento",
        volume: "1000g • Btox Capilar",
        descricao: "Breve descrição dos benefícios principais do produto, ativos e indicação de uso no salão.",
        imagem: "https://placehold.co/400x400/E6F2EC/0D7347?text=Foto+Produto+5"
    },
    {
        id: 6,
        nome: "Nome do Produto 06",
        categoria: "finalizadores",
        labelCategoria: "Finalizadores",
        volume: "250ml • Protetor Térmico",
        descricao: "Breve descrição dos benefícios principais do produto, ativos e indicação de uso no salão.",
        imagem: "https://placehold.co/400x400/E6F2EC/0D7347?text=Foto+Produto+6"
    }
];

// ==========================================================================
// ESTADO DA APLICAÇÃO
// ==========================================================================
let categoriaAtual = "todos";
let termoBusca = "";

// ==========================================================================
// WHATSAPP
// ==========================================================================
function abrirWhatsapp(mensagem) {
    const numeroLimpo = TELEFONE_WHATSAPP.replace(/\D/g, "");

    if (!numeroLimpo || numeroLimpo.length < 10) {
        alert("Configure o número de WhatsApp válido no arquivo script.js antes de testar.");
        return;
    }

    const url = `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank", "noopener,noreferrer");
}

function pedirProduto(nomeProduto) {
    const mensagem =
        `Olá! Sou profissional cabeleireiro(a) e tenho interesse no produto *${nomeProduto}* ` +
        `da *L'enzze Effective Cosmetics*. Poderia me passar valores e condições para salão?`;

    abrirWhatsapp(mensagem);
}

function falarComConsultor() {
    const mensagem =
        `Olá! Gostaria de falar com um consultor da *L'enzze Effective Cosmetics* ` +
        `sobre a linha profissional e atendimento para salão.`;

    abrirWhatsapp(mensagem);
}

// ==========================================================================
// RENDERIZAÇÃO DINÂMICA E FILTRAGEM
// ==========================================================================
function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function criarCardHtml(produto) {
    const nomeSeguroHtml = escaparHtml(produto.nome);
    const nomeSeguroJs = escaparHtml(produto.nome).replace(/'/g, "\\'");

    return `
        <article class="produto-card" data-categoria="${escaparHtml(produto.categoria)}">
            <div class="produto-img-box">
                <img src="${escaparHtml(produto.imagem)}" alt="${nomeSeguroHtml}" loading="lazy">
                <span class="tag-categoria">${escaparHtml(produto.labelCategoria)}</span>
            </div>
            <div class="produto-info">
                <h3>${nomeSeguroHtml}</h3>
                <span class="produto-volume">${escaparHtml(produto.volume)}</span>
                <p class="produto-desc">${escaparHtml(produto.descricao)}</p>
                <button type="button" class="btn-whatsapp" onclick="pedirProduto('${nomeSeguroJs}')">
                    ${ICONE_WHATSAPP}
                    <span>Solicitar no WhatsApp</span>
                </button>
            </div>
        </article>
    `;
}

function renderizarProdutos() {
    const container = document.getElementById("lista-produtos");
    if (!container) return;

    const buscaNormalizada = termoBusca.trim().toLowerCase();

    const filtrados = PRODUTOS.filter((produto) => {
        const bateCategoria =
            categoriaAtual === "todos" || produto.categoria === categoriaAtual;

        const textoPesquisavel =
            `${produto.nome} ${produto.volume} ${produto.descricao} ${produto.labelCategoria}`.toLowerCase();

        const bateBusca =
            !buscaNormalizada || textoPesquisavel.includes(buscaNormalizada);

        return bateCategoria && bateBusca;
    });

    if (filtrados.length === 0) {
        container.innerHTML = `
            <p style="grid-column: 1 / -1; text-align: center; color: var(--texto-secundario); padding: 32px 0;">
                Nenhum produto encontrado para esse filtro ou busca.
            </p>
        `;
        return;
    }

    container.innerHTML = filtrados.map(criarCardHtml).join("");
}

// ==========================================================================
// INICIALIZAÇÃO
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    renderizarProdutos();

    // Eventos dos botões de categoria
    const botoesFiltro = document.querySelectorAll(".filtro-btn");
    botoesFiltro.forEach((botao) => {
        botao.addEventListener("click", () => {
            categoriaAtual = botao.dataset.categoria;
            botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
            botao.classList.add("ativo");
            renderizarProdutos();
        });
    });

    // Evento da barra de busca
    const campoBusca = document.getElementById("campo-busca");
    if (campoBusca) {
        campoBusca.addEventListener("input", (evento) => {
            termoBusca = evento.target.value;
            renderizarProdutos();
        });
    }

    // Controle de áudio do vídeo de introdução
    const videoIntro = document.getElementById("video-intro");
    const btnSomVideo = document.getElementById("btn-som-video");

    if (videoIntro && btnSomVideo) {
        btnSomVideo.addEventListener("click", () => {
            videoIntro.muted = !videoIntro.muted;
            btnSomVideo.textContent = videoIntro.muted ? "🔇 Ativar som" : "🔊 Silenciar";
        });
    }

    // Ano automático no rodapé
    const footerCopy = document.querySelector(".footer-copy p");
    if (footerCopy) {
        const anoAtual = new Date().getFullYear();
        footerCopy.innerHTML = `&copy; ${anoAtual} L'enzze Effective Cosmetics. Todos os direitos reservados.`;
    }
});

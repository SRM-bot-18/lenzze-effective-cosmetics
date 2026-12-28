/* ==========================================================================
   CONFIGURAÇÃO PRINCIPAL — L'ENZZE EFFECTIVE COSMETICS
   ========================================================================== */
// Número oficial no formato DDI + DDD + número (apenas dígitos).
const TELEFONE_WHATSAPP = "559991624788";

const NOMES_CATEGORIAS = {
    tratamento: "Tratamento",
    alinhamento: "Alinhamento",
    descolorante: "Descolorante",
    finalizadores: "Finalizadores",
    matizadores: "Matizadores",
    coloracao: "Coloração",
    outros: "Outros"
};

/* ==========================================================================
   FALLBACK LOCAL (caso produtos.json não carregue fora de servidor HTTP)
   ========================================================================== */
const PRODUTOS_FALLBACK = [
    {
        id: 1,
        codigo: "PR005",
        nome: "Argila Terapia Capilar",
        categoria: "tratamento",
        volume: "Linha Profissional",
        descricao: "Tratamento capilar com argila para equilíbrio, restauração e revitalização dos fios.",
        imagem: "Img/lenzze02.jpg"
    }
];

/* ==========================================================================
   ELEMENTOS DO DOM E ESTADO DOS FILTROS
   ========================================================================== */
const listaProdutosEl = document.getElementById("lista-produtos");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const campoBuscaEl = document.getElementById("campo-busca");
const videoIntroEl = document.getElementById("video-intro");
const btnSomVideoEl = document.getElementById("btn-som-video");
const vitrineVideoBoxEl = document.querySelector(".vitrine-video-box");

let produtosCatalogo = [];
let categoriaAtiva = "todos";
let termoBusca = "";

/* ==========================================================================
   FUNÇÕES DE WHATSAPP
   ========================================================================== */
function abrirWhatsApp(mensagem) {
    const numeroLimpo = TELEFONE_WHATSAPP.replace(/\D/g, "");
    const textoCodificado = encodeURIComponent(mensagem);
    const url = `https://wa.me/${numeroLimpo}?text=${textoCodificado}`;
    window.open(url, "_blank", "noopener,noreferrer");
}

function falarComConsultor() {
    const mensagem = "Olá! Gostaria de falar com um consultor da L'enzze Effective Cosmetics sobre a linha profissional.";
    abrirWhatsApp(mensagem);
}

function solicitarProduto(nomeProduto, volume, codigo) {
    const trechoCodigo = codigo ? ` [Cód: ${codigo}]` : "";
    const trechoVolume = volume ? ` (${volume})` : "";
    const mensagem = `Olá! Vim pelo catálogo da L'enzze Effective Cosmetics e gostaria de mais informações e valores sobre: ${nomeProduto}${trechoVolume}${trechoCodigo}.`;
    abrirWhatsApp(mensagem);
}

/* ==========================================================================
   CONTROLE DE SOM E VISIBILIDADE DO VÍDEO
   ========================================================================== */
if (videoIntroEl && btnSomVideoEl) {
    btnSomVideoEl.addEventListener("click", () => {
        videoIntroEl.muted = !videoIntroEl.muted;

        if (videoIntroEl.muted) {
            btnSomVideoEl.textContent = "🔇 Ativar som";
        } else {
            btnSomVideoEl.textContent = "🔊 Som ligado";
            videoIntroEl.play().catch(() => {});
        }
    });
}

function atualizarVisibilidadeVideo(haBuscaOuFiltroAtivo) {
    if (!vitrineVideoBoxEl) return;

    if (haBuscaOuFiltroAtivo) {
        vitrineVideoBoxEl.classList.add("oculto-na-busca");
        if (videoIntroEl && !videoIntroEl.paused) {
            videoIntroEl.pause();
        }
    } else {
        vitrineVideoBoxEl.classList.remove("oculto-na-busca");
        if (videoIntroEl && videoIntroEl.paused) {
            videoIntroEl.play().catch(() => {});
        }
    }
}

/* ==========================================================================
   UTILITÁRIO PARA ESCAPAR HTML
   ========================================================================== */
function escaparHtml(texto) {
    return String(texto ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/* ==========================================================================
   RENDERIZAÇÃO E FILTRAGEM DOS PRODUTOS
   ========================================================================== */
function renderizarProdutos() {
    if (!listaProdutosEl) return;

    const buscaNormalizada = termoBusca.trim().toLowerCase();
    const haBuscaOuFiltroAtivo =
        categoriaAtiva !== "todos" || Boolean(buscaNormalizada);

    atualizarVisibilidadeVideo(haBuscaOuFiltroAtivo);

    const produtosFiltrados = produtosCatalogo.filter((produto) => {
        const correspondeCategoria =
            categoriaAtiva === "todos" || produto.categoria === categoriaAtiva;

        const textoProduto = `${produto.codigo || ""} ${produto.nome || ""} ${produto.descricao || ""} ${produto.volume || ""} ${NOMES_CATEGORIAS[produto.categoria] || ""}`.toLowerCase();
        const correspondeBusca =
            !buscaNormalizada || textoProduto.includes(buscaNormalizada);

        return correspondeCategoria && correspondeBusca;
    });

    if (produtosFiltrados.length === 0) {
        listaProdutosEl.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 36px 16px; color: #4A5A51;">
                Nenhum produto encontrado para o filtro ou termo pesquisado.
            </div>
        `;
        return;
    }

    listaProdutosEl.innerHTML = produtosFiltrados
        .map((produto) => {
            const rotuloCategoria = NOMES_CATEGORIAS[produto.categoria] || produto.categoria;
            const codigoTexto = produto.codigo ? `Cód: ${produto.codigo}` : "";
            const subtitulo = [produto.volume, codigoTexto].filter(Boolean).join(" • ");

            return `
                <article class="produto-card">
                    <div class="produto-img-box">
                        <img src="${escaparHtml(produto.imagem)}" alt="${escaparHtml(produto.nome)}" loading="lazy" onerror="this.onerror=null;this.src='Img/lenzze02.jpg';">
                        <span class="tag-categoria">${escaparHtml(rotuloCategoria)}</span>
                    </div>
                    <div class="produto-info">
                        <h3>${escaparHtml(produto.nome)}</h3>
                        <span class="produto-volume">${escaparHtml(subtitulo)}</span>
                        <p class="produto-desc">${escaparHtml(produto.descricao)}</p>
                        <button
                            type="button"
                            class="btn-whatsapp"
                            data-nome="${escaparHtml(produto.nome)}"
                            data-volume="${escaparHtml(produto.volume)}"
                            data-codigo="${escaparHtml(produto.codigo)}"
                        >
                            <span>Solicitar no WhatsApp</span>
                        </button>
                    </div>
                </article>
            `;
        })
        .join("");
}

/* ==========================================================================
   DELEGAÇÃO DE CLIQUE NOS BOTÕES DO WHATSAPP DOS CARDS
   ========================================================================== */
if (listaProdutosEl) {
    listaProdutosEl.addEventListener("click", (evento) => {
        const botao = evento.target.closest(".btn-whatsapp");
        if (!botao) return;

        const { nome, volume, codigo } = botao.dataset;
        solicitarProduto(nome || "", volume || "", codigo || "");
    });
}

/* ==========================================================================
   EVENTOS DE FILTRO E BUSCA
   ========================================================================== */
botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
        botao.classList.add("ativo");
        categoriaAtiva = botao.dataset.categoria || "todos";
        renderizarProdutos();
    });
});

if (campoBuscaEl) {
    campoBuscaEl.addEventListener("input", (evento) => {
        termoBusca = evento.target.value || "";
        renderizarProdutos();
    });
}

/* ==========================================================================
   CARREGAMENTO DO CATÁLOGO (produtos.json)
   ========================================================================== */
async function carregarCatalogo() {
    try {
        const resposta = await fetch("produtos.json", { cache: "no-store" });
        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        produtosCatalogo = Array.isArray(dados) && dados.length > 0 ? dados : PRODUTOS_FALLBACK;
    } catch (erro) {
        console.warn("Não foi possível carregar produtos.json, usando fallback:", erro);
        produtosCatalogo = PRODUTOS_FALLBACK;
    }

    renderizarProdutos();
}

carregarCatalogo();

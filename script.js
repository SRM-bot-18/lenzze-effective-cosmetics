/* ==========================================================================
   CONFIGURAÇÃO PRINCIPAL — L'ENZZE EFFECTIVE COSMETICS
   ========================================================================== */
// Número oficial no formato DDI + DDD + número (apenas dígitos).
const TELEFONE_WHATSAPP = "5599991624788";

const NOMES_CATEGORIAS = {
    tratamento: "Tratamento",
    alinhamento: "Alinhamento",
    descolorante: "Descolorante",
    finalizadores: "Finalizadores"
};

/* ==========================================================================
   CATÁLOGO DE PRODUTOS
   Coloque as fotos dos produtos dentro da pasta "Img/" (com "I" maiúsculo)
   e aponte o campo "imagem" para cada arquivo correspondente.
   ========================================================================== */
const PRODUTOS = [
    {
        id: 1,
        nome: "Máscara Reconstrutora Intensiva",
        categoria: "tratamento",
        volume: "1kg",
        descricao: "Reposição de massa e aminoácidos para fios danificados por processos químicos. Devolve resistência, maciez e brilho.",
        imagem: "Img/lenzze02.jpg"
    },
    {
        id: 2,
        nome: "Selagem Térmica Orgânica",
        categoria: "alinhamento",
        volume: "1L",
        descricao: "Alinhamento capilar de alta performance com redução de volume, controle de frizz e selagem prolongada da cutícula.",
        imagem: "Img/lenzze02.jpg"
    },
    {
        id: 3,
        nome: "Pó Descolorante Ultra Rápido",
        categoria: "descolorante",
        volume: "500g",
        descricao: "Abertura de tons uniforme e progressiva com tecnologia protetora para mechas, luzes e técnicas de clareamento.",
        imagem: "Img/lenzze02.jpg"
    },
    {
        id: 4,
        nome: "Óleo Reparador de Pontas",
        categoria: "finalizadores",
        volume: "60ml",
        descricao: "Finalizador leve de rápida absorção que sela pontas duplas, intensifica o brilho e protege contra agressões térmicas.",
        imagem: "Img/lenzze02.jpg"
    },
    {
        id: 5,
        nome: "Cronograma Hidratação Profunda",
        categoria: "tratamento",
        volume: "1kg",
        descricao: "Fórmula emoliente para reposição hídrica imediata, combatendo o ressecamento e deixando os fios soltos e sedosos.",
        imagem: "Img/lenzze02.jpg"
    },
    {
        id: 6,
        nome: "Fluido Protetor Térmico",
        categoria: "finalizadores",
        volume: "250ml",
        descricao: "Escudo térmico para escova e prancha que facilita o deslize, reduz o tempo de secagem e mantém o alinhamento.",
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

function solicitarProduto(nomeProduto, volume) {
    const mensagem = `Olá! Vim pelo catálogo da L'enzze Effective Cosmetics e gostaria de mais informações e valores sobre: ${nomeProduto} (${volume}).`;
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
   RENDERIZAÇÃO E FILTRAGEM DOS PRODUTOS
   ========================================================================== */
function renderizarProdutos() {
    if (!listaProdutosEl) return;

    const buscaNormalizada = termoBusca.trim().toLowerCase();
    const haBuscaOuFiltroAtivo =
        categoriaAtiva !== "todos" || Boolean(buscaNormalizada);

    atualizarVisibilidadeVideo(haBuscaOuFiltroAtivo);

    const produtosFiltrados = PRODUTOS.filter((produto) => {
        const correspondeCategoria =
            categoriaAtiva === "todos" || produto.categoria === categoriaAtiva;

        const textoProduto = `${produto.nome} ${produto.descricao} ${produto.volume} ${NOMES_CATEGORIAS[produto.categoria] || ""}`.toLowerCase();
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
            const nomeSeguro = produto.nome.replace(/'/g, "\\'");
            const volumeSeguro = produto.volume.replace(/'/g, "\\'");

            return `
                <article class="produto-card">
                    <div class="produto-img-box">
                        <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
                        <span class="tag-categoria">${rotuloCategoria}</span>
                    </div>
                    <div class="produto-info">
                        <h3>${produto.nome}</h3>
                        <span class="produto-volume">${produto.volume}</span>
                        <p class="produto-desc">${produto.descricao}</p>
                        <button type="button" class="btn-whatsapp" onclick="solicitarProduto('${nomeSeguro}', '${volumeSeguro}')">
                            <span>Solicitar no WhatsApp</span>
                        </button>
                    </div>
                </article>
            `;
        })
        .join("");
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

renderizarProdutos();

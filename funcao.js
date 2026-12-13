const NUMERO_WHATSAPP = "558398018453";
const CHAVE_CARRINHO = "diamond-imports-cart-v1";
let carrinho = [];
let categoriaSelecionada = "all";

const formatarPreco = centavos => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(centavos / 100);
const escaparHTML = valor => String(valor).replace(/[&<>"']/g, caractere => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[caractere]));
const normalizarBusca = valor => valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s-]+/g, "");

function abrirWhatsApp(mensagem) {
    window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

function cotarIphone(id, card) {
    const produto = PRODUTOS_IPHONE.find(item => item.id === id);
    if (!produto) return;
    const selecao = card?.querySelector(`[data-iphone-options="${id}"]`) || document.querySelector(`[data-iphone-options="${id}"]`);
    const capacidade = selecao?.querySelector("[name='capacity']")?.value;
    const condicao = selecao?.querySelector("[name='condition']")?.value;
    const cor = selecao?.querySelector("[name='color']")?.value;
    const aparelhoAtual = selecao?.querySelector("[name='current-device']")?.value.trim();
    const linhas = [`Olá! Vi o ${produto.name} no site da Diamond Imports.`, "Gostaria de consultar preço e disponibilidade."];
    if (capacidade) linhas.push(`Capacidade de interesse: ${capacidade}.`);
    if (condicao) linhas.push(`Condição de interesse: ${condicao}.`);
    if (cor) linhas.push(`Cor de interesse: ${cor}.`);
    if (aparelhoAtual) linhas.push(`Meu aparelho atual: ${aparelhoAtual}.`);
    abrirWhatsApp(linhas.join("\n"));
}

function lerCarrinho() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]");
        return Array.isArray(salvo) ? salvo.filter(linha => linha && typeof linha.productId === "string" && typeof linha.variantId === "string" && Number.isInteger(linha.quantity) && linha.quantity > 0 && linha.quantity <= 99) : [];
    } catch {
        return [];
    }
}

function salvarCarrinho() {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    } catch {
        mostrarAviso("Não foi possível salvar o carrinho neste navegador.");
    }
}

function produtoCarrinho(linha) {
    const produto = PRODUTOS_ACESSORIOS.find(item => item.id === linha.productId && item.published);
    if (!produto || !Number.isInteger(produto.priceCents) || produto.priceCents <= 0) return null;
    if (produto.variants?.length && !produto.variants.some(variant => variant.id === linha.variantId)) return null;
    if (!produto.variants?.length && linha.variantId !== "default") return null;
    return produto;
}

function atualizarContador() {
    const contador = document.querySelector("[data-cart-count]");
    if (contador) contador.textContent = String(carrinho.filter(produtoCarrinho).reduce((total, linha) => total + linha.quantity, 0));
}

function mostrarAviso(texto) {
    const aviso = document.querySelector("[data-toast]");
    if (!aviso) return;
    aviso.textContent = texto;
    aviso.hidden = false;
    clearTimeout(mostrarAviso.timer);
    mostrarAviso.timer = setTimeout(() => { aviso.hidden = true; }, 3200);
}

function criarCartao(produto, iphone = false) {
    const opcoes = (produto.variants || []).map(variant => `<option value="${escaparHTML(variant.id)}">${escaparHTML(variant.label)}</option>`).join("");
    const escolhasIphone = `<div class="product-options" data-iphone-options="${escaparHTML(produto.id)}">${produto.capacities?.length ? `<label>Capacidade de interesse<select name="capacity"><option value="">Qualquer capacidade</option>${produto.capacities.map(value => `<option>${escaparHTML(value)}</option>`).join("")}</select></label>` : ""}${produto.conditions?.length ? `<label>Condição de interesse<select name="condition"><option value="">Qualquer condição</option>${produto.conditions.map(value => `<option>${escaparHTML(value)}</option>`).join("")}</select></label>` : ""}${produto.colors?.length ? `<label>Cor de interesse<select name="color"><option value="">Qualquer cor</option>${produto.colors.map(value => `<option>${escaparHTML(value)}</option>`).join("")}</select></label>` : ""}<label>Aparelho atual (opcional; informado na consulta pelo WhatsApp)<input type="text" name="current-device" placeholder="Ex.: Samsung Galaxy S23" autocomplete="off"></label></div>`;
    const compatibilidade = produto.compatibilityRequired ? `<label class="compatibility-input">Informe o modelo; a equipe consulta a compatibilidade pelo WhatsApp<input type="text" data-compatibility="${escaparHTML(produto.id)}" placeholder="Ex.: iPhone 15" required></label>` : "";
    const variantes = produto.variants?.length ? `<label class="variant-select">${escaparHTML(produto.variantLabel || "Opção")}<select data-variant="${escaparHTML(produto.id)}">${opcoes}</select></label>` : "";
    const imagem = produto.image ? `<img src="${escaparHTML(produto.image)}" alt="${escaparHTML(produto.alt)}" loading="lazy" width="480" height="600">` : `<div class="image-placeholder" aria-label="Imagem não disponível">Diamond Imports</div>`;
    const acao = iphone
        ? `<button class="button button-dark" type="button" data-quote-iphone="${escaparHTML(produto.id)}">Perguntar o preço no WhatsApp</button>`
        : produto.published && Number.isInteger(produto.priceCents) && produto.priceCents > 0
            ? `<button class="button button-dark" type="button" data-add="${escaparHTML(produto.id)}">Adicionar ao carrinho</button>`
            : `<button class="button button-outline" type="button" data-consult="${escaparHTML(produto.id)}">${produto.compatibilityRequired ? "Consultar compatibilidade" : "Consultar no WhatsApp"}</button>`;
    const preco = Number.isInteger(produto.priceCents) && produto.priceCents > 0 ? `<p class="product-price">${formatarPreco(produto.priceCents)}${produto.unitLabel ? `<span class="price-unit"> / ${escaparHTML(produto.unitLabel)}</span>` : ""}</p>` : `<p class="product-price">Preço sob consulta</p>`;
    const categorias = (produto.categories || [produto.category]).join("|");
    const categoriaExibida = iphone ? "iPhone" : produto.category || "Acessórios";
    const seloPromocao = produto.promotion ? `<span class="promotion-badge">Promoção</span>` : "";
    return `<article class="product-card" data-product-card data-product-id="${escaparHTML(produto.id)}" data-categories="${escaparHTML(categorias)}" data-name="${escaparHTML(`${produto.name} ${produto.compatibility || ""}`.toLocaleLowerCase("pt-BR"))}">${seloPromocao}${imagem}<div class="product-info"><span class="eyebrow">${escaparHTML(categoriaExibida)}</span><h3>${escaparHTML(produto.name)}</h3><p>${escaparHTML(produto.description || "Consulte detalhes pelo WhatsApp.")}</p>${produto.compatibility ? `<p class="compatibility">${escaparHTML(produto.compatibility)}</p>` : ""}${iphone ? escolhasIphone : preco}${iphone ? "" : variantes}${compatibilidade}${acao}</div></article>`;
}

function renderizarProdutos() {
    const destaques = document.querySelector("[data-home-products]");
    if (destaques) destaques.innerHTML = PRODUTOS_ACESSORIOS.filter(item => item.published && !item.promotion && ["charging", "protection", "stands"].includes(item.categoryId)).slice(0, 4).map(item => criarCartao(item)).join("");
    const promocoes = document.querySelector("[data-promotion-products]");
    if (promocoes) promocoes.innerHTML = PRODUTOS_ACESSORIOS.filter(item => item.published && item.promotion).map(item => criarCartao(item)).join("");
    const catalogo = document.querySelector("[data-catalog-grid]");
    if (catalogo) catalogo.innerHTML = PRODUTOS_ACESSORIOS.filter(item => item.published).map(item => criarCartao(item)).join("");
    const iphones = document.querySelector("[data-iphone-grid]");
    if (iphones) iphones.innerHTML = PRODUTOS_IPHONE.map(item => criarCartao(item, true)).join("");
    const busca = document.querySelector("[data-search-grid]");
    if (busca) busca.innerHTML = [...PRODUTOS_ACESSORIOS.filter(item => item.published).map(item => criarCartao(item)), ...PRODUTOS_IPHONE.map(item => criarCartao(item, true))].join("");
}

function filtrarProdutos(query = "") {
    const buscaNormalizada = normalizarBusca(query);
    const resultadosBusca = document.querySelector("[data-search-grid]");
    if (resultadosBusca) resultadosBusca.hidden = !query;
    const destaques = document.querySelector("[data-home-products]");
    if (destaques) destaques.closest(".content-section").hidden = Boolean(query);
    const promocoes = document.querySelector("[data-promotion-products]");
    if (promocoes) promocoes.closest(".content-section").hidden = Boolean(query);
    document.querySelectorAll("[data-product-card]").forEach(card => {
        const correspondeBusca = !buscaNormalizada || normalizarBusca(card.dataset.name).includes(buscaNormalizada);
        const categorias = card.dataset.categories.split("|");
        const correspondeCategoria = categoriaSelecionada === "all" || categorias.includes(categoriaSelecionada);
        card.hidden = !correspondeBusca || !correspondeCategoria;
    });
    const gradeAtiva = resultadosBusca || document.querySelector("[data-catalog-grid]") || document.querySelector("[data-iphone-grid]");
    if (!gradeAtiva) return;
    let estadoVazio = gradeAtiva.parentElement.querySelector("[data-search-empty]");
    if (!estadoVazio) {
        estadoVazio = document.createElement("p");
        estadoVazio.className = "search-empty";
        estadoVazio.dataset.searchEmpty = "";
        estadoVazio.setAttribute("role", "status");
        gradeAtiva.before(estadoVazio);
    }
    const encontrados = [...gradeAtiva.querySelectorAll("[data-product-card]")].some(card => !card.hidden);
    estadoVazio.textContent = "Nenhum produto encontrado para esta busca.";
    estadoVazio.hidden = !query || encontrados;
    const quantidade = [...gradeAtiva.querySelectorAll("[data-product-card]")].filter(card => !card.hidden).length;
    document.querySelectorAll("[data-search-status]").forEach(status => {
        status.textContent = query ? `${quantidade} ${quantidade === 1 ? "resultado" : "resultados"}` : "";
        status.hidden = !query;
    });
}

function renderizarCarrinho() {
    const lista = document.querySelector("[data-cart-items]");
    if (!lista) return;
    const validas = carrinho.filter(produtoCarrinho);
    const subtotal = validas.reduce((total, linha) => total + produtoCarrinho(linha).priceCents * linha.quantity, 0);
    const invalidas = carrinho.filter(linha => !produtoCarrinho(linha));
    const linhasInvalidas = invalidas.map(linha => `<div class="cart-warning" role="status">Item ${escaparHTML(linha.productId)} precisa de atualização. <button class="icon-button" type="button" data-remove="${escaparHTML(linha.productId)}|${escaparHTML(linha.variantId)}">Remover</button></div>`).join("");
    lista.innerHTML = `${linhasInvalidas}${validas.length ? validas.map(linha => {
        const produto = produtoCarrinho(linha);
        const variante = produto.variants?.find(item => item.id === linha.variantId)?.label;
        return `<div class="cart-line"><div><strong>${escaparHTML(produto.name)}</strong>${variante ? `<span>${escaparHTML(variante)}</span>` : ""}<span>${formatarPreco(produto.priceCents)} cada</span></div><div class="quantity-control"><button type="button" data-quantity="${escaparHTML(linha.productId)}|${escaparHTML(linha.variantId)}|-1" aria-label="Diminuir quantidade">−</button><span>${linha.quantity}</span><button type="button" data-quantity="${escaparHTML(linha.productId)}|${escaparHTML(linha.variantId)}|1" aria-label="Aumentar quantidade">+</button></div><strong>${formatarPreco(produto.priceCents * linha.quantity)}</strong><button class="icon-button remove-item" type="button" data-remove="${escaparHTML(linha.productId)}|${escaparHTML(linha.variantId)}" aria-label="Remover ${escaparHTML(produto.name)}">Remover</button></div>`;
    }).join("") : !invalidas.length ? `<div class="cart-empty"><strong>Seu carrinho está vazio.</strong><p>Adicione acessórios com preço válido para montar uma solicitação.</p></div>` : ""}`;
    document.querySelectorAll("[data-cart-subtotal]").forEach(element => { element.textContent = formatarPreco(subtotal); });
    const finalizar = document.querySelector("[data-checkout]");
    if (finalizar) finalizar.disabled = !validas.length || invalidas.length > 0;
    atualizarContador();
}

function adicionarProduto(id, card) {
    const produto = PRODUTOS_ACESSORIOS.find(item => item.id === id && item.published);
    if (!produto || !Number.isInteger(produto.priceCents) || produto.priceCents <= 0) {
        mostrarAviso("Este item precisa de confirmação pelo WhatsApp.");
        return;
    }
    const seletor = card?.querySelector(`[data-variant="${id}"]`) || document.querySelector(`[data-variant="${id}"]`);
    const variantId = seletor?.value || "default";
    if (produto.variants?.length && !produto.variants.some(variant => variant.id === variantId)) {
        mostrarAviso("Selecione uma opção cadastrada antes de adicionar.");
        return;
    }
    const linha = carrinho.find(item => item.productId === id && item.variantId === variantId);
    if (linha) linha.quantity = Math.min(99, linha.quantity + 1);
    else carrinho.push({ productId: id, variantId, quantity: 1 });
    salvarCarrinho();
    renderizarCarrinho();
    mostrarAviso(`${produto.name} adicionado ao carrinho.`);
}

function consultarAcessorio(id, card) {
    const produto = PRODUTOS_ACESSORIOS.find(item => item.id === id && item.published);
    if (!produto) return;
    const campo = card?.querySelector(`[data-compatibility="${id}"]`) || document.querySelector(`[data-compatibility="${id}"]`);
    const modelo = campo?.value.trim();
    if (produto.compatibilityRequired && !modelo) {
        campo?.focus();
        mostrarAviso("Informe o modelo do aparelho para consultar a compatibilidade.");
        return;
    }
    const linhas = [`Olá! Vi ${produto.name} no site da Diamond Imports.`];
    if (modelo) linhas.push(`Modelo do aparelho: ${modelo}.`);
    linhas.push("Gostaria de consultar compatibilidade, preço e disponibilidade.");
    abrirWhatsApp(linhas.join("\n"));
}

function mensagemPedido() {
    const recebimento = document.querySelector("[name='fulfillment']:checked")?.value || "retirada";
    const linhasValidas = carrinho.filter(produtoCarrinho);
    const linhas = ["Olá! Montei este pedido no site da Diamond Imports.", ""];
    linhasValidas.forEach(linha => {
        const produto = produtoCarrinho(linha);
        const variante = produto.variants?.find(item => item.id === linha.variantId)?.label;
        linhas.push(`${linha.quantity} × ${produto.name}${variante ? ` — ${variante}` : ""} — ${formatarPreco(produto.priceCents * linha.quantity)}`);
    });
    const subtotal = linhasValidas.reduce((total, linha) => total + produtoCarrinho(linha).priceCents * linha.quantity, 0);
    linhas.push("", `Subtotal dos produtos: ${formatarPreco(subtotal)}`, `Recebimento: ${recebimento === "entrega" ? "entrega" : "retirada"} a combinar`, "", "Pode confirmar a disponibilidade e o valor final?");
    return linhas.join("\n");
}

document.addEventListener("DOMContentLoaded", () => {
    carrinho = lerCarrinho();
    renderizarProdutos();
    renderizarCarrinho();
    document.addEventListener("click", event => {
        const alvo = event.target.closest("button, a");
        if (!alvo) return;
        const card = alvo.closest("[data-product-card]");
        if (alvo.matches("[data-add]")) adicionarProduto(alvo.dataset.add, card);
        if (alvo.matches("[data-quote-iphone]")) cotarIphone(alvo.dataset.quoteIphone, card);
        if (alvo.matches("[data-consult]")) consultarAcessorio(alvo.dataset.consult, card);
        if (alvo.matches("[data-cart-open]")) document.querySelector("[data-cart-dialog]")?.showModal();
        if (alvo.matches("[data-cart-close]")) document.querySelector("[data-cart-dialog]")?.close();
        if (alvo.matches("[data-remove]")) {
            const [productId, variantId] = alvo.dataset.remove.split("|");
            carrinho = carrinho.filter(linha => linha.productId !== productId || linha.variantId !== variantId);
            salvarCarrinho();
            renderizarCarrinho();
        }
        if (alvo.matches("[data-quantity]")) {
            const [productId, variantId, delta] = alvo.dataset.quantity.split("|");
            const linha = carrinho.find(item => item.productId === productId && item.variantId === variantId);
            if (linha) linha.quantity = Math.min(99, linha.quantity + Number(delta));
            carrinho = carrinho.filter(item => item.quantity > 0);
            salvarCarrinho();
            renderizarCarrinho();
        }
        if (alvo.matches("[data-checkout]")) abrirWhatsApp(mensagemPedido());
    });
    document.querySelectorAll("[data-search]").forEach(input => input.addEventListener("input", () => filtrarProdutos(input.value.trim().toLocaleLowerCase("pt-BR"))));
    document.addEventListener("keydown", event => {
        if (event.key !== "Enter") return;
        const alvo = event.target;
        const campoBusca = alvo.closest?.("[data-search]");
        if (campoBusca) {
            event.preventDefault();
            const query = campoBusca.value.trim();
            filtrarProdutos(query);
            if (query) {
                const grade = document.querySelector("[data-search-grid]:not([hidden])") || document.querySelector("[data-catalog-grid]") || document.querySelector("[data-iphone-grid]");
                grade?.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            return;
        }
        if (alvo.matches?.("[data-compatibility], [name='current-device']")) {
            event.preventDefault();
            const card = alvo.closest("[data-product-card]");
            card?.querySelector("[data-consult], [data-quote-iphone]")?.click();
        }
    });
    document.querySelectorAll("[data-category-filter]").forEach(button => button.addEventListener("click", () => {
        categoriaSelecionada = button.dataset.categoryFilter;
        document.querySelectorAll("[data-category-filter]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        filtrarProdutos(document.querySelector("[data-search]")?.value.trim().toLocaleLowerCase("pt-BR") || "");
    }));
    const filtroInicial = document.getElementById(window.location.hash.slice(1));
    if (filtroInicial?.matches("[data-category-filter]")) filtroInicial.click();
});

window.comprar = produto => abrirWhatsApp(`Olá! Tenho interesse no ${produto} da Diamond Imports.`);

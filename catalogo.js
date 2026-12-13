const PRODUTOS_ACESSORIOS = [
    {
        id: "power-bank-agold-bte40-20000", name: "Power bank α’Gold Pro BTE-40 20.000 mAh", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/agold-bte40-20000.jpeg", alt: "Embalagem do power bank α’Gold Pro BTE-40 de 20.000 mAh",
        description: "Modelo identificado pela embalagem.", priceCents: 9460, published: true, promotion: true
    },
    {
        id: "cabos-gold-cb143-cb153", name: "Cabos Gold CB143 / CB153", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/cabo-gold-cb143-cb153.jpeg", alt: "Embalagens dos cabos Gold CB143 e CB153",
        description: "Selecione o modelo do cabo. Preço por unidade.", priceCents: 990, unitLabel: "unidade", variantLabel: "Modelo do cabo", promotion: true, published: true,
        variants: [{ id: "cb143", label: "CB143" }, { id: "cb153", label: "CB153" }]
    },
    {
        id: "cabo-gold-cb101", name: "Cabo Gold CB101 USB-C 60W", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/cabo-gold-cb101-usbc-60w.jpeg", alt: "Embalagem do cabo Gold CB101 USB-C 60W",
        description: "Cabo USB-C para USB-C.", priceCents: 1190, promotion: true, published: true
    },
    {
        id: "carregador-hmaston", name: "Carregador H’Maston", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/carregador-hmaston.jpeg", alt: "Embalagens de carregador H’Maston",
        description: "Preço por unidade.", priceCents: 2490, unitLabel: "unidade", promotion: true, published: true
    },
    {
        id: "carregador-kaidi-iphone-turbo", name: "Carregador Kaidi iPhone Turbo", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/carregador-kaidi-ip.png", alt: "Carregador Kaidi iPhone Turbo",
        description: "Carregador completo Kaidi Turbo para iPhone.", compatibility: "Compatibilidade exata a confirmar com a loja.", priceCents: 2990, published: true
    },
    {
        id: "cabo-kaidi-iphone", name: "Cabo de carregamento Kaidi para iPhone", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/cabo-kaidi-ip.png", alt: "Cabo Kaidi para iPhone",
        description: "Cabo de carregamento Kaidi para iPhone.", priceCents: 1490, published: true
    },
    {
        id: "cabo-magnetico-4-em-1", name: "Cabo magnético 4 em 1", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/cabo-4em1.png", alt: "Cabo magnético 4 em 1",
        description: "Confira conectores e compatibilidade pelo WhatsApp.", priceCents: 2490, published: true
    },
    {
        id: "carregador-veicular-turbo", name: "Carregador veicular turbo", categoryId: "charging", category: "Carregamento",
        image: "imagens-acessorios/carregador-carro.png", alt: "Carregador veicular",
        description: "Confirme conectores e compatibilidade com a loja.", priceCents: 1990, published: true
    },
    {
        id: "power-bank-solar", name: "Power bank solar 10.000 mAh", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/power-bank-energ-solar.png", alt: "Power bank solar",
        description: "Carregador portátil. Confirme características e compatibilidade.", priceCents: 8590, published: true
    },
    {
        id: "carregador-portatil-20000", name: "Carregador portátil 20.000 mAh", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/portatil-20.000.png", alt: "Carregador portátil 20.000 mAh",
        description: "Consulte disponibilidade de modelos.", priceCents: 10990, published: true
    },
    {
        id: "suporte-celular-carro", name: "Suporte para celular", categoryId: "stands", category: "Suportes",
        image: "imagens-acessorios/suporte-celular.png", alt: "Suporte para celular",
        description: "Consulte detalhes e compatibilidade com a loja.", priceCents: 2990, published: true
    },
    {
        id: "kit-protecao-android", name: "Kit Android: capinha + película", categoryId: "combos", category: "Combos", categories: ["Proteção", "Combos"], compatibilityRequired: true,
        image: "imagens-acessorios/kit-android.png", alt: "Kit de capinha e película para Android",
        description: "Selecione o modelo do aparelho durante a consulta.", compatibility: "Compatibilidade precisa ser confirmada antes da compra.", priceCents: null, published: true
    },
    {
        id: "kit-protecao-iphone", name: "Kit iPhone: capinha + película", categoryId: "combos", category: "Combos", categories: ["Proteção", "Combos"], compatibilityRequired: true,
        image: "imagens-acessorios/kit-iphone.png", alt: "Kit de capinha e película para iPhone",
        description: "Selecione o modelo do aparelho durante a consulta.", compatibility: "Compatibilidade precisa ser confirmada antes da compra.", priceCents: null, published: true
    },
    {
        id: "carregador-kaidi-20w", name: "Carregador Kaidi KNC3703CC Tipo-C 20W", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/carregador-kaidi-knc3703cc-20w.jpeg", alt: "Embalagem do carregador Kaidi KNC3703CC Tipo-C 20W",
        description: "Carregador Tipo-C para Tipo-C.", priceCents: 3490, promotion: true, published: true
    },
    {
        id: "carregador-portatil-inducao", name: "Carregador portátil por indução", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/portatil-10.000.png", alt: "Carregador portátil por indução",
        description: "Preço e modelo divergentes no catálogo antigo. Consulte pelo WhatsApp.", priceCents: null, published: true
    },
    {
        id: "cabos-coloridos", name: "Cabos coloridos", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/cabos coloridos (2).png", alt: "Cabos coloridos",
        description: "Consulte o conector e as cores disponíveis.", priceCents: null, published: true
    },
    {
        id: "cabo-tipo-c-ios", name: "Cabo Tipo-C para iOS", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/cabo-tipocIOS.png", alt: "Cabo Tipo-C para iOS",
        description: "Conector e compatibilidade precisam de confirmação.", priceCents: null, published: true
    },
    {
        id: "cabo-kaidi-lightning", name: "Cabo Kaidi para iPhone", categoryId: "charging", category: "Carregamento",
        image: "imagens-carregadores/CABO-KAIDI-LIGHT.png", alt: "Cabo Kaidi para iPhone",
        description: "O cadastro antigo tem identificação divergente. Consulte pelo WhatsApp.", priceCents: null, published: true
    },
    {
        id: "fonte-apple", name: "Fonte Apple", categoryId: "charging", category: "Carregamento",
        image: "imagens-acessorios/Fonte-apple.png", alt: "Fonte para carregamento",
        description: "Marca, origem e certificação precisam de confirmação.", priceCents: null, published: false
    },
    {
        id: "fone-diamond-edition", name: "Fone Bluetooth", categoryId: "audio", category: "Áudio",
        image: "imagens-acessorios/airpods-pro.png", alt: "Fone Bluetooth",
        description: "Identidade e alegação de originalidade pendentes de confirmação.", priceCents: null, published: false
    },
    {
        id: "garrafa-personalizada", name: "Garrafa térmica personalizada", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/garrafas-termicas.png", alt: "Garrafa térmica",
        description: "Categoria secundária; operação comercial pendente.", priceCents: null, published: false
    },
    {
        id: "garrafa-termica", name: "Garrafa térmica", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/garrafas-stanley.png", alt: "Garrafa térmica",
        description: "Marca, cores e preço precisam de confirmação.", priceCents: null, published: false
    },
    {
        id: "camera-wifi", name: "Câmera Wi-Fi", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/cameras-wifi.png", alt: "Câmera Wi-Fi",
        description: "Características e operação comercial pendentes de confirmação.", priceCents: null, published: false
    },
    {
        id: "maquina-barbear", name: "Máquina de barbear", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/maquininha-dragao.png", alt: "Máquina de barbear",
        description: "Especificações e operação comercial pendentes de confirmação.", priceCents: null, published: false
    },
    {
        id: "projetor", name: "Projetor", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/projetor.png", alt: "Projetor",
        description: "Características, garantia e disponibilidade pendentes de confirmação.", priceCents: null, published: false
    },
    {
        id: "microfone-lapela", name: "Microfone de lapela", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/microfone-lapela.png", alt: "Microfone de lapela",
        description: "Características e operação comercial pendentes de confirmação.", priceCents: null, published: false
    },
    {
        id: "caixa-som-atomo", name: "Caixa de som Bluetooth", categoryId: "audio", category: "Áudio",
        image: "imagens-acessorios/caixinha-atomo.png", alt: "Caixa de som Bluetooth",
        description: "Identidade, características e preço pendentes de confirmação.", priceCents: null, published: false
    },
    {
        id: "caneta-stylus", name: "Caneta touch stylus", categoryId: "other", category: "Outros",
        image: "imagens-acessorios/caneta-ipad.png", alt: "Caneta touch stylus",
        description: "Compatibilidade e características pendentes de confirmação.", priceCents: null, published: false
    }
];

const PRODUTOS_IPHONE = [
    { id: "iphone-17-pro-max", name: "iPhone 17 Pro Max", image: "imagens-iphone/iphone 17 pro max.png", alt: "iPhone 17 Pro Max", description: "Consulte preço, disponibilidade e cores pelo WhatsApp.", capacities: ["256 GB"], conditions: ["Lacrado"], colors: ["Silver", "Laranja", "Azul"] },
    { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max", image: "imagens-iphone/16-pro-max.jpeg", alt: "iPhone 16 Pro Max", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["256 GB"] },
    { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", image: "imagens-iphone/15-pro-max.jpeg", alt: "iPhone 15 Pro Max", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["256 GB"] },
    { id: "iphone-15-pro", name: "iPhone 15 Pro", image: "imagens-iphone/iphone-15Pro.png", alt: "iPhone 15 Pro", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"], conditions: ["Seminovo"] },
    { id: "iphone-15", name: "iPhone 15", image: "imagens-iphone/iphone-15.png", alt: "iPhone 15", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"], conditions: ["Lacrado"] },
    { id: "iphone-14-pro", name: "iPhone 14 Pro", image: "imagens-iphone/iphone-14pro.png", alt: "iPhone 14 Pro", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"], conditions: ["Seminovo"] },
    { id: "iphone-14", name: "iPhone 14", image: "imagens-iphone/iphone-14.png", alt: "iPhone 14", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"], conditions: ["Seminovo"] },
    { id: "iphone-13-pro", name: "iPhone 13 Pro", image: "imagens-iphone/13-pro.jpeg", alt: "iPhone 13 Pro", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"] },
    { id: "iphone-16", name: "iPhone 16", image: "imagens-iphone/Iphone-16.png", alt: "iPhone 16", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"], conditions: ["Lacrado"] },
    { id: "ipad-11", name: "iPad 11", image: "imagens-iphone/ipad-11.png", alt: "iPad 11", description: "Consulte preço e disponibilidade pelo WhatsApp.", capacities: ["128 GB"], conditions: ["Lacrado"] }
];

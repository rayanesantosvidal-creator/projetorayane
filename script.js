/**
 * ARRAYS DE OBJETOS - Mapeamento de conteúdo dinâmico (Clean HTML)
 */
const SOLUCOES = [
    {
        icon: "🚜",
        titulo: "Tecnologia de Precisão",
        descricao: "Uso de dados, inteligência artificial e sensores para reduzir desperdícios e aplicar insumos apenas onde a terra necessita."
    },
    {
        icon: "💧",
        titulo: "Manejo Hídrico Inteligente",
        descricao: "Sistemas modernos de irrigação que preservam os lençóis freáticos e reaproveitam a água da chuva de forma eficiente."
    },
    {
        icon: "🌳",
        titulo: "Reflorestamento Integrado",
        descricao: "Sistemas de Integração Lavoura-Pecuária-Floresta (ILPF) que regeneram o solo e capturam carbono ativamente."
    }
];

const GALERIA = [
    { emoji: "🎒", titulo: "Visitas Pedagógicas", local: "Fazenda Escola Modelo" },
    { emoji: "🌱", titulo: "Hortas Escolares", local: "Colégio Urbano Conectado" },
    { emoji: "📊", titulo: "Feiras de Ciências", local: "Intercâmbio Técnico Metropolitano" }
];

const DADOS_IMPACTO = [
    { numero: "+3M", rotulo: "Alunos Impactados", contexto: "Crianças que aprenderam o valor real da sustentabilidade." },
    { numero: "85%", rotulo: "Uso Consciente", contexto: "De redução em desperdício de recursos nas áreas monitoradas." },
    { numero: "Zero", rotulo: "Desmatamento", contexto: "Compromisso com a produção em áreas já consolidadas." }
];

const DEPOIMENTOS = [
    { text: "O projeto Agrinho abriu os olhos dos meus alunos. Hoje eles entendem que o leite não vem simplesmente da caixinha do mercado, ele vem do suor e do amor do produtor rural.", author: "Maria Silva, Professora de Escola Pública" },
    { text: "Produzir sabendo que estou protegendo a nascente do rio que abastece a cidade vizinha me dá orgulho de ser produtor rural hoje em dia.", author: "José Alencar, Agricultor Familiar" },
    { text: "Com a tecnologia certa, provamos que é totalmente viável dobrar a produção sem derrubar uma única árvore nativa.", author: "Carlos Torres, Engenheiro Agrônomo" }
];

/**
 * INICIALIZAÇÃO DO SISTEMA
 */
document.addEventListener("DOMContentLoaded", () => {
    renderizarSolucoes();
    renderizarGaleria();
    renderizarDados();
    renderizarCarrossel();
    
    initAcessibilidade();
    initAbas();
    initScrollReveal();
    initFormulario();
});

/**
 * COMPONENTES DINÂMICOS (Render)
 */
function renderizarSolucoes() {
    const wrapper = document.getElementById("grid-solucoes");
    if (!wrapper) return;
    
    wrapper.innerHTML = SOLUCOES.map(item => `
        <article class="card" role="region" aria-label="${item.titulo}">
            <div class="card-icon" aria-hidden="true">${item.icon}</div>
            <h3>${item.titulo}</h3>
            <p>${item.descricao}</p>
        </article>
    `).join('');
}

function renderizarGaleria() {
    const wrapper = document.getElementById("galeria-container");
    if (!wrapper) return;

    wrapper.innerHTML = GALERIA.map(img => `
        <article class="gallery-card">
            <div class="gallery-placeholder" aria-hidden="true">${img.emoji}</div>
            <div class="gallery-info">
                <h3>${img.titulo}</h3>
                <p>${img.local}</p>
            </div>
        </article>
    `).join('');
}

function renderizarDados() {
    const wrapper = document.getElementById("dados-container");
    if (!wrapper) return;

    wrapper.innerHTML = DADOS_IMPACTO.map(dado => `
        <div class="data-card">
            <span class="data-num">${dado.numero}</span>
            <strong>${dado.rotulo}</strong>
            <p style="font-size: 0.9rem; margin-top: 5px; opacity: 0.8;">${dado.contexto}</p>
        </div>
    `).join('');
}

/**
 * CARROSSEL DE DEPOIMENTOS
 */
let currentSlide = 0;

function renderizarCarrossel() {
    const track = document.getElementById("carousel-track");
    if (!track) return;

    track.innerHTML = DEPOIMENTOS.map(dep => `
        <div class="testimonial-item">
            <p class="testimonial-text">"${dep.text}"</p>
            <p class="testimonial-author">— ${dep.author}</p>
        </div>
    `).join('');

    // Eventos dos botões do carrossel
    document.getElementById("carousel-next").addEventListener("click", () => moverCarrossel(1));
    document.getElementById("carousel-prev").addEventListener("click", () => moverCarrossel(-1));
}

function moverCarrossel(direcao) {
    const track = document.getElementById("carousel-track");
    const totalSlides = DEPOIMENTOS.length;
    
    currentSlide = (currentSlide + direcao + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

/**
 * CONTROLES DE ACESSIBILIDADE
 */
function initAcessibilidade() {
    const btnContrast = document.getElementById("btn-contrast");
    const btnFontInc = document.getElementById("btn-font-increase");
    const btnFontDec = document.getElementById("btn-font-decrease");
    
    // Alto Contraste
    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const isContrast = document.body.classList.contains("high-contrast");
        localStorage.setItem("contrast", isContrast);
    });

    // Recupera preferência de contraste
    if (localStorage.getItem("contrast") === "true") {
        document.body.classList.add("high-contrast");
    }

    // Controle de Fonte Relativa
    let currentSizePercent = 100;
    
    btnFontInc.addEventListener("click", () => {
        if(currentSizePercent < 130) {
            currentSizePercent += 10;
            document.documentElement.style.fontSize = `${currentSizePercent}%`;
        }
    });

    btnFontDec.addEventListener("click", () => {
        if(currentSizePercent > 90) {
            currentSizePercent -= 10;
            document.documentElement.style.fontSize = `${currentSizePercent}%`;
        }
    });
}

/**
 * SISTEMA DE ABAS (Acordeão/Tablist Acessível)
 */
function initAbas() {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("aria-controls");

            // Remove estados ativos de todos os botões e painéis
            tabButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
                btn.setAttribute("tabindex", "-1");
            });
            tabPanels.forEach(panel => {
                panel.classList.remove("active");
                panel.setAttribute("hidden", "true");
            });

            // Ativa o botão e painel atual clicado
            button.classList.add("active");
            button.setAttribute("aria-selected", "true");
            button.removeAttribute("tabindex");
            
            const targetPanel = document.getElementById(targetId);
            targetPanel.classList.add("active");
            targetPanel.removeAttribute("hidden");
        });
    });
}

/**
 * SCROLL REVEAL (Efeito de surgimento ao rolar a página)
 */
function initScrollReveal() {
    const elementsToReveal = document.querySelectorAll(".reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Deixa de observar após aparecer para performance
            }
        });
    }, { threshold: 0.15 });

    elementsToReveal.forEach(el => observer.observe(el));
}

/**
 * FORMULÁRIO E MICROINTERAÇÕES de Feedback
 */
function initFormulario() {
    const form = document.getElementById("cta-form");
    const feedback = document.getElementById("form-feedback");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("cta-email");
        
        // Microinteração de Carregamento Falso (Simulação de Envio)
        const btnSubmit = form.querySelector("button");
        const originalText = btnSubmit.innerText;
        btnSubmit.innerText = "Enviando... 🌱";
        btnSubmit.disabled = true;

        setTimeout(() => {
            if (emailInput.value && emailInput.checkValidity()) {
                feedback.style.color = "#A5D6A7"; // Tom verde claro suave
                feedback.innerText = "Sucesso! O amanhã agradece. Verifique sua caixa de entrada.";
                form.reset();
            } else {
                feedback.style.color = "#FFCDD2"; // Tom avermelhado suave
                feedback.innerText = "Por favor, insira um e-mail válido para continuar.";
            }
            btnSubmit.innerText = originalText;
            btnSubmit.disabled = false;
        }, 1200);
    });
}
/* =========================================
   GABRIELLE SILVA ESTETICISTA
   SCRIPT.JS
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       01 - CONFIGURAÇÕES
       ===================================== */

    const CONFIG = {

        whatsapp: "+55 11 99193-1816",

        mensagemWhatsApp:
            "Olá, Gabrielle! Gostaria de obter informações sobre os procedimentos e agendamentos.",

        endereco:
            "Rua Estado da Bahia, 337, Salto, SP, Brasil",

        duracaoSplash: 3400,

        duracaoToast: 4000

    };


    /* =====================================
       GOOGLE MAPS - LOCALIZAÇÃO
       ===================================== */

    const enderecoConfirmado = CONFIG.endereco.trim();

    if (enderecoConfirmado) {

        const enderecoMaps = encodeURIComponent(
            enderecoConfirmado
        );

        const botaoComoChegar = document.getElementById(
            "comoChegar"
        );

        const mapaGabrielle = document.getElementById(
            "mapaGabrielle"
        );

        const enderecoEstudio = document.getElementById(
            "enderecoEstudio"
        );

        const avisoLocalizacao = document.getElementById(
            "locationTip"
        );

        // Atualiza o endereço exibido na página

        if (enderecoEstudio) {

            enderecoEstudio.textContent =
                enderecoConfirmado;

        }

        // Configura o botão Como chegar

        if (botaoComoChegar) {

            botaoComoChegar.href =
                `https://www.google.com/maps/dir/?api=1&destination=${enderecoMaps}`;

            botaoComoChegar.target = "_blank";

            botaoComoChegar.rel =
                "noopener noreferrer";

            botaoComoChegar.hidden = false;

            botaoComoChegar.innerHTML =
                'Como chegar <span aria-hidden="true">↗</span>';

        }

        // Configura o Google Maps incorporado

        if (mapaGabrielle) {

            mapaGabrielle.src =
                `https://www.google.com/maps?q=${enderecoMaps}&output=embed`;

        }

        // Atualiza a observação do endereço

        if (avisoLocalizacao) {

            avisoLocalizacao.textContent =
                "Confira o endereço e os horários antes de visitar.";

        }

    }


    /* =====================================
       02 - TELA DE ABERTURA
       ===================================== */

    const splash = document.getElementById(
        "splash"
    );

    const skipSplash = document.getElementById(
        "skipSplash"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let splashFinalizada = false;


    function removerSplash() {

        if (!splash || splashFinalizada) return;

        splashFinalizada = true;

        splash.classList.add("is-hidden");

        splash.remove();

    }


    function finalizarSplash() {

        if (!splash || splashFinalizada) return;

        splash.classList.add("is-leaving");

    }


    if (splash) {

        if (reducedMotion.matches) {

            removerSplash();

        } else {

            skipSplash?.addEventListener(
                "click",
                finalizarSplash
            );

            splash.addEventListener(
                "animationend",
                (evento) => {

                    if (
                        evento.target === splash &&
                        evento.animationName === "splashExit"
                    ) {

                        removerSplash();

                    }

                }
            );

            window.setTimeout(
                removerSplash,
                CONFIG.duracaoSplash + 300
            );

        }

    }


    /* =====================================
       03 - MENU RESPONSIVO
       ===================================== */

    const menuToggle = document.getElementById(
        "menuToggle"
    );

    const mainNav = document.getElementById(
        "mainNav"
    );


    function fecharMenu() {

        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("is-open");

        menuToggle.classList.remove("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Abrir menu de navegação"
        );

    }


    function alternarMenu() {

        if (!menuToggle || !mainNav) return;

        const aberto = mainNav.classList.toggle(
            "is-open"
        );

        menuToggle.classList.toggle(
            "is-open",
            aberto
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(aberto)
        );

        menuToggle.setAttribute(
            "aria-label",
            aberto
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
        );

    }


    if (menuToggle && mainNav) {

        menuToggle.addEventListener(
            "click",
            alternarMenu
        );

        mainNav.querySelectorAll("a").forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    fecharMenu
                );

            }
        );

        document.addEventListener(
            "click",
            (evento) => {

                const clicouMenu = mainNav.contains(
                    evento.target
                );

                const clicouBotao = menuToggle.contains(
                    evento.target
                );

                if (!clicouMenu && !clicouBotao) {

                    fecharMenu();

                }

            }
        );

        document.addEventListener(
            "keydown",
            (evento) => {

                if (evento.key === "Escape") {

                    fecharMenu();

                }

            }
        );

        window.addEventListener(
            "resize",
            () => {

                if (window.innerWidth > 1100) {

                    fecharMenu();

                }

            }
        );

    }


    /* =====================================
       04 - FILTROS DOS PROCEDIMENTOS
       ===================================== */

    const filtros = document.querySelectorAll(
        ".filter"
    );

    const procedimentos = document.querySelectorAll(
        ".service-card"
    );


    function filtrarProcedimentos(categoria) {

        procedimentos.forEach((card) => {

            const categoriaCard =
                card.dataset.category;

            const mostrar =
                categoria === "todos" ||
                categoria === categoriaCard;

            card.classList.toggle(
                "is-hidden",
                !mostrar
            );

        });

    }


    filtros.forEach((botao) => {

        botao.addEventListener("click", () => {

            const categoria = botao.dataset.filter;

            filtros.forEach((filtro) => {

                const ativo = filtro === botao;

                filtro.classList.toggle(
                    "is-active",
                    ativo
                );

                filtro.setAttribute(
                    "aria-pressed",
                    String(ativo)
                );

            });

            filtrarProcedimentos(categoria);

        });

    });


    /* =====================================
       05 - NAVEGAÇÃO ATIVA
       ===================================== */

    const navLinks = document.querySelectorAll(
        ".nav__link"
    );

    const secoes = document.querySelectorAll(
        "main section[id]"
    );


    function atualizarNavegacao() {

        const header = document.querySelector(
            ".site-header"
        );

        const alturaHeader = header
            ? header.offsetHeight
            : 0;

        const posicao =
            window.scrollY + alturaHeader + 130;

        let secaoAtual = "inicio";

        secoes.forEach((secao) => {

            if (posicao >= secao.offsetTop) {

                secaoAtual = secao.id;

            }

        });

        navLinks.forEach((link) => {

            const destino = link.getAttribute(
                "href"
            );

            const ativo =
                destino === `#${secaoAtual}`;

            link.classList.toggle(
                "is-active",
                ativo
            );

            if (ativo) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    window.addEventListener(
        "scroll",
        atualizarNavegacao,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        atualizarNavegacao
    );

    atualizarNavegacao();


    /* =====================================
       06 - ANIMAÇÕES DURANTE A ROLAGEM
       ===================================== */

    const elementosReveal = document.querySelectorAll(
        ".reveal"
    );

    if (
        !reducedMotion.matches &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(

            (entradas) => {

                entradas.forEach((entrada) => {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add(
                            "is-visible"
                        );

                    } else {

                        entrada.target.classList.remove(
                            "is-visible"
                        );

                    }

                });

            },

            {
                threshold: 0.08,
                rootMargin: "0px 0px -30px 0px"
            }

        );

        elementosReveal.forEach((elemento) => {

            observer.observe(elemento);

        });

        document.documentElement.classList.add(
            "reveal-ready"
        );

    }


    /* =====================================
       07 - FOTOGRAFIAS DOS PROCEDIMENTOS
       ===================================== */

    const espacosFotos = document.querySelectorAll(
        "[data-photo-slot]"
    );


    espacosFotos.forEach((espaco) => {

        const imagem = espaco.querySelector("img");

        if (!imagem) return;


        function imagemCarregada() {

            imagem.hidden = false;

            espaco.classList.add(
                "has-photo"
            );

        }


        function imagemErro() {

            imagem.hidden = true;

            espaco.classList.remove(
                "has-photo"
            );

            console.warn(
                "Imagem não carregada:",
                imagem.getAttribute("src")
            );

        }


        imagem.addEventListener(
            "load",
            imagemCarregada
        );

        imagem.addEventListener(
            "error",
            imagemErro
        );

        if (imagem.complete) {

            if (imagem.naturalWidth > 0) {

                imagemCarregada();

            } else {

                imagemErro();

            }

        }

    });


    /* =====================================
       08 - NOTIFICAÇÕES
       ===================================== */

    const toast = document.getElementById(
        "siteToast"
    );

    let toastTimeout;


    function mostrarMensagem(mensagem) {

        if (!toast) return;

        window.clearTimeout(
            toastTimeout
        );

        toast.textContent = mensagem;

        toast.hidden = false;

        toastTimeout = window.setTimeout(
            () => {

                toast.hidden = true;

            },
            CONFIG.duracaoToast
        );

    }


    /* =====================================
       09 - INTEGRAÇÃO COM WHATSAPP
       ===================================== */

    const whatsappLinks = document.querySelectorAll(
        "[data-whatsapp], .service-card__bottom a"
    );

    const numeroWhatsApp = CONFIG.whatsapp.replace(
        /\D/g,
        ""
    );

    const numeroValido =
        /^55\d{10,11}$/.test(numeroWhatsApp);


    function criarMensagemProcedimento(servico) {

        return (
            `Olá, Gabrielle! Tenho interesse no procedimento de *${servico}*. ` +
            "Poderia me informar o valor e os horários disponíveis para agendamento?"
        );

    }


    if (numeroValido) {

        whatsappLinks.forEach((link) => {

            const card = link.closest(
                ".service-card"
            );

            let mensagem =
                CONFIG.mensagemWhatsApp;


            /* Mensagem personalizada por procedimento */

            if (card) {

                const titulo = card.querySelector(
                    "h4"
                );

                if (titulo) {

                    const nomeProcedimento =
                        titulo.textContent.trim();

                    mensagem =
                        criarMensagemProcedimento(
                            nomeProcedimento
                        );

                }

            }


            /* Construção do link */

            const mensagemCodificada =
                encodeURIComponent(mensagem);

            const urlWhatsApp =
                `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;


            /* Configuração do botão */

            link.href = urlWhatsApp;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

        });

    } else {

        whatsappLinks.forEach((link) => {

            link.addEventListener(
                "click",
                (evento) => {

                    evento.preventDefault();

                    mostrarMensagem(
                        "O agendamento pelo WhatsApp está temporariamente indisponível."
                    );

                }
            );

        });

    }


    /* =====================================
       10 - ANO DO RODAPÉ
       ===================================== */

    const currentYear = document.getElementById(
        "currentYear"
    );

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* =====================================
       11 - FINALIZAÇÃO
       ===================================== */

});

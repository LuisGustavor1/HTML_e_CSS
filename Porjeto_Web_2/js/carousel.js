/* =========================================================
   CARROSSEL INFINITO - carousel.js
   Faz: rolar sozinho, pausar no hover, arrastar (mouse e dedo).
   Funciona em todo elemento com a classe "carousel".
   ========================================================= */
(function () {
    'use strict';

    // Pergunta ao sistema se a pessoa pediu "menos animações" (acessibilidade)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Distância em pixels que o mouse/dedo precisa andar para contar como "arrastar" (e não como clique)
    const DRAG_THRESHOLD = 5;

    class Carousel {
        constructor(root) {
            this.root = root;
            this.track = root.querySelector('.carousel__track');

            // ---- Configurações lidas do HTML (data-speed e data-direction) ----
            this.speed = parseFloat(root.dataset.speed) || 60;           // pixels por segundo
            this.direction = root.dataset.direction === 'right' ? -1 : 1; // 1 = esquerda, -1 = direita

            // ---- Estado do carrossel ----
            this.offset = 0;        // quanto a esteira já andou (em px)
            this.hover = false;     // mouse em cima?
            this.pressed = false;   // dedo/mouse pressionado?
            this.dragging = false;  // está arrastando de verdade?
            this.moved = false;     // houve arrasto? (usado para não ativar cliques sem querer)
            this.visible = true;    // carrossel aparece na tela?
            this.rafId = null;      // identificador da animação em andamento
            this.lastTime = 0;      // instante do quadro anterior
            this.tick = this.tick.bind(this); // garante que "this" funcione dentro do requestAnimationFrame

            this.buildGroup();
            this.measure();
            this.bindEvents();
            this.observe();
            this.start();
        }

        // Coloca os cards originais dentro de um "grupo" (a base para criar as cópias)
        buildGroup() {
            this.group = document.createElement('div');
            this.group.className = 'carousel__group';
            Array.from(this.track.children).forEach((card) => this.group.appendChild(card));
            this.track.appendChild(this.group);
        }

        // Mede o grupo e cria cópias suficientes para nunca aparecer espaço vazio
        measure() {
            // Remove cópias antigas (importante quando a janela muda de tamanho)
            this.track.querySelectorAll('[data-clone]').forEach((c) => c.remove());

            this.groupWidth = this.group.getBoundingClientRect().width;
            if (!this.groupWidth) return;

            // Quantos grupos precisamos: o que cobre a largura da caixa + 1 de folga
            const needed = Math.ceil(this.root.clientWidth / this.groupWidth) + 1;

            for (let i = 1; i < needed; i++) {
                const clone = this.group.cloneNode(true);
                clone.setAttribute('data-clone', '');
                clone.setAttribute('aria-hidden', 'true'); // leitores de tela ignoram as cópias
                clone.setAttribute('inert', '');           // links/botões das cópias não recebem foco do teclado
                this.track.appendChild(clone);
            }
            this.render();
        }

        // Aplica a posição na tela
        render() {
            if (!this.groupWidth) return;
            // LOOP INFINITO: quando andou a largura de 1 grupo, volta ao zero.
            // Como os grupos são idênticos, ninguém percebe a "emenda".
            this.offset = ((this.offset % this.groupWidth) + this.groupWidth) % this.groupWidth;
            // translate3d usa a placa de vídeo (GPU): animação leve em qualquer aparelho
            this.track.style.transform = `translate3d(${-this.offset}px, 0, 0)`;
        }

        // Roda a cada quadro (cerca de 60x por segundo)
        tick(now) {
            // dt = tempo desde o quadro anterior (limitado a 0,1 s para não "saltar" ao voltar de outra aba)
            const dt = Math.min((now - this.lastTime) / 1000, 0.1);
            this.lastTime = now;

            const paused = this.hover || this.pressed || this.dragging;
            if (!paused && !reduceMotion.matches) {
                // distância = velocidade x tempo: a velocidade é igual em telas de 60 Hz, 120 Hz...
                this.offset += this.direction * this.speed * dt;
            }
            this.render();
            this.rafId = requestAnimationFrame(this.tick);
        }

        // Liga/desliga a animação (economiza bateria quando não precisa)
        start() {
            if (this.rafId || !this.visible || document.hidden) return;
            this.lastTime = performance.now();
            this.rafId = requestAnimationFrame(this.tick);
        }

        stop() {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }

        bindEvents() {
            const root = this.root;
            let startX = 0;
            let startOffset = 0;

            // Mouse entrou/saiu: pausa/retoma (só para mouse; no celular não existe hover)
            root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') this.hover = true; });
            root.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') this.hover = false; });

            // Apertou o mouse / encostou o dedo: pausa e guarda o ponto de partida
            root.addEventListener('pointerdown', (e) => {
                if (e.pointerType === 'mouse' && e.button !== 0) return; // só botão esquerdo
                this.pressed = true;
                this.moved = false;
                startX = e.clientX;
                startOffset = this.offset;
            });

            // Moveu: se passou do limite, vira arrasto e a esteira acompanha o ponteiro
            root.addEventListener('pointermove', (e) => {
                if (!this.pressed) return;
                const dx = e.clientX - startX;

                if (!this.dragging && Math.abs(dx) > DRAG_THRESHOLD) {
                    this.dragging = true;
                    this.moved = true;
                    root.classList.add('is-dragging');
                    // "Prende" o ponteiro ao carrossel: o arrasto continua mesmo se o mouse sair da caixa
                    root.setPointerCapture(e.pointerId);
                }
                if (this.dragging) {
                    this.offset = startOffset - dx; // arrastar p/ a esquerda (dx negativo) avança a esteira
                    this.render();
                }
            });

            // Soltou (ou o navegador cancelou): termina o arrasto e volta a rolar
            const release = () => {
                this.pressed = false;
                this.dragging = false;
                root.classList.remove('is-dragging');
            };
            root.addEventListener('pointerup', release);
            root.addEventListener('pointercancel', release);

            // Depois de arrastar, bloqueia o clique para não abrir links/imagens sem querer
            root.addEventListener('click', (e) => {
                if (this.moved) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.moved = false;
                }
            }, true);

            // Impede o "arrastar e soltar" nativo de imagens e links
            root.addEventListener('dragstart', (e) => e.preventDefault());

            // Se a janela mudar de tamanho, mede de novo e recria as cópias
            new ResizeObserver(() => this.measure()).observe(root);

            // Aba escondida: para a animação. Aba visível: retoma.
            document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()));
        }

        // Só anima enquanto o carrossel está visível na tela
        observe() {
            new IntersectionObserver(([entry]) => {
                this.visible = entry.isIntersecting;
                this.visible ? this.start() : this.stop();
            }).observe(this.root);
        }
    }

    // Inicia um Carousel para cada elemento .carousel da página
    function init() {
        document.querySelectorAll('.carousel').forEach((el) => {
            if (!el.dataset.ready) {      // evita iniciar duas vezes o mesmo carrossel
                el.dataset.ready = 'true';
                new Carousel(el);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
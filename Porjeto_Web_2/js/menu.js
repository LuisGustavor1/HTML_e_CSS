
// Elementos do menu
const menuToggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('.nav__menu');

// Abre ou fecha o menu
function toggleMenu() {
    const isOpen = menu.classList.toggle('is-open');

    // Atualiza a acessibilidade do botão
    menuToggle.setAttribute('aria-expanded', isOpen);

    // Atualiza o texto acessível
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu' : 'Abrir menu'
    );
}

// Fecha o menu
function closeMenu() {
    menu.classList.remove('is-open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
}

// Clique no botão
menuToggle.addEventListener('click', toggleMenu);

// Fecha ao clicar em um link
menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Fecha ao clicar fora do menu
document.addEventListener('click', (event) => {
    if (
        !menu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});

// Fecha ao pressionar Esc
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeMenu();
        menuToggle.focus();
    }
});

// Fecha o menu ao mudar para o layout desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

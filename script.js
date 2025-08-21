document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menu-toggle');
    const htmlElement = document.documentElement;
    const bodyElement = document.body;

    // --- BLOCO 1: Fecha o menu mobile APENAS ao clicar nos links de navegação ---
    const navLinks = document.querySelectorAll('.mobile-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle.checked) {
                menuToggle.checked = false;
                // Dispara manualmente o evento 'change' para garantir que a rolagem seja liberada
                menuToggle.dispatchEvent(new Event('change'));
            }
        });
    });

    // --- BLOCO 2: Previne o salto da página ao ABRIR/FECHAR o menu pelo ícone hambúrguer ---
    const hamburgerIcon = document.querySelector('.hamburger-menu');
    if (hamburgerIcon) {
        hamburgerIcon.addEventListener('click', function (event) {
            event.preventDefault();
            menuToggle.checked = !menuToggle.checked;
            // Dispara manualmente o evento 'change' para que o bloqueio de rolagem seja aplicado/removido
            menuToggle.dispatchEvent(new Event('change'));
        });
    }

    // --- BLOCO 3: Previne o salto da página ao clicar nos botões de IDIOMA e TEMA ---
    const controlButtons = document.querySelectorAll('.lang-btn, .theme-btn');
    controlButtons.forEach(button => {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            const inputId = button.getAttribute('for');
            if (inputId) {
                const correspondingInput = document.getElementById(inputId);
                if (correspondingInput) {
                    correspondingInput.checked = true;
                    // Dispara o evento de 'change' para que o novo listener de tema funcione
                    correspondingInput.dispatchEvent(new Event('change'));
                }
            }
        });
    });

    // --- BLOCO 4: Trava/Destrava a rolagem da PÁGINA de forma robusta ---
    if (menuToggle) {
        menuToggle.addEventListener('change', function () {
            if (menuToggle.checked) {
                // Menu está aberto, trava a rolagem do HTML e do Body
                htmlElement.classList.add('scroll-lock');
                bodyElement.classList.add('scroll-lock');
            } else {
                // Menu está fechado, libera a rolagem
                htmlElement.classList.remove('scroll-lock');
                bodyElement.classList.remove('scroll-lock');
            }
        });
    }

    // --- NOVO BLOCO 5: LÓGICA PARA TROCA DE TEMA ---
    const themeRadios = document.querySelectorAll('input[name="theme"]');

    function applyTheme() {
        if (document.getElementById('theme-light').checked) {
            bodyElement.classList.add('light-theme');
        } else {
            bodyElement.classList.remove('light-theme');
        }
    }

    // Aplica o tema correto na carga inicial da página
    applyTheme();

    // Adiciona o listener para futuras trocas de tema
    themeRadios.forEach(radio => {
        radio.addEventListener('change', applyTheme);
    });
});
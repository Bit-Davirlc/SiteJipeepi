document.addEventListener('DOMContentLoaded', function() {
    
    /* 1. LÓGICA DE NAVEGAÇÃO (Menu Ativo) */
    let currentPage = window.location.pathname.split('/').pop();
    if (currentPage === '') currentPage = 'index.html';

    const menuLinks = document.querySelectorAll('nav a');
    menuLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
        }
    });

    /* 2. LÓGICA DO TEMA ESCURO (Dark Mode) */
    const themeBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const iconSpan = themeBtn ? themeBtn.querySelector('.icon') : null;
    const moonIcon = "🌙";
    const sunIcon = "☀️";

    function applyTheme(themeName) {
        htmlElement.setAttribute('data-theme', themeName);
        localStorage.setItem('theme', themeName);
        if (iconSpan) {
            iconSpan.textContent = themeName === 'dark' ? sunIcon : moonIcon;
        }
    }

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        applyTheme(savedTheme);
    } else if (systemPrefersDark) {
        applyTheme('dark');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    /* =====================================================
       3. MENU HAMBÚRGUER (NOVO)
       ===================================================== */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('nav ul');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            // Alterna a classe 'active' no botão (vira X) e no menu (aparece)
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Acessibilidade: atualiza o estado para leitores de tela
            const isActive = hamburger.classList.contains('active');
            hamburger.setAttribute('aria-expanded', isActive);
        });

        // Fecha o menu se clicar em um link (opcional, bom para UX)
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});
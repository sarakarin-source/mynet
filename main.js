/*
    js/main.js
    Ponto de entrada do catálogo. Importa os dados (categories) e os componentes
    que geram os carrosséis. Executa ao carregar o DOM e:
    - restaura o perfil ativo (nome/imagem) salvo em localStorage
    - itera `categories` e injeta carrosséis no container `#main-content`
*/
import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) kidsLink.textContent = nomePerfil;
        // imagem salva como filename (ex: perfil-1.jpg) — construir o caminho relativo correto
        if (profileIcon) profileIcon.src = `../assests/${imagemPerfil}`;
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});

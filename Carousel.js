/*
  components/Carousel.js
  Gera um bloco de carrossel (seção) para uma categoria.
  - Recebe `category` (objeto com `title` e `items`)
  - Cria o header (título + indicadores) e uma linha de cards
  - Para cada item chama `createCard(item)` (componente Card)
  - Retorna um elemento DOM pronto para ser inserido no container principal
*/
import { createCard } from './Card.js';

export function createCarousel(category) {
    const section = document.createElement('div');
    section.className = 'slider-section';

    // Header for Title and Indicators
    const header = document.createElement('div');
    header.className = 'slider-header';

    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title;

    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    header.appendChild(title);
    header.appendChild(indicators);
    section.appendChild(header);

    const row = document.createElement('div');
    row.className = 'movie-row';

    category.items.forEach(item => {
        const card = createCard(item);
        row.appendChild(card);
    });

    section.appendChild(row);
    return section;
}

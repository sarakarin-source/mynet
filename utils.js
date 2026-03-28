/*
  js/utils.js
  Funções utilitárias usadas pelos componentes do catálogo.
  - getYouTubeId(url): extrai o ID do vídeo de uma URL do YouTube (ou retorna um fallback)
  - getRandomMatchScore(): gera um valor percentual de 'match' para exibir no cartão
  - getRandomDuration(hasProgress): retorna texto de duração ou número de temporadas
  - getRandomAgeBadge(): retorna um badge de idade aleatório (texto + classe)
*/
export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    return url.split('/').pop();
}

export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}

/*
  script.js
  - Gerencia o tema (dark / light) com persistência em localStorage
  - Gerencia seleção de perfil (salva nome e imagem no localStorage)
  - Fornece navegação por teclado entre perfis e atalhos (Ctrl/Cmd+T)
  Notas:
  - `perfilAtivoNome` e `perfilAtivoImagem` são salvos para uso na página do catálogo
  - `perfilAtivoImagem` guarda apenas o nome do arquivo (ex: perfil-1.jpg) para facilitar caminhos relativos
*/
(function(){
  const THEME_KEY = 'theme';
  const PROFILE_KEY = 'selectedProfile';
  const body = document.body;
  const toggleBtn = document.getElementById('theme-toggle');
  let profiles = [];

  // Aplica o tema visual na página.
  // - 'light': adiciona `data-theme="light"` no body (CSS ajusta variáveis)
  // - 'dark': remove o atributo para usar as variáveis do :root
  // Também atualiza estado/etiqueta do botão para acessibilidade.
  function applyTheme(theme){
    if(theme === 'light'){
      body.setAttribute('data-theme','light');
      if(toggleBtn){ toggleBtn.setAttribute('aria-pressed','true'); toggleBtn.textContent = 'escuro'; }
    } else {
      // dark: remover atributo para usar variáveis padrão do :root
      body.removeAttribute('data-theme');
      if(toggleBtn){ toggleBtn.setAttribute('aria-pressed','false'); toggleBtn.textContent = 'claro'; }
    }
  }

  // Inicializa o tema a partir do localStorage ou preferência do sistema
  function initTheme(){
    const stored = localStorage.getItem(THEME_KEY);
    if(stored){ applyTheme(stored); }
    else {
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      applyTheme(prefersLight ? 'light' : 'dark');
    }
  }

  // Alterna o tema e persiste a escolha no localStorage
  function toggleTheme(){
    const current = body.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  }

  // Marca o perfil ativo no DOM e persiste informações úteis para outras páginas
  // - salva `perfilAtivoNome` com o nome do perfil
  // - salva `perfilAtivoImagem` apenas com o nome do arquivo (ex: perfil-1.jpg)
  function selectProfile(el){
    profiles.forEach(p=> p.classList.remove('active'));
    if(!el) return localStorage.removeItem(PROFILE_KEY);
    el.classList.add('active');
    const name = el.dataset.profile || el.querySelector('figcaption')?.textContent?.trim();
    // salvar nome para uso na página do catálogo
    if(name) localStorage.setItem('perfilAtivoNome', name);
    // salvar também em chave genérica (mantém compatibilidade com código anterior)
    if(name) localStorage.setItem(PROFILE_KEY, name);
    // salvar apenas o nome do arquivo da imagem para uso em páginas em subpastas
    const imgSrc = el.querySelector('img')?.getAttribute('src') || '';
    const imgFileName = imgSrc.split('/').pop();
    if(imgFileName) localStorage.setItem('perfilAtivoImagem', imgFileName);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    initTheme();
    if(toggleBtn) toggleBtn.addEventListener('click', toggleTheme);

    // inicializar lista de perfis após DOM pronto
    profiles = Array.from(document.querySelectorAll('.profile'));

    // restaurar perfil salvo
    const saved = localStorage.getItem(PROFILE_KEY);
    if(saved){
      const found = profiles.find(p => (p.dataset.profile || '').toLowerCase() === saved.toLowerCase() || (p.querySelector('figcaption')?.textContent || '').trim() === saved);
      if(found) selectProfile(found);
    }

    // seleção por clique e navegação por teclado (Enter / Space / ArrowLeft / ArrowRight)
    profiles.forEach((p, idx) => {
      p.addEventListener('click', (e)=>{
        // prevenir navegação padrão para garantir que gravemos no localStorage
        if(e) e.preventDefault();
        selectProfile(p);
        // se houver um link interno, navegar para ele após salvar
        const a = p.querySelector('a[href]');
        if(a){ window.location.href = a.getAttribute('href'); }
      });
      p.addEventListener('keydown', (e)=>{
        if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectProfile(p); const a = p.querySelector('a[href]'); if(a){ window.location.href = a.getAttribute('href'); } }
        else if(e.key === 'ArrowRight'){ e.preventDefault(); const next = profiles[(idx+1) % profiles.length]; next.focus(); }
        else if(e.key === 'ArrowLeft'){ e.preventDefault(); const prev = profiles[(idx-1 + profiles.length) % profiles.length]; prev.focus(); }
      });
    });

    // atalho global: Ctrl/Cmd + T para alternar tema
    document.addEventListener('keydown', (e)=>{
      if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 't'){
        e.preventDefault(); toggleTheme();
      }
    });
  });
})();

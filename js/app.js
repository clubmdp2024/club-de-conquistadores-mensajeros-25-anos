const enlaces = {
  hojasDeVidaCanva: 'https://www.canva.com/design/DAHMMTHPk7s/WS13XEA9C3FDjBMX71lx2A/view',
  cronogramaCanva: 'https://www.canva.com/design/DAGiwU4xQdI/NYQCRaEW3v9CKKtXDqaQPQ/view',
  fotosDrive: 'https://drive.google.com/drive/folders/REEMPLAZA_AQUI_CARPETA_DE_FOTOS',
  instagram: 'https://www.instagram.com/mensa_jerosdeesperanza/'
};

const nav = [
  ['index.html', 'Inicio'],
  ['historia.html', 'Historia'],
  ['hojas-de-vida.html', 'Hojas de vida'],
  ['cronograma.html', 'Cronograma'],
  ['vision-mision-proposito.html', 'Visión / Misión'],
  ['registro-fotografico.html', 'Registro fotográfico']
];

function renderHeader(){
  const header = document.querySelector('[data-header]');
  if(!header) return;
  const current = location.pathname.split('/').pop() || 'index.html';
  header.innerHTML = `
    <nav class="navbar">
      <a class="brand" href="index.html" aria-label="Inicio">
        <img src="assets/logo-club-25.png" alt="Logo Club Mensajeros de Esperanza">
        <span><b>Mensajeros</b><small>de Esperanza</small></span>
      </a>
      <button class="menu-toggle" aria-label="Abrir menú"><span></span><span></span><span></span></button>
      <div class="nav-links">
        ${nav.map(([href,label]) => `<a class="${current===href?'active':''}" href="${href}">${label}</a>`).join('')}
      </div>
    </nav>`;
  const btn = header.querySelector('.menu-toggle');
  const links = header.querySelector('.nav-links');
  btn.addEventListener('click', () => links.classList.toggle('open'));
}

function renderFooter(){
  const footer = document.querySelector('[data-footer]');
  if(!footer) return;
  footer.innerHTML = `
    <div class="footer-inner footer-social">
      <div>
        <p>Club Mensajeros de Esperanza · 25 años · Con Cristo hasta el final</p>
        <small>Sitio institucional editable para historia, archivos, cronograma y memorias.</small>
      </div>
      <a class="instagram-link" href="${enlaces.instagram}" target="_blank" rel="noopener">Instagram del club</a>
    </div>`;
}

function setupEmbeds(){
  const cvFrame = document.getElementById('cvCanvaFrame');
  const cvBtn = document.getElementById('cvCanvaBtn');
  const croFrame = document.getElementById('cronogramaCanvaFrame');
  const croBtn = document.getElementById('cronogramaCanvaBtn');
  const driveBtn = document.getElementById('driveFotosBtn');

  if(cvFrame){ cvFrame.src = enlaces.hojasDeVidaCanva; }
  if(cvBtn){ cvBtn.href = enlaces.hojasDeVidaCanva.replace('/view?embed','/view'); }
  if(croFrame){ croFrame.src = enlaces.cronogramaCanva; }
  if(croBtn){ croBtn.href = enlaces.cronogramaCanva.replace('/view?embed','/view'); }
  if(driveBtn){ driveBtn.href = enlaces.fotosDrive; }
}

function revealOnScroll(){
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('show'); });
  }, { threshold: 0.12 });
  items.forEach(item => observer.observe(item));
}

renderHeader();
renderFooter();
setupEmbeds();
revealOnScroll();

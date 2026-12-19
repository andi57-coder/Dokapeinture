// ===== Menu mobile =====
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu-mobile');

function basculerMenu(ouvrir) {
  menu.classList.toggle('ouvert', ouvrir);
  document.body.classList.toggle('menu-ouvert', ouvrir);
  burger.setAttribute('aria-expanded', ouvrir);
  burger.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
}
burger.addEventListener('click', () => basculerMenu(!menu.classList.contains('ouvert')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => basculerMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') basculerMenu(false); });

// ===== Le nuancier des services apparaît quand on arrive dessus =====
const nuancier = document.querySelector('.nuancier');
if (nuancier) {
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entrees => {
      if (entrees[0].isIntersecting) { nuancier.classList.add('visible'); obs.disconnect(); }
    }, { threshold: 0.15 });
    obs.observe(nuancier);
  } else {
    nuancier.classList.add('visible');
  }
}

// ===== Visionneuse photo (page chantiers) =====
// Sans JavaScript, chaque vignette reste un simple lien vers la grande photo.
const visionneuse = document.querySelector('.visionneuse');
if (visionneuse && typeof visionneuse.showModal === 'function') {
  const photos = [...document.querySelectorAll('a.photo')];
  const vImg = visionneuse.querySelector('img');
  const vLegende = visionneuse.querySelector('figcaption');
  const vCompteur = visionneuse.querySelector('.v-compteur');
  let index = 0;

  function afficher(i) {
    index = (i + photos.length) % photos.length;
    const lien = photos[index];
    vImg.src = lien.href;
    vImg.alt = lien.querySelector('img').alt;
    vLegende.textContent = lien.dataset.legende || '';
    vCompteur.textContent = (index + 1) + ' / ' + photos.length;
  }

  photos.forEach((lien, i) => lien.addEventListener('click', e => {
    e.preventDefault();
    afficher(i);
    visionneuse.showModal();
    document.body.classList.add('visionneuse-ouverte');
  }));

  visionneuse.querySelector('.v-prec').addEventListener('click', () => afficher(index - 1));
  visionneuse.querySelector('.v-suiv').addEventListener('click', () => afficher(index + 1));
  visionneuse.querySelector('.v-fermer').addEventListener('click', () => visionneuse.close());
  visionneuse.addEventListener('close', () => document.body.classList.remove('visionneuse-ouverte'));

  // Clic en dehors de la photo = fermer
  visionneuse.addEventListener('click', e => {
    if (e.target === visionneuse || e.target.tagName === 'FIGURE') visionneuse.close();
  });

  // Flèches du clavier
  visionneuse.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') afficher(index - 1);
    if (e.key === 'ArrowRight') afficher(index + 1);
  });

  // Glisser du doigt sur mobile
  let departX = null;
  visionneuse.addEventListener('touchstart', e => { departX = e.touches[0].clientX; }, { passive: true });
  visionneuse.addEventListener('touchend', e => {
    if (departX === null) return;
    const ecart = e.changedTouches[0].clientX - departX;
    if (Math.abs(ecart) > 50) afficher(index + (ecart < 0 ? 1 : -1));
    departX = null;
  });
}

// ===== Année automatique dans le pied de page =====
document.querySelectorAll('.annee').forEach(el => el.textContent = new Date().getFullYear());

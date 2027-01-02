(() => {
  function enhance() {
    const cue = document.querySelector('#scroll-cue');
    if (cue && !document.querySelector('#welcome')) {
      const nextSection = document.querySelector('main > section:nth-of-type(2)');
      if (nextSection?.id) cue.setAttribute('href', `#${nextSection.id}`);
    }
    const card = document.querySelector('.venue-card');
    if (card && !card.querySelector('.v4-venue-image')) {
      const figure = document.createElement('figure');
      figure.className = 'v4-venue-image';
      const image = document.createElement('img');
      image.src = '../assets/images/venue-garden-v4.webp';
      image.alt = 'A jasmine canopy and blush flowers beside an ivory garden pavilion';
      image.width = 1536; image.height = 1024;
      image.loading = 'lazy'; image.decoding = 'async';
      figure.append(image); card.prepend(figure);
    }
    const eventGrid = document.querySelector('.event-grid');
    if (eventGrid) {
      const section = eventGrid.closest('section');
      section?.querySelectorAll('.section-kicker, h2').forEach(el => {
        if (!el.textContent?.trim()) el.remove();
      });
    }
  }
  enhance();
  const root = document.querySelector('#app');
  if (root) new MutationObserver(enhance).observe(root, { childList:true });
})();

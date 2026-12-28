/* Native, accessible photo gallery. Without JS the photos open as normal links. */
(() => {
  'use strict';
  const dialog = document.querySelector('#lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const photos = Array.from(document.querySelectorAll('a.photo'));
  if (!photos.length) return;
  const large = document.querySelector('#large-image');
  const caption = document.querySelector('#lightcaption');
  const count = document.querySelector('#counter');
  const close = dialog.querySelector('.close');
  let current = 0;
  let trigger = null;
  let previousOverflow = '';
  function show(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    const image = link.querySelector('img');
    large.src = link.href;
    large.alt = image.alt;
    caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
    count.textContent = `${current+1} z ${photos.length}`;
  }
  photos.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault();
      trigger = link;
      show(index);
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      close.focus();
    });
  });
  dialog.querySelector('.prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.next-image').addEventListener('click', () => show(current + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    large.removeAttribute('src');
    trigger?.focus({preventScroll:true});
  });
})();

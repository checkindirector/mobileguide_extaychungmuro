import {ui} from './data.js';

export function photoStrip(photos, t, img, {showCaption = true} = {}) {
  return `<div class="photo-strip">
    <div class="strip-track">${photos.map(([name,caption]) => `<button type="button" data-photo="${name}" data-caption="${t(caption)}" aria-label="${t(caption)} · ${t(ui.photo)}">
      <img src="${img(name)}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>
    <div class="strip-controls">
      ${showCaption ? `<span class="strip-caption">${t(photos[0][1])}</span>` : ''}
      <button type="button" aria-label="${t(ui.prev)}" disabled>‹</button>
      <span class="strip-count" aria-live="polite">1 / ${photos.length}</span>
      <button type="button" aria-label="${t(ui.next)}">›</button>
    </div></div>`;
}

export function connectStrip(root) {
  const track = root.querySelector('.strip-track');
  if (!track) return;
  const [prev,next] = root.querySelectorAll('.strip-controls button');
  const caption = root.querySelector('.strip-caption');
  const photos = track.children;
  const index = () => Math.max(0,Math.min(photos.length-1,Math.round(track.scrollLeft / track.clientWidth)));
  const move = delta => track.scrollTo({
    left:(index()+delta)*track.clientWidth,
    behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  track.onscroll = () => {
    if (!track.clientWidth) return;
    const i = index();
    prev.disabled = i === 0;
    next.disabled = i === photos.length-1;
    if (caption) caption.textContent = photos[i].dataset.caption;
    root.querySelector('.strip-count').textContent = `${i+1} / ${photos.length}`;
  };
}

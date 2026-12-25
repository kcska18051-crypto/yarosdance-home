(() => {
  const picture = document.querySelector('.hero-media');
  const mobile = matchMedia(picture.querySelector('source').media);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const poster = picture.querySelector('img');
  const hero = picture.closest('.t396__artboard');
  const video = document.createElement('video');
  video.autoplay = video.muted = video.defaultMuted = video.playsInline = video.loop = true;
  video.preload = 'none';
  video.setAttribute('aria-hidden', 'true');
  let visible = false, ready = false;
  function sync() {
    if (!mobile.matches) {

      if (video.hasAttribute('src')) {
        video.pause();
        video.removeAttribute('src');
        video.load();
        video.remove();
      }
      return;
    }

    const save = navigator.connection?.saveData || /^(slow-)?2g$/.test(navigator.connection?.effectiveType);
    if (!visible || document.hidden || !ready || still.matches || save) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) {
      video.style.visibility = 'hidden';
      video.className = 'hero-motion';
      picture.after(video);
      video.src = 'assets/school/hero-mobile.mp4';
    }
    if (video.paused) video.play().catch(() => {
      if (video.paused) video.style.visibility = 'hidden';
    });
  }
  video.onplaying = () => { video.style.visibility = 'visible'; };
  video.onerror = () => { video.style.visibility = 'hidden'; };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
  mobile.addEventListener('change', sync);
  still.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  const loaded = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    ready = true;
    sync();
  }));
  if (poster.complete) loaded();
  else {
    poster.addEventListener('load', loaded, {once:true});
    poster.addEventListener('error', loaded, {once:true});
  }
})();

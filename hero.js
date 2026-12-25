(() => {
  const picture = document.querySelector('.hero-media');
  const mobile = matchMedia(picture.querySelector('source').media);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const poster = picture.querySelector('img');
  const hero = picture.closest('.t396__artboard');
  const video = document.createElement('video');
  video.muted = video.defaultMuted = video.playsInline = video.loop = true;
  video.preload = 'none';
  video.setAttribute('aria-hidden', 'true');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'hero-play';
  let visible = false, ready = false, manual = false, stopped = false;
  function label(playing) {
    button.classList.toggle('playing', playing);
    button.setAttribute('aria-label', playing ? 'Приостановить видео' : 'Воспроизвести видео');
  }
  function sync() {
    if (!mobile.matches) {
      button.remove();
      if (video.hasAttribute('src')) {
        video.pause();
        video.removeAttribute('src');
        video.load();
        video.remove();
      }
      return;
    }
    if (!button.isConnected) hero.append(button);
    const save = navigator.connection?.saveData || /^(slow-)?2g$/.test(navigator.connection?.effectiveType);
    if (!visible || document.hidden || stopped || (!manual && (!ready || still.matches || save))) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) {
      video.style.visibility = 'hidden';
      video.className = 'hero-motion';
      picture.after(video);
      video.src = 'assets/school/hero-mobile.mp4';
    }
    if (video.paused) video.play().catch(() => label(false));
  }
  label(false);
  video.onplaying = () => {
    video.style.visibility = 'visible';
    label(true);
  };
  video.onpause = () => label(false);
  video.onerror = () => {
    video.style.visibility = 'hidden';
    button.hidden = true;
  };
  button.onclick = () => {
    stopped = !video.paused;
    manual = !stopped;
    sync();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(hero);
  mobile.addEventListener('change', sync);
  still.addEventListener('change', () => { manual = false; sync(); });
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

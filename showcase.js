(() => {
  const story = document.querySelector('[data-showcase]');
  if (!story) return;

  const gallery = story.querySelector('.showcase-gallery');
  const track = story.querySelector('[data-showcase-track]');
  const controls = story.querySelector('[data-showcase-controls]');
  const previous = story.querySelector('[data-showcase-prev]');
  const next = story.querySelector('[data-showcase-next]');
  const select = story.querySelector('[data-showcase-select]');
  const indexLabel = story.querySelector('[data-showcase-index]');
  const progress = story.querySelector('[data-showcase-progress]');
  const slides = [...story.querySelectorAll('[data-project-slide]')];
  const chapters = [...story.querySelectorAll('[data-project-chapter]')];
  if (!slides.length || slides.length !== chapters.length) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = window.matchMedia('(max-width: 820px)');
  let active = -1;
  let requestedScroll = null;
  let gesture = null;
  let frame = 0;

  const clampIndex = index => Math.min(slides.length - 1, Math.max(0, index));
  const pad = number => String(number).padStart(2, '0');

  function activate(index) {
    if (index === active) return;
    active = index;
    track.style.setProperty('--project-index', index);
    progress.style.setProperty('--project-progress', (index + 1) / slides.length);
    indexLabel.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
    select.value = String(index);
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', String(i !== index));
      chapters[i].classList.toggle('is-current', i === index);
    });
  }

  function chapterLine() {
    const styles = getComputedStyle(gallery);
    if (stacked.matches && styles.position === 'sticky') {
      return Math.min(innerHeight - 36, gallery.offsetHeight + parseFloat(styles.top) + 34);
    }
    return innerHeight * .48;
  }

  function navigate(index) {
    const target = clampIndex(index);
    activate(target);
    const top = Math.max(0, scrollY + chapters[target].getBoundingClientRect().top - chapterLine() + 10);
    requestedScroll = { top, until: performance.now() + 1000 };
    window.scrollTo({ top, behavior: motion.matches ? 'instant' : 'smooth' });
  }

  function readPage() {
    frame = 0;
    if (gesture?.dragging) return;
    if (requestedScroll) {
      if (Math.abs(scrollY - requestedScroll.top) < 3) requestedScroll = null;
      else if (performance.now() < requestedScroll.until) return;
      else requestedScroll = null;
    }
    const bounds = story.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;

    const line = chapterLine();
    let current = 0;
    for (const chapter of chapters) {
      if (chapter.getBoundingClientRect().top > line) break;
      current = Number(chapter.dataset.projectChapter);
    }
    activate(current);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(readPage);
  }

  previous.addEventListener('click', () => navigate(active - 1));
  next.addEventListener('click', () => navigate(active + 1));
  select.addEventListener('change', () => navigate(Number(select.value)));

  track.addEventListener('keydown', event => {
    const destinations = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1 };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    navigate(destinations[event.key]);
  });

  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    requestedScroll = null;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    track.setPointerCapture(event.pointerId);
  });

  track.addEventListener('pointermove', event => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      gesture.dragging = true;
      track.classList.add('is-dragging');
    }
    if (!gesture.dragging) return;
    const atEnd = active === 0 && dx > 0 || active === slides.length - 1 && dx < 0;
    const offset = atEnd ? dx * .25 : dx;
    track.style.setProperty('--project-drag', `${offset}px`);
  });

  function finishGesture(event) {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dx = event.clientX - gesture.x;
    const change = event.type === 'pointerup' && gesture.dragging && Math.abs(dx) > Math.min(85, Math.max(34, track.clientWidth * .12));
    gesture = null;
    track.classList.remove('is-dragging');
    track.style.removeProperty('--project-drag');
    if (change) navigate(active + (dx < 0 ? 1 : -1));
    else schedule();
  }

  track.addEventListener('pointerup', finishGesture);
  track.addEventListener('pointercancel', finishGesture);
  track.addEventListener('lostpointercapture', finishGesture);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('wheel', () => { requestedScroll = null; }, { passive: true });
  document.addEventListener('toggle', schedule, true);

  activate(0);
  story.classList.add('is-enhanced');
  controls.hidden = false;
  schedule();
})();

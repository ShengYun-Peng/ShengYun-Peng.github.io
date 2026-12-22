// Pause when a demo leaves the viewport, its example is hidden, or the
// visitor changes tabs. Explicit play/pause choices override the default.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const players = new Map();
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) players.get(entry.target)(entry.isIntersecting);
});

export function watchMotion(element, update) {
  let visible = false;
  let preference;
  function refresh(inView = visible) {
    visible = inView;
    update(visible && !document.hidden && (preference ?? !reduced.matches));
  }
  players.set(element, refresh);
  observer.observe(element);
  return enabled => {
    preference = enabled;
    refresh();
  };
}

function refreshPlayers() {
  players.forEach(refresh => refresh());
}
document.addEventListener('visibilitychange', refreshPlayers);
reduced.addEventListener('change', refreshPlayers);

// These silent diagrams have labels right down to the bottom edge. Leave
// native controls as a fallback and put the enhanced controls below the film.
function setupMovie(player, video, toggle) {
  const bar = player.querySelector('.movie-controls');
  const range = bar.querySelector('input');
  const clock = bar.querySelector('span');
  const expand = bar.querySelector('[data-expand]');
  const stamp = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

  function update() {
    if (!Number.isFinite(video.duration)) return;
    range.disabled = false;
    range.max = video.duration;
    range.value = video.currentTime;
    clock.textContent = stamp(video.currentTime) + ' / ' + stamp(video.duration);
    range.setAttribute('aria-valuetext', clock.textContent);
  }
  video.addEventListener('loadedmetadata', update);
  video.addEventListener('timeupdate', update);
  video.addEventListener('click', toggle);
  range.addEventListener('input', () => {
    if (!video.paused) toggle();
    video.currentTime = Number(range.value);
  });
  if (document.fullscreenEnabled || !video.webkitEnterFullscreen) {
    expand.hidden = false;
    function updateLabel() {
      const expanded = document.fullscreenElement === player || player.classList.contains('expanded');
      expand.setAttribute('aria-label', expanded ? 'Exit full screen' : 'Full screen');
      expand.querySelector('i').className = expanded ? 'fas fa-compress' : 'fas fa-expand';
    }
    function collapse() {
      player.classList.remove('expanded');
      updateLabel();
      expand.focus({ preventScroll: true });
    }
    expand.addEventListener('click', async () => {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (player.classList.contains('expanded')) return collapse();
      try {
        await player.requestFullscreen();
      } catch {
        // Browsers that decline full screen can still use the whole tab.
        player.classList.add('expanded');
        updateLabel();
      }
    });
    player.addEventListener('fullscreenchange', updateLabel);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && player.classList.contains('expanded')) collapse();
    });
  } else if (video.webkitEnterFullscreen) {
    expand.hidden = false;
    expand.addEventListener('click', () => video.webkitEnterFullscreen());
  }
  video.controls = false;
  bar.hidden = false;
  update();
}

document.querySelectorAll('[data-motion]').forEach(element => {
  const video = element.querySelector('video');
  const toggle = element.querySelector('[data-toggle-motion]');
  async function playClip() {
    try {
      await video.play();
    } catch (error) {
      // WEBrick can return 304 for If-Range, leaving Chrome with an
      // incomplete cached MP4. Retry that load once with a fresh URL.
      if (error.name !== 'NotSupportedError' || !element.hasAttribute('data-running')) throw error;
      const source = new URL(video.src);
      source.searchParams.set('reload', Date.now());
      video.src = source.href;
      await video.play();
    }
  }
  const setPlaying = watchMotion(element, playing => {
    element.toggleAttribute('data-running', playing);
    if (toggle) toggle.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    if (!video) return;
    if (!playing) {
      video.pause();
      return;
    }
    playClip().catch(error => {
      // A quick scroll may interrupt a pending play request.
      if (error.name === 'AbortError') return;
      console.warn('Playback unavailable', video.currentSrc, error.name, error.message, video.error?.message);
      setPlaying(false);
    });
  });
  // The last part of the scripted VeriWorld example shows the completed cube.
  if (video && video.closest('.art-veriworld')) {
    video.addEventListener('timeupdate', () => {
      video.closest('.art-veriworld').classList.toggle('verified', video.currentTime >= video.duration * .82);
    });
  }
  // Homepage previews loop silently. Only the project page has playback controls.
  if (!toggle) return;
  function changePlayback() {
    setPlaying(!element.hasAttribute('data-running'));
  }
  toggle.addEventListener('click', changePlayback);
  setupMovie(element, video, changePlayback);
});

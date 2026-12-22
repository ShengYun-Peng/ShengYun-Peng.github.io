// Without JavaScript, the page shows all examples and experiments.
document.querySelectorAll('.paper-project [data-switcher]').forEach(function (group) {
  const controls = group.querySelector('.switch');
  const buttons = controls.querySelectorAll('button');

  function select(selected) {
    buttons.forEach(function (button) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(button === selected));
      panel.hidden = button !== selected;
      if (panel.hidden) panel.querySelectorAll('video').forEach(video => video.pause());
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () { select(button); });
  });
  select(buttons[0]);
  controls.hidden = false;
});

const bibtex = document.getElementById('bibtex');
document.querySelector('.paper-project a[href="#bibtex"]').addEventListener('click', function () {
  bibtex.open = true;
});
if (location.hash === '#bibtex') bibtex.open = true;

const copyCitation = bibtex.querySelector('button');
const citationText = bibtex.querySelector('pre');
const copyStatus = bibtex.querySelector('[role="status"]');
copyCitation.hidden = false;
copyCitation.addEventListener('click', async function () {
  try {
    await navigator.clipboard.writeText(citationText.textContent);
    copyStatus.textContent = 'Copied!';
  } catch {
    window.getSelection().selectAllChildren(citationText);
    copyStatus.textContent = 'Citation selected. Use your device’s Copy command.';
  }
});
bibtex.addEventListener('toggle', function () { copyStatus.textContent = ''; });

// Each rectangle is [left, top, width, height] as percentages of the original
// figure. The overlay buttons and the named controls open the same views.
function setupFigureExplorer(figure, dialog) {
  const canvas = figure.querySelector('.figure-canvas');
  const original = canvas.querySelector('img');
  const controls = Array.from(figure.querySelectorAll('[data-region]'));
  const notes = figure.querySelectorAll('template');
  const caption = figure.querySelector('figcaption');
  const full = [0, 0, 100, 100];
  const regions = Array.from(figure.querySelectorAll('[data-box]'), (button, i) => ({
    label: button.getAttribute('aria-label'),
    box: button.dataset.box.split(' ').map(Number),
    image: original,
    note: notes[i].content
  }));
  const overview = { label: 'Full figure', box: full, image: original, note: caption };
  const samples = Array.from(document.querySelectorAll('[data-inspect]'));
  const gallery = samples.map(button => {
    const image = button.querySelector('img');
    const note = document.createElement('p');
    note.textContent = image.alt;
    return { label: button.dataset.inspect, box: full, image, note };
  });

  const stage = dialog.querySelector('.zoom-image');
  const body = dialog.querySelector('.zoom-body');
  const image = stage.querySelector('img');
  const info = dialog.querySelector('.zoom-text');
  const title = dialog.querySelector('h2');
  const counter = dialog.querySelector('.zoom-position');
  let views, index, active;
  let magnified = false;

  // Fit the requested crop inside the stage without changing its aspect ratio.
  // Keeping one full-resolution image lets CSS animate between nearby regions.
  function focusImage(box, point) {
    if (!dialog.open || !image.naturalWidth) return;
    const [x, y, w, h] = box;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const scaledHeight = width * image.naturalHeight / image.naturalWidth;
    const fit = Math.min(100 / w, height * 100 / (scaledHeight * h));
    let left = (width - width * w * fit / 100) / 2 - width * x * fit / 100;
    let top = (height - scaledHeight * h * fit / 100) / 2 - scaledHeight * y * fit / 100;
    const factor = magnified ? 2.25 : 1;
    if (magnified) {
      left = point.x + (left - point.x) * factor;
      top = point.y + (top - point.y) * factor;
    }
    image.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + fit * factor + ')';
    image.style.clipPath = 'inset(' + [y, 100 - x - w, 100 - y - h, x].join('% ') + '%)';
    stage.setAttribute('aria-pressed', String(magnified));
    stage.setAttribute('aria-label', magnified ? 'Zoom out' : 'Zoom in');
  }

  function refit() {
    if (!dialog.open) return;
    magnified = false;
    focusImage(active.box);
  }

  function show(i, opening) {
    index = i;
    active = index < 0 ? overview : views[index];
    const nextSrc = active.image.currentSrc || active.image.src;
    const changed = image.src !== nextSrc;
    const aspect = active.image.naturalWidth / active.image.naturalHeight;
    body.classList.toggle('wide', aspect * active.box[2] / active.box[3] > 6);
    title.textContent = active.label;
    counter.textContent = index < 0 ? 'Full figure' : (index + 1) + ' of ' + views.length;
    info.replaceChildren(active.note.cloneNode(true));
    image.alt = active.image.alt;
    if (changed) image.src = nextSrc;
    if (opening) dialog.showModal();
    dialog.scrollTop = 0;
    if (changed || opening) {
      stage.classList.add('instant');
      magnified = false;
      focusImage(full);
      stage.getBoundingClientRect();
      stage.classList.remove('instant');
    }
    refit();
  }

  function open(items, i) {
    views = items;
    show(i, true);
  }

  function step(direction) {
    const next = index < 0 && direction < 0 ? views.length - 1 : index + direction;
    show((next + views.length) % views.length, false);
  }

  function highlight(key) {
    controls.forEach(button => button.classList.toggle('targeted', button.dataset.region === key));
  }

  controls.forEach(button => {
    const key = button.dataset.region;
    button.addEventListener('pointerenter', () => highlight(key));
    button.addEventListener('pointerleave', () => highlight(null));
    button.addEventListener('focus', () => highlight(key));
    button.addEventListener('blur', () => highlight(null));
    button.addEventListener('click', () => open(regions, Number(key)));
  });
  canvas.addEventListener('click', event => {
    if (!event.target.closest('button')) open(regions, -1);
  });
  samples.forEach((button, i) => button.addEventListener('click', () => open(gallery, i)));

  dialog.querySelector('.zoom-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.zoom-prev').addEventListener('click', () => step(-1));
  dialog.querySelector('.zoom-next').addEventListener('click', () => step(1));
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  });
  dialog.addEventListener('close', () => highlight(null));
  stage.addEventListener('click', event => {
    magnified = !magnified;
    const rect = stage.getBoundingClientRect();
    const point = event.detail ? { x: event.clientX - rect.left, y: event.clientY - rect.top }
                              : { x: rect.width / 2, y: rect.height / 2 };
    focusImage(active.box, point);
  });
  image.addEventListener('load', refit);
  new ResizeObserver(refit).observe(stage);
  figure.querySelectorAll('[hidden]').forEach(el => { el.hidden = false; });
}

const explorer = document.querySelector('.figure-explorer');
const zoomDialog = document.querySelector('.paper-zoom');
if (explorer && zoomDialog && zoomDialog.showModal) setupFigureExplorer(explorer, zoomDialog);

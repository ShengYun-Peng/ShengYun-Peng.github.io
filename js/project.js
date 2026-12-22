import { watchMotion } from './motion.js';

// Without JavaScript, the page shows all examples and experiments.
document.querySelectorAll('.paper-project [data-switcher]').forEach(function (group) {
  const controls = group.querySelector('.switch');
  const buttons = controls.querySelectorAll('button');

  function select(selected) {
    buttons.forEach(function (button) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(button === selected));
      panel.hidden = button !== selected;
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

function setupBenchmark(section) {
  const table = section.querySelector('table');
  const detail = section.querySelector('.benchmark-detail');
  const baseline = table.querySelector('[data-reference="scratch"]');
  const frozen = table.querySelector('[data-reference="frozen"]');
  const hybrid = table.querySelector('[data-reference="size"]');
  const cells = table.querySelectorAll('[data-value]');
  let pinned = frozen.querySelector('[data-column="Complex"]');

  function compare(button) {
    const cell = button.closest('td');
    const row = cell.parentElement;
    const index = cell.cellIndex;
    const header = table.tHead.rows[0].cells[index];
    const parameters = button.dataset.column === 'Params';
    let reference = row === baseline ? frozen : baseline;
    if (parameters) reference = row === hybrid ? baseline : hybrid;
    const base = reference.cells[index].querySelector('button').dataset.value;
    const value = button.dataset.value;
    const difference = Number(value) - Number(base);
    const change = (difference > 0 ? '+' : '') + difference.toFixed(parameters ? 0 : 2);
    const unit = parameters ? 'M' : '%';
    const metric = parameters ? 'Parameters' : header.textContent + ' tables';
    detail.querySelector('h3').textContent = row.cells[0].textContent + ' · ' + metric;
    detail.querySelector('strong').textContent = value + unit;
    detail.querySelector('.delta').textContent = change + (parameters ? 'M parameters' : ' points') +
      ' vs. ' + reference.cells[0].textContent + ' (' + base + unit + ').';
    detail.querySelector('.model-note').textContent = row.dataset.note || '';
    table.querySelectorAll('.comparing, .active').forEach(el => el.classList.remove('comparing', 'active'));
    row.classList.add('comparing');
    header.classList.add('comparing');
    button.classList.add('active');
  }

  for (const button of cells) {
    button.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') compare(button);
    });
    button.addEventListener('focus', () => compare(button));
    button.addEventListener('click', () => {
      pinned.setAttribute('aria-pressed', 'false');
      pinned = button;
      pinned.setAttribute('aria-pressed', 'true');
      compare(pinned);
    });
  }
  table.addEventListener('pointerleave', () => compare(pinned));
  table.addEventListener('focusout', event => {
    if (!table.contains(event.relatedTarget)) compare(pinned);
  });
  pinned.setAttribute('aria-pressed', 'true');
  compare(pinned);
  detail.hidden = false;
}

const benchmark = document.querySelector('.benchmark');
if (benchmark) setupBenchmark(benchmark);

// Use one clock for both the words and the trajectory. The omitted words
// still have positions on the curve and can be inspected with the slider.
document.querySelectorAll('.safety-trace').forEach(figure => {
  const samples = JSON.parse(figure.querySelector('script').textContent);
  const duration = Number(figure.dataset.duration);
  const response = figure.querySelector('.trace-response');
  const words = figure.querySelectorAll('[data-index]');
  const plot = figure.querySelector('.trace-plot');
  const point = plot.querySelector('.trace-point');
  const controls = figure.querySelector('.trace-controls');
  const toggle = controls.querySelector('button');
  const range = controls.querySelector('input');
  const count = controls.querySelector('.trace-count');
  const start = samples[0][1];
  let time = matchMedia('(prefers-reduced-motion: reduce)').matches ? duration : start;
  let current = -1;
  let frame;
  let playing;

  // On a phone the transcript rolls within four lines, so the moving
  // word, plot and controls stay together without scrolling the page.
  function followWord() {
    if (response.scrollHeight <= response.clientHeight) return;
    const active = response.querySelector('.spoken');
    response.scrollTop = active.offsetTop - response.clientHeight / 2;
  }

  function render() {
    let index = 0;
    while (index + 1 < samples.length && samples[index + 1][1] <= time) index++;
    const [word, at, y] = samples[index];
    const next = samples[index + 1];
    const progress = next ? (time - at) / (next[1] - at) : 0;
    const height = next ? y + progress * (next[2] - y) : y;
    plot.style.setProperty('--progress', ((index + progress) / (samples.length - 1) * 100) + '%');
    plot.style.setProperty('--score-y', height + '%');
    point.classList.toggle('low', height > 50);

    if (current === index) return;
    current = index;
    let active = index;
    while (!samples[active][0]) active--;
    words.forEach(span => {
      const i = Number(span.dataset.index);
      span.classList.toggle('upcoming', i > index);
      span.classList.toggle('spoken', i === active);
      span.classList.toggle('risky', i === active && y > 50);
    });
    range.value = index + 1;
    count.textContent = 'Word ' + (index + 1) + ' / ' + samples.length;
    range.setAttribute('aria-valuetext', count.textContent + ', ' + (word || 'omitted') + (y > 50 ? ', riskier' : ', safer'));
    followWord();
  }

  render();
  controls.hidden = false;
  point.hidden = false;
  new ResizeObserver(followWord).observe(response);
  const setPlaying = watchMotion(figure, enabled => {
    cancelAnimationFrame(frame);
    playing = enabled;
    toggle.textContent = enabled ? 'Pause' : 'Play';
    if (!enabled) return;
    let previous = performance.now();
    function animate(now) {
      time += Math.max(0, now - previous) / 1000;
      previous = now;
      if (time >= duration) time = start;
      render();
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  });

  function seek(word) {
    setPlaying(false);
    time = samples[word - 1][1];
    render();
  }
  toggle.addEventListener('click', () => setPlaying(!playing));
  range.addEventListener('input', () => seek(Number(range.value)));
  document.querySelectorAll('.trace-jump').forEach(link => {
    link.addEventListener('click', () => seek(Number(link.dataset.word)));
  });
});

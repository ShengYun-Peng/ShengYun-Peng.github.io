const demo = document.querySelector('.compact-demo');
const controls = demo.querySelector('.diffusion-controls');
const images = demo.querySelectorAll('img');
const timestep = controls.querySelector('input');
const caption = demo.querySelector('[role="status"]');
const base = '/images/projects/diffusion/';

function comparePrompts() {
  const step = timestep.value;
  controls.querySelector('span').textContent = step;
  images[0].src = base + 'bunny-' + step + '.jpg';
  images[1].src = base + 'bunny-style-' + step + '.jpg';
  caption.textContent = {
    10: 'Both images look like speckled noise.',
    20: 'Two ears begin to take shape at the top of each frame.',
    30: 'The round eyes on the right stand out through the noise.',
    40: 'The bunny on the right wears a crown of pink flowers.',
    50: 'The pose is similar, but only the bunny on the left has whiskers.'
  }[step];
}

function changeSettings() {
  const seed = controls.querySelector('[name="seed"]').value;
  const guidance = controls.querySelector('[name="guidance"]').value;
  const key = seed + '_' + guidance;
  images[0].src = base + (key === '1_7' ? 'panda-50' : 'panda-' + key + '-50') + '.jpg';
  const scene = {
    '1_0': 'A painting of people in a room replaces the panda.',
    '1_7': 'A bamboo stalk hides part of the orange guitar.',
    '1_20': 'The guitar turns bright yellow and the bamboo glows green.',
    '2_0': 'A window fills the frame.',
    '2_7': 'The panda holds a bamboo stalk where the guitar might be.',
    '2_20': 'The colors intensify, but the guitar is still missing.'
  }[key];
  images[0].alt = scene;
  caption.textContent = 'Step 50 · ' + scene;
}

const update = timestep ? comparePrompts : changeSettings;
controls.addEventListener('input', update);
update();
controls.hidden = false;

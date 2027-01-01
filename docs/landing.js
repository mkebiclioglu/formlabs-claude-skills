'use strict';

const byId = id => document.getElementById(id);

// Keep the last frame visible while the next PreForm render loads.
const turn = byId('turn');
const angle = byId('angle');
const frameCount = Number(angle.max) + 1;
const frames = Array.from({ length: frameCount }, (_, i) => {
  const image = new Image();
  image.onload = () => {
    if (angle.valueAsNumber === i) showFrame(i);
  };
  image.src = 'demo/turn-' + String(i).padStart(2, '0') + '.png';
  return image;
});

function showFrame(index) {
  angle.value = index;
  angle.setAttribute('aria-valuetext', index * 15 + ' degrees');
  if (!frames[index].naturalWidth) return;
  byId('turnImg').src = frames[index].src;
  byId('deg').textContent = index * 15 + '°';
}

angle.addEventListener('input', () => showFrame(angle.valueAsNumber));
let startX, startFrame;
turn.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  angle.focus({ preventScroll: true });
  turn.setPointerCapture(event.pointerId);
  startX = event.clientX;
  startFrame = angle.valueAsNumber;
});
turn.addEventListener('pointermove', event => {
  if (!event.isPrimary || !turn.hasPointerCapture(event.pointerId)) return;
  const offset = Math.round((event.clientX - startX) * 2 * frameCount / turn.clientWidth);
  showFrame(((startFrame + offset) % frameCount + frameCount) % frameCount);
});

// Reveal the recorded calls without moving the page as the log fills up.
const log = byId('log');
const calls = [...log.children];
const play = byId('play');
let timer;
function finishReplay() {
  clearTimeout(timer);
  timer = undefined;
  calls.forEach(item => { item.hidden = false; });
  byId('final').hidden = false;
  byId('status').textContent = calls.length + ' of ' + calls.length;
  byId('playLabel').textContent = 'Replay';
}
function replay() {
  if (timer !== undefined) {
    finishReplay();
    return;
  }
  byId('calls').open = true;
  calls.forEach(item => { item.hidden = true; });
  byId('final').hidden = true;
  byId('playLabel').textContent = 'Skip';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function step(i) {
    if (i === calls.length) return finishReplay();
    const item = calls[i];
    item.hidden = false;
    byId('status').textContent = (i + 1) + ' of ' + calls.length;
    log.scrollTop = log.scrollHeight;
    timer = setTimeout(() => step(i + 1), Number(item.dataset.wait));
  }
  step(0);
  byId('replay').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}
play.addEventListener('click', replay);
byId('playTop').addEventListener('click', () => {
  if (timer !== undefined) finishReplay();
  replay();
});
byId('calls').addEventListener('toggle', event => {
  if (!event.target.open) finishReplay();
});

const divider = byId('cmpRange');
divider.addEventListener('input', () => {
  byId('cmpAfter').style.clipPath = 'inset(0 0 0 ' + divider.value + '%)';
  byId('cmpHandle').style.left = divider.value + '%';
});

// PreForm estimates from the recorded runs.
const runs = [
  { id: 'to2000', label: 'Tough 2000 V2 · 0.1 mm', time: 6975, mat: '45.6 ml', matK: 'Resin, supports included', layers: '717', layersK: 'Layers at 0.1 mm', img: 'demo/turn-00.png',
    note: 'The demo uses a stiff engineering resin and Supports V2 settings.' },
  { id: 'grey01', label: 'Grey V5 · 0.1 mm', time: 5375, mat: '41.6 ml', matK: 'Resin, supports included', layers: '717', layersK: 'Layers at 0.1 mm', img: 'demo/turn-00.png',
    note: 'This general-purpose resin prints the same 717 layers about 27 minutes faster than Tough 2000.' },
  { id: 'grey005', label: 'Grey V5 · 0.05 mm', time: 10208, mat: '43.1 ml', matK: 'Resin, supports included', layers: '1435', layersK: 'Layers at 0.05 mm', img: 'demo/turn-00.png',
    note: 'Halving the layer height doubles the layer count and nearly doubles the time. Resin barely moves.' },
  { id: 'rigid', label: 'Rigid 10K V1.1 · 0.1 mm', time: 6939, mat: '41.8 ml', matK: 'Resin, supports included', layers: '717', layersK: 'Layers at 0.1 mm', img: 'demo/turn-00.png',
    note: 'Glass-filled, very stiff. Same layers, same tilt, validation clean.' },
  { id: 'to1500', label: 'Tough 1500 V2 · 0.1 mm', time: 6770, mat: '44.6 ml', matK: 'Resin, supports included', layers: '717', layersK: 'Layers at 0.1 mm', img: 'demo/turn-00.png',
    note: 'Springy, polypropylene-like. Same part, same layers, three minutes quicker than Tough 2000.' },
  { id: 'clear', label: 'Clear V5 · 0.1 mm', time: 5164, mat: '42.1 ml', matK: 'Resin, supports included', layers: '717', layersK: 'Layers at 0.1 mm', img: 'demo/turn-00.png',
    note: 'The fastest run in this comparison. Useful when you want to see the bearing seat through the wall.' },
  { id: 'durable', label: 'Durable V2.1 · 0.1 mm', time: 7059, mat: '46.3 ml', matK: 'Resin, supports included', layers: '717', layersK: 'Layers at 0.1 mm', img: 'demo/turn-00.png',
    note: 'Pliable and impact resistant. At 0.1 mm it takes about a minute and a half longer than Tough 2000.' },
  { id: 'batch', label: '6 copies · Tough 2000 V2', time: 9403, mat: '273.8 ml', matK: 'Resin for all six', layers: '717', layersK: 'Layers, same as one part', img: 'demo/batch6.png',
    note: '"Make five more and lay them out." Six parts on one platform take 2 h 37 min, about 26 minutes per part, because the Form 4 exposes a whole layer at once. All six validated clean.' },
  { id: 'fuse', label: 'Fuse 1+ · Nylon 12 · 0.11 mm', time: 12561, mat: '33 g', matK: 'Sintered powder (34.6 ml)', layers: '338', layersK: 'Layers at 0.11 mm', img: 'demo/fuse.png',
    note: 'SLS needs no supports, so the part lies flat in the powder. 1 h 50 min printing plus warm-up and cool-to-removal, 3 h 29 min until the door opens. Cooling to room temperature takes several more hours.' }
];
function printTime(seconds) {
  const minutes = Math.round(seconds / 60);
  return Math.floor(minutes / 60) + ' h ' + (minutes % 60) + ' min';
}

const tbody = byId('tbl').tBodies[0];
function selectRun(run) {
  for (const row of tbody.rows) {
    const active = row.dataset.id === run.id;
    row.classList.toggle('sel', active);
    row.querySelector('button').setAttribute('aria-pressed', active);
  }
  byId('sTime').textContent = printTime(run.time);
  byId('sTimeK').textContent = run.id === 'fuse' ? 'Start to door open' : 'Estimated print time';
  byId('sMat').textContent = run.mat;
  byId('sMatK').textContent = run.matK;
  byId('sLayers').textContent = run.layers;
  byId('sLayersK').textContent = run.layersK;
  byId('sNote').textContent = run.note;
  byId('sImg').src = run.img;
  byId('sImg').alt = run.label;
}
for (const run of runs) {
  const row = tbody.insertRow();
  row.dataset.id = run.id;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = run.label;
  row.insertCell().append(button);
  row.insertCell().textContent = printTime(run.time);
  row.insertCell().textContent = run.mat;
  row.addEventListener('click', () => selectRun(run));
}
selectRun(runs[0]);

// The default commands remain in the HTML for readers without JavaScript.
const commands = byId('commands');
const instruction = byId('instruction');
const methods = {
  claude: {
    lines: [...commands.querySelectorAll('code')].map(node => node.textContent),
    help: instruction.textContent
  },
  mac: {
    lines: ['curl -fsSL https://mkebiclioglu.github.io/formlabs-claude-skills/install.sh | sh'],
    help: 'Run this in your terminal.',
    script: 'install.sh'
  },
  win: {
    lines: ['irm https://mkebiclioglu.github.io/formlabs-claude-skills/install.ps1 | iex'],
    help: 'Run this in PowerShell.',
    script: 'install.ps1'
  }
};
const tabs = document.querySelectorAll('[data-os]');
function setMethod(key) {
  const method = methods[key];
  tabs.forEach(tab => tab.setAttribute('aria-pressed', tab.dataset.os === key));
  instruction.textContent = method.help;
  if (method.script) {
    const link = document.createElement('a');
    link.href = method.script;
    link.textContent = 'Review the installer';
    instruction.append(' ', link, ' before running it. Then open Claude Code and run /formlabs:setup.');
  }
  commands.replaceChildren();
  for (const line of method.lines) {
    const row = document.createElement('div');
    row.className = 'row';
    const code = document.createElement('code');
    code.textContent = line;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = 'Copy';
    copy.setAttribute('aria-live', 'polite');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(line);
        copy.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = 'Selected';
      }
      setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
    });
    row.append(code, copy);
    commands.append(row);
  }
}
tabs.forEach(tab => tab.addEventListener('click', () => setMethod(tab.dataset.os)));
setMethod('claude');

function openLinkedDetails() {
  const target = document.querySelector('details:target');
  if (target) target.open = true;
}
window.addEventListener('hashchange', openLinkedDetails);
openLinkedDetails();

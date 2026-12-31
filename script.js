{
/* ====== EDIT YOUR MESSAGES HERE ====== */
const LETTERS = [
  ['Open when you are sad', 'Bachu, whatever happened today, it will pass. You have pulled me out of so many bad days just by talking to me. Now it is my turn. Call me. You don\'t have to explain anything, I will just stay.'],
  ['Open when we have fought', 'Okay, so we fought again. We have done this many times and we always come back. I am probably already missing you. Send me one message, even just "hi". I promise I will reply.'],
  ['Open when you doubt yourself', 'You are one of the most intelligent and talented people I have ever met. I am not saying it to be nice. If you can\'t see it today, borrow my eyes for a while.'],
  ['Open when you miss me', 'Good. I was hoping it was not only me. Now stop reading a website and call me, cutu.'],
  ['Open when you can\'t sleep', 'Close your eyes and think of our longest, silliest conversation. Somewhere I am smiling about the same one. Good night, bachu. Sleep well.'],
  ['Open when you need a smile', 'Fact: you are the cutest girl in the world. Fact: you are smiling a little right now. Fact: that smile just made this whole website worth it.']
];
const WISHES = [
  'May this year be as kind to you as you have been to me.',
  'May every dream you are too shy to say out loud come true first.',
  'May you laugh so much this year that your cheeks hurt.',
  'May you always find your way back to a smile, however hard the day is.',
  'May the whole world see how talented you are. I already know.',
  'May your phone always have charge when I want to talk to you.',
  'May you win at everything, except our arguments. Leave me one or two.',
  'May you never feel alone, not even for one evening.',
  'May good news find you when you least expect it.',
  'May you travel to every place you have saved on your phone.',
  'May your hard work turn into results you can be proud of.',
  'May you always have a new saree and a good reason to wear it.',
  'May you see yourself the way I see you, just for one day.',
  'May your family stay healthy, happy and close to you.',
  'May your worst day this year still end with a good conversation.',
  'May nobody ever dim that light of yours.',
  'May you get all the food you love, and may you share some with me.',
  'May our fights get shorter and our calls get longer.',
  'May you stay exactly this cute. Any more would be unfair to others.',
  'May I be there to wish you on this day, next year and every year after.'
];
const AFTER_CAKE = ['Your wish is on its way', 'Don\'t tell me what it was. I only hope I am somewhere in it.'];
/* ===================================== */

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Petals and fireworks */
const cv = $('sky'), cx = cv.getContext('2d');
const COLORS = ['#ffb01f', '#ff8a1f', '#e8437f', '#ffd6e2', '#ffffff', '#ffd05e'];
let bits = [], running = false, last = 0;
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', size); size();
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const start = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } };
function tick(now) {
  const dt = Math.min((now - last) / 1000, .05); last = now;
  cx.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => (b.life -= dt) > 0 && b.y < innerHeight + 30);
  for (const b of bits) {
    b.vy += b.g * dt; b.vx *= 1 - b.drag * dt; b.vy *= 1 - b.drag * dt;
    b.x += (b.vx + (b.petal ? Math.sin(b.life * 2 + b.r) * 30 : 0)) * dt; b.y += b.vy * dt; b.r += b.spin * dt;
    cx.save(); cx.globalAlpha = Math.min(1, b.life); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c;
    cx.beginPath(); cx.ellipse(0, 0, b.s, b.petal ? b.s * .55 : b.s, 0, 0, 7); cx.fill(); cx.restore();
  }
  if (bits.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
}
function petals(n = 90) {
  if (calm) return;
  for (let i = 0; i < n; i++) bits.push({ petal: 1, x: rnd(0, innerWidth), y: rnd(-innerHeight * .8, -10), vx: 0, vy: rnd(70, 150), g: 0, drag: 0, r: rnd(0, 6), spin: rnd(-2, 2), s: rnd(5, 10), c: pick(COLORS), life: 14 });
  start();
}
function burst() {
  const x = rnd(.15, .85) * innerWidth, y = rnd(.12, .45) * innerHeight, c = pick(COLORS), c2 = pick(COLORS);
  for (let i = 0; i < 70; i++) { const a = rnd(0, 6.283), v = rnd(60, 380); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 110, drag: 1.5, r: 0, spin: 0, s: rnd(1.5, 3.8), c: i % 3 ? c : c2, life: rnd(1, 2) }); }
  start();
}
const fireworks = n => { if (!calm) for (let i = 0; i < n; i++) setTimeout(burst, i * 330); };

/* Music box: "Happy Birthday", played by the browser itself */
let ac, out, timer, on = false;
const G4 = 392, A4 = 440, B4 = 493.88, C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99;
const TUNE = [[G4,.75],[G4,.25],[A4,1],[G4,1],[C5,1],[B4,2],[G4,.75],[G4,.25],[A4,1],[G4,1],[D5,1],[C5,2],[G4,.75],[G4,.25],[G5,1],[E5,1],[C5,1],[B4,1],[A4,2],[F5,.75],[F5,.25],[E5,1],[C5,1],[D5,1],[C5,3]];
const BASS = [[1,261.63],[4,196],[7,196],[10,261.63],[13,261.63],[16,174.61],[19,261.63],[21,196],[22,261.63]];
function ring(f, t, vol, len) {
  for (const [m, v] of [[1, 1], [2, .35], [4, .1]]) {
    const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len / m ** .5);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + .1);
  }
}
function play() {
  const beat = .56, t0 = ac.currentTime + .15; let t = 0;
  for (const [f, d] of TUNE) { ring(f * 2, t0 + t * beat, .16, 1.6); t += d; }
  for (const [b, f] of BASS) ring(f, t0 + b * beat, .1, 2.2);
  timer = setTimeout(play, (t + 3) * beat * 1000);
}
function music(want) {
  if (want === on) return;
  try {
    if (want) {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      out = ac.createGain(); out.gain.value = .8; out.connect(ac.destination); play();
    } else { clearTimeout(timer); out.gain.setTargetAtTime(0, ac.currentTime, .08); const old = out; setTimeout(() => old.disconnect(), 500); }
    on = want;
  } catch (e) { on = false; }
  $('music').textContent = on ? 'Pause music' : 'Play music'; $('music').setAttribute('aria-pressed', on);
}
$('music').onclick = () => music(!on);
document.addEventListener('visibilitychange', () => { if (document.hidden) music(false); });
const vids = [...document.querySelectorAll('video')];
vids.forEach(v => v.addEventListener('play', () => { music(false); vids.forEach(o => o !== v && o.pause()); }));

/* Envelope */
$('open').focus({ preventScroll: true });
$('open').onclick = () => {
  if ($('gate').classList.contains('go')) return;
  $('gate').classList.add('go'); music(true);
  setTimeout(() => { $('gate').hidden = true; petals(); fireworks(4); }, calm ? 0 : 1500);
};

/* Photo reel */
const reel = $('reel'), slide = d => reel.scrollBy({ left: d * (reel.children[1].offsetLeft - reel.children[0].offsetLeft), behavior: calm ? 'auto' : 'smooth' });
$('prev').onclick = () => slide(-1); $('next').onclick = () => slide(1);
reel.onkeydown = e => { if (e.target === reel && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); slide(e.key === 'ArrowLeft' ? -1 : 1); } };

/* Letters */
LETTERS.forEach(([title, text]) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = title;
  b.onclick = () => { $('noteTitle').textContent = title; $('noteText').textContent = text; $('note').showModal(); b.classList.add('read'); };
  $('letters').append(b);
});
$('shut').onclick = () => $('note').close();
$('note').onclick = e => { if (e.target === $('note')) $('note').close(); };

/* Wish jar */
$('notes').innerHTML = Array.from({ length: 34 }, (_, i) => {
  const x = 46 + (i % 7) * 28 + (Math.floor(i / 7) % 2) * 12, y = 284 - Math.floor(i / 7) * 32 + (i * 7 % 9), c = ['#e8437f', '#0b4a36', '#ff8a1f', '#b30d4c', '#f7a6c1'][i * 3 % 5];
  return `<rect x="${x}" y="${y}" width="26" height="19" rx="3" fill="${c}" transform="rotate(${(i * 47) % 70 - 35} ${x + 13} ${y + 9})"/>`;
}).join('');
let w = 0;
const wish = () => {
  w = (w + 1) % WISHES.length; $('wish').textContent = WISHES[w]; $('count').textContent = `Wish ${w + 1} of ${WISHES.length}`;
  $('jar').classList.remove('shake'); void $('jar').offsetWidth; $('jar').classList.add('shake');
};
$('pick').onclick = $('jar').onclick = wish;

/* Cake */
const before = [$('cakeTitle').textContent, $('cakeText').textContent];
const cake = ([a, b]) => { $('cakeTitle').textContent = a; $('cakeText').textContent = b; };
for (let i = 1; i <= 5; i++) {
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Blow out candle ${i}`);
  b.onclick = () => {
    if (b.classList.contains('out')) return;
    b.classList.add('out');
    if (!document.querySelector('#candles button:not(.out)')) { cake(AFTER_CAKE); $('again').hidden = false; petals(60); fireworks(9); }
  };
  $('candles').append(b);
}
$('again').onclick = () => { document.querySelectorAll('#candles button').forEach(b => b.classList.remove('out')); cake(before); $('again').hidden = true; };
$('fire').onclick = () => fireworks(3);
}

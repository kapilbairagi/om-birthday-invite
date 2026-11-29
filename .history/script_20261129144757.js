// Tap to open
document.getElementById('cover').addEventListener('click', () => {
  document.body.classList.add('opened');
  const song = document.getElementById('song');
  song.loop = true; song.volume = 0; song.play();
  let v = 0;
  const fade = setInterval(() => {
    v = Math.min(v + 0.05, 0.6);
    song.volume = v;
    if (v >= 0.6) clearInterval(fade);
  }, 150);
});
// Live countdown
const party = new Date('2027-03-20T18:00:00');
setInterval(() => {
  const d = party - new Date();
  if (d < 0) return;
  const p = n => String(n).padStart(2, '0');
  countdown.textContent =
    `${Math.floor(d/864e5)}d · ${p(Math.floor(d/36e5)%24)}h · ${p(Math.floor(d/6e4)%60)}m · ${p(Math.floor(d/1e3)%60)}s`;
}, 1000);

// Fade-in as you scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('show');
}), { threshold: 0.3 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Pull-to-reveal


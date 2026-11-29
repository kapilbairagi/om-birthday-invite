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

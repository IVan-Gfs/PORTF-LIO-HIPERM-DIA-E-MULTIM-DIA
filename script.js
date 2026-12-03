// Forma de onda decorativa ligada ao player de áudio
const wave = document.getElementById('wave');
const audio = document.getElementById('audio');

if (wave && audio) {
    const BARS = 64;

    // Gera barras com alturas pseudoaleatórias (fixas a cada carregamento)
    for (let i = 0; i < BARS; i++) {
        const bar = document.createElement('i');
        const h = 20 + Math.abs(Math.sin(i * 0.55) * 45) + Math.random() * 35;
        bar.style.height = Math.min(h, 100) + '%';
        bar.style.animationDelay = (i % 8) * 0.07 + 's';
        wave.appendChild(bar);
    }
    const bars = wave.querySelectorAll('i');

    audio.addEventListener('play', () => wave.classList.add('playing'));
    audio.addEventListener('pause', () => wave.classList.remove('playing'));
    audio.addEventListener('ended', () => wave.classList.remove('playing'));

    // Pinta as barras conforme o progresso
    audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;
        const played = Math.floor((audio.currentTime / audio.duration) * BARS);
        bars.forEach((bar, i) => bar.classList.toggle('played', i < played));
    });

    // Clicar na onda pula para aquele ponto do áudio
    wave.addEventListener('click', (e) => {
        if (!audio.duration) return;
        const rect = wave.getBoundingClientRect();
        audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
    });
}

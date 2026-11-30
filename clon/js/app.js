document.addEventListener('DOMContentLoaded', () => {
    const btnPlay = document.getElementById('btn-play');
    const volumeSlider = document.getElementById('volume-slider');
    let isPlaying = false;
    const savedVolume = localStorage.getItem('m_music_volume');
    if (savedVolume !== null && volumeSlider) {
        volumeSlider.value = savedVolume;
    }
    if (btnPlay) {
        btnPlay.addEventListener('click', () => {
            isPlaying = !isPlaying;
            btnPlay.textContent = isPlaying ? '⏸' : '▶';
        });
    }
    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            localStorage.setItem('m_music_volume', e.target.value);
        });
    }
});
// Corazones flotantes para la segunda pantalla
function createHearts() {
    const heartContainer = document.querySelector('.heart-container');
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 5 + 5}s`;
        heart.style.opacity = `${Math.random() * 0.7 + 0.3}`;
        heart.style.fontSize = `${Math.random() * 10 + 14}px`;
        heart.textContent = '❤️';
        heartContainer.appendChild(heart);
    }
}
createHearts();

// Lógica para el botón de música
const audio = document.getElementById('my-song');
const playButton = document.getElementById('play-button');

playButton.addEventListener('click', function() {
    if (audio.paused) {
        audio.play();
        playButton.textContent = '⏸️ Pausar Canción';
    } else {
        audio.pause();
        playButton.textContent = '🎵 Reproducir Canción';
    }
});
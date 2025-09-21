// Corazones flotantes para la pantalla de inicio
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

// Lógica para la contraseña
document.getElementById('password-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('password-input').value;

    // Aquí puedes cambiar "miContraseñaSecreta" por la contraseña que quieras
    if (password === '20.7.25') { 
        window.location.href = 'segunda_pantalla.html';
    } else {
        alert('Contraseña incorrecta. Inténtalo de nuevo.');
    }
});
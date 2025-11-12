document.body.onload = function() {
    // Función para oscurecer el fondo después de 5 segundos
    setTimeout(() => {
        document.body.style.background = '#0d0d0d'; // Color de noche
    }, 5000);
    
    // Inicializar la posición aleatoria y el retraso de las estrellas fugaces
    const shootingStars = document.querySelectorAll('.shooting-star');
    
    shootingStars.forEach((star, index) => {
        star.style.top = `${Math.random() * 80}vh`;
        star.style.left = `${Math.random() * 80}vw`;
        star.style.animationDelay = `${index * 1.5}s`;
    });
};

// --- Creación de Corazones Dinámicos ---
function createHeart(e) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    
    // Determinar las coordenadas: e.clientX/Y para mouse, e.touches[0] para táctil
    const x = e.clientX || e.touches[0].clientX;
    const y = e.clientY || e.touches[0].clientY;
    
    // Ajuste para centrar el corazón en el punto de clic/toque
    // (Aproximadamente la mitad del tamaño del corazón en la vista actual)
    const sizeAdjustment = window.innerWidth <= 600 ? 15 : 25; 
    
    heart.style.left = `${x - sizeAdjustment}px`;
    heart.style.top = `${y - sizeAdjustment}px`;
    
    document.body.appendChild(heart);
    
    // Eliminar el corazón después de que su animación (popIn + floatAndFade) termine
    // 0.3s (popIn) + 3s (floatAndFade) = 3.3s
    setTimeout(() => {
        heart.remove();
    }, 3300);
}

// Escuchar eventos de clic y toque
document.addEventListener('click', createHeart);
document.addEventListener('touchstart', createHeart);

// Función para crear y gestionar nuevas estrellas fugaces dinámicamente
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    
    const isFromLeft = Math.random() > 0.5;
    const startX = isFromLeft ? -50 : window.innerWidth + 50;
    const startY = Math.random() * window.innerHeight * 0.5;
    const angle = isFromLeft ? (Math.random() * 30 + 10) : (Math.random() * -30 - 10);

    star.style.top = `${startY}px`;
    star.style.left = `${startX}px`;
    star.style.transform = `rotate(${angle}deg)`;
    star.style.animationDuration = `${Math.random() * 4 + 3}s`;
    
    document.body.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, parseFloat(star.style.animationDuration) * 1000);
}

// Empezar a crear estrellas dinámicas después de un retraso inicial
setTimeout(() => {
    setInterval(() => {
        if (Math.random() < 0.8) {
            createShootingStar();
        }
    }, Math.random() * 2000 + 1000);
}, 20000);
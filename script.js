document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const NUM_PARTICLES = 50; // Número de partículas a generar

    const createParticle = () => {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        body.appendChild(particle);
    };

    const initializeParticles = () => {
        for (let i = 0; i < NUM_PARTICLES; i++) {
            createParticle();
        }
    };

    initializeParticles();
});
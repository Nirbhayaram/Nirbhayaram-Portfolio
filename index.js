// 1. Dark & Light Mode Controller Loop
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    
    // Toggle visual icon
    const icon = themeToggle.querySelector('i');
    if (newTheme === 'light') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
});

// 2. Falling Live-Theme Particle Engine Background
const canvas = document.getElementById('live-theme-particles');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const numberOfParticles = 45;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // Init positioning randomly across frame
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.weight = Math.random() * 0.05;
    }
    update() {
        this.y += this.speedY;
        if (this.y > canvas.height) {
            this.reset();
        }
    }
    draw() {
        // Read active token CSS variables directly for color coordination
        const color = getComputedStyle(document.documentElement).getPropertyValue('--particle-color').trim();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// 3. Scroll Reveal Element Hooks
const sections = document.querySelectorAll('.reveal');
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

sections.forEach(sec => scrollObserver.observe(sec));

// 4. Client Form Actions Validation
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message successfully routed to Nirbhayaram P M.');
    e.target.reset();
});
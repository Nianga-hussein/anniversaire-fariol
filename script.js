// CONFIGURATION
const TERMINAL_LINES = [
    "> Initializing Birthday Protocol v2.0...",
    "> Connecting to secure server...",
    "> Target Identified: Fariol Blondeau N.",
    "> Analyzing Developer Profile...",
    "> Skills: [HTML, CSS, JS, UNIVERSE_HACKING]",
    "> Status: LEGENDARY",
    "> Decrypting Surprise Package...",
    "> Access Granted."
];

const COLORS = ['#00ff9d', '#bd00ff', '#00d4ff'];

/* --- TERMINAL EFFECT --- */
async function runTerminal() {
    const terminalText = document.getElementById('terminal-text');
    const overlay = document.getElementById('terminal-overlay');
    const mainContent = document.getElementById('main-content');

    for (let line of TERMINAL_LINES) {
        const p = document.createElement('div');
        terminalText.appendChild(p);
        
        // Typewriter effect per line
        for (let i = 0; i < line.length; i++) {
            p.textContent += line[i];
            await new Promise(r => setTimeout(r, 30)); // Vitesse de frappe
        }
        await new Promise(r => setTimeout(r, 300)); // Pause entre lignes
    }

    // End sequence
    await new Promise(r => setTimeout(r, 800));
    overlay.style.transition = "opacity 1s ease, transform 1s ease";
    overlay.style.opacity = "0";
    overlay.style.transform = "scale(1.1)";
    
    setTimeout(() => {
        overlay.classList.add('hidden');
        mainContent.classList.remove('hidden');
        requestAnimationFrame(() => mainContent.classList.add('visible'));
        initParticles(); // Start visual effects only after intro
    }, 1000);
}

/* --- HACKER TEXT EFFECT --- */
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

function hackerTextEffect(element) {
    let iterations = 0;
    const originalText = element.dataset.text || element.innerText;
    
    // Store original text if not already stored
    if (!element.dataset.text) element.dataset.text = originalText;

    const interval = setInterval(() => {
        element.innerText = originalText
            .split("")
            .map((letter, index) => {
                if(index < iterations) {
                    return originalText[index];
                }
                return LETTERS[Math.floor(Math.random() * LETTERS.length)];
            })
            .join("");

        if(iterations >= originalText.length){ 
            clearInterval(interval);
        }
        
        iterations += 1/3;
    }, 30);
}

// Apply effect to title and stats on load and hover
document.addEventListener('DOMContentLoaded', () => {
    // Wait for terminal to finish? No, prepare them.
    const title = document.querySelector('.glitch-text');
    const values = document.querySelectorAll('.value');
    
    // Add hover listener
    title.addEventListener('mouseover', () => hackerTextEffect(title));
    values.forEach(val => {
        val.addEventListener('mouseover', () => hackerTextEffect(val));
    });
});

/* --- PARTICLE SYSTEM (CANVAS) --- */
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.life = 0;
        this.maxLife = Math.random() * 100 + 100; // Frames de vie
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life++;

        // Bounce off walls
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;

        // Mouse interaction (repulsion)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx*dx + dy*dy);
        if (distance < 100) {
            this.x -= dx * 0.05;
            this.y -= dy * 0.05;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Connect nearby particles
        particles.forEach(p => {
            const dx = p.x - this.x;
            const dy = p.y - this.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 100) {
                ctx.strokeStyle = `rgba(0, 255, 157, ${0.1 - dist/1000})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(p.x, p.y);
                ctx.stroke();
            }
        });
    }
}

/* --- MUSIC & INTERACTION --- */
let musicStarted = false;
const audio = document.getElementById('birthday-song');

function startMusic() {
    if (!musicStarted && audio) {
        audio.play().then(() => {
            musicStarted = true;
            console.log("Music Started");
            // Optional: Hide any 'tap to start' hint if we added one
        }).catch(e => {
            console.log("Audio requires interaction");
        });
    }
}

// Global listeners to catch any interaction
['click', 'touchstart', 'touchend', 'pointerdown', 'keydown'].forEach(event => {
    window.addEventListener(event, () => {
        startMusic();
    }, { once: true }); // Try once per event type until success
});

// EXPLOSION EFFECT
function createExplosion(x, y) {
    startMusic(); 
    for (let i = 0; i < 30; i++) {
        const p = new Particle();
        p.x = x;
        p.y = y;
        p.size = Math.random() * 3 + 1;
        p.speedX = (Math.random() - 0.5) * 15; // Fast burst
        p.speedY = (Math.random() - 0.5) * 15;
        p.color = '#fff'; // Flash white first
        p.life = 0;
        p.maxLife = 50; // Short life for explosion
        particles.push(p);
    }
}

let mouse = { x: null, y: null };
window.addEventListener('click', (e) => {
    createExplosion(e.clientX, e.clientY);
});
window.addEventListener('touchstart', (e) => {
     startMusic(); // Also try on touch
     if(e.touches.length > 0) {
        createExplosion(e.touches[0].clientX, e.touches[0].clientY);
     }
});
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});
window.addEventListener('touchmove', (e) => {
    if(e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
    }
});

function initParticles() {
    resizeCanvas();
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
    animateParticles();
}

function animateParticles() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.1)'; // Trail effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, index) => {
        p.update();
        p.draw();
        // Respawn dead particles
        if (p.life > p.maxLife) {
            particles[index] = new Particle();
        }
    });
    animationId = requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);

/* --- 3D CARD TILT EFFECT --- */
const card = document.getElementById('birthday-card');

function handleMove(x, y) {
    if (!card) return;
    
    // Use client coordinates relative to viewport center
    const xAxis = (window.innerWidth / 2 - x) / 25;
    const yAxis = (window.innerHeight / 2 - y) / 25;
    
    // Clamp values to avoid extreme rotation
    const clampX = Math.max(-20, Math.min(20, xAxis));
    const clampY = Math.max(-20, Math.min(20, yAxis));

    card.style.transform = `rotateY(${clampX}deg) rotateX(${clampY}deg)`;
}

document.addEventListener('mousemove', (e) => {
    handleMove(e.clientX, e.clientY);
});

document.addEventListener('touchmove', (e) => {
    if(e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
});

/* --- CONSOLE EASTER EGG --- */
console.log(`
%c
  ____  _       _   _         _             
 |  _ \\(_)     | | | |       | |            
 | |_) |_ _ __ | |_| |__   __| | __ _ _   _ 
 |  _ <| | '__|| __| '_ \\ / _\` |/ _\` | | | |
 | |_) | | |   | |_| | | | (_| | (_| | |_| |
 |____/|_|_|    \\__|_| |_|\\__,_|\\__,_|\\__, |
                                       __/ |
                                      |___/ 
`, "font-family:monospace; color: #00ff9d; font-size: 16px;");
console.log("%c JOYEUX ANNIVERSAIRE FARIOL !", "background: #222; color: #bada55; font-size: 20px; padding: 10px; border-radius: 5px;");
console.log("%c Code created by a friend who knows you look at the console ;)", "color: #888; font-style: italic;");

// START
window.onload = runTerminal;

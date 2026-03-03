/**
 * Particles Background Animation
 * Suitable for premium portal aesthetics.
 */
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 3; // Revert size
        this.color = 'rgba(255, 215, 0, ' + (Math.random() * 0.7 + 0.3) + ')'; // Revert to Gold
    }

    draw() {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = this.color;
        this.ctx.fill();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
    }
}

class ParticleSystem {
    constructor(canvasId, parentId = null) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.parentId = parentId;
        this.parent = parentId ? document.getElementById(parentId) : null;
        this.particles = [];
        this.particleCount = parentId ? 100 : 100; // Increased count for sections

        console.log(`Initializing ParticleSystem for ${canvasId} with parent ${parentId}`);
        this.resize();
        this.init();
        this.animate();

        window.addEventListener('resize', () => this.resize());
        // Ensure resize happens after all assets (images) are loaded
        window.addEventListener('load', () => this.resize());
    }

    resize() {
        if (this.parent) {
            const rect = this.parent.getBoundingClientRect();
            this.canvas.width = rect.width;
            this.canvas.height = rect.height;
            console.log(`Resized ${this.canvas.id} to ${this.canvas.width}x${this.canvas.height}`);
        } else {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        // console.log(`Animating ${this.canvas.id}: ${this.canvas.width}x${this.canvas.height}`);

        this.particles.forEach(p => {
            p.update();
            p.draw();
        });



        // Connection lines
        this.drawLines();

        requestAnimationFrame(() => this.animate());
    }

    drawLines() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);

                if (dist < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(255, 215, 0, ${1 - dist / 100})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        }
    }
}

// Initialize on both logo page and portal
document.addEventListener('DOMContentLoaded', () => {
    const splashCanvas = document.createElement('canvas');
    splashCanvas.id = 'particle-splash';
    splashCanvas.style.position = 'fixed';
    splashCanvas.style.top = '0';
    splashCanvas.style.left = '0';
    splashCanvas.style.width = '100%';
    splashCanvas.style.height = '100%';
    splashCanvas.style.zIndex = '0';
    splashCanvas.style.pointerEvents = 'none';

    const logoContainer = document.querySelector('.logo-container');
    if (logoContainer) {
        logoContainer.prepend(splashCanvas);
        new ParticleSystem('particle-splash');
    }

    const portalCanvas = document.createElement('canvas');
    portalCanvas.id = 'particle-portal';
    portalCanvas.style.position = 'fixed';
    portalCanvas.style.top = '0';
    portalCanvas.style.left = '0';
    portalCanvas.style.width = '100%';
    portalCanvas.style.height = '100%';
    portalCanvas.style.zIndex = '-1'; // Behind content
    portalCanvas.style.pointerEvents = 'none';

    const portal = document.getElementById('portal');
    if (portal) {
        portal.prepend(portalCanvas);
        new ParticleSystem('particle-portal');
    }

    // Init Hyperlapse Particles
    const hyperlapseSection = document.getElementById('hyperlapseSection');
    if (hyperlapseSection && document.getElementById('hyperlapse-particles')) {
        new ParticleSystem('hyperlapse-particles', 'hyperlapseSection');
    }
});

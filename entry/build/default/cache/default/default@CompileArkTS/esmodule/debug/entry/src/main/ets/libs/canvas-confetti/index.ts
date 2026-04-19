/*
 * canvas-confetti 模拟模块
 * 模拟 canvas-confetti 库的 API 接口
 */
/**
 * Origin point for confetti emission
 */
export class ConfettiOrigin {
    x: number = 0.5;
    y: number = 0.5;
}
/**
 * Confetti options interface
 */
export class ConfettiOptions {
    particleCount: number = 50;
    spread: number = 45;
    angle: number = 90;
    origin: ConfettiOrigin = new ConfettiOrigin();
    colors: string[] = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#AF52DE'];
    ticks: number = 200;
    gravity: number = 1;
    decay: number = 0.9;
    startVelocity: number = 45;
}
/**
 * Confetti particle
 */
class Particle {
    x: number = 0;
    y: number = 0;
    vx: number = 0;
    vy: number = 0;
    color: string = '';
    size: number = 0;
    rotation: number = 0;
    rotationSpeed: number = 0;
    opacity: number = 1;
    shape: number = 0;
    gravity: number = 1;
    decay: number = 0.9;
    tick: number = 0;
    maxTicks: number = 200;
}
// 默认颜色数组
const DEFAULT_COLORS: string[] = [
    '#FF3B30',
    '#FF9500',
    '#FFCC00',
    '#34C759',
    '#007AFF',
    '#AF52DE',
    '#FF2D55',
    '#00C7BE',
];
// 全局粒子数组
let globalParticles: Particle[] = [];
let isAnimating: boolean = false;
/**
 * Fire confetti effect
 */
function confetti(options?: ConfettiOptions): void {
    const opts: ConfettiOptions = options || new ConfettiOptions();
    const particleCount = opts.particleCount;
    const spread = opts.spread;
    const angle = opts.angle;
    const originX = opts.origin.x;
    const originY = opts.origin.y;
    const colors = opts.colors.length > 0 ? opts.colors : DEFAULT_COLORS;
    const ticks = opts.ticks;
    const gravity = opts.gravity;
    const decay = opts.decay;
    const startVelocity = opts.startVelocity;
    for (let i = 0; i < particleCount; i++) {
        const particle: Particle = new Particle();
        const screenWidth = 400;
        const screenHeight = 800;
        particle.x = originX * screenWidth;
        particle.y = originY * screenHeight;
        const angleRad = (angle + (Math.random() - 0.5) * spread) * Math.PI / 180;
        const velocity = startVelocity * (0.5 + Math.random() * 0.5);
        particle.vx = Math.cos(angleRad) * velocity;
        particle.vy = -Math.sin(angleRad) * velocity;
        particle.color = colors[Math.floor(Math.random() * colors.length)];
        particle.size = 6 + Math.random() * 10;
        particle.rotation = Math.random() * 360;
        particle.rotationSpeed = (Math.random() - 0.5) * 15;
        particle.opacity = 0.8 + Math.random() * 0.2;
        particle.shape = Math.floor(Math.random() * 3);
        particle.gravity = gravity;
        particle.decay = decay;
        particle.maxTicks = ticks;
        particle.tick = 0;
        globalParticles.push(particle);
    }
    if (!isAnimating) {
        startAnimation();
    }
}
function startAnimation(): void {
    isAnimating = true;
    animate();
}
function animate(): void {
    if (!isAnimating || globalParticles.length === 0) {
        isAnimating = false;
        globalParticles = [];
        return;
    }
    for (let i = globalParticles.length - 1; i >= 0; i--) {
        const p = globalParticles[i];
        p.tick++;
        p.vy += p.gravity * 0.1;
        p.vx *= p.decay;
        p.vy *= p.decay;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        if (p.tick > p.maxTicks * 0.7) {
            p.opacity -= 0.02;
        }
        if (p.tick >= p.maxTicks || p.opacity <= 0 || p.y > 900) {
            globalParticles.splice(i, 1);
        }
    }
    if (globalParticles.length > 0) {
        setTimeout(() => {
            animate();
        }, 16);
    }
    else {
        isAnimating = false;
    }
}
export default confetti;

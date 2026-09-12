import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

export default function ParticleField({ className = '' }) {
    const canvasRef = useRef(null);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let animationFrameId;
        let width = 0;
        let height = 0;
        let dpr = 1;

        // Interactive pointer state
        const pointer = {
            x: -1000,
            y: -1000,
            radius: 170,
            active: false,
            lastX: 0,
            lastY: 0,
            vx: 0,
            vy: 0
        };

        // Shockwave ripples spawned on click
        const ripples = [];

        // Colors strictly adhering to the portfolio's palette
        const COLOR_CYAN = 'rgba(0, 219, 233, ';
        const COLOR_CYAN_LIGHT = 'rgba(125, 244, 255, ';
        const COLOR_VIOLET = 'rgba(208, 188, 255, ';
        const COLOR_WHITE = 'rgba(255, 255, 255, ';

        const particlePalette = [
            { r: 0, g: 219, b: 233 },    // Cyan
            { r: 125, g: 244, b: 255 },  // Light Cyan
            { r: 208, g: 188, b: 255 },  // Soft Violet
            { r: 255, g: 255, b: 255 },  // Pure Ice Star
        ];

        let particles = [];

        const initParticles = () => {
            const count = reducedMotion ? 40 : Math.min(130, Math.floor((width * height) / 10000));
            particles = [];

            for (let i = 0; i < count; i++) {
                const colorObj = particlePalette[Math.floor(Math.random() * particlePalette.length)];
                const radius = 1.2 + Math.random() * 2.2;
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.7,
                    vy: (Math.random() - 0.5) * 0.7,
                    baseVx: (Math.random() - 0.5) * 0.45,
                    baseVy: (Math.random() - 0.5) * 0.45,
                    radius,
                    baseRadius: radius,
                    color: colorObj,
                    alpha: 0.35 + Math.random() * 0.55,
                    pulseSpeed: 0.015 + Math.random() * 0.025,
                    pulsePhase: Math.random() * Math.PI * 2,
                    isGlowNode: Math.random() < 0.18 // 18% of nodes have a prominent aura
                });
            }
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initParticles();
        };

        // Pointer tracking
        const onPointerMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            const newX = e.clientX - rect.left;
            const newY = e.clientY - rect.top;

            pointer.vx = (newX - pointer.lastX) * 0.3;
            pointer.vy = (newY - pointer.lastY) * 0.3;
            pointer.lastX = newX;
            pointer.lastY = newY;
            pointer.x = newX;
            pointer.y = newY;
            pointer.active = true;
        };

        const onPointerLeave = () => {
            pointer.active = false;
            pointer.x = -1000;
            pointer.y = -1000;
        };

        // Click triggers an expanding antigravity shockwave
        const onPointerDown = (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            ripples.push({
                x,
                y,
                radius: 5,
                maxRadius: Math.min(width, height) * 0.45,
                speed: 8.5,
                opacity: 0.85
            });
        };

        // Main Animation Loop
        const render = (time) => {
            ctx.clearRect(0, 0, width, height);

            // 1. Process and draw expanding antigravity shockwaves
            for (let r = ripples.length - 1; r >= 0; r--) {
                const rip = ripples[r];
                rip.radius += rip.speed;
                rip.opacity -= 0.018;

                if (rip.opacity <= 0 || rip.radius >= rip.maxRadius) {
                    ripples.splice(r, 1);
                    continue;
                }

                // Shockwave ring
                ctx.beginPath();
                ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
                ctx.strokeStyle = `${COLOR_CYAN}${Math.max(0, rip.opacity * 0.6)})`;
                ctx.lineWidth = 1.5;
                ctx.stroke();

                // Shockwave pulse impact on particles
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    const dx = p.x - rip.x;
                    const dy = p.y - rip.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const diff = Math.abs(dist - rip.radius);

                    if (diff < 35 && dist > 0.1) {
                        const force = (1 - diff / 35) * 4.2;
                        p.vx += (dx / dist) * force;
                        p.vy += (dy / dist) * force;
                    }
                }
            }

            // 2. Update physics & draw neural constellation connection lines
            const maxDistance = 125;
            const maxDistanceSq = maxDistance * maxDistance;

            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < maxDistanceSq) {
                        const dist = Math.sqrt(distSq);
                        const alpha = (1 - dist / maxDistance) * 0.18;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `${COLOR_CYAN}${alpha})`;
                        ctx.lineWidth = 0.75;
                        ctx.stroke();
                    }
                }

                // Cursor interactive gravity web line
                if (pointer.active) {
                    const cdx = p1.x - pointer.x;
                    const cdy = p1.y - pointer.y;
                    const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
                    if (cdist < pointer.radius) {
                        const calpha = (1 - cdist / pointer.radius) * 0.35;
                        ctx.beginPath();
                        ctx.moveTo(pointer.x, pointer.y);
                        ctx.lineTo(p1.x, p1.y);
                        ctx.strokeStyle = `${COLOR_CYAN_LIGHT}${calpha})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();

                        // Antigravity cursor push force
                        const pushFactor = (1 - cdist / pointer.radius) * 2.5;
                        p1.vx += (cdx / cdist) * pushFactor + pointer.vx * 0.15;
                        p1.vy += (cdy / cdist) * pushFactor + pointer.vy * 0.15;
                    }
                }

                // 3. Zero-gravity space physics & drag
                p1.vx += (p1.baseVx - p1.vx) * 0.04;
                p1.vy += (p1.baseVy - p1.vy) * 0.04;

                p1.x += p1.vx;
                p1.y += p1.vy;

                // Seamless border toroidal wrap with boundary padding
                const pad = 30;
                if (p1.x < -pad) p1.x = width + pad;
                if (p1.x > width + pad) p1.x = -pad;
                if (p1.y < -pad) p1.y = height + pad;
                if (p1.y > height + pad) p1.y = -pad;

                // Subtle breathing pulse
                const pulse = Math.sin(time * p1.pulseSpeed + p1.pulsePhase);
                const currentAlpha = Math.max(0.2, Math.min(1, p1.alpha + pulse * 0.2));
                const currentRadius = p1.radius + pulse * 0.4;

                // 4. Draw Particle Node with optional glowing halo
                if (p1.isGlowNode) {
                    const glowGradient = ctx.createRadialGradient(
                        p1.x, p1.y, 0,
                        p1.x, p1.y, currentRadius * 3.5
                    );
                    glowGradient.addColorStop(0, `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${currentAlpha * 0.7})`);
                    glowGradient.addColorStop(1, `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, 0)`);

                    ctx.beginPath();
                    ctx.arc(p1.x, p1.y, currentRadius * 3.5, 0, Math.PI * 2);
                    ctx.fillStyle = glowGradient;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(p1.x, p1.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${currentAlpha})`;
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        resize();
        window.addEventListener('resize', resize);

        if (!reducedMotion) {
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerleave', onPointerLeave);
            window.addEventListener('pointerdown', onPointerDown);
            animationFrameId = requestAnimationFrame(render);
        } else {
            // Static single snapshot for reduced motion
            render(0);
        }

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerleave', onPointerLeave);
            window.removeEventListener('pointerdown', onPointerDown);
            cancelAnimationFrame(animationFrameId);
        };
    }, [reducedMotion]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`block w-full h-full cursor-crosshair ${className}`}
        />
    );
}

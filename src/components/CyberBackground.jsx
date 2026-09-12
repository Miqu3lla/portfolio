import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

/**
 * CyberBackground
 * Fixed, ambient constellation backdrop for the main portfolio:
 * delicate, subtle connecting nodes with gentle autonomous drift.
 * Purely decorative, no mouse interaction, carefully calibrated
 * so it never overpowers the page content.
 */
export default function CyberBackground() {
    const canvasRef = useRef(null);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let animationFrameId;
        let width = 0;
        let height = 0;
        let particles = [];

        // Monochrome palette colors
        const COLOR_WHITE = 'rgba(255, 255, 255, ';
        const COLOR_SILVER = 'rgba(228, 228, 231, ';

        const initParticles = () => {
            // Keep count low (35-48) for a subtle, tasteful constellation
            const count = reducedMotion ? 20 : Math.min(48, Math.floor((width * height) / 30000));
            particles = [];

            for (let i = 0; i < count; i++) {
                const isBright = Math.random() < 0.35;
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.28,
                    vy: (Math.random() - 0.5) * 0.28,
                    radius: 1 + Math.random() * 1.3,
                    colorPrefix: isBright ? COLOR_WHITE : COLOR_SILVER,
                    alpha: 0.15 + Math.random() * 0.3,
                });
            }
        };


        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initParticles();
        };

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            const maxDist = 115;
            const maxDistSq = maxDist * maxDist;

            // 1. Draw subtle constellation lines between nearby particles
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < maxDistSq) {
                        const dist = Math.sqrt(distSq);
                        // Delicate, low-contrast opacity (max 0.10) so text remains 100% readable
                        const lineAlpha = (1 - dist / maxDist) * 0.10;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `${p1.colorPrefix}${lineAlpha})`;
                        ctx.lineWidth = 0.65;
                        ctx.stroke();
                    }
                }

                // 2. Autonomous, gentle drift (no mouse interaction)
                p1.x += p1.vx;
                p1.y += p1.vy;

                // Seamless border wrap
                const pad = 20;
                if (p1.x < -pad) p1.x = width + pad;
                if (p1.x > width + pad) p1.x = -pad;
                if (p1.y < -pad) p1.y = height + pad;
                if (p1.y > height + pad) p1.y = -pad;

                // 3. Draw particle node
                ctx.beginPath();
                ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
                ctx.fillStyle = `${p1.colorPrefix}${p1.alpha})`;
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        resize();
        window.addEventListener('resize', resize);

        if (!reducedMotion) {
            animationFrameId = requestAnimationFrame(render);
        } else {
            // Render single static constellation frame for reduced motion
            render();
            cancelAnimationFrame(animationFrameId);
        }

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [reducedMotion]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none w-full h-full"
        />
    );
}

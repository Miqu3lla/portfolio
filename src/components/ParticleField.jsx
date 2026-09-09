import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

// Cyber-Noir palette, matching main.css's @theme tokens
const COLORS = ['#00dbe9', '#7df4ff', '#d0bcff', '#ffffff']

const REPEL_RADIUS = 140
const REPEL_STRENGTH = 2.2
const FRICTION = 0.94
const DRIFT = 0.05

/**
 * ParticleField
 * Full-bleed canvas of drifting dots that scatter away from the cursor,
 * antigravity-style. Purely decorative — sits behind hero content.
 */
export default function ParticleField({ className = '' }) {
    const canvasRef = useRef(null)
    const reducedMotion = usePrefersReducedMotion()

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        const pointer = { x: -9999, y: -9999, active: false }
        let particles = []
        let width = 0
        let height = 0
        let dpr = Math.min(window.devicePixelRatio || 1, 2)

        const makeParticles = () => {
            const count = reducedMotion
                ? Math.min(50, Math.floor((width * height) / 22000))
                : Math.min(140, Math.floor((width * height) / 9000))
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * DRIFT,
                vy: (Math.random() - 0.5) * DRIFT,
                size: Math.random() * 1.8 + 0.6,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                twinkle: Math.random() * Math.PI * 2,
            }))
        }

        const resize = () => {
            const rect = canvas.getBoundingClientRect()
            width = rect.width
            height = rect.height
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = width * dpr
            canvas.height = height * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            makeParticles()
        }

        const onPointerMove = (event) => {
            const rect = canvas.getBoundingClientRect()
            pointer.x = event.clientX - rect.left
            pointer.y = event.clientY - rect.top
            pointer.active = true
        }
        const onPointerLeave = () => {
            pointer.active = false
        }

        let rafId
        const draw = () => {
            ctx.clearRect(0, 0, width, height)

            for (const p of particles) {
                if (pointer.active) {
                    const dx = p.x - pointer.x
                    const dy = p.y - pointer.y
                    const dist = Math.hypot(dx, dy) || 1
                    if (dist < REPEL_RADIUS) {
                        const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH
                        p.vx += (dx / dist) * force
                        p.vy += (dy / dist) * force
                    }
                }

                // gentle ambient drift so the field stays alive at rest
                p.vx += (Math.random() - 0.5) * 0.01
                p.vy += (Math.random() - 0.5) * 0.01

                p.vx *= FRICTION
                p.vy *= FRICTION
                p.x += p.vx
                p.y += p.vy

                // wrap around edges instead of bouncing, keeps the field dense
                if (p.x < -10) p.x = width + 10
                if (p.x > width + 10) p.x = -10
                if (p.y < -10) p.y = height + 10
                if (p.y > height + 10) p.y = -10

                p.twinkle += 0.015
                const opacity = 0.4 + Math.sin(p.twinkle) * 0.3

                ctx.beginPath()
                ctx.fillStyle = p.color
                ctx.globalAlpha = Math.max(0.15, opacity)
                ctx.shadowColor = p.color
                ctx.shadowBlur = 6
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fill()
            }
            ctx.globalAlpha = 1

            rafId = requestAnimationFrame(draw)
        }

        resize()
        window.addEventListener('resize', resize)
        if (!reducedMotion) {
            window.addEventListener('pointermove', onPointerMove)
            window.addEventListener('pointerleave', onPointerLeave)
            rafId = requestAnimationFrame(draw)
        } else {
            // Static single frame for reduced-motion visitors
            draw()
            cancelAnimationFrame(rafId)
        }

        return () => {
            window.removeEventListener('resize', resize)
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('pointerleave', onPointerLeave)
            cancelAnimationFrame(rafId)
        }
    }, [reducedMotion])

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`block w-full h-full ${className}`}
        />
    )
}

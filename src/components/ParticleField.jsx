import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

const NEAR_COLOR = [125, 244, 255]
const FAR_COLOR = [87, 27, 193]
const SPARK_COLOR = [255, 255, 255]

const BASE_SPIN = 0.1
const MAX_MOUSE_SPIN = 0.5 // extra rad/s at the pointer's furthest reach
const MAX_TILT = 0.45 // rad, max vertical tilt toward the pointer
const EASE = 0.06 // how fast rotation speed/tilt chase their targets

// How far back in rotation each particle's trailing end is drawn: idle keeps a
// short dash, cursor movement stretches it into a line.
const BASE_STREAK = 0.008 // rad
const MAX_STREAK = 0.1 // rad, at full pointer energy
const EXPAND = 0.22 // how far the cloud spreads outward at full pointer energy

const SPEED_REF = 1600 // pointer speed (px/s) that counts as full energy
const ENERGY_RISE = 0.22 // opens up fast as the cursor moves
const ENERGY_FALL = 0.04 // closes back down slowly once it stops
const IDLE_AFTER = 90 // ms without a pointermove before energy decays

const lerp = (a, b, t) => a + (b - a) * t
const mixColor = (c1, c2, t) => c1.map((v, i) => Math.round(lerp(v, c2[i], t)))

// Evenly distributes `count` points across a unit sphere.
function fibonacciSphere(count) {
    const points = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
        const theta = goldenAngle * i
        points.push({
            x: Math.cos(theta) * radiusAtY,
            y,
            z: Math.sin(theta) * radiusAtY,
        })
    }
    return points
}


export default function ParticleField({ className = '' }) {
    const canvasRef = useRef(null)
    const reducedMotion = usePrefersReducedMotion()

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')

        const pointer = {
            nx: 0, // normalized [-1, 1] offset from center
            ny: 0,
            x: 0,
            y: 0,
            speed: 0,
            lastMove: 0,
            seen: false,
        }
        let particles = []
        let width = 0
        let height = 0
        let radius = 0
        let focal = 0

        const makeParticles = () => {
            const count = reducedMotion ? 120 : 420
            particles = fibonacciSphere(count).map((p) => ({
                ...p,
                // slight shell jitter so it reads as a fuzzy point cloud, not a
                // perfectly even shell
                r: 0.72 + Math.random() * 0.46,
                size: Math.random() * 1.4 + 0.5,
                // per-particle drift, so the cloud shimmers at idle instead of
                // turning as one rigid body
                drift: Math.random() * Math.PI * 2,
                driftSpeed: (Math.random() - 0.5) * 0.14,
                pulsePhase: Math.random() * Math.PI * 2,
                pulseSpeed: 0.3 + Math.random() * 0.5,
            }))
        }

        const resize = () => {
            const rect = canvas.getBoundingClientRect()
            width = rect.width
            height = rect.height
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = width * dpr
            canvas.height = height * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            // sized off the longest edge so the cloud fills the whole page
            radius = Math.max(width, height) * 0.58
            focal = radius * 1.8
            makeParticles()
        }

        const onPointerMove = (event) => {
            const rect = canvas.getBoundingClientRect()
            const x = event.clientX - rect.left
            const y = event.clientY - rect.top
            const now = performance.now()

            if (pointer.seen) {
                const elapsed = Math.max(now - pointer.lastMove, 8) / 1000
                pointer.speed = Math.hypot(x - pointer.x, y - pointer.y) / elapsed
            }
            pointer.x = x
            pointer.y = y
            pointer.lastMove = now
            pointer.seen = true
            pointer.nx = Math.max(-1, Math.min(1, (x / width) * 2 - 1))
            pointer.ny = Math.max(-1, Math.min(1, (y / height) * 2 - 1))
        }
        const onPointerLeave = () => {
            pointer.nx = 0
            pointer.ny = 0
            pointer.speed = 0
        }

        // project a unit-sphere point through the given rotation into 2D screen
        // space; `expand` pushes it radially out from the center
        const project = (p, rotY, tiltX, expand) => {
            const r = p.r * radius * expand
            const x0 = p.x * r
            const y0 = p.y * r
            const z0 = p.z * r

            const cosY = Math.cos(rotY)
            const sinY = Math.sin(rotY)
            const x1 = x0 * cosY + z0 * sinY
            const z1 = -x0 * sinY + z0 * cosY

            const cosX = Math.cos(tiltX)
            const sinX = Math.sin(tiltX)
            const y2 = y0 * cosX - z1 * sinX
            const z2 = y0 * sinX + z1 * cosX

            const scale = focal / (focal + z2 + radius * 1.2)
            return {
                x: width / 2 + x1 * scale,
                y: height / 2 + y2 * scale,
                scale,
                depth: (z2 + radius) / (2 * radius), // 0 = far side, 1 = near side
            }
        }

        let rotY = 0
        let tiltX = 0
        let spinSpeed = BASE_SPIN
        let energy = 0 // 0 = cursor at rest, 1 = moving fast
        let laggedEnergy = 0 // trails `energy`, so the spread reads as motion
        let lastTime = performance.now()
        let rafId

        const draw = (now) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05)
            lastTime = now

            const idle = now - pointer.lastMove > IDLE_AFTER
            const targetEnergy = idle ? 0 : Math.min(1, pointer.speed / SPEED_REF)
            energy = lerp(energy, targetEnergy, targetEnergy > energy ? ENERGY_RISE : ENERGY_FALL)
            laggedEnergy = lerp(laggedEnergy, energy, 0.12)

            spinSpeed = lerp(spinSpeed, BASE_SPIN + pointer.nx * MAX_MOUSE_SPIN, EASE)
            tiltX = lerp(tiltX, pointer.ny * MAX_TILT, EASE)
            rotY += spinSpeed * dt

            const streak = BASE_STREAK + energy * MAX_STREAK
            const expand = 1 + energy * EXPAND
            const prevExpand = 1 + laggedEnergy * EXPAND

            ctx.clearRect(0, 0, width, height)
            ctx.lineCap = 'round'

            for (const p of particles) {
                p.drift += p.driftSpeed * dt
                // gentle breathing so nothing ever sits perfectly still
                const pulse = 1 + Math.sin((now / 1000) * p.pulseSpeed + p.pulsePhase) * 0.03

                const prev = project(p, rotY + p.drift - streak, tiltX, prevExpand * pulse)
                const cur = project(p, rotY + p.drift, tiltX, expand * pulse)

                const color = cur.depth > 0.92 ? SPARK_COLOR : mixColor(FAR_COLOR, NEAR_COLOR, cur.depth)
                const alpha = 0.12 + cur.depth * 0.78

                ctx.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`
                ctx.lineWidth = Math.max(0.5, p.size * cur.scale)
                ctx.beginPath()
                ctx.moveTo(prev.x, prev.y)
                ctx.lineTo(cur.x, cur.y)
                ctx.stroke()
            }

            rafId = requestAnimationFrame(draw)
        }

        resize()
        window.addEventListener('resize', resize)

        if (!reducedMotion) {
            window.addEventListener('pointermove', onPointerMove)
            window.addEventListener('pointerleave', onPointerLeave)
            rafId = requestAnimationFrame(draw)
        } else {
            // Static rendering: one still frame of the cloud, no spin/streaks
            ctx.clearRect(0, 0, width, height)
            for (const p of particles) {
                const cur = project(p, 0, 0, 1)
                const color = mixColor(FAR_COLOR, NEAR_COLOR, cur.depth)
                ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${0.2 + cur.depth * 0.7})`
                ctx.beginPath()
                ctx.arc(cur.x, cur.y, Math.max(0.5, p.size * cur.scale), 0, Math.PI * 2)
                ctx.fill()
            }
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

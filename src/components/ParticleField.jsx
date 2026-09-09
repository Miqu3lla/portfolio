import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

const NEAR_COLOR = [125, 244, 255]
const FAR_COLOR = [87, 27, 193]
const SPARK_COLOR = [255, 255, 255]

const BASE_SPIN = 0.035 // rad/s, slow enough to read as drift rather than rotation
const FIXED_TILT = 0.35 // rad, constant so the cloud reads as a sphere without swaying
const COS_TILT = Math.cos(FIXED_TILT)
const SIN_TILT = Math.sin(FIXED_TILT)

// The cursor works on the particles around it rather than dragging the whole
// cloud: they shove away from it while it moves, and settle back in toward it
// once it stops. Only the region it's over reacts, so the field never reads as
// one rigid thing sliding around.
const INFLUENCE = 320 // px, how far the cursor's reach extends
const REPEL = 90 // px, furthest a particle is driven out while the cursor moves
const ATTRACT = 34 // px, how far it creeps back in toward a resting cursor
const PUSH_EASE_MIN = 0.04 // each particle gives and recovers at its own rate
const PUSH_EASE_RANGE = 0.08
// On top of that, every particle leans toward the cursor from any distance,
// each closing its own fraction of the gap. Since the pull scales with distance
// and the shove above doesn't, the shove always wins up close: they crowd
// toward the cursor but can't land on it.
const FOLLOW_MIN = 0.05
const FOLLOW_RANGE = 0.17
const FOLLOW_CAP = 120 // px, so far-off particles drift over rather than lunge
const MAX_CLOSE = 0.8 // most of the gap a particle may ever close, so it never crosses
// The shove flips on far less speed than the global spread needs, so ordinary
// cursor movement drives particles off instead of only a fast flick.
const MOTION_GAIN = 3

const TICK = 3.2 // px, base length of each particle's mark
const TICK_SPREAD = 2.6 // px, extra length at full pointer energy

// Idle motion: every particle eases between its own near and far radius on its
// own clock, so they drift toward and away from the cursor independently
// instead of the cloud breathing as one body.
const NEAR_MIN = 0.22 // closest approach, as a fraction of the cloud radius
const NEAR_RANGE = 0.28
const TRAVEL_MIN = 0.3 // how far a particle covers between its near and far ends
const TRAVEL_RANGE = 0.42
const BREATH_MIN = 0.18 // rad/s, a ~35s round trip
const BREATH_RANGE = 0.5 // ...down to ~9s for the quickest particles
const EASE_MIN = 0.6 // curve shape: below 1 lingers out far, above 1 lingers in close
const EASE_RANGE = 1.2

const SPEED_REF = 1600 // pointer speed (px/s) that counts as full energy
const ENERGY_RISE = 0.16 // spreads open as the cursor moves
const ENERGY_FALL = 0.035 // settles back slowly once it stops
const IDLE_AFTER = 90 // ms without a pointermove before energy decays

// Particles are drawn in batches keyed by (depth step, size tier). Everything
// in a batch shares one color and one stroke width, so a batch costs one
// canvas state change and one stroke instead of one per particle.
const DEPTH_STEPS = 24
const SIZE_TIERS = 5
const MIN_SIZE = 0.9
const MAX_SIZE = 3
// Depth is normalized over this multiple of the base radius: just past the
// furthest any particle's far radius reaches. Without the headroom the
// outermost ones clamp onto the end steps and pick up a stroke width that
// doesn't match their perspective.
const EXTENT = 1.25
const SPARK_AT = 0.78 // depth past which a particle burns white (~12 of them)

const lerp = (a, b, t) => a + (b - a) * t
const mixColor = (c1, c2, t) => c1.map((v, i) => Math.round(lerp(v, c2[i], t)))

// Both built once at module load, so the draw loop never allocates a color
// string or a size, and the canvas only ever sees DEPTH_STEPS distinct colors.
const COLOR_LUT = Array.from({ length: DEPTH_STEPS }, (_, i) => {
    const depth = i / (DEPTH_STEPS - 1)
    const [r, g, b] = depth > SPARK_AT ? SPARK_COLOR : mixColor(FAR_COLOR, NEAR_COLOR, depth)
    return `rgba(${r}, ${g}, ${b}, ${(0.12 + depth * 0.78).toFixed(3)})`
})
const SIZE_LUT = Array.from(
    { length: SIZE_TIERS },
    (_, i) => MIN_SIZE + (i / (SIZE_TIERS - 1)) * (MAX_SIZE - MIN_SIZE)
)

const depthStep = (depth) =>
    Math.min(DEPTH_STEPS - 1, Math.max(0, Math.round(depth * (DEPTH_STEPS - 1))))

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

        const pointer = { x: 0, y: 0, speed: 0, lastMove: 0, seen: false }
        let particles = []
        let width = 0
        let height = 0
        let radius = 0
        let focal = 0
        let centerX = 0
        let centerY = 0

        // Reused every frame so the draw loop allocates nothing: one bin per
        // (depth step, size tier), each holding flat x1,y1,x2,y2 runs.
        const bins = Array.from({ length: DEPTH_STEPS * SIZE_TIERS }, () => [])
        // Perspective scale depends only on depth, so each step's is known up front
        const scaleLut = new Float32Array(DEPTH_STEPS)
        // project() writes here instead of returning a fresh object per particle
        const scratch = { x: 0, y: 0, scale: 1, depth: 0 }

        const makeParticles = () => {
            const count = reducedMotion ? 120 : 420
            particles = fibonacciSphere(count).map((p) => {
                const tier = Math.floor(Math.random() * SIZE_TIERS)
                const near = NEAR_MIN + Math.random() * NEAR_RANGE
                return {
                    ...p,
                    tier,
                    size: SIZE_LUT[tier],
                    // its own stretch of radius, travelled on its own clock with
                    // its own curve — no two particles approach the cursor alike
                    near,
                    far: near + TRAVEL_MIN + Math.random() * TRAVEL_RANGE,
                    breathSpeed: BREATH_MIN + Math.random() * BREATH_RANGE,
                    breathPhase: Math.random() * Math.PI * 2,
                    ease: EASE_MIN + Math.random() * EASE_RANGE,
                    // how far the cursor currently has this one displaced, and
                    // how quickly it gives and recovers
                    ox: 0,
                    oy: 0,
                    pushEase: PUSH_EASE_MIN + Math.random() * PUSH_EASE_RANGE,
                    follow: FOLLOW_MIN + Math.random() * FOLLOW_RANGE,
                    // per-particle rotation offset, so the cloud shimmers rather
                    // than turning as one rigid body
                    drift: Math.random() * Math.PI * 2,
                    driftSpeed: (Math.random() - 0.5) * 0.08,
                }
            })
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
            centerX = width / 2
            centerY = height / 2
            for (let i = 0; i < DEPTH_STEPS; i++) {
                const z = radius * EXTENT * (1 - 2 * (i / (DEPTH_STEPS - 1)))
                scaleLut[i] = focal / (focal + z + radius * 1.2)
            }
            makeParticles()
        }

        const onPointerMove = (event) => {
            const rect = canvas.getBoundingClientRect()
            const x = event.clientX - rect.left
            const y = event.clientY - rect.top
            const now = performance.now()

            if (pointer.seen) {
                const elapsed = Math.max(now - pointer.lastMove, 8) / 1000
                const dx = x - pointer.x
                const dy = y - pointer.y
                pointer.speed = Math.sqrt(dx * dx + dy * dy) / elapsed
            }
            pointer.x = x
            pointer.y = y
            pointer.lastMove = now
            pointer.seen = true
        }
        const onPointerLeave = () => {
            pointer.seen = false
            pointer.speed = 0
        }

        // project a unit-sphere point into 2D screen space; `shell` is how far
        // out from the cloud's center it currently sits, as a fraction of radius
        const project = (p, rotY, shell) => {
            const r = radius * shell
            const x0 = p.x * r
            const y0 = p.y * r
            const z0 = p.z * r

            const cosY = Math.cos(rotY)
            const sinY = Math.sin(rotY)
            const x1 = x0 * cosY + z0 * sinY
            const z1 = -x0 * sinY + z0 * cosY

            const y2 = y0 * COS_TILT - z1 * SIN_TILT
            const z2 = y0 * SIN_TILT + z1 * COS_TILT

            const scale = focal / (focal + z2 + radius * 1.2)
            scratch.x = centerX + x1 * scale
            scratch.y = centerY + y2 * scale
            scratch.scale = scale
            // 0 = far side, 1 = near side: z2 grows away from the viewer, so it
            // has to be flipped, otherwise near particles get the far shading
            scratch.depth = (radius * EXTENT - z2) / (2 * radius * EXTENT)
            return scratch
        }

        let rotY = 0
        let energy = 0 // 0 = cursor at rest, 1 = moving fast
        let lastTime = performance.now()
        let rafId

        const draw = (now) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05)
            lastTime = now

            const idle = now - pointer.lastMove > IDLE_AFTER
            const targetEnergy = idle ? 0 : Math.min(1, pointer.speed / SPEED_REF)
            energy = lerp(energy, targetEnergy, targetEnergy > energy ? ENERGY_RISE : ENERGY_FALL)

            rotY += BASE_SPIN * dt

            // while the cursor moves it drives particles off; at rest it draws
            // them in. Positive shoves away, negative pulls toward.
            const motion = Math.min(1, energy * MOTION_GAIN)
            const reaction = motion * REPEL - (1 - motion) * ATTRACT

            const tickLength = TICK + energy * TICK_SPREAD
            const seconds = now / 1000

            for (const bin of bins) bin.length = 0

            for (const p of particles) {
                p.drift += p.driftSpeed * dt
                // travel between this particle's own near and far radius; the
                // exponent skews where in the trip it spends its time
                const wave = 0.5 + 0.5 * Math.sin(seconds * p.breathSpeed + p.breathPhase)
                const shell = p.near + (p.far - p.near) * Math.pow(wave, p.ease)
                const cur = project(p, rotY + p.drift, shell)

                // Displace by the cursor's local field, strongest right under it
                // and gone past INFLUENCE, measured from the undisplaced
                // position so the offset can't feed back on itself.
                let targetOx = 0
                let targetOy = 0
                if (pointer.seen) {
                    const cdx = cur.x - pointer.x
                    const cdy = cur.y - pointer.y
                    const cdist = Math.sqrt(cdx * cdx + cdy * cdy)
                    if (cdist > 0.001) {
                        // leans toward the cursor from anywhere on the page...
                        const pull = Math.min(cdist * p.follow, FOLLOW_CAP)
                        // ...but the local field still holds it off up close
                        const falloff = cdist < INFLUENCE ? 1 - cdist / INFLUENCE : 0
                        const shove = falloff * falloff * reaction - pull
                        // never let it close the whole gap: at rest the pull and
                        // the inward shove together would otherwise carry the
                        // nearest particles straight through the cursor
                        const step = Math.max(shove, -cdist * MAX_CLOSE) / cdist
                        targetOx = cdx * step
                        targetOy = cdy * step
                    }
                }
                p.ox = lerp(p.ox, targetOx, p.pushEase)
                p.oy = lerp(p.oy, targetOy, p.pushEase)
                const px = cur.x + p.ox
                const py = cur.y + p.oy

                // each particle is a short mark pointing away from the center,
                // its length fixed per frame so movement never smears
                const dx = px - centerX
                const dy = py - centerY
                const dist = Math.sqrt(dx * dx + dy * dy)
                const reach = dist > 0.001 ? (tickLength * cur.scale) / 2 / dist : 0
                const ux = dx * reach
                const uy = dy * reach

                const bin = bins[depthStep(cur.depth) * SIZE_TIERS + p.tier]
                bin.push(px - ux, py - uy, px + ux, py + uy)
            }

            ctx.clearRect(0, 0, width, height)
            ctx.lineCap = 'round'

            for (let step = 0; step < DEPTH_STEPS; step++) {
                for (let tier = 0; tier < SIZE_TIERS; tier++) {
                    const bin = bins[step * SIZE_TIERS + tier]
                    if (bin.length === 0) continue

                    ctx.strokeStyle = COLOR_LUT[step]
                    ctx.lineWidth = Math.max(0.6, SIZE_LUT[tier] * scaleLut[step])
                    ctx.beginPath()
                    for (let i = 0; i < bin.length; i += 4) {
                        ctx.moveTo(bin[i], bin[i + 1])
                        ctx.lineTo(bin[i + 2], bin[i + 3])
                    }
                    ctx.stroke()
                }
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
            // Static rendering: one still frame with every particle parked
            // midway through its travel, no drift or spread
            ctx.clearRect(0, 0, width, height)
            for (const p of particles) {
                const cur = project(p, 0, (p.near + p.far) / 2)
                ctx.fillStyle = COLOR_LUT[depthStep(cur.depth)]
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

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@iconify/react'
import ParticleField from '../components/ParticleField.jsx'

// Kept in sync with Portfolio's own fade-in duration, so the handoff reads as
// one continuous motion rather than two unrelated animations.
const TRANSITION_MS = 800

/**
 * Landing
 * Standalone hero-only entry page (antigravity-inspired particle field that
 * scatters on cursor movement). Purely a gateway — the "Enter" action fades
 * this out before handing off to the full portfolio.
 */
export default function Landing() {
    const navigate = useNavigate()
    const [leaving, setLeaving] = useState(false)

    const enterPortfolio = () => {
        if (leaving) return
        setLeaving(true)
        setTimeout(() => navigate('/portfolio'), TRANSITION_MS)
    }

    return (
        <div
            className={`relative min-h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] text-center transition-opacity ease-in-out ${leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            style={{ transitionDuration: `${TRANSITION_MS}ms` }}
        >
            {/* Ambient glows, matching the Cyber-Noir theme */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-fixed-dim/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary-container/20 blur-3xl rounded-full pointer-events-none" />

            <div className="absolute inset-0">
                <ParticleField />
            </div>

            {/* Dims the cloud right behind the copy so the text stays readable */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 45% 38% at 50% 50%, rgba(5, 20, 36, 0.88), transparent 70%)' }}
            />

            <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl">

                <h1 className="text-5xl md:text-7xl font-bold text-on-background leading-tight">
                    Hi, I'm <span className="text-primary-fixed-dim text-glow-cyan">Miq</span>
                </h1>

                <p className="text-lg md:text-xl text-on-surface-variant max-w-xl">
                     Full Stack Developer. 
                </p>

                <button
                    type="button"
                    onClick={enterPortfolio}
                    className="mt-6 group bg-primary-fixed-dim text-black font-semibold text-sm px-8 py-3 rounded hover:bg-primary-fixed transition-colors box-glow-cyan flex items-center gap-2"
                >
                    Enter Portfolio
                    <Icon icon="mdi:arrow-right" className="text-xl transition-transform group-hover:translate-x-1" />
                </button>
            </div>

            <button
                type="button"
                onClick={enterPortfolio}
                aria-label="Scroll to portfolio"
                className="absolute bottom-8 z-10 text-on-surface-variant hover:text-primary-fixed-dim transition-colors animate-float"
            >
                <Icon icon="mdi:chevron-double-down" className="text-3xl" />
            </button>
        </div>
    )
}

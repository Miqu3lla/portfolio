import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import ParticleField from '../components/ParticleField.jsx';

// Kept in sync with Portfolio's own fade-in duration, so the handoff reads as
// one continuous motion rather than two unrelated animations.
const TRANSITION_MS = 800;

export default function Landing() {
    const navigate = useNavigate();
    const [leaving, setLeaving] = useState(false);

    const enterPortfolio = (target = 'Home') => {
        if (leaving) return;
        setLeaving(true);
        if (target) {
            localStorage.setItem('activeSection', target);
        }
        setTimeout(() => navigate('/portfolio'), TRANSITION_MS);
    };

    return (
        <div
            className={`relative min-h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] text-center transition-opacity ease-in-out ${leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            style={{ transitionDuration: `${TRANSITION_MS}ms` }}
        >
            {/* Ambient Background Glows */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary-fixed-dim/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-secondary-container/15 blur-3xl rounded-full pointer-events-none" />

            {/* Antigravity Interactive Particle Canvas */}
            <div className="absolute inset-0">
                <ParticleField />
            </div>

            {/* Central Radial Dimmer for Text Contrast */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(5, 20, 36, 0.9), transparent 75%)' }}
            />

            {/* Main Clean Hero Content */}
            <div className="relative z-10 flex flex-col items-center gap-5 max-w-2xl py-8">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-on-background leading-tight tracking-tight">
                    Hi, I'm <span className="text-primary-fixed-dim text-glow-cyan">Miq</span>
                </h1>

                <p className="text-lg md:text-xl text-primary-fixed-dim font-code-inline font-medium">
                    Backend-Focused Full Stack Developer
                </p>

                <p className="text-base text-on-surface-variant max-w-lg leading-relaxed">
                    Building reliable, scalable web architectures, clean APIs, and distributed systems.
                </p>

                <div className="flex flex-wrap justify-center items-center gap-4 mt-4">
                    <button
                        type="button"
                        onClick={() => enterPortfolio('Home')}
                        className="group bg-primary-fixed-dim text-black font-semibold text-sm px-8 py-3.5 rounded hover:bg-primary-fixed transition-all box-glow-cyan flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <span>Enter Portfolio</span>
                        <Icon icon="mdi:arrow-right" className="text-xl transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                        type="button"
                        onClick={() => enterPortfolio('Projects')}
                        className="group bg-surface-container/80 border border-outline-variant/50 hover:border-primary-fixed-dim text-on-surface hover:text-primary-fixed-dim font-semibold text-sm px-7 py-3.5 rounded transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <span>Explore Projects</span>
                        <Icon icon="mdi:view-carousel" className="text-lg text-primary-fixed-dim" />
                    </button>
                </div>
            </div>

            {/* Bottom Scroll Cue */}
            <button
                type="button"
                onClick={() => enterPortfolio('Home')}
                aria-label="Scroll to portfolio"
                className="absolute bottom-8 z-10 text-on-surface-variant hover:text-primary-fixed-dim transition-colors animate-float cursor-pointer"
            >
                <Icon icon="mdi:chevron-double-down" className="text-3xl" />
            </button>
        </div>
    );
}

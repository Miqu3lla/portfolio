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

    const techHighlights = ['Node.js', 'React', 'PostgreSQL', 'Redis', 'Vue.js', 'Express'];

    return (
        <div
            className={`relative min-h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-between py-10 px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] text-center transition-opacity ease-in-out ${leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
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
                style={{ background: 'radial-gradient(ellipse 55% 48% at 50% 50%, rgba(5, 20, 36, 0.88), transparent 75%)' }}
            />

            {/* Top Telemetry HUD */}
            <div className="relative z-10 w-full max-w-4xl flex items-center justify-between font-code-inline text-xs border-b border-outline-variant/30 pb-3">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse shadow-[0_0_8px_#00dbe9]" />
                    <span className="text-primary-fixed-dim font-bold tracking-widest">ANTIGRAVITY ENGINE ONLINE</span>
                </div>
                <div className="text-on-surface-variant/70 hidden sm:inline">
                    ZERO-G PHYSICS FIELD // v2.4
                </div>
                <div className="text-on-surface-variant">
                    SYS.ID // <span className="text-primary-fixed-dim font-semibold">MIQ.DEV</span>
                </div>
            </div>

            {/* Center Hero Content Container */}
            <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl my-auto py-8">
                
                {/* Status pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-primary-fixed-dim/10 text-primary-fixed-dim text-xs rounded border border-primary-fixed-dim/30 font-code-inline box-glow-cyan">
                    <span>&gt;</span>
                    <span className="tracking-wider">SYSTEM INITIALIZED // READY FOR INSPECTION</span>
                </div>

                {/* Hero Title */}
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-on-background leading-[1.1] tracking-tight">
                    Hi, I'm <span className="text-primary-fixed-dim text-glow-cyan">Miq</span>
                </h1>

                {/* Role Subtitle */}
                <div className="text-lg sm:text-xl text-primary-fixed-dim/90 font-code-inline font-medium">
                    Backend-Focused Full Stack Developer
                </div>

                {/* Value Pitch */}
                <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                    Engineering reliable, scalable web architectures, high-performance APIs, distributed caching layers, and resilient full stack applications.
                </p>

                {/* Core Stack Badges */}
                <div className="flex flex-wrap justify-center gap-2 my-1">
                    {techHighlights.map((tech) => (
                        <span 
                            key={tech} 
                            className="bg-surface-container/90 border border-outline-variant/40 text-on-surface text-xs font-code-inline px-3 py-1 rounded shadow-sm hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Gateway Action Buttons */}
                <div className="flex flex-wrap justify-center items-center gap-4 mt-4">
                    <button
                        type="button"
                        onClick={() => enterPortfolio('Home')}
                        className="group bg-primary-fixed-dim text-black font-semibold text-sm px-8 py-3.5 rounded hover:bg-primary-fixed transition-all box-glow-cyan flex items-center gap-2 cursor-pointer active:scale-95 font-code-inline"
                    >
                        <span>ENTER PORTFOLIO</span>
                        <Icon icon="mdi:arrow-right" className="text-xl transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                        type="button"
                        onClick={() => enterPortfolio('Projects')}
                        className="group bg-surface-container border border-outline-variant/50 hover:border-primary-fixed-dim text-on-surface hover:text-primary-fixed-dim font-semibold text-sm px-7 py-3.5 rounded transition-all flex items-center gap-2 cursor-pointer active:scale-95 font-code-inline"
                    >
                        <span>EXPLORE PROJECTS</span>
                        <Icon icon="mdi:view-carousel" className="text-lg text-primary-fixed-dim" />
                    </button>

                    <a 
                        href="/resume.pdf" 
                        download
                        className="bg-transparent border border-secondary-container text-secondary-fixed hover:bg-secondary-container/10 font-semibold text-sm px-6 py-3.5 rounded transition-all box-glow-violet flex items-center gap-2 font-code-inline"
                    >
                        <Icon icon="mdi:download" className="text-lg" />
                        <span>RESUME</span>
                    </a>
                </div>
            </div>

            {/* Bottom HUD Bar & Interactive Hint */}
            <div className="relative z-10 w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 font-code-inline text-[11px] text-on-surface-variant/70 border-t border-outline-variant/30 pt-3">
                <div className="flex items-center gap-2">
                    <span className="text-primary-fixed-dim">&gt;</span>
                    <span>MOVE CURSOR TO SCATTER &bull; CLICK FOR ZERO-G SHOCKWAVE</span>
                </div>

                <button
                    type="button"
                    onClick={() => enterPortfolio('Home')}
                    aria-label="Enter Portfolio"
                    className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary-fixed-dim transition-colors cursor-pointer group"
                >
                    <span className="group-hover:underline">INITIALIZE WORKSPACE</span>
                    <Icon icon="mdi:chevron-double-down" className="text-xl animate-float" />
                </button>
            </div>
        </div>
    );
}

import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import ParticleField from '../components/ParticleField.jsx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Kept in sync with Portfolio's own fade-in duration, so the handoff reads as
// one continuous motion rather than two unrelated animations.
const TRANSITION_MS = 800;

/**
 * Splits formatted text segments into words and individual letters for
 * an ultra-fast, smooth blur-to-sharp typing animation.
 */
function SplitBlurText({ segments, className = '', delay = 0, staggerSpeed = 0.022, reducedMotion = false }) {
    const normalizedSegments = useMemo(
        () => (typeof segments === 'string' ? [{ text: segments }] : segments),
        [segments]
    );

    const fullText = useMemo(
        () => normalizedSegments.map((s) => s.text).join(''),
        [normalizedSegments]
    );

    const words = useMemo(() => {
        const result = [];
        let currentWord = [];

        normalizedSegments.forEach((segment) => {
            const text = segment.text;
            const cls = segment.className || '';
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                if (char === ' ') {
                    if (currentWord.length > 0) {
                        result.push(currentWord);
                        currentWord = [];
                    }
                    result.push(null); // represents space
                } else {
                    currentWord.push({ char, className: cls });
                }
            }
        });

        if (currentWord.length > 0) {
            result.push(currentWord);
        }

        return result;
    }, [normalizedSegments]);

    if (reducedMotion) {
        return (
            <span className={className}>
                {normalizedSegments.map((s, idx) => (
                    <span key={idx} className={s.className || ''}>
                        {s.text}
                    </span>
                ))}
            </span>
        );
    }

    const letterVariants = {
        hidden: {
            opacity: 0,
            y: 10,
            filter: 'blur(8px)',
            scale: 0.94,
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            scale: 1,
            transition: {
                duration: 0.32,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <Motion.span
            className={className}
            aria-label={fullText}
            role="text"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerSpeed,
                        delayChildren: delay,
                    },
                },
            }}
        >
            <span aria-hidden="true" className="inline">
                {words.map((word, wordIdx) => {
                    if (word === null) {
                        return (
                            <span key={wordIdx} className="inline-block">
                                &nbsp;
                            </span>
                        );
                    }
                    return (
                        <span key={wordIdx} className="inline-block whitespace-nowrap">
                            {word.map((item, charIdx) => (
                                <Motion.span
                                    key={charIdx}
                                    variants={letterVariants}
                                    className={`inline-block ${item.className}`}
                                >
                                    {item.char}
                                </Motion.span>
                            ))}
                        </span>
                    );
                })}
            </span>
        </Motion.span>
    );
}

export default function Landing() {
    const navigate = useNavigate();
    const [leaving, setLeaving] = useState(false);
    const reducedMotion = usePrefersReducedMotion();

    const enterPortfolio = (target = 'Home') => {
        if (leaving) return;
        setLeaving(true);
        if (target) {
            localStorage.setItem('activeSection', target);
        }
        setTimeout(() => navigate('/portfolio'), TRANSITION_MS);
    };

    const headingSegments = [
        { text: "Hi, I'm " },
        { text: 'Miq', className: 'text-white text-glow-silver font-black' },
    ];

    return (
        <Motion.div
            initial={{ opacity: 0, filter: reducedMotion ? 'none' : 'blur(20px)' }}
            animate={{
                opacity: leaving ? 0 : 1,
                filter: leaving
                    ? (reducedMotion ? 'none' : 'blur(12px)')
                    : 'blur(0px)',
                scale: leaving ? 0.98 : 1,
            }}
            transition={{
                duration: leaving ? 0.7 : 1.0,
                ease: [0.16, 1, 0.3, 1],
            }}
            className="relative min-h-screen w-full overflow-hidden bg-background font-sans flex flex-col items-center justify-center px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] text-center"
        >
            {/* Ambient Background Glows */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-white/[0.03] blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-zinc-500/[0.04] blur-3xl rounded-full pointer-events-none" />

            {/* Antigravity Interactive Particle Canvas */}
            <div className="absolute inset-0">
                <ParticleField />
            </div>

            {/* Central Radial Dimmer for Text Contrast */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 55% 48% at 50% 50%, rgba(0, 0, 0, 0.92), transparent 75%)' }}
            />

            {/* Main Clean Hero Content */}
            <Motion.div
                initial={{ opacity: 0, y: 12, filter: reducedMotion ? 'none' : 'blur(14px)' }}
                animate={{
                    opacity: leaving ? 0 : 1,
                    y: leaving ? -12 : 0,
                    filter: leaving ? (reducedMotion ? 'none' : 'blur(10px)') : 'blur(0px)',
                }}
                transition={{
                    duration: leaving ? 0.6 : 0.9,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="relative z-10 flex flex-col items-center gap-6 max-w-2xl py-8"
            >
                {/* Heading */}
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.08] tracking-tight font-display">
                    <SplitBlurText
                        segments={headingSegments}
                        delay={0.25}
                        staggerSpeed={0.048}
                        reducedMotion={reducedMotion}
                    />
                </h1>

                {/* Subtitle Badge */}
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.3)]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0" />
                    <span className="font-mono text-xs sm:text-sm text-zinc-300 tracking-wider uppercase font-medium">
                        <SplitBlurText
                            segments="Backend-Focused Full Stack Developer"
                            delay={0.82}
                            staggerSpeed={0.028}
                            reducedMotion={reducedMotion}
                        />
                    </span>
                </div>

                {/* Narrative Description */}
                <Motion.p
                    initial={{ opacity: 0, y: 10, filter: reducedMotion ? 'none' : 'blur(8px)' }}
                    animate={{ opacity: leaving ? 0 : 1, y: leaving ? -6 : 0, filter: 'blur(0px)' }}
                    transition={{
                        duration: leaving ? 0.4 : 0.65,
                        delay: leaving ? 0 : 1.95,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-base sm:text-lg text-zinc-400 max-w-lg leading-relaxed font-sans font-normal"
                >
                    Building reliable, scalable web architectures, clean APIs, and distributed systems.
                </Motion.p>

                {/* Call-to-action Buttons */}
                <Motion.div
                    initial={{ opacity: 0, y: 16, filter: reducedMotion ? 'none' : 'blur(8px)' }}
                    animate={{ opacity: leaving ? 0 : 1, y: leaving ? -8 : 0, filter: 'blur(0px)' }}
                    transition={{
                        duration: leaving ? 0.4 : 0.55,
                        delay: leaving ? 0 : 2.15,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-wrap justify-center items-center gap-4 mt-2"
                >
                    <button
                        type="button"
                        onClick={() => enterPortfolio('Home')}
                        className="group bg-white text-black font-semibold text-sm px-8 py-3.5 rounded hover:bg-zinc-200 transition-all shadow-[0_0_25px_rgba(255,255,255,0.2)] flex items-center gap-2 cursor-pointer active:scale-95 font-sans"
                    >
                        <span>Enter Portfolio</span>
                        <Icon icon="mdi:arrow-right" className="text-xl transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                        type="button"
                        onClick={() => enterPortfolio('Projects')}
                        className="group bg-zinc-900/80 border border-zinc-700/60 hover:border-white text-zinc-300 hover:text-white font-semibold text-sm px-7 py-3.5 rounded transition-all flex items-center gap-2 cursor-pointer active:scale-95 font-sans"
                    >
                        <span>Explore Projects</span>
                        <Icon icon="mdi:view-carousel" className="text-lg text-white" />
                    </button>
                </Motion.div>
            </Motion.div>

            {/* Bottom Scroll Cue */}
            <Motion.button
                initial={{ opacity: 0, filter: reducedMotion ? 'none' : 'blur(6px)' }}
                animate={{
                    opacity: leaving ? 0 : 1,
                    filter: leaving ? (reducedMotion ? 'none' : 'blur(6px)') : 'blur(0px)',
                }}
                transition={{
                    duration: leaving ? 0.3 : 0.6,
                    delay: leaving ? 0 : 2.35,
                }}
                type="button"
                onClick={() => enterPortfolio('Home')}
                aria-label="Scroll to portfolio"
                className="absolute bottom-8 z-10 text-on-surface-variant hover:text-primary-fixed-dim transition-colors animate-float cursor-pointer"
            >
                <Icon icon="mdi:chevron-double-down" className="text-3xl" />
            </Motion.button>
        </Motion.div>
    );
}

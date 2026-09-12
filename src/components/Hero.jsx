import { Icon } from '@iconify/react';

export default function Hero() {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section 
            id="home" 
            className="min-h-[85vh] flex flex-col justify-center py-12 md:py-20 relative"
            aria-label="Hero Section"
        >
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-fixed-dim/5 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full">
                {/* Left Column: Cyber-Noir Developer Intro */}
                <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
                    
                    {/* Live Status Badge */}
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-primary-fixed-dim/10 text-primary-fixed-dim text-xs rounded border border-primary-fixed-dim/30 mb-6 font-code-inline box-glow-cyan">
                        <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse shadow-[0_0_8px_#00dbe9]" />
                        <span className="font-bold tracking-wider">SYSTEM INITIALIZED // READY FOR PRODUCTION</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-on-background tracking-tight leading-[1.1] mb-4">
                        Hi, I'm <br />
                        <span className="text-primary-fixed-dim text-glow-cyan">Miq</span>
                    </h1>

                    {/* Dynamic Role Monospace Subheading */}
                    <div className="flex items-center justify-center lg:justify-start gap-2 text-primary-fixed-dim/90 font-code-inline text-sm sm:text-base mb-6 font-medium">
                        <span>&gt;</span>
                        <span className="tracking-wide">Backend-Focused Full Stack Developer</span>
                    </div>

                    {/* Concise Bio */}
                    <p className="text-base sm:text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
                        I specialize in building reliable, high-performance web systems with a strong focus on backend architecture, API design, validation, distributed caching, and clean, resilient code.
                    </p>

                    {/* Cyber Stat Chips */}
                    <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-8">
                        <div className="glass-panel p-3 rounded-lg border border-outline-variant/30 text-center">
                            <div className="text-xl sm:text-2xl font-bold text-primary-fixed-dim font-code-inline">07+</div>
                            <div className="text-[10px] sm:text-xs text-on-surface-variant uppercase font-code-inline tracking-wider">Projects Built</div>
                        </div>
                        <div className="glass-panel p-3 rounded-lg border border-outline-variant/30 text-center">
                            <div className="text-xl sm:text-2xl font-bold text-primary-fixed-dim font-code-inline">100%</div>
                            <div className="text-[10px] sm:text-xs text-on-surface-variant uppercase font-code-inline tracking-wider">Modern Stack</div>
                        </div>
                        <div className="glass-panel p-3 rounded-lg border border-outline-variant/30 text-center">
                            <div className="text-xl sm:text-2xl font-bold text-primary-fixed-dim font-code-inline">API & DB</div>
                            <div className="text-[10px] sm:text-xs text-on-surface-variant uppercase font-code-inline tracking-wider">Core Focus</div>
                        </div>
                    </div>

                    {/* Action CTAs */}
                    <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 w-full">
                        <button
                            type="button"
                            onClick={() => scrollToSection('projects')}
                            className="bg-primary-fixed-dim text-black font-semibold text-sm px-7 py-3 rounded hover:bg-primary-fixed transition-all box-glow-cyan flex items-center gap-2 cursor-pointer active:scale-95 font-code-inline"
                        >
                            <span>EXPLORE PROJECTS</span>
                            <Icon icon="mdi:arrow-down" className="text-lg" />
                        </button>

                        <a 
                            href="https://github.com/Miqu3lla" 
                            target="_blank" 
                            rel="noreferrer" 
                            className="bg-surface-container border border-outline-variant/50 hover:border-primary-fixed-dim text-on-surface hover:text-primary-fixed-dim font-semibold text-sm px-6 py-3 rounded transition-all flex items-center gap-2"
                        >
                            <Icon icon="mdi:github" className="text-xl" />
                            <span>GitHub</span>
                        </a>

                        <a 
                            href="/resume.pdf" 
                            download 
                            className="bg-transparent border border-secondary-container text-secondary-fixed hover:bg-secondary-container/10 font-semibold text-sm px-6 py-3 rounded transition-all box-glow-violet flex items-center gap-2"
                        >
                            <Icon icon="mdi:download" className="text-lg" />
                            <span>Resume</span>
                        </a>
                    </div>

                    {/* Social Channels */}
                    <div className="flex items-center justify-center lg:justify-start gap-5 mt-8 text-on-surface-variant">
                        <span className="font-code-inline text-xs text-outline/60 uppercase">Connect &bull;</span>
                        <a 
                            href="https://www.linkedin.com/in/javier-jaypee-722999383/" 
                            target="_blank" 
                            rel="noreferrer" 
                            className="hover:text-primary-fixed-dim transition-colors text-2xl"
                            aria-label="LinkedIn Profile"
                        >
                            <Icon icon="mdi:linkedin" />
                        </a>
                        <a 
                            href="mailto:your.email@example.com" 
                            className="hover:text-primary-fixed-dim transition-colors text-2xl"
                            aria-label="Email Contact"
                        >
                            <Icon icon="mdi:email" />
                        </a>
                    </div>
                </div>

                {/* Right Column: Holographic Cyber Profile HUD */}
                <div className="flex-1 w-full max-w-md relative flex justify-center items-center">
                    {/* Glowing Pulse Aura */}
                    <div className="absolute inset-0 bg-primary-fixed-dim/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

                    {/* Main Cyber Frame */}
                    <div className="relative w-full aspect-square max-w-[380px] sm:max-w-[420px] glass-panel rounded-2xl p-3 border border-outline-variant/60 shadow-[0_0_30px_rgba(0,219,233,0.12)]">
                        
                        {/* Top Telemetry Bar */}
                        <div className="w-full flex items-center justify-between font-code-inline text-[10px] text-on-surface-variant/70 mb-2 px-1">
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed-dim" />
                                <span>ID: MIQ.SYS</span>
                            </span>
                            <span className="text-primary-fixed-dim font-bold">NODE: ONLINE</span>
                        </div>

                        {/* Profile Image with subtle scan line */}
                        <div className="relative w-full h-[calc(100%-28px)] rounded-xl overflow-hidden border border-outline-variant/40 bg-surface-container-high">
                            <img 
                                src="/myself.png" 
                                alt="Profile" 
                                className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                            />

                            {/* Scanline Sweep Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-fixed-dim/5 to-transparent opacity-40 pointer-events-none animate-pulse" />

                            {/* Corner HUD Brackets */}
                            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-primary-fixed-dim/70 pointer-events-none" />
                            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-primary-fixed-dim/70 pointer-events-none" />
                            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-primary-fixed-dim/70 pointer-events-none" />
                            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-primary-fixed-dim/70 pointer-events-none" />

                            {/* Floating Status Tag */}
                            <div className="absolute bottom-4 left-4 right-4 py-1.5 px-3 rounded bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/40 flex items-center justify-between font-code-inline text-[11px]">
                                <span className="text-on-surface font-semibold">Miq // Developer</span>
                                <span className="text-primary-fixed-dim text-[10px] font-bold">FULL STACK</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Scroll Cue */}
            <div className="w-full flex justify-center mt-12 sm:mt-16">
                <button
                    type="button"
                    onClick={() => scrollToSection('tech-stack')}
                    aria-label="Scroll to tech stack"
                    className="flex flex-col items-center gap-1.5 text-on-surface-variant/70 hover:text-primary-fixed-dim transition-colors cursor-pointer group"
                >
                    <span className="font-code-inline text-[11px] uppercase tracking-widest group-hover:text-primary-fixed-dim">EXPLORE SYSTEM</span>
                    <Icon icon="mdi:chevron-double-down" className="text-2xl animate-float" />
                </button>
            </div>
        </section>
    );
}

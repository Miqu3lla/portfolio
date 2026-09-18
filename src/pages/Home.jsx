import {useState} from 'react'
import { Icon } from '@iconify/react'
import StackCard from '../components/StackCard.jsx'
import Projects from '../components/Projects.jsx'
import Project3DCarousel from '../components/Project3DCarousel.jsx'
import AnimatedSection from '../components/AnimatedSection.jsx'
import { CertificationCard } from '../components/certifications.jsx'
import { techStack, projects, certifications } from '../data.js'

/**
 * Home Component
 * Main page containing Hero, Tech Stack, and Projects sections
 */
export default function Home() {

const [title, setTitle] = useState('Projects');
const [techCategory, setTechCategory] = useState('All');
const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem('portfolio_projects_view');
    return (saved === 'grid' || saved === 'rotate') ? saved : 'rotate';
});

const handleViewChange = (mode) => {
    setViewMode(mode);
    localStorage.setItem('portfolio_projects_view', mode);
};



    return (
        <main className=''>
        {/* ===== HERO SECTION ===== */}
        <section id='home' className='min-h-[80vh] flex flex-col-reverse md:flex-row items-center justify-between gap-[var(--spacing-gutter)] py-12 md:py-24 fade-in-up visible'>
            {/* Left: Content */}
            <div className='flex-1 flex flex-col gap-6 w-full text-center md:text-left items-center md:items-start'>
                <div className='inline-flex items-center gap-2 px-3 py-1 bg-white/[0.04] text-zinc-300 text-xs rounded-full border border-white/10 w-max mb-4 font-mono'>
                    <span className='w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse'></span>
                    <span>System online // Full Stack Portfolio</span>
                </div>
                <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight'>
                    Hi, I'm <br/>
                    <span className='text-white text-glow-cyan'>Miq</span>
                </h1>
                <p className='text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed'>
                    Backend-Focused Full Stack Developer. I enjoy building reliable and scalable web applications, with a strong interest in backend architecture, API design, caching, validation, and distributed systems.
                </p>
                <div className='flex flex-wrap justify-center md:justify-start gap-4 mt-8'>
                    <a href="https://github.com/Miqu3lla" target="_blank" rel="noreferrer" className='bg-white text-black font-semibold text-sm px-7 py-3 rounded-lg hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center gap-2'>
                        <Icon icon='mdi:github' className='text-xl' /> GitHub
                    </a>
                    <a href="/resume.pdf" download className='bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 font-semibold text-sm px-7 py-3 rounded-lg transition-all flex items-center gap-2'>
                        <Icon icon='mdi:download' className='text-xl' /> View Resume
                    </a>
                </div>
                <div className='flex justify-center md:justify-start gap-6 mt-10 text-zinc-500'>
                    <a href='https://www.linkedin.com/in/javier-jaypee-722999383/' target="_blank" rel="noreferrer" className='hover:text-white transition-colors text-2xl'>
                        <Icon icon='mdi:linkedin' />
                    </a>
                    <a href='mailto:your.email@example.com' className='hover:text-white transition-colors text-2xl'>
                        <Icon icon='mdi:email' />
                    </a>
                </div>
            </div>
            {/* Right: Profile Image in Minimal Frame */}
            <div className='flex-1 w-full max-w-md md:max-w-none relative flex justify-center items-center mb-12 md:mb-0'>
                <div className='absolute inset-0 bg-white/[0.03] rounded-full blur-3xl'></div>
                <div className='relative w-full aspect-square max-w-[380px] animate-float glass-panel rounded-2xl overflow-hidden p-2.5 border border-zinc-800 shadow-2xl'>
                    <img src={'/myself.png'} alt="Profile Picture" className='w-full h-full object-cover rounded-xl border border-zinc-800/80 opacity-95' />
                    {/* Decorative HUD elements */}
                    <div className='absolute top-4 left-4 w-6 h-6 border-t border-l border-white/40'></div>
                    <div className='absolute bottom-4 right-4 w-6 h-6 border-b border-r border-white/40'></div>
                </div>
            </div>
        </section>

        {/* ===== TECH STACK SECTION ===== */}
        <section id='tech-stack' className='py-16 fade-in-up visible relative'>
            <AnimatedSection animation="fadeUp">
                <div className='mb-8 text-center'>
                    <h2 className='text-center text-3xl font-bold text-white'>Tech <span className='text-zinc-400'>Stack</span></h2>
                    <p className='text-center text-zinc-500 mt-2 text-xs uppercase font-mono tracking-widest'>Technologies and tools I work with</p>
                </div>
            </AnimatedSection>

            {/* Category Filter Pills HUD */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
                {['All', 'Backend', 'Database', 'Frontend', 'Tools'].map((cat) => {
                    const count = cat === 'All' ? techStack.length : techStack.filter(t => t.category === cat).length;
                    const isActive = techCategory === cat;
                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setTechCategory(cat)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                                isActive
                                    ? 'bg-white text-black font-semibold border border-white shadow-[0_0_15px_rgba(255,255,255,0.12)]'
                                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:border-zinc-700 border border-zinc-800'
                            }`}
                        >
                            <span>{cat}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${isActive ? 'bg-black/15 text-black font-bold' : 'bg-zinc-800 text-zinc-400'}`}>
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Tech Stack Grid */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4'>
                {techStack
                    .filter(tech => techCategory === 'All' || tech.category === techCategory)
                    .map((tech, index) => (
                        <AnimatedSection key={tech.title} animation="fadeUp" delay={index * 40}>
                            <StackCard title={tech.title} subtitle={tech.description} category={tech.category} />
                        </AnimatedSection>
                    ))}
            </div>

            {/* Running Skill Marquee Ribbon */}
            <div className="mt-12 overflow-hidden border-y border-zinc-800/80 py-3 bg-zinc-950/40 relative group">
                {/* Edge fade gradients for polished visual blend */}
                <div className="absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

                <div className="flex w-max">
                    <div className="flex shrink-0 animate-marquee gap-8 pr-8 font-mono text-xs text-zinc-400 uppercase tracking-widest items-center select-none group-hover:[animation-play-state:paused]">
                        {techStack.concat(techStack).map((tech, idx) => (
                            <span key={`stack-a-${tech.title}-${idx}`} className="flex items-center gap-3">
                                <span className="text-zinc-600 font-bold">&bull;</span>
                                <span className="text-zinc-300 font-medium hover:text-white transition-colors">{tech.title}</span>
                                <span className="text-[10px] text-zinc-500">[{tech.category}]</span>
                            </span>
                        ))}
                    </div>
                    <div className="flex shrink-0 animate-marquee gap-8 pr-8 font-mono text-xs text-zinc-400 uppercase tracking-widest items-center select-none group-hover:[animation-play-state:paused]" aria-hidden="true">
                        {techStack.concat(techStack).map((tech, idx) => (
                            <span key={`stack-b-${tech.title}-${idx}`} className="flex items-center gap-3">
                                <span className="text-zinc-600 font-bold">&bull;</span>
                                <span className="text-zinc-300 font-medium hover:text-white transition-colors">{tech.title}</span>
                                <span className="text-[10px] text-zinc-500">[{tech.category}]</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* ===== PROJECTS SECTION ===== */}
        <section id='projects' className='py-24 fade-in-up visible'>
            <div className='flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6'>
                <div>
                    <h2 className='text-3xl md:text-4xl font-bold text-white mb-2'>System <span className='text-zinc-400'>Outputs</span></h2>
                    <p className='text-zinc-400'>Deployed projects and verified certifications.</p>
                </div>
                {/* Tabs */}
                <div className='flex bg-zinc-900/80 rounded-lg p-1 border border-zinc-800 w-full md:w-auto'>
                    <button 
                        onClick={() => setTitle('Projects')} 
                        className={`flex-1 md:flex-none px-6 py-2 rounded text-sm font-semibold transition-colors cursor-pointer ${title === 'Projects' ? 'bg-white text-black shadow-sm' : 'text-zinc-400 hover:text-white'}`}
                    >
                        Projects
                    </button>
                    <button 
                        onClick={() => setTitle('Certifications')} 
                        className={`flex-1 md:flex-none px-6 py-2 rounded text-sm font-semibold transition-colors cursor-pointer ${title === 'Certifications' ? 'bg-white text-black shadow-sm' : 'text-zinc-400 hover:text-white'}`}
                    >
                        Certifications
                    </button>
                </div>
            </div>

            {/* View Mode Switcher (when Projects tab is active) */}
            {title === 'Projects' && (
                <div className='flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-800/80'>
                    <div className='flex items-center gap-2 text-xs font-mono text-zinc-500'>
                        <span className='text-zinc-400'>&gt;</span>
                        <span className='uppercase tracking-wider'>Display Mode:</span>
                        <span className='text-zinc-200 font-medium'>
                            {viewMode === 'rotate' ? '3D Revolving Deck' : 'Card Grid'}
                        </span>
                    </div>

                    <div className='flex bg-zinc-900/80 rounded-lg p-1 border border-zinc-800 text-xs font-mono'>
                        <button
                            type="button"
                            onClick={() => handleViewChange('rotate')}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded transition-all cursor-pointer ${
                                viewMode === 'rotate'
                                    ? 'bg-white text-black font-semibold shadow-[0_0_10px_rgba(255,255,255,0.1)]'
                                    : 'text-zinc-400 hover:text-white'
                            }`}
                            title="3D Rotating Showcase"
                        >
                            <Icon icon="mdi:rotate-3d-variant" className="text-base" />
                            <span>3D Rotate</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleViewChange('grid')}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded transition-all cursor-pointer ${
                                viewMode === 'grid'
                                    ? 'bg-white text-black font-semibold shadow-[0_0_10px_rgba(255,255,255,0.1)]'
                                    : 'text-zinc-400 hover:text-white'
                            }`}
                            title="List of Cards / Classic Grid"
                        >
                            <Icon icon="mdi:view-grid-outline" className="text-base" />
                            <span>Card Grid</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Display Content */}
            {title === 'Projects' ? (
                <>
                    {viewMode === 'rotate' ? (
                        <Project3DCarousel projects={projects} />
                    ) : (
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {projects.map((project, index) => (
                                <AnimatedSection key={project.title} animation="fadeUp" delay={index * 150}>
                                    <Projects 
                                        title={project.title} 
                                        description={project.description} 
                                        image={project.image} 
                                        liveDemoLink={project.liveDemoLink} 
                                        githubLink={project.githubLink} 
                                        stack={project.stack} 
                                    />
                                </AnimatedSection>
                            ))}
                        </div>
                    )}
                </>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {certifications.map((cert, index) => (
                        <AnimatedSection key={cert.title} animation="fadeUp" delay={index * 150}>
                            <CertificationCard title={cert.title} description={cert.description} image={cert.image} link={cert.link} />
                        </AnimatedSection>
                    ))}
                </div>
            )}
        </section>

        </main>
    )
}
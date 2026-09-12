import {useState} from 'react'
import { Icon } from '@iconify/react'
import Hero from '../components/Hero.jsx'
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
        <Hero />


        {/* ===== TECH STACK SECTION ===== */}
        <section id='tech-stack' className='py-16 fade-in-up visible relative'>
            <AnimatedSection animation="fadeUp">
                <div className='mb-8 text-center'>
                    <h2 className='text-center text-3xl font-bold text-on-background'>Tech <span className='text-primary-fixed-dim'>Stack</span></h2>
                    <p className='text-center text-on-surface-variant mt-2 text-sm uppercase font-code-inline'>Technologies and tools I work with</p>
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
                            className={`px-3.5 py-1.5 rounded text-xs font-code-inline transition-all cursor-pointer flex items-center gap-1.5 ${
                                isActive
                                    ? 'bg-surface-bright text-primary-fixed-dim border border-outline-variant/50 box-glow-cyan font-semibold shadow-[0_0_12px_rgba(0,219,233,0.15)]'
                                    : 'bg-surface-container/80 text-on-surface-variant hover:text-on-surface hover:border-outline-variant/50 border border-outline-variant/30'
                            }`}
                        >
                            <span>{cat}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${isActive ? 'bg-primary-fixed-dim/20 text-primary-fixed-dim' : 'bg-surface-container-high text-on-surface-variant/70'}`}>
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
            <div className="mt-12 overflow-hidden border-y border-outline-variant/20 py-3 bg-surface-container-low/30 relative">
                <div className="flex w-max animate-marquee gap-8 font-code-inline text-xs text-on-surface-variant/80 uppercase tracking-widest select-none">
                    {techStack.concat(techStack).map((tech, idx) => (
                        <span key={`${tech.title}-${idx}`} className="flex items-center gap-3">
                            <span className="text-primary-fixed-dim font-bold">&bull;</span>
                            <span className="text-on-surface font-semibold hover:text-primary-fixed-dim transition-colors">{tech.title}</span>
                            <span className="text-[10px] text-primary-fixed-dim/60">[{tech.category}]</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>

        {/* ===== PROJECTS SECTION ===== */}
        <section id='projects' className='py-24 fade-in-up visible'>
            <div className='flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6'>
                <div>
                    <h2 className='text-3xl md:text-4xl font-bold text-on-background mb-2'>System <span className='text-primary-fixed-dim'>Outputs</span></h2>
                    <p className='text-on-surface-variant'>Deployed projects and verified certifications.</p>
                </div>
                {/* Tabs */}
                <div className='flex bg-surface-container rounded-lg p-1 border border-outline-variant/30 w-full md:w-auto'>
                    <button 
                        onClick={() => setTitle('Projects')} 
                        className={`flex-1 md:flex-none px-6 py-2 rounded text-sm font-semibold transition-colors cursor-pointer ${title === 'Projects' ? 'bg-surface-bright text-primary-fixed-dim shadow-sm border border-outline-variant/50' : 'text-on-surface-variant hover:text-on-surface'}`}
                    >
                        Projects
                    </button>
                    <button 
                        onClick={() => setTitle('Certifications')} 
                        className={`flex-1 md:flex-none px-6 py-2 rounded text-sm font-semibold transition-colors cursor-pointer ${title === 'Certifications' ? 'bg-surface-bright text-primary-fixed-dim shadow-sm border border-outline-variant/50' : 'text-on-surface-variant hover:text-on-surface'}`}
                    >
                        Certifications
                    </button>
                </div>
            </div>

            {/* View Mode Switcher (when Projects tab is active) */}
            {title === 'Projects' && (
                <div className='flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-outline-variant/30'>
                    <div className='flex items-center gap-2 text-xs font-code-inline text-on-surface-variant'>
                        <span className='text-primary-fixed-dim'>&gt;</span>
                        <span className='uppercase tracking-wider'>Display Mode:</span>
                        <span className='text-on-surface font-semibold'>
                            {viewMode === 'rotate' ? '3D Revolving Deck' : 'Card Grid'}
                        </span>
                    </div>

                    <div className='flex bg-surface-container rounded-lg p-1 border border-outline-variant/30 text-xs font-code-inline'>
                        <button
                            type="button"
                            onClick={() => handleViewChange('rotate')}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded transition-all cursor-pointer ${
                                viewMode === 'rotate'
                                    ? 'bg-surface-bright text-primary-fixed-dim border border-outline-variant/50 box-glow-cyan font-semibold'
                                    : 'text-on-surface-variant hover:text-on-surface'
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
                                    ? 'bg-surface-bright text-primary-fixed-dim border border-outline-variant/50 box-glow-cyan font-semibold'
                                    : 'text-on-surface-variant hover:text-on-surface'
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
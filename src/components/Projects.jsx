import { Icon } from '@iconify/react';

export default function Projects({
    title,
    description,
    image,
    liveDemoLink,
    githubLink,
    stack = [],
    className = '',
    isFeatured = false
}) {
    const hasLiveDemo = Boolean(liveDemoLink && liveDemoLink !== '#');
    const hasGithub = Boolean(githubLink && githubLink !== '#');

    return (
        <div className={`glass-panel rounded-xl overflow-hidden flex flex-col group relative w-full h-full transition-all duration-300 ${isFeatured ? 'border-primary-fixed-dim/70 box-glow-cyan shadow-[0_0_25px_rgba(0,219,233,0.15)]' : 'hover:border-primary-fixed-dim/50'} ${className}`}>
            <div className="h-48 w-full bg-surface-container-high relative overflow-hidden border-b border-outline-variant/30">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed-dim/20 to-transparent mix-blend-overlay z-10 pointer-events-none"></div>
                <img 
                    src={image} 
                    alt={title} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75 group-hover:opacity-100" 
                />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-on-surface mb-2 group-hover:text-primary-fixed-dim transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-on-surface-variant mb-6 flex-grow leading-relaxed">
                    {description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {stack.map((tech) => (
                        <span key={tech} className="bg-primary-fixed-dim/10 text-primary-fixed-dim font-code-inline text-[12px] px-2 py-1 rounded">
                            {tech}
                        </span>
                    ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                    {hasLiveDemo ? (
                        <a 
                            href={liveDemoLink} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="w-full py-2 bg-primary-fixed-dim/10 border border-primary-fixed-dim/30 hover:border-primary-fixed-dim hover:bg-primary-fixed-dim/20 text-primary-fixed-dim text-sm font-semibold transition-all rounded flex items-center justify-center gap-2 box-glow-cyan text-center"
                        >
                            <Icon icon="mdi:open-in-new" className="text-lg" /> Live Demo
                        </a>
                    ) : (
                        <span 
                            className="w-full py-2 bg-surface-container-high/40 border border-outline-variant/30 text-on-surface-variant/50 text-sm font-semibold rounded flex items-center justify-center gap-2 cursor-not-allowed text-center"
                            title="Live demo restricted or in development"
                        >
                            <Icon icon="mdi:lock-outline" className="text-base" /> Demo Restricted
                        </span>
                    )}

                    {hasGithub ? (
                        <a 
                            href={githubLink} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="w-full py-2 bg-transparent border border-outline-variant hover:border-on-surface text-on-surface hover:text-white text-sm font-semibold transition-all rounded flex items-center justify-center gap-2 text-center"
                        >
                            <Icon icon="mdi:github" className="text-lg" /> GitHub
                        </a>
                    ) : (
                        <span 
                            className="w-full py-2 bg-surface-container-high/40 border border-outline-variant/30 text-on-surface-variant/50 text-sm font-semibold rounded flex items-center justify-center gap-2 cursor-not-allowed text-center"
                            title="Repository private or proprietary"
                        >
                            <Icon icon="mdi:source-repository-private" className="text-base" /> Private Repo
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
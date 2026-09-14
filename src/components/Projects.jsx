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
        <div className={`glass-panel rounded-xl overflow-hidden flex flex-col group relative w-full h-full transition-all duration-300 border ${isFeatured ? 'border-white/60 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : 'border-zinc-800/80 hover:border-zinc-600'} ${className}`}>
            <div className="h-48 w-full bg-zinc-950 relative overflow-hidden border-b border-zinc-800/80">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                <img 
                    src={image} 
                    alt={title} 
                    loading="lazy"
                    draggable="false"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100 select-none pointer-events-none" 
                />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-zinc-200 transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-zinc-400 mb-6 flex-grow leading-relaxed">
                    {description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {stack.map((tech) => (
                        <span key={tech} className="bg-white/[0.05] text-zinc-300 border border-white/10 font-mono text-[11px] px-2.5 py-1 rounded-md">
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
                            className="w-full py-2.5 bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-all rounded-lg flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.1)] text-center"
                        >
                            <Icon icon="mdi:open-in-new" className="text-lg" /> Live Demo
                        </a>
                    ) : (
                        <span 
                            className="w-full py-2.5 bg-zinc-900/60 border border-zinc-800 text-zinc-600 text-sm font-medium rounded-lg flex items-center justify-center gap-2 cursor-not-allowed text-center"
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
                            className="w-full py-2.5 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 hover:text-white text-zinc-300 text-sm font-semibold transition-all rounded-lg flex items-center justify-center gap-2 text-center"
                        >
                            <Icon icon="mdi:github" className="text-lg" /> GitHub
                        </a>
                    ) : (
                        <span 
                            className="w-full py-2.5 bg-zinc-900/60 border border-zinc-800 text-zinc-600 text-sm font-medium rounded-lg flex items-center justify-center gap-2 cursor-not-allowed text-center"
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
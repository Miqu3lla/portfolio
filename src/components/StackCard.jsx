import { Icon } from '@iconify/react';

export default function StackCard({ title, subtitle, category = '' }) {
    // Map titles to accurate, crisp icons
    const getIcon = (name) => {
        const lower = name.toLowerCase();
        if (lower.includes('react')) return 'simple-icons:react';
        if (lower.includes('javascript') || lower === 'js') return 'simple-icons:javascript';
        if (lower.includes('html')) return 'simple-icons:html5';
        if (lower.includes('css')) return 'simple-icons:css3';
        if (lower.includes('tailwind')) return 'simple-icons:tailwindcss';
        if (lower.includes('node')) return 'simple-icons:nodedotjs';
        if (lower.includes('mongo')) return 'simple-icons:mongodb';
        if (lower.includes('postgres')) return 'simple-icons:postgresql';
        if (lower.includes('redis')) return 'simple-icons:redis';
        if (lower.includes('vue')) return 'simple-icons:vuedotjs';
        if (lower.includes('express')) return 'simple-icons:express';
        if (lower.includes('git')) return 'simple-icons:git';
        return 'mdi:code-tags';
    };

    return (
        <div className="group glass-panel relative p-5 flex flex-col items-center justify-between min-h-[168px] rounded-xl cursor-default transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-primary-fixed-dim hover:box-glow-cyan overflow-hidden">
            {/* Ambient hover glow gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-fixed-dim/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Cyber HUD Corner Accents */}
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-primary-fixed-dim/0 group-hover:border-primary-fixed-dim/80 transition-colors duration-300 pointer-events-none" />
            <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-primary-fixed-dim/0 group-hover:border-primary-fixed-dim/80 transition-colors duration-300 pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-primary-fixed-dim/0 group-hover:border-primary-fixed-dim/80 transition-colors duration-300 pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-primary-fixed-dim/0 group-hover:border-primary-fixed-dim/80 transition-colors duration-300 pointer-events-none" />

            {/* Header: Micro status & Category */}
            <div className="w-full flex items-center justify-between z-10 font-code-inline text-[10px] mb-1">
                <span className="flex items-center gap-1 text-on-surface-variant/60 group-hover:text-primary-fixed-dim transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed-dim/40 group-hover:bg-primary-fixed-dim group-hover:shadow-[0_0_6px_#00dbe9] transition-all" />
                    <span className="opacity-75">{category || 'MODULE'}</span>
                </span>
                <span className="text-[9px] text-outline opacity-40 group-hover:opacity-100 font-mono">
                    SYS.OK
                </span>
            </div>

            {/* Center Icon */}
            <div className="my-2 z-10 flex items-center justify-center p-3 rounded-lg bg-surface-container/60 border border-outline-variant/30 group-hover:border-primary-fixed-dim/40 group-hover:bg-surface-container-high/60 transition-all duration-300">
                <Icon 
                    icon={getIcon(title)} 
                    className="text-3xl text-primary-fixed-dim transition-transform duration-300 ease-out group-hover:scale-110 group-hover:text-glow-cyan" 
                />
            </div>

            {/* Title & Subtitle */}
            <div className="z-10 text-center w-full">
                <h3 className="text-base font-bold text-on-surface transition-colors duration-300 group-hover:text-primary-fixed-dim">
                    {title}
                </h3>
                <p className="font-code-inline text-[11px] text-on-surface-variant uppercase transition-colors duration-300 group-hover:text-on-surface tracking-wider mt-0.5">
                    {subtitle}
                </p>
            </div>
        </div>
    );
}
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
        <div className="group glass-panel relative p-5 flex flex-col items-center justify-between min-h-[168px] rounded-xl cursor-default transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-white/30 hover:shadow-[0_0_25px_rgba(255,255,255,0.06)] overflow-hidden">
            {/* Ambient hover glow gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Corner accents */}
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/0 group-hover:border-white/40 transition-colors duration-300 pointer-events-none" />
            <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/0 group-hover:border-white/40 transition-colors duration-300 pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/0 group-hover:border-white/40 transition-colors duration-300 pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/0 group-hover:border-white/40 transition-colors duration-300 pointer-events-none" />

            {/* Header: Micro status & Category */}
            <div className="w-full flex items-center justify-between z-10 font-mono text-[10px] mb-1">
                <span className="flex items-center gap-1.5 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-white group-hover:shadow-[0_0_8px_rgba(255,255,255,0.8)] transition-all" />
                    <span className="tracking-wider uppercase">{category || 'MODULE'}</span>
                </span>
                <span className="text-[9px] text-zinc-600 opacity-60 group-hover:opacity-100 font-mono">
                    SYS.OK
                </span>
            </div>

            {/* Center Icon */}
            <div className="my-2 z-10 flex items-center justify-center p-3 rounded-lg bg-zinc-900/80 border border-zinc-800 group-hover:border-white/20 group-hover:bg-zinc-800/70 transition-all duration-300">
                <Icon 
                    icon={getIcon(title)} 
                    className="text-3xl text-zinc-300 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:text-white" 
                />
            </div>

            {/* Title & Subtitle */}
            <div className="z-10 text-center w-full">
                <h3 className="text-base font-semibold text-zinc-200 transition-colors duration-300 group-hover:text-white">
                    {title}
                </h3>
                <p className="font-mono text-[11px] text-zinc-500 uppercase transition-colors duration-300 group-hover:text-zinc-400 tracking-wider mt-0.5">
                    {subtitle}
                </p>
            </div>
        </div>
    );
}
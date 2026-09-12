import { Icon } from '@iconify/react';

function CertificationCard({ image, title, description, link }) {
    return (
        <div className="glass-panel rounded-xl overflow-hidden flex flex-col group relative w-full h-full border border-zinc-800/80 hover:border-zinc-600 transition-all duration-300">
            <div className="h-48 w-full bg-zinc-950 relative overflow-hidden border-b border-zinc-800/80">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-zinc-200 transition-colors">{title}</h3>
                <p className="text-sm text-zinc-400 mb-6 flex-grow leading-relaxed">{description}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                    <a href={link} target='_blank' rel='noopener noreferrer' className="w-full">
                        <button className="w-full py-2.5 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white text-sm font-semibold transition-all rounded-lg flex items-center justify-center gap-2 cursor-pointer">
                            <Icon icon='mdi:certificate' className="text-lg" /> View Certificate
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default function Certifications() {
    return (
        <div className='min-h-screen flex items-center justify-center bg-background text-on-background'>
            <h1 className='text-4xl font-bold'>Certifications Page - Coming Soon!</h1>
        </div>
    );
}

export { CertificationCard };
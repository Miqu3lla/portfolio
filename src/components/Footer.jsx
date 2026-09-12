import { Icon } from '@iconify/react'

const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Tech Stack', id: 'tech-stack' },
    { label: 'Projects', id: 'projects' },
]

const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/Miqu3lla', icon: 'mdi:github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/javier-jaypee-722999383/', icon: 'mdi:linkedin' },
]

/**
 * Footer Component
 * Site-wide footer with brand blurb, section nav, and social links
 */
export default function Footer() {

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <footer className='bg-black w-full pt-16 pb-8 mt-24 border-t border-zinc-800/80 relative overflow-hidden'>
            {/* Ambient glow accent */}
            <div className='absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-white/[0.02] blur-3xl rounded-full pointer-events-none'></div>

            <div className='max-w-[var(--spacing-container-max)] mx-auto w-full px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)]'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-zinc-800/80'>
                    {/* Brand */}
                    <div className='flex flex-col gap-3 text-center md:text-left items-center md:items-start'>
                        <span className='text-xl font-bold text-white tracking-tight'>
                            <span className='text-zinc-500 font-mono'>&lt;</span> Miq <span className='text-zinc-500 font-mono'>/&gt;</span>
                        </span>
                        <p className='text-sm text-zinc-400 max-w-xs leading-relaxed'>
                            Backend-focused Full Stack Developer building reliable, scalable web applications.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className='flex flex-col gap-3 items-center md:items-start'>
                        <span className='font-mono text-xs text-zinc-500 uppercase tracking-wider'>Navigate</span>
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollTo(link.id)}
                                className='text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer'
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    {/* Connect */}
                    <div className='flex flex-col gap-3 items-center md:items-start'>
                        <span className='font-mono text-xs text-zinc-500 uppercase tracking-wider'>Connect</span>
                        <div className='flex gap-4'>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target='_blank'
                                    rel='noreferrer'
                                    aria-label={social.label}
                                    className='w-10 h-10 flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-900/60 transition-colors text-xl'
                                >
                                    <Icon icon={social.icon} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className='flex flex-col md:flex-row justify-between items-center gap-4 pt-8'>
                    <div className='font-mono text-xs text-zinc-500 uppercase text-center md:text-left'>
                        © {new Date().getFullYear()} MIQ. ALL RIGHTS RESERVED.
                    </div>
                    <div className='flex items-center gap-2 font-mono text-xs text-zinc-500 uppercase'>
                        <span className='w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]'></span>
                        Built with React &amp; Tailwind
                    </div>
                </div>
            </div>
        </footer>
    )
}

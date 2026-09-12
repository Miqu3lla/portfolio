import { useState, useEffect, useRef, useCallback } from 'react';
import { Icon } from '@iconify/react';
import Projects from './Projects.jsx';

export default function Project3DCarousel({ projects = [] }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const touchStartX = useRef(null);
    const total = projects.length;

    // Detect mobile viewport for perspective responsiveness
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const nextSlide = useCallback(() => {
        if (total === 0) return;
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    const prevSlide = useCallback(() => {
        if (total === 0) return;
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    // Auto-rotation timer (pauses when hovered or auto-play disabled)
    useEffect(() => {
        if (!isAutoPlay || isHovered || total <= 1) return;
        const interval = setInterval(() => {
            nextSlide();
        }, 4500);
        return () => clearInterval(interval);
    }, [isAutoPlay, isHovered, nextSlide, total]);

    // Touch swipe handlers
    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX.current - touchEndX;
        if (Math.abs(diff) > 45) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        touchStartX.current = null;
    };

    // Keyboard navigation when container focused
    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === ' ') {
            e.preventDefault();
            setIsAutoPlay((prev) => !prev);
        }
    };

    if (total === 0) return null;

    const activeProject = projects[activeIndex];

    return (
        <div 
            className="relative w-full flex flex-col items-center select-none outline-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Interactive 3D Projects Carousel"
            aria-roledescription="carousel"
        >
            {/* HUD Status Bar */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 px-4 py-2 mb-6 border-y border-outline-variant/30 bg-surface-container-low/40 backdrop-blur-sm rounded font-code-inline text-xs">
                <div className="flex items-center gap-2">
                    <span className={`inline-block w-2 h-2 rounded-full ${isAutoPlay && !isHovered ? 'bg-primary-fixed-dim animate-pulse shadow-[0_0_8px_#00dbe9]' : 'bg-outline-variant'}`} />
                    <span className="text-on-surface-variant uppercase tracking-wider">
                        {isAutoPlay ? (isHovered ? 'STREAM PAUSED (HOVER)' : '3D ROTATION: ACTIVE') : 'ROTATION: MANUAL'}
                    </span>
                </div>
                <div className="text-primary-fixed-dim font-bold tracking-widest">
                    SYS.PROJ // [ {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ]
                </div>
                <div className="hidden sm:flex items-center gap-2 text-on-surface-variant/70 text-[11px]">
                    <span>USE ARROWS / DRAG / CLICK CARDS</span>
                </div>
            </div>

            {/* 3D Stage Container */}
            <div 
                className="relative w-full h-[580px] sm:h-[600px] flex items-center justify-center overflow-x-clip"
                style={{ perspective: isMobile ? '800px' : '1300px' }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {projects.map((project, index) => {
                    // Calculate circular relative offset (-floor(total/2) to +floor(total/2))
                    let offset = (index - activeIndex) % total;
                    if (offset > total / 2) offset -= total;
                    if (offset < -total / 2) offset += total;

                    const isCenter = offset === 0;
                    const isVisible = Math.abs(offset) <= 2;

                    // Responsive 3D transform metrics
                    const spacing = isMobile ? 68 : 58; // percentage spacing
                    const translateX = offset * spacing;
                    const translateZ = isCenter ? 0 : -Math.abs(offset) * (isMobile ? 130 : 160);
                    const rotateY = -offset * (isMobile ? 24 : 32);
                    const scale = isCenter ? 1 : Math.max(0.72, 1 - Math.abs(offset) * 0.14);
                    const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? (isMobile ? 0.45 : 0.68) : (isMobile ? 0 : 0.25);
                    const zIndex = 30 - Math.abs(offset) * 10;
                    const filter = isCenter ? 'none' : `brightness(${Math.max(0.4, 1 - Math.abs(offset) * 0.3)})`;

                    return (
                        <div
                            key={project.title}
                            onClick={() => {
                                if (!isCenter) setActiveIndex(index);
                            }}
                            className={`absolute top-0 w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] transition-all duration-700 ease-out ${
                                isCenter ? 'cursor-default pointer-events-auto' : isVisible ? 'cursor-pointer hover:opacity-90' : 'pointer-events-none'
                            }`}
                            style={{
                                transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                                opacity: isVisible ? opacity : 0,
                                zIndex,
                                filter,
                                transformStyle: 'preserve-3d',
                                transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)',
                            }}
                            aria-hidden={!isCenter}
                        >
                            <Projects 
                                title={project.title}
                                description={project.description}
                                image={project.image}
                                liveDemoLink={project.liveDemoLink}
                                githubLink={project.githubLink}
                                stack={project.stack}
                                isFeatured={isCenter}
                                className={isCenter ? 'ring-1 ring-primary-fixed-dim/40' : ''}
                            />
                        </div>
                    );
                })}
            </div>

            {/* Carousel Control HUD & Navigation */}
            <div className="flex flex-col items-center gap-6 mt-4 w-full max-w-xl z-30">
                {/* Control buttons */}
                <div className="flex items-center justify-center gap-4 w-full">
                    {/* Previous Button */}
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous Project"
                        className="px-4 py-2.5 rounded bg-surface-container border border-outline-variant/50 hover:border-primary-fixed-dim hover:text-primary-fixed-dim text-on-surface text-sm font-semibold transition-all duration-300 box-glow-cyan flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <Icon icon="mdi:chevron-left" className="text-xl" />
                        <span className="hidden sm:inline font-code-inline text-xs">PREV</span>
                    </button>

                    {/* Auto-play Toggle */}
                    <button
                        type="button"
                        onClick={() => setIsAutoPlay((prev) => !prev)}
                        aria-label={isAutoPlay ? "Pause 3D rotation" : "Start 3D rotation"}
                        className={`px-4 py-2.5 rounded border text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 ${
                            isAutoPlay 
                                ? 'bg-primary-fixed-dim/15 border-primary-fixed-dim/50 text-primary-fixed-dim box-glow-cyan' 
                                : 'bg-surface-container border-outline-variant/40 text-on-surface-variant hover:text-on-surface'
                        }`}
                    >
                        <Icon icon={isAutoPlay ? "mdi:pause" : "mdi:play"} className="text-lg" />
                        <span className="font-code-inline text-xs">{isAutoPlay ? "PAUSE ROTATION" : "AUTO-ROTATE"}</span>
                    </button>

                    {/* Next Button */}
                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Project"
                        className="px-4 py-2.5 rounded bg-surface-container border border-outline-variant/50 hover:border-primary-fixed-dim hover:text-primary-fixed-dim text-on-surface text-sm font-semibold transition-all duration-300 box-glow-cyan flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <span className="hidden sm:inline font-code-inline text-xs">NEXT</span>
                        <Icon icon="mdi:chevron-right" className="text-xl" />
                    </button>
                </div>

                {/* Node Indicators */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                    {projects.map((proj, idx) => (
                        <button
                            key={proj.title}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Jump to project ${idx + 1}: ${proj.title}`}
                            className={`transition-all duration-300 rounded-full cursor-pointer ${
                                activeIndex === idx 
                                    ? 'w-8 h-2.5 bg-primary-fixed-dim box-glow-cyan' 
                                    : 'w-2.5 h-2.5 bg-surface-variant hover:bg-on-surface-variant/50'
                            }`}
                        />
                    ))}
                </div>

                {/* Active Project Meta Preview */}
                <div className="text-center font-code-inline text-xs text-on-surface-variant flex items-center gap-2">
                    <span className="text-primary-fixed-dim">&gt;</span>
                    <span className="text-on-surface font-semibold">{activeProject?.title}</span>
                    <span className="opacity-50">|</span>
                    <span className="opacity-75">{activeProject?.stack?.slice(0, 3).join(', ')}</span>
                </div>
            </div>
        </div>
    );
}

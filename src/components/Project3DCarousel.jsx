import { useState, useEffect, useRef, useCallback } from 'react';
import { Icon } from '@iconify/react';
import Projects from './Projects.jsx';

export default function Project3DCarousel({ projects = [] }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Slidable drag state
    const [isDragging, setIsDragging] = useState(false);
    const [dragX, setDragX] = useState(0);

    const dragStartX = useRef(0);
    const dragStartY = useRef(0);
    const lastDragX = useRef(0);
    const lastDragTime = useRef(0);
    const dragVelocity = useRef(0);
    const isHorizontalDrag = useRef(false);
    const hasDraggedRef = useRef(false);
    const pointerIdRef = useRef(null);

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

    // Auto-rotation timer (pauses when hovered, dragging, or auto-play disabled)
    useEffect(() => {
        if (!isAutoPlay || isHovered || isDragging || total <= 1) return;
        const interval = setInterval(() => {
            nextSlide();
        }, 4500);
        return () => clearInterval(interval);
    }, [isAutoPlay, isHovered, isDragging, nextSlide, total]);

    // Slidable Pointer Handlers (Mouse & Touch)
    const handlePointerDown = (e) => {
        // Only react to primary mouse button or touch
        if (e.button !== 0 && e.pointerType === 'mouse') return;

        dragStartX.current = e.clientX;
        dragStartY.current = e.clientY;
        lastDragX.current = e.clientX;
        lastDragTime.current = performance.now();
        dragVelocity.current = 0;
        isHorizontalDrag.current = false;
        hasDraggedRef.current = false;
        pointerIdRef.current = e.pointerId;
    };

    const handlePointerMove = (e) => {
        if (pointerIdRef.current !== e.pointerId) return;

        const deltaX = e.clientX - dragStartX.current;
        const deltaY = e.clientY - dragStartY.current;

        // Determine if horizontal drag or vertical scroll
        if (!isHorizontalDrag.current) {
            const absX = Math.abs(deltaX);
            const absY = Math.abs(deltaY);

            if (absX > 6 && absX > absY) {
                isHorizontalDrag.current = true;
                hasDraggedRef.current = true;
                setIsDragging(true);
                try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                    // Safe fallback
                }
            } else if (absY > 9) {
                // User is scrolling vertically, cancel drag tracking
                pointerIdRef.current = null;
                return;
            }
        }

        if (isHorizontalDrag.current) {
            const now = performance.now();
            const dt = now - lastDragTime.current;
            if (dt > 10) {
                dragVelocity.current = (e.clientX - lastDragX.current) / dt;
                lastDragX.current = e.clientX;
                lastDragTime.current = now;
            }
            setDragX(deltaX);
        }
    };

    const handlePointerEnd = (e) => {
        if (pointerIdRef.current !== e.pointerId) return;

        if (isHorizontalDrag.current) {
            const cardDistance = isMobile ? 220 : 320;
            const progress = -dragX / cardDistance;
            const vel = dragVelocity.current;

            let step = 0;
            // Velocity flick threshold or drag distance threshold
            if (progress > 0.22 || vel < -0.38) {
                step = Math.max(1, Math.round(progress > 0.22 ? progress : 1));
            } else if (progress < -0.22 || vel > 0.38) {
                step = -Math.max(1, Math.round(-progress > 0.22 ? -progress : 1));
            }

            if (step !== 0) {
                setActiveIndex((prev) => (((prev + step) % total) + total) % total);
            }

            // Keep hasDragged true for a tiny window to prevent clicks on release
            setTimeout(() => {
                hasDraggedRef.current = false;
            }, 80);
        }

        try {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
            }
        } catch {
            // Safe fallback
        }

        setIsDragging(false);
        setDragX(0);
        isHorizontalDrag.current = false;
        pointerIdRef.current = null;
    };

    const handleClickCapture = (e) => {
        if (hasDraggedRef.current) {
            e.stopPropagation();
            e.preventDefault();
        }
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
    const cardDistance = isMobile ? 220 : 320;
    const dragProgress = isDragging ? -dragX / cardDistance : 0;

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
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 px-4 py-2 mb-6 border-y border-zinc-800/80 bg-zinc-950/60 backdrop-blur-md rounded-lg font-mono text-xs">
                <div className="flex items-center gap-2">
                    <span className={`inline-block w-2 h-2 rounded-full ${isAutoPlay && !isHovered && !isDragging ? 'bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]' : 'bg-zinc-700'}`} />
                    <span className="text-zinc-400 uppercase tracking-wider">
                        {isDragging 
                            ? 'SLIDING 3D ROTATION: ACTIVE' 
                            : isAutoPlay 
                            ? (isHovered ? 'STREAM PAUSED (HOVER)' : '3D ROTATION: AUTO') 
                            : 'ROTATION: MANUAL'}
                    </span>
                </div>
                <div className="text-white font-semibold tracking-widest">
                    SYS.PROJ // [ {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ]
                </div>
                <div className="hidden sm:flex items-center gap-2 text-zinc-500 text-[11px]">
                    <Icon icon="mdi:gesture-swipe-horizontal" className="text-sm text-zinc-400" />
                    <span>SLIDE / DRAG / USE ARROWS</span>
                </div>
            </div>

            {/* 3D Stage Container (Slidable) */}
            <div 
                className={`relative w-full h-[580px] sm:h-[600px] flex items-center justify-center overflow-x-clip touch-pan-y ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                style={{ perspective: isMobile ? '800px' : '1300px' }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onClickCapture={handleClickCapture}
            >
                {projects.map((project, index) => {
                    // Calculate continuous circular offset including real-time drag progress
                    const virtualOffset = index - activeIndex - dragProgress;
                    let offset = ((virtualOffset % total) + total) % total;
                    if (offset > total / 2) offset -= total;

                    const absOffset = Math.abs(offset);
                    const isCenter = absOffset < 0.35;
                    const isVisible = absOffset <= 2.3;

                    // Responsive 3D transform metrics
                    const spacing = isMobile ? 68 : 58; // percentage spacing
                    const translateX = offset * spacing;
                    const translateZ = -absOffset * (isMobile ? 130 : 160);
                    const rotateY = -offset * (isMobile ? 24 : 32);
                    const scale = Math.max(0.72, 1 - absOffset * 0.14);
                    const opacity = isCenter 
                        ? 1 
                        : Math.max(0, Math.min(1, 1 - absOffset * (isMobile ? 0.48 : 0.32)));
                    const zIndex = Math.round(30 - absOffset * 10);
                    const filter = absOffset < 0.25 
                        ? 'none' 
                        : `brightness(${Math.max(0.4, 1 - absOffset * 0.3)})`;

                    return (
                        <div
                            key={project.title}
                            onClick={() => {
                                if (!isCenter && !hasDraggedRef.current) {
                                    setActiveIndex(index);
                                }
                            }}
                            className={`absolute top-0 w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] ${
                                isCenter 
                                    ? 'pointer-events-auto' 
                                    : isVisible 
                                    ? 'hover:opacity-90 pointer-events-auto' 
                                    : 'pointer-events-none'
                            }`}
                            style={{
                                transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                                opacity: isVisible ? opacity : 0,
                                zIndex,
                                filter,
                                transformStyle: 'preserve-3d',
                                transition: isDragging 
                                    ? 'none' 
                                    : 'transform 0.65s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.65s ease-out, filter 0.65s ease-out',
                                willChange: isDragging ? 'transform, opacity' : 'auto',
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
                                className={isCenter ? 'ring-1 ring-white/50 shadow-[0_0_30px_rgba(255,255,255,0.08)]' : ''}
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
                        className="px-4 py-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 hover:text-white text-zinc-300 text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <Icon icon="mdi:chevron-left" className="text-xl" />
                        <span className="hidden sm:inline font-mono text-xs">PREV</span>
                    </button>

                    {/* Auto-play Toggle */}
                    <button
                        type="button"
                        onClick={() => setIsAutoPlay((prev) => !prev)}
                        aria-label={isAutoPlay ? "Pause 3D rotation" : "Start 3D rotation"}
                        className={`px-4 py-2.5 rounded-lg border text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 ${
                            isAutoPlay 
                                ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.12)]' 
                                : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                    >
                        <Icon icon={isAutoPlay ? "mdi:pause" : "mdi:play"} className="text-lg" />
                        <span className="font-mono text-xs">{isAutoPlay ? "PAUSE ROTATION" : "AUTO-ROTATE"}</span>
                    </button>

                    {/* Next Button */}
                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Project"
                        className="px-4 py-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 hover:text-white text-zinc-300 text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                        <span className="hidden sm:inline font-mono text-xs">NEXT</span>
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
                                    ? 'w-8 h-2 bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)]' 
                                    : 'w-2 h-2 bg-zinc-800 hover:bg-zinc-600'
                            }`}
                        />
                    ))}
                </div>

                {/* Active Project Meta Preview */}
                <div className="text-center font-mono text-xs text-zinc-400 flex items-center gap-2">
                    <span className="text-zinc-500">&gt;</span>
                    <span className="text-white font-medium">{activeProject?.title}</span>
                    <span className="text-zinc-700">|</span>
                    <span className="text-zinc-500">{activeProject?.stack?.slice(0, 3).join(', ')}</span>
                </div>
            </div>
        </div>
    );
}

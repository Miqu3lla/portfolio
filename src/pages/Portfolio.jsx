import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Home from './Home.jsx'
import Footer from '../components/Footer.jsx'
import CyberBackground from '../components/CyberBackground.jsx'

// Matches Landing's own fade-out duration, so arriving here reads as the
// same motion continuing rather than a second, unrelated animation.
const TRANSITION_MS = 800

/**
 * Portfolio
 * The full site (nav, sections, footer) — the route the landing page's
 * "Enter Portfolio" hands off to. Fades in on mount to meet Landing's fade-out.
 */
export default function Portfolio() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        // starts one frame after mount, so the browser has painted the
        // opacity-0 state first and the transition actually has something to animate from
        const id = requestAnimationFrame(() => setVisible(true))
        const targetSection = localStorage.getItem('activeSection')
        let timer
        if (targetSection === 'Projects') {
            timer = setTimeout(() => {
                const el = document.getElementById('projects')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
            }, 150)
        }
        return () => {
            cancelAnimationFrame(id)
            if (timer) clearTimeout(timer)
        }
    }, [])


    return (
        <div
            className={`transition-opacity ease-in-out ${visible ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionDuration: `${TRANSITION_MS}ms` }}
        >
            <CyberBackground />
            <Navbar />
            <div className="relative z-10 flex-grow pt-24 px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] max-w-[var(--spacing-container-max)] mx-auto w-full">
                <Home />
            </div>
            <Footer />
        </div>
    )
}

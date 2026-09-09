import Navbar from '../components/Navbar.jsx'
import Home from './Home.jsx'
import Footer from '../components/Footer.jsx'
import CyberBackground from '../components/CyberBackground.jsx'

/**
 * Portfolio
 * The full site (nav, sections, footer) — the route the landing page's
 * "Enter Portfolio" hands off to.
 */
export default function Portfolio() {
    return (
        <>
        <CyberBackground />
        <Navbar />
        <div className="relative z-10 flex-grow pt-24 px-[var(--spacing-margin-mobile)] md:px-[var(--spacing-margin-desktop)] max-w-[var(--spacing-container-max)] mx-auto w-full">
            <Home />
        </div>
        <Footer />
        </>
    )
}

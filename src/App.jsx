/**
 * App — Componente raíz de la aplicación
 * Ensambla todas las secciones de la web personal en orden.
 * El div principal lleva la clase 'scanlines' para el efecto CRT.
 */
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import CV from './pages/CV'
import { useState, useEffect } from 'react'


function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname + window.location.hash)

    useEffect(() => {
        const onLocationChange = () => {
            setCurrentPath(window.location.pathname + window.location.hash)
        }
        window.addEventListener('popstate', onLocationChange)
        window.addEventListener('hashchange', onLocationChange)
        return () => {
            window.removeEventListener('popstate', onLocationChange)
            window.removeEventListener('hashchange', onLocationChange)
        }
    }, [])

    const isCVRoute = currentPath.includes('/cv') || currentPath.includes('#cv')

    if (isCVRoute) {
        return (
            <div className="scanlines-print-hide">
                <CV />
            </div>
        )
    }

    return (
        <div className="scanlines min-h-screen bg-retro-black text-retro-white font-mono">
            {/* Navegación fija superior */}
            <Navbar />

            {/* Secciones de la web */}
            <main>
                <Hero />
                <About />
                <Timeline />
                <Projects />
                <Certifications />
                <TechStack />
                <Contact />
            </main>
        </div>
    )
}

export default App

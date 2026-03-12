/**
 * Navbar — Barra de navegación fija superior
 * Estilo wireframe con enlaces de ancla a cada sección.
 * Se adapta a móvil con un botón hamburguesa.
 */
import { useState } from 'react'

const NAV_ITEMS = [
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'trayectoria', label: 'Trayectoria' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'formacion', label: 'Formación' },
    { id: 'stack', label: 'Stack' },
    { id: 'contacto', label: 'Contacto' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-retro-black border-b border-retro-green/30">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo / Home link */}
                <a
                    href="#hero"
                    className="text-retro-green font-mono text-sm tracking-widest uppercase hover:text-retro-cyan transition-colors"
                >
                    {'>'} Rex_Corvorum
                </a>

                {/* Desktop nav links */}
                <div className="hidden md:flex gap-6">
                    {NAV_ITEMS.map((item) => (
                        <a key={item.id} href={`#${item.id}`} className="nav-link">
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Mobile hamburger button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-retro-green font-mono text-lg border border-retro-green/50 px-2 py-1 hover:bg-retro-green hover:text-retro-black transition-colors"
                    aria-label="Abrir menú"
                >
                    {menuOpen ? '[X]' : '[≡]'}
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-retro-green/30 bg-retro-black">
                    <div className="flex flex-col gap-2 px-4 py-4">
                        {NAV_ITEMS.map((item) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className="nav-link text-sm"
                                onClick={() => setMenuOpen(false)}
                            >
                                {'>'} {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    )
}

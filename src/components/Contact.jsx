/**
 * Contact — Sección de contacto
 * Enlaces a LinkedIn, GitLab, GitHub y Email.
 * Estilo texto puro con bordes finos, sin botones redondeados,
 * sin iconos de colores.
 */

export const CONTACTS = [
    {
        label: 'LinkedIn',
        value: 'guillermogranadosgomez',
        url: 'https://www.linkedin.com/in/guillermogranadosgomez',
    },
    {
        label: 'Github',
        value: 'pytonicus',
        url: 'https://gitlab.com/pytonicus',
    },
    {
        label: 'Email',
        value: 'pytonicus@gmail.com',
        url: 'mailto:pytonicus@gmail.com',
    },
]

export default function Contact() {
    return (
        <section id="contacto" className="py-20 px-4 max-w-3xl mx-auto">
            <h2 className="section-title">{'// '}Contacto</h2>

            <div className="border border-retro-green/30 p-6">
                {/* Terminal header */}
                <div className="text-xs text-retro-dim mb-6">
                    <span className="text-retro-green">$</span> cat ~/.contact
                </div>

                {/* Lista de contactos */}
                <div className="space-y-4">
                    {CONTACTS.map((contact, index) => (
                        <div
                            key={index}
                            className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 border-b border-retro-green/10 pb-3"
                        >
                            <span className="text-retro-cyan text-xs font-bold tracking-widest uppercase min-w-[100px]">
                                [{contact.label}]
                            </span>
                            <a
                                href={contact.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="retro-link text-xs break-all"
                            >
                                {contact.url.replace('mailto:', '')}
                            </a>
                        </div>
                    ))}
                </div>

                {/* Terminal cursor */}
                <div className="text-xs text-retro-dim mt-6">
                    <span className="text-retro-green">$</span>
                    <span className="cursor-blink"> _</span>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-12 text-center text-retro-dim text-xs border-t border-retro-green/10 pt-6">
                <p>
                    {'// '}Diseñado con vectores y fósforo por{' '}
                    <span className="text-retro-green">Rex Corvorum</span>
                </p>
                <p className="mt-1">
                    {'// '}&copy; {new Date().getFullYear()} Guillermo Granados Gómez
                </p>
            </div>
        </section>
    )
}

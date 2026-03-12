/**
 * Projects — Sección de proyectos
 * Tarjetas wireframe (solo bordes, sin relleno) para cada proyecto.
 * Cada tarjeta: nombre, descripción, tecnologías como etiquetas terminal, enlace.
 */

export const PROJECTS = [
    {
        name: 'La Corte del Cuervo',
        description: 'Blog personal donde comparto mis conocimientos y experiencias como desarrollador web.',
        status: 'En construcción',
        tech: ['React', 'Python', 'Django', 'PostgreSQL', 'Docker', 'Open Source'],
        url: null,
    },
    {
        name: 'Galia AI',
        description: 'Asistente Open Source IA local que se activa mediante comandos de voz y no requiere conexión a internet.',
        status: 'En construcción',
        tech: ['Python', 'SpeechRecognition', 'Ollama', 'Gemma3', 'Open Source'],
        url: null,
    },
    {
        name: 'Corvorum OS',
        description: 'Distribución Linux basada en Ubuntu con enfoque en el desarrollo de software y la IA.',
        status: 'En construcción',
        tech: ['Linux', 'Ubuntu', 'Python', 'Ollama', 'Gemma3', 'Open Source'],
        url: null,
    },
    {
        name: 'FullCoder',
        description: 'Documentación técnica multilenguaje: Python, PHP, Go, JS, C, Java, C#...',
        status: 'Descontinuado',
        tech: ['Sphynx', 'Python', 'PHP', 'Go', 'JavaScript', 'C', 'Java', 'C#', 'Bash'],
        url: 'https://pytonicus.github.io/fullcodersite/',
    },
    {
        name: 'Recetas FullCoder',
        description: 'Proyectos comparativos multi-framework documentados paso a paso.',
        status: 'Descontinuado',
        tech: ['Multi-Framework', 'Documentación', 'Tutoriales'],
        url: 'https://fullcoder-learning.github.io/recetas_fullcoder/',
    },
    {
        name: 'SkullCodes',
        description: 'Boilerplates productivos con CI/CD en Go y Node.',
        status: 'Pausado',
        tech: ['Go', 'Node.js', 'CI/CD', 'Docker'],
        url: 'https://gitlab.com/skullcodes',
    },
    {
        name: 'Piptonita',
        description: 'Sitio web dedicado a la programación y el mundo maker. Manuales, tutoriales y experimentos desarrollados desde cero sin tutoriales ni IA.',
        status: 'Descontinuado',
        tech: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript'],
        url: 'https://github.com/pytonicus/piptonita',
    },
]

export default function Projects() {
    return (
        <section id="proyectos" className="py-20 px-4 max-w-5xl mx-auto">
            <h2 className="section-title">{'// '}Proyectos</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PROJECTS.map((project, index) => (
                    <div key={index} className="wireframe-card flex flex-col">
                        {/* Nombre del proyecto */}
                        <div className="flex items-start justify-between mb-2">
                            <h3 className="text-retro-cyan text-sm font-bold tracking-wide">
                                {project.name}
                            </h3>
                            {project.status && (
                                <span className="terminal-tag text-retro-dim border-retro-dim text-[0.6rem]">
                                    {project.status}
                                </span>
                            )}
                        </div>

                        {/* Descripción */}
                        <p className="text-retro-white text-xs leading-relaxed mb-4 flex-1">
                            {project.description}
                        </p>

                        {/* Tecnologías */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tech.map((t, i) => (
                                <span key={i} className="terminal-tag">
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* Enlace */}
                        {project.url ? (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="retro-link text-xs"
                            >
                                {'>'} {project.url.replace('https://', '')}
                            </a>
                        ) : (
                            <span className="text-retro-dim text-xs">{'>'} enlace no disponible</span>
                        )}
                    </div>
                ))}
            </div>
        </section>
    )
}

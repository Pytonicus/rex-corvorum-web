/**
 * TechStack — Stack tecnológico
 * Grid estilo terminal agrupado por categorías.
 * Cada tecnología como elemento con borde fino sin fondo.
 */

export const STACK = [
    {
        category: 'Backend',
        items: ['Python', 'Django', 'DRF', 'Flask', 'Go', 'Gin-Gonic', 'PHP', 'Laravel', 'Symfony', 'Node.js', 'Express'],
    },
    {
        category: 'Frontend',
        items: ['React', 'React Native', 'Angular', 'Svelte', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
        category: 'DevOps',
        items: ['Docker', 'Ansible', 'Kubernetes', 'CI/CD', 'Nginx', 'Apache', 'Gunicorn', 'Heroku', 'Celery', 'RabbitMQ'],
    },
    {
        category: 'Bases de datos',
        items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Redis'],
    },
    {
        category: 'Sistemas',
        items: ['Linux', 'Bash', 'Ubuntu'],
    },
    {
        category: 'AI',
        items: ['Gemma3', 'Ollama', 'LLM local inference', 'Pandas', 'Numpy'],
    },
    {
        category: 'Data Engineering',
        items: ['Numpy', 'Pandas', 'Matplotlib', 'Seaborn'],
    },
]

export default function TechStack() {
    return (
        <section id="stack" className="py-20 px-4 max-w-5xl mx-auto">
            <h2 className="section-title">{'// '}Stack Tecnológico</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {STACK.map((group, index) => (
                    <div key={index} className="border border-retro-green/20 p-4">
                        {/* Nombre de categoría */}
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-retro-cyan text-xs font-bold tracking-widest uppercase">
                                [{group.category}]
                            </span>
                            <div className="flex-1 border-t border-retro-green/20"></div>
                        </div>

                        {/* Grid de tecnologías */}
                        <div className="flex flex-wrap gap-2">
                            {group.items.map((item, i) => (
                                <span key={i} className="terminal-tag">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

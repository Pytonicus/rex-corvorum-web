/**
 * About — Sección "Sobre mí"
 * Breve biografía con efecto cursor terminal parpadeante.
 */

import { SINCE_LINUX, SINCE_DEV } from '../constants'
import profileImg from '../assets/img/perfil.jpeg'

export default function About() {
    return (
        <section id="sobre-mi" className="py-20 px-4 max-w-5xl mx-auto">
            <h2 className="section-title">{'// '}Sobre mí</h2>

            <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Foto Container */}
                <div className="shrink-0 mx-auto md:mx-0 self-start">
                    <img
                        src={profileImg}
                        alt="Foto de perfil"
                        className="w-[200px] h-[200px] object-cover object-top border border-retro-green rounded"
                        style={{ filter: 'grayscale(100%) contrast(1.2)' }}
                    />
                </div>

                {/* Bloque Terminal */}
                <div className="border border-retro-green/30 p-6 grow w-full md:w-auto">
                    {/* Terminal header decoration */}
                    <div className="flex items-center gap-2 mb-4 text-retro-dim text-xs">
                        <span className="text-retro-green">$</span>
                        <span>cat about.txt</span>
                    </div>

                    <p className="text-sm leading-relaxed text-retro-white mb-4">
                        Llevo más de {SINCE_LINUX} años en Linux y más de {SINCE_DEV} desarrollando software. No llegué aquí por el camino convencional, y eso se nota en cómo construyo las cosas.
                        Soy desarrollador fullstack con foco en {' '}

                        <span className="text-retro-cyan">Python</span>,{' '}
                        <span className="text-retro-cyan">JavaScript</span>,{' '}
                        <span className="text-retro-cyan">Go</span>,{' '}
                        <span className="text-retro-cyan">Django</span>,{' '}
                        <span className="text-retro-cyan">React</span> y{' '}
                        <span className="text-retro-cyan">GinGonic</span>,

                        automatización con {' '}
                        <span className="text-retro-cyan">Ansible</span> y <span className="text-retro-cyan">Docker</span>, y despliegue de modelos de <span className="text-retro-cyan">IA local</span>.
                    </p>

                    <p className="text-sm leading-relaxed text-retro-white mb-4">
                        Mis competencias están acreditadas oficialmente por el Estado español a través del sistema <span className="text-retro-green">IFC del IACP (Junta de Andalucía), Nivel 3</span>, que equivale a <span className="text-retro-green">Técnico Superior de Formación Profesional</span>.
                    </p>

                    <p className="text-sm leading-relaxed text-retro-white mb-4">
                        He construido desde <span className="text-retro-cyan">APIs REST</span> con <span className="text-retro-cyan">Django</span> y <span className="text-retro-cyan">DRF</span> hasta pipelines <span className="text-retro-cyan">CI/CD</span> completos,
                        pasando por mi propia <span className="text-retro-cyan">distribución Linux</span> y un entorno de inferencia local con <span className="text-retro-cyan">Gemma3</span>.
                        Defensor del <span className="text-retro-cyan">software libre</span>. Todo lo que construyo por iniciativa propia tiene licencia <span className="text-retro-cyan">MIT</span> o <span className="text-retro-cyan">GPL</span>.
                    </p>

                    <p className="text-sm leading-relaxed text-retro-white mb-4">
                        Actualmente estoy desarrollando <span className="text-retro-cyan">La Corte del Cuervo</span>, un ecosistema <span className="text-retro-cyan">open source</span> de documentación técnica y recursos de aprendizaje en español,
                        con el objetivo de hacer accesible el conocimiento técnico real a quienes, como yo, aprendieron fuera del sistema tradicional tal tomando el testigo de otras plataformas desarrolladas por mi como <span className="text-retro-cyan">FullCoder</span> o <span className="text-retro-cyan">Piptonita</span>.
                    </p>

                    <p className="text-sm leading-relaxed text-retro-white mb-4">
                        Stack principal: <span className="text-retro-green">Python · Django · DRF · Flask · Go · Gin · PHP · Laravel · Node.js · Express · React · React Native · Angular · Docker · Ansible · CI/CD · PostgreSQL · MongoDB · Linux · Bash · Gemma3 · Pandas</span>
                    </p>

                    {/* Terminal cursor parpadeante */}
                    <div className="text-xs text-retro-dim mt-4">
                        <span className="text-retro-green">$</span>
                        <span className="cursor-blink"> _</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

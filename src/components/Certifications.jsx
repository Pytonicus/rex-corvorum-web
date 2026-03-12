/**
 * Certifications — Formación y certificaciones
 * Tabla estilo terminal con las cualificaciones IFC
 * acreditadas por el IACP — Junta de Andalucía.
 * Columnas: código, nombre, nivel, estado.
 */

export const CERTIFICATIONS = [
    {
        code: 'IFC154_3',
        name: 'Desarrollo de aplicaciones con tecnologías Web',
        level: 'Nivel 3',
        status: 'Acreditada',
    },
    {
        code: 'IFC079_3',
        name: 'Administración de bases de datos',
        level: 'Nivel 3',
        status: 'Acreditada',
    },
    {
        code: 'IFC297_2',
        name: 'Creación y publicación de páginas web',
        level: 'Nivel 2',
        status: 'Acreditada',
    },
    {
        code: 'IFC155_3',
        name: 'Programación en lenguajes estructurados',
        level: 'Nivel 3',
        status: 'En proceso',
    },
    {
        code: 'IFC080_3',
        name: 'Programación con lenguajes orientados a objetos',
        level: 'Nivel 3',
        status: 'En proceso',
    },
    {
        code: 'IFC303_3',
        name: 'Programación de sistemas informáticos',
        level: 'Nivel 3',
        status: 'En proceso',
    },
]

export const EXTRA_CERTIFICATIONS = [
    {
        name: 'Golang - Curso profesional de GO',
        platform: 'Udemy',
        date: 'Ene 2022',
        credential: 'UC-0a14455f-99a9-42a6-9319-d6853547cff6',
    },
    {
        name: 'GO (Golang) desde 0',
        platform: 'Udemy',
        date: 'Dic 2021',
        credential: 'UC-62b9d927-2e51-40c6-b6f3-768136260752',
    },
    {
        name: 'Administración de Windows desde la Consola',
        platform: 'Udemy',
        date: 'May 2021',
        credential: 'UC-eda3f245-c1f0-472d-9b61-756d8b35965b',
    },
    {
        name: 'Linux básico a Shell Script',
        platform: 'Udemy',
        date: 'Ene 2021',
        credential: 'UC-7e067937-b2ba-4401-94db-9f64b51d2a5f',
    },
    {
        name: 'Docker desde Cero a Swarm y Kubernetes',
        platform: 'Udemy',
        date: 'Dic 2020',
        credential: 'UC-7941eded-bc02-4f6c-89e4-e1811b79a82f',
    },
    {
        name: 'Crear documentos en PDF con PHP',
        platform: 'Udemy',
        date: 'Sep 2020',
        credential: 'UC-0496071d-442e-4bbd-9420-76658da63082',
    },
]

export const FORMAL_EDUCATION = [
    {
        institution: 'Telefónica - Talentum Empleo Digital',
        degree: 'Programa de Desarrollo de aplicaciones Android',
        period: '2016 - 2017',
        notes: [
            'Seleccionado entre 50 candidatos',
            'Metodologías de programación',
            'Pseudocódigo',
            'Diseño web',
            'PHP básico',
            'Javascript',
            'Java Standard Edition',
            'Desarrollo Android',
            'SUMA: Programa de Coaching',
        ],
    },
    {
        institution: 'IES Bezmiliana',
        degree: 'FP Explotación de sistemas informáticos',
        period: '2005 - 2007',
        notes: [
            'Diploma de aprovechamiento',
            'Sistemas operativos',
            'Redes locales y externas',
            'Programación C++ con TurboC',
            'Diseño de páginas web HTML',
            'PHP y phpMyAdmin',
            'MySQL Server',
        ],
    },
]

export default function Certifications() {
    return (
        <section id="formacion" className="py-20 px-4 max-w-5xl mx-auto">
            <h2 className="section-title">{'// '}Formación y Certificaciones</h2>

            {/* Cabecera estilo consola */}
            <div className="border border-retro-green/30 p-4 mb-6">
                <div className="text-xs text-retro-dim mb-2">
                    <span className="text-retro-green">$</span> cat /etc/certifications.conf
                </div>
                <p className="text-xs text-retro-white">
                    Cualificaciones profesionales IFC acreditadas por el{' '}
                    <span className="text-retro-cyan">IACP — Junta de Andalucía</span>
                </p>
            </div>

            {/* Tabla responsive en mobile: scroll horizontal */}
            <div className="overflow-x-auto">
                <table className="terminal-table">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Cualificación</th>
                            <th>Nivel</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {CERTIFICATIONS.map((cert, index) => (
                            <tr key={index}>
                                <td data-label="Código" className="text-retro-green whitespace-nowrap">{cert.code}</td>
                                <td data-label="Cualificación">{cert.name}</td>
                                <td data-label="Nivel" className="text-retro-cyan whitespace-nowrap">{cert.level}</td>
                                <td data-label="Estado">
                                    <span
                                        className={`terminal-tag ${cert.status === 'Acreditada'
                                            ? 'text-retro-green border-retro-green'
                                            : 'text-retro-dim border-retro-dim'
                                            }`}
                                    >
                                        {cert.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer terminal */}
            <div className="mt-6 text-xs text-retro-dim">
                <span className="text-retro-green">$</span> // CSV verificable disponible bajo solicitud
            </div>

            <br />

            {/* Cabecera estilo consola - cursos */}
            <div className="border border-retro-green/30 p-4 mb-6">
                <div className="text-xs text-retro-dim mb-2">
                    <span className="text-retro-green">$</span> cat /etc/training.log
                </div>
                <p className="text-xs text-retro-white">
                    Áreas: desarrollo web, DevOps, IA, Data Science, ciberseguridad{' '}
                    <span className="text-retro-cyan">70+ certificaciones en Udemy, LinkedIn Learning y MiriadaX</span>
                </p>
            </div>

            {/* Tabla responsive en mobile: scroll horizontal */}
            <div className="overflow-x-auto">
                <table className="terminal-table">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Plataforma</th>
                            <th>Fecha</th>
                            <th>Credencial</th>
                        </tr>
                    </thead>
                    <tbody>
                        {EXTRA_CERTIFICATIONS.map((cert, index) => (
                            <tr key={index}>
                                <td data-label="Nombre" className="text-retro-green">{cert.name}</td>
                                <td data-label="Plataforma" className="text-retro-cyan whitespace-nowrap">{cert.platform}</td>
                                <td data-label="Fecha" className="text-retro-cyan whitespace-nowrap">{cert.date}</td>
                                <td data-label="Credencial" className="text-retro-cyan">{cert.credential}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <br />

            {/* Cabecera estilo consola - formación reglada */}
            <div className="border border-retro-green/30 p-4 mb-6">
                <div className="text-xs text-retro-dim mb-2">
                    <span className="text-retro-green">$</span> cat /etc/education.log
                </div>
                <p className="text-xs text-retro-white">
                    Formación reglada y programas institucionales
                </p>
            </div>

            {/* Tabla responsive en mobile: scroll horizontal */}
            <div className="overflow-x-auto">
                <table className="terminal-table">
                    <thead>
                        <tr>
                            <th>Institución</th>
                            <th>Ciclo</th>
                            <th>Periodo</th>
                            <th>Formación</th>
                        </tr>
                    </thead>
                    <tbody>
                        {FORMAL_EDUCATION.map((cert, index) => (
                            <tr key={index}>
                                <td data-label="Institución" className="text-retro-green align-top">{cert.institution}</td>
                                <td data-label="Ciclo" className="text-retro-cyan align-top">{cert.degree}</td>
                                <td data-label="Periodo" className="text-retro-cyan align-top">{cert.period}</td>
                                <td data-label="Formación" className="text-retro-cyan align-top">
                                    {cert.notes.join(', ')}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </section>
    )
}

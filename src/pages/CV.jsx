import React from 'react'
import { STACK } from '../components/TechStack'
import { CERTIFICATIONS, FORMAL_EDUCATION } from '../components/Certifications'
import { CONTACTS } from '../components/Contact'
import { EXPERIENCE } from '../data/experience'
import { generatePDF } from '../utils/generatePDF'

export default function CV() {
    return (
        <div className="min-h-screen bg-retro-black text-retro-white font-mono p-4 md:p-8 cv-page">
            {/* Action Buttons (Hidden in Print) */}
            <div className="print:hidden flex flex-wrap gap-4 justify-center mb-12">
                <button onClick={() => window.print()} className="retro-btn text-retro-cyan border-retro-cyan hover:bg-retro-cyan hover:text-retro-black font-bold">
                    [ IMPRIMIR / GUARDAR PDF BLANCO ]
                </button>
                <button onClick={() => generatePDF('cv')} className="retro-btn text-retro-white border-retro-white hover:bg-retro-white hover:text-retro-black">
                    [ DESCARGAR CV DIGITAL ]
                </button>
                <button onClick={() => generatePDF('portfolio')} className="retro-btn text-retro-green border-retro-green hover:bg-retro-green hover:text-retro-black">
                    [ DESCARGAR PORTFOLIO COMPLETO ]
                </button>
            </div>

            {/* CV Content Area */}
            <div className="max-w-4xl mx-auto border border-retro-green p-8 cv-container print:border-none print:p-0">
                {/* Header */}
                <header className="mb-6 border-b border-retro-green pb-4 print:border-retro-green-print">
                    <h1 className="text-2xl md:text-3xl font-bold text-retro-green mb-2 print:text-retro-green-print">
                        Guillermo Granados Gómez
                    </h1>
                    <p className="text-retro-cyan text-sm mb-4 print:text-retro-cyan-print">
                        Fullstack Developer | Python · Go · React | DevOps · AI Infrastructure | Open Source | Linux 19+ yrs
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-retro-dim print:text-black">
                        {CONTACTS.map((c, i) => (
                            <span key={i}>
                                <span className="text-retro-cyan print:text-retro-cyan-print">[{c.label}]</span>{' '}
                                <a href={c.url} target="_blank" rel="noreferrer" className="hover:text-retro-white print:text-black">
                                    {c.url.replace('https://www.', '').replace('https://', '').replace('mailto:', '')}
                                </a>
                            </span>
                        ))}
                    </div>
                </header>

                {/* Experience */}
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-retro-green mb-4 print:text-retro-green-print">{'// Experiencia Profesional'}</h2>
                    <div className="space-y-4">
                        {EXPERIENCE.map((exp, i) => (
                            <div key={i} className="text-sm">
                                <div className="font-bold text-retro-cyan print:text-retro-cyan-print">
                                    {exp.company} {exp.sector ? `(${exp.sector})` : ''} · {exp.role} · {exp.period}
                                </div>
                                <div className="text-retro-dim text-xs mt-1 print:text-gray-600">
                                    {exp.tech.join(', ')}
                                </div>
                                <ul className="list-disc list-inside mt-2 text-xs opacity-90 marker:text-retro-green print:marker:text-retro-green-print">
                                    {exp.bullets.map((b, j) => (
                                        <li key={j}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stack */}
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-retro-green mb-4 print:text-retro-green-print">{'// Stack Técnico'}</h2>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                        {STACK.map((group, i) => (
                            <div key={i}>
                                <span className="text-retro-cyan font-bold print:text-retro-cyan-print">[{group.category}]</span>{' '}
                                <span className="text-xs">{group.items.join(' · ')}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Certifications & Education (Grid) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Certifications */}
                    <section>
                        <h2 className="text-xl font-bold text-retro-green mb-4 print:text-retro-green-print">{'// Certificaciones IFC'}</h2>
                        <ul className="space-y-2 text-xs">
                            {CERTIFICATIONS.filter(c => c.status === 'Acreditada').map((cert, i) => (
                                <li key={i}>
                                    <span className="text-retro-cyan font-bold print:text-retro-cyan-print">{cert.code}</span> - {cert.name}
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Education */}
                    <section>
                        <h2 className="text-xl font-bold text-retro-green mb-4 print:text-retro-green-print">{'// Formación'}</h2>
                        <ul className="space-y-2 text-xs">
                            <li>
                                <span className="text-retro-cyan font-bold print:text-retro-cyan-print">Junta de Andalucía IACP</span><br />
                                Acreditación de Competencias IFC · Nivel 3 · 2025
                            </li>
                            {FORMAL_EDUCATION.map((edu, i) => (
                                <li key={i}>
                                    <span className="text-retro-cyan font-bold print:text-retro-cyan-print">{edu.institution}</span><br />
                                    {edu.degree.replace('Programa de ', '')} · {edu.period}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    )
}

/**
 * Timeline — Línea de tiempo / Trayectoria
 * Componente visual de timeline vertical estilo circuito impreso
 * con nodos en forma de diamante y línea continua verde.
 * Incluye 8 placeholders para rellenar con hitos.
 */

const MILESTONES = [
    { year: '2006', text: 'Control de sala en la Open Source World Conference (OSWC) de Málaga, segunda edición de la conferencia internacional de software libre más importante de España. Primer contacto con Linux (Mandrake/Mandriva), aprendí a maquetar HTML4 y a programar en PHP4 y C++ con Turbo C y Dreamweaver.' },
    { year: '2007', text: 'Curso módulos de FP de Sistemas Microinformáticos y Redes. Comienzo a reparar equipos informáticos y hacer diseño web como freelance.' },
    { year: '2008', text: 'Comienzo a trabajar como profesor de informática a domicilio enseñando a personas mayores a usar su ordenador, enviar emails, mecanografía y Word.' },
    { year: '2011', text: 'Me hago cargo del negocio familiar de reparación de electrodomésticos de gama blanca.' },
    { year: '2012', text: 'Monto mi propia tienda online de repuestos con Prestashop.' },
    { year: '2015', text: 'Tras la poca demanda del negocio familiar, cierro la tienda online y me voy a trabajar como conserje en un edificio por las noches donde suelo asesorar a vecinos sobre informática y en ocasiones me bajan sus equipos para repararlos.' },
    { year: '2016', text: 'Me presento a las pruebas técnicas del programa Talentum Empleo Digital y soy uno de los 50 seleccionados para la formación en desarrollo de aplicaciones Android' },
    { year: '2017', text: 'Finalizo la formación en Talentum. Comienzo en Puzzlegold donde desarrollo landing pages, programo bots de Telegram sobre Raspberry Pi y realizo mantenimiento de mineras Ant Miner.' },
    { year: '2018', text: 'Me incorporo a Alux Bank como especialista SEO y desarrollo mi primer proyecto en PHP desde cero: una pasarela de compra de tokens. Posteriormente en Inmo Desing comienzo a programar en WordPress a fondo, desarrollando plugins, temas personalizados y consumiendo APIs REST por primera vez.' },
    { year: '2019', text: 'A través de una ETT entré en Ovobank como desarrollador en el departamento de marketing creando y manteniendo la web en Wordpress creando temas, plugins y widgets y elaborando una customizaciones en el panel para que el resto de compañeros pudieran agregar contenidos en apartados claves. Por otro lado hice un par de proyectos en PHP/Angular como freelance. Lanzo Piptonita, mi primer proyecto personal donde publico trucos y distintas formaciones.' },
    { year: '2020', text: 'Descubrí Python y Django, hice mi primer blog con el tutorial de Django Girls y me animé a seguir trabajando con esta tecnología, me formé en este y otros cursos de programación de Linkedin learning, MiriadaX y Udemy. Comencé a trabajar como profesor en EpicKids Labs con Scratch, Python, Flask y conceptos básicos de Unity, me nombran CTO aunque las condiciones salariales no mejoran lo deseado y tengo que buscar un segundo trabajo en Ubora creando una landing vanilla que se visualiza haciendo scroll horizontal. En el último trimestré me uní a Codespace donde elaboré los materiales didácticos para el bootcamp de desarrollo fullstack Symfony/React. Comienzo mi segundo proyecto Fullcoder, sitio de documentación de código.' },
    { year: '2021', text: 'En estas fechas ya tenía mas de 70 certificaciones de Udemy/Linkedin Learning y MiriadaX. Comencé a trabajar en Datasocial como Data Science Junior creando microservicios con flask y pandas que conectaban diferentes CRMs con Hubspot y compartían datos para mantener cohesión entre ambos. En verano tuve mi primera experiencia profesional con Django en Teknei para Kabiku, una solución para asesorías y gestión contable.' },
    { year: '2022', text: 'Soy contratado por Job Impulse para una app de calculo solar y alta de nuevos clientes de energía solar, ahí trabajé con Django Rest Framework, Angular e Ionic, también aprendí a usar Docker y mas tarde hice un curso del mismo. Por motivos personales dejé el trabajo y unos meses después volví a la carga como programador fullstack en Parkapp e I+D3 usando tecnologías como Codeigniter, PHP, JQuery, Django Rest Framework, Vagrant, Celery y Ansible, aquí tuve mi primera experiencia como DevOps. Lanzo el proyecto Fullcoder-Learning como prueba técnica para entrar a trabajar en una academia de formación.' },
    { year: '2023', text: 'Sigo mi carrera en I+D3 añadiendo nuevas implementaciones a las B2B y traducciones para la expansión en nuevos territorios. En Parkapp me hacen responsable de las implementaciones de SEO on page. Paralelo como freelance prestando mis servicios a Loyal Infinity imparto un curso de Python y Data Science Junior a empleados de Alten.' },
    { year: '2024', text: 'Finaliza mi trayectoria en I+D3 y Parkapp dejando atrás grandes compañeros y compañeras, en ese tiempo me toco mudarme de Málaga a Mijas y estuve unos meses parado. Mientras tanto lanzé el proyecto SkullCodes para crear esqueletos base con todo lo básico implementado para arrancar proyectos API con Node o Go incluyendo docketización, pruebas unitarias y CI-CD' },
    { year: '2025', text: 'Soy contratado por NewScript para trabajar como Backend en PHP Vanilla y Frontend HTML puro, la relación acaba temprano por no estar satisfechas ambas partes y poco después entro a trabajar en una empresa del sector de las energías renovables como Fullstack con Django Rest Framework, Svelte, SvelteKit, Celery y Kubernetes' },
    { year: '2026', text: 'Inicio el desarrollo del ecosistema Corvorum: Corvorum OS (distribución Linux con IA integrada), Galia AI (modelo local basado en Gemma3) y La Corte del Cuervo (blog de documentación técnica en español). Proyecto en desarrollo activo.' }
]

export default function Timeline() {
    return (
        <section id="trayectoria" className="py-20 px-4 max-w-3xl mx-auto">
            <h2 className="section-title">{'// '}Trayectoria</h2>

            <div className="relative ml-4">
                {/* Línea vertical del timeline */}
                <div className="timeline-line"></div>

                {MILESTONES.map((milestone, index) => (
                    <div key={index} className="relative pl-10 pb-10 group">
                        {/* Nodo diamante del circuito */}
                        <div className="timeline-node group-hover:bg-retro-green"></div>

                        {/* Contenido del hito */}
                        <div className="border border-retro-green/20 p-4 hover:border-retro-green/60 transition-colors">
                            <span className="text-retro-cyan text-xs font-bold tracking-widest">
                                [{milestone.year}]
                            </span>
                            <p className="text-retro-white text-sm mt-1">
                                {milestone.text}
                            </p>
                        </div>

                        {/* Línea horizontal conectora */}
                        <div
                            className="absolute left-[14px] top-[11px] w-6 border-t border-retro-green/50"
                        ></div>
                    </div>
                ))}
            </div>

            {/* Decoración inferior */}
            <div className="ml-4 mt-2 flex items-center gap-2 text-retro-dim text-xs">
                <span className="text-retro-green">◆</span>
                <span>// más hitos próximamente...</span>
            </div>
        </section>
    )
}

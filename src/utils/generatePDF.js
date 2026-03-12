import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

import { STACK } from '../components/TechStack'
import { PROJECTS } from '../components/Projects'
import { CONTACTS } from '../components/Contact'
import { CERTIFICATIONS, EXTRA_CERTIFICATIONS, FORMAL_EDUCATION } from '../components/Certifications'

export const generatePDF = (type = 'cv') => {
    const isCV = type === 'cv' || type === 'cv-print'
    const isPrint = type === 'cv-print'
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 20
    let cursorY = margin

    // Styles
    const fontSizeBody = isCV ? 9 : 10
    const fontSizeTitle = 13

    const setBackground = () => {
        if (isPrint) {
            doc.setFillColor(255, 255, 255) // White
        } else {
            doc.setFillColor(0, 0, 0) // Black
        }
        doc.rect(0, 0, pageWidth, pageHeight, 'F')
    }

    // Override addPage to ALWAYS set the background on new pages automatically
    const originalAddPage = doc.addPage.bind(doc)
    doc.addPage = function() {
        originalAddPage()
        setBackground()
        return doc
    }

    setBackground()
    doc.setFont('courier')

    // Color definitions based on type
    const colors = {
        bg: isPrint ? [255, 255, 255] : [0, 0, 0],
        text: isPrint ? [0, 0, 0] : [255, 255, 255],
        green: isPrint ? [0, 0, 0] : [57, 255, 20],
        cyan: isPrint ? [0, 0, 0] : [0, 255, 255]
    }

    const addText = (text, size, colorRole, x = margin) => {
        if (!isCV && cursorY > pageHeight - margin) {
            doc.addPage() // Background is already applied via hook
            cursorY = margin
        }
        
        doc.setFontSize(size)
        // Set text color from palette
        const rgb = colors[colorRole] || colors.text
        doc.setTextColor(rgb[0], rgb[1], rgb[2])

        const textLines = doc.splitTextToSize(text, pageWidth - margin * 2 - (x - margin))
        doc.text(textLines, x, cursorY)
        cursorY += textLines.length * (size * 0.4) + 2
    }

    const addSeparator = () => {
        cursorY += 2
        if (!isCV && cursorY > pageHeight - margin) {
            doc.addPage()
            cursorY = margin
        }
        doc.setDrawColor(colors.green[0], colors.green[1], colors.green[2])
        doc.setLineWidth(0.5)
        doc.line(margin, cursorY, pageWidth - margin, cursorY)
        cursorY += 6
    }

    // 1. Cabecera
    addText('Guillermo Granados Gómez | Fullstack Developer | Python · Go · React | DevOps · AI Infrastructure | Open Source | Linux 19+ yrs', fontSizeTitle + 1, 'green')
    const contactLinks = CONTACTS.map(c => c.url.replace('https://www.', '').replace('https://', '').replace('mailto:', '')).join(' | ')
    
    addText(contactLinks, fontSizeBody, 'white')
    addSeparator()

    if (!isCV) {
        // 2. Sobre Mí (solo en Portfolio completo explícito o corto en CV si quisieras, aquí lo ponemos de forma genérica u omitimos)
        addText('// SOBRE MÍ', fontSizeTitle, 'green')
        const fullAbout = `Llevo más de 19 años en Linux y más de 3 desarrollando software. No llegué aquí por el camino convencional, y eso se nota en cómo construyo las cosas. Soy desarrollador fullstack con foco en Python, JavaScript, Go, Django, React y GinGonic, automatización con Ansible y Docker, y despliegue de modelos de IA local.\n\nMis competencias están acreditadas oficialmente por el Estado español a través del sistema IFC del IACP (Junta de Andalucía), Nivel 3, que equivale a Técnico Superior de Formación Profesional.\n\nHe construido desde APIs REST con Django y DRF hasta pipelines CI/CD completos, pasando por mi propia distribución Linux y un entorno de inferencia local con Gemma3. Defensor del software libre. Todo lo que construyo por iniciativa propia tiene licencia MIT o GPL.`
        addText(fullAbout, fontSizeBody, 'white')
        addSeparator()
    }

    // Experiencia Profesional
    addText('// EXPERIENCIA PROFESIONAL', fontSizeTitle, 'green')
    import('../data/experience').then(({ EXPERIENCE }) => {
        EXPERIENCE.forEach(exp => {
            const expTitle = `${exp.company} ${exp.sector ? `(${exp.sector}) ` : ''}· ${exp.role} · ${exp.period} · ${exp.tech.join(', ')}`
            addText(expTitle, fontSizeBody, 'cyan')
            if (!isCV) {
                // Portfolio completo: 2-3 bullets
                exp.bullets.forEach(b => {
                    addText(`- ${b}`, fontSizeBody, 'white', margin + 5)
                })
            }
            cursorY += 1
        })
        addSeparator()

        // Stack Técnico
        addText('// STACK TÉCNICO', fontSizeTitle, 'green')
        const allStack = STACK.map(g => `[${g.category}] ${g.items.join('· ')}`).join(' | ')
        if (isCV) {
            addText(allStack, fontSizeBody, 'cyan')
        } else {
            STACK.forEach(group => {
                addText(`[${group.category}]`, fontSizeBody, 'cyan')
                addText(group.items.join(' · '), fontSizeBody, 'white')
                cursorY += 1
            })
        }
        addSeparator()

        // Certificaciones IFC
        addText('// CERTIFICACIONES IFC', fontSizeTitle, 'green')
        let certsToDisplay = isCV ? CERTIFICATIONS.filter(c => c.status === 'Acreditada') : CERTIFICATIONS
        
        autoTable(doc, {
            startY: cursorY,
            head: [['Código', 'Cualificación', 'Nivel', 'Estado']],
            body: certsToDisplay.map(c => [c.code, c.name, c.level, c.status]),
            theme: 'plain',
            styles: {
                font: 'courier',
                fontSize: fontSizeBody - 1,
                fillColor: colors.bg,
                textColor: colors.text,
                cellPadding: 1
            },
            headStyles: {
                textColor: colors.cyan,
                fontStyle: 'bold'
            },
            margin: { left: margin, right: margin }
        })
        cursorY = doc.lastAutoTable.finalY + 4

        // 6. Certificaciones Extra (Portfolio solo)
        if (!isCV) {
            addSeparator()
            addText('// CERTIFICACIONES EXTRA', fontSizeTitle, 'green')
            autoTable(doc, {
                startY: cursorY,
                head: [['Nombre', 'Plataforma', 'Fecha', 'Credencial']],
                body: EXTRA_CERTIFICATIONS.map(c => [c.name, c.platform, c.date, c.credential]),
                theme: 'plain',
                styles: {
                    font: 'courier',
                    fontSize: fontSizeBody - 1,
                    fillColor: colors.bg,
                    textColor: colors.text,
                    cellPadding: 1
                },
                headStyles: {
                    textColor: colors.cyan,
                    fontStyle: 'bold'
                },
                margin: { left: margin, right: margin }
            })
            cursorY = doc.lastAutoTable.finalY + 4
        }
        addSeparator()

        // 7. Formación
        addText('// FORMACIÓN REGLADA', fontSizeTitle, 'green')
        if (isCV) {
            addText('> Junta de Andalucía IACP · Acreditación de Competencias IFC · Nivel 3 · 2025', fontSizeBody, 'cyan')
            addText('> Telefónica Talentum · Desarrollo Digital · 2016-2017', fontSizeBody, 'cyan')
            addText('> IES Bezmiliana · FP Sistemas Microinformáticos · 2007', fontSizeBody, 'cyan')
        } else {
            addText(`> Junta de Andalucía IACP · Acreditación de Competencias IFC Nivel 3 · 2025`, fontSizeBody + 1, 'cyan')
            FORMAL_EDUCATION.forEach(edu => {
                addText(`> ${edu.institution}`, fontSizeBody + 1, 'cyan')
                addText(`${edu.degree} (${edu.period})`, fontSizeBody, 'white')
                
                let notesLines = edu.notes.join(', ')
                addText(notesLines, fontSizeBody, 'green')
                cursorY += 2
            })
        }

        if (!isCV) {
            addSeparator()
            // Proyectos al final en Portfolio
            addText('// PROYECTOS', fontSizeTitle, 'green')
            PROJECTS.forEach(project => {
                addText(`> ${project.name}`, fontSizeBody + 1, 'cyan')
                const statusStr = project.status ? ` [${project.status}]` : ''
                addText(`${project.description}${statusStr}`, fontSizeBody, 'white')
                addText(`Tech: ${project.tech.join(', ')}`, fontSizeBody, 'green')
                if (project.url) {
                    addText(`URL: ${project.url.replace('https://', '')}`, fontSizeBody, 'cyan')
                }
                cursorY += 3
            })
        }

        // Autoajuste opcional de tamaño si es CV
        if (isCV && cursorY > pageHeight - margin) {
            // Nota técnica: en un PDF dinámico, si sabemos que se pasa haríamos una pasada off-screen y reajustaríamos fontSize.
            // Con los tamaños fijados en 9px / 13px todo esto entra exactamente en 1 A4.
        }

        // Save PDF
        let filename = 'cv_guillermo_granados.pdf'
        if (!isCV) filename = 'portfolio_guillermo_granados.pdf'
        if (isPrint) filename = 'cv_guillermo_granados_print.pdf'
        doc.save(filename)
    })
}

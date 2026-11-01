export type JourneyItem = {
    id: string
    type: "education" | "course" | "experience" | "achievement"
    title: {pt: string, en: string}
    period: {pt: string, en: string}
    description: {pt: string, en: string}
    organization: string
    url?: string
    images?: {
        image: string
        pt: string
        en: string
    }[]
}

export const journey: JourneyItem[] = [
    {
        id: "vertex",
        type: "experience",
        title: {
            pt: "Desenvolvedor Front-End | Bolsista Residente",
            en: "Front-End Developer | Residency Fellow",
        },
        organization: "Instituto Vertex",
        period: {
            pt: "Out 2026 - atual",
            en: "Oct 2026 - present",
        },
        description: {
            pt: "Desenvolvimento front-end de aplicações web com Angular e SASS, integradas via API a um back-end em Spring Boot. Atuação em equipe com Scrum.",
            en: "Front-end development of web applications with Angular and SASS, integrated via API with a Spring Boot back-end. Working in a Scrum team."
        }
    },
    {
        id: "hackathon-2",
        type: "achievement",
        title: {
            pt: "2º lugar no ideathon",
            en: "2nd place at ideathon",
        },
        organization: "SECOMP | Edge",
        period: {
            pt: "Out 2026",
            en: "Oct 2026",
        },
        description: {
            pt: "Em uma equipe de 4 pessoas, propusemos em 12 horas uma solução para a alta reincidência de mulheres no sistema prisional, com dois pilares principais: formação profissional em tecnologia durante o cumprimento da pena e geração de oportunidades de trabalho após a saída.",
            en: "As part of a 4-person team, we proposed a solution to the high recidivism rate among incarcerated women in 12 hours, built on two main pillars: professional tech training during their sentences and the creation of job opportunities after release."
        }
    },
    {
        id: "talent-hub",
        type: "achievement",
        title: {
            pt: "Apresentação no Centro de Inovação",
            en: "Presentation at Innovation Center"
        },
        organization: "OxeTech | Edge",
        period: {
            pt: "Ago 2026",
            en: "Aug 2026"
        },
        description: {
            pt: "Apresentei o MatchSkills, a solução premiada com o 3° lugar no hackathon OxeTech, para mais de 70 empresas e startups do ecossistema de inovação.",
            en: "Presented MatchSkills, the solution that placed 3rd at the OxeTech hackathon, to more than 70 companies and startups in the innovation ecosystem."
        },
        images: [
            {
                image: "/images/journey/talent-hub-apresentacao.webp",
                pt: "Apresentação do MatchSkills no Talent Hub",
                en: "Presenting MatchSkills at Talent Hub"
            },
            {
                image: "/images/journey/talent-hub-pitch.webp",
                pt: "Pitch do MatchSkills para empresas e startups",
                en: "MatchSkills pitch to companies and startups"
            },
            {
                image: "/images/journey/talent-hub-publico.webp",
                pt: "Público do evento no Centro de Inovação",
                en: "Event audience at the Innovation Center"
            }
        ]
    },
    {
        id: "ufal",
        type: "education",
        title: {
            pt: "Ciência da Computação",
            en: "Computer Science",
        },
        organization: "UFAL",
        period: {
            pt: "Ago 2026 - previsão 2030",
            en: "Aug 2026 - expected 2030",
        }, 
        description: {
            pt: "Graduação em andamento",
            en: "Bachelor's degree in progress"
        }
    },
    {
        id: "hackathon-1",
        type: "achievement",
        title: {
            pt: "3º lugar no hackathon OxeTech",
            en: "3rd place at OxeTech hackathon",
        },
        organization: "Oxetech | Edge",
        period: {
            pt: "Jul 2026",
            en: "Jul 2026",
        },
        description: {
            pt: "Desenvolvemos em 48 horas uma plataforma (MatchSkills) de entrevistas comportamentais com IA que identifica as soft skills reais dos candidatos e gera um relatório objetivo para o recrutador. O 3º lugar nos rendeu o convite para apresentar a solução no centro de inovação, em um evento com diversas empresas e startups.",
            en: "In 48 hours, we built a platform (MatchSkills) for AI-powered behavioral interviews that identifies candidates' real soft skills and generates an objective report for recruiters. Our 3rd place finish earned us an invitation to present the solution at the innovation center, at an event with several companies and startups."
        }

    },
    {
        id: "cybersecurity",
        type: "course",
        title: {
            pt: "Cibersegurança e Privacidade Digital",
            en: "Cybersecurity and Digital Privacy",
        },
        organization: "OxeTech",
        period: {
            pt: "Mai - Ago 2026",
            en: "May - Aug 2026",
        },
        description: {
            pt: "Fundamentos de cibersegurança e criptografia, hardening de sistemas, autenticação e autorização, firewalls, logs e SIEM, OWASP Top 10, pentest, CTF, DevSecOps e LGPD, com prática em Kali Linux e missões avaliativas.",
            en: "Cybersecurity and cryptography fundamentals, system hardening, authentication and authorization, firewalls, logs and SIEM, OWASP Top 10, pentesting, CTF, DevSecOps, and LGPD (Brazil's data protection law), with hands-on Kali Linux practice and graded missions."
        }
    },
    {
        id: "entrepreneurship",
        type: "course",
        title: {
            pt: "Empreendedorismo e Inovação",
            en: "Entrepreneurship and Innovation",
        },
        organization: "OxeTech",
        period: {
            pt: "Mai - Jul 2026",
            en: "May - Jul 2026",
        },
        description: {
            pt: "Do problema ao MVP com apoio de IA: customer discovery, ideação, prototipação, Business Model Canvas, proposta de valor, métricas, testes A/B e pitch final para banca.",
            en: "From problem to AI-assisted MVP: customer discovery, ideation, prototyping, Business Model Canvas, value proposition, metrics, A/B testing, and a final pitch to a panel."
        }
    },
    {
        id: "cs50x",
        type: "course",
        title: {
            pt: "CS50x: Introdução à Ciência da Computação",
            en: "CS50x: Introduction to Computer Science",
        },
        organization: "Harvard",
        period: {
            pt: "Jan - Fev 2026",
            en: "Jan - Feb 2026",
        },
        description: {
            pt: "Pensamento algorítmico, resolução de problemas e fundamentos de programação com C, Python, SQL, JavaScript, HTML e CSS.",
            en: "Algorithmic thinking, problem solving, and programming fundamentals with C, Python, SQL, JavaScript, HTML, and CSS."
        }
    }
]
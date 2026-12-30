import type { Lang, LocalizedString } from '@/types';

// Data used only by the printable CV (/cv, /es/cv → public/cv/*.pdf).
// Regenerate the PDFs after editing: `npm run cv`.

interface CvRole {
  title: LocalizedString;
  organization: string;
  location: string;
  period: LocalizedString;
  bullets: { en: string[]; es: string[] };
}

interface CvEducation {
  title: LocalizedString;
  organization: string;
  location: string;
  period: LocalizedString;
  detail?: LocalizedString;
}

export const cv = {
  name: 'Markel Álvarez Alonso',
  headline: {
    en: 'Cybersecurity & Software Engineering',
    es: 'Ciberseguridad e Ingeniería de Software',
  } as LocalizedString,
  contact: {
    phone: '+34 717 701 874',
    email: 'alvarezalonsomarkel@gmail.com',
    location: { en: 'Pamplona, Spain', es: 'Pamplona, Navarra' } as LocalizedString,
    linkedin: 'linkedin.com/in/markel-alvarez-alonso-65013a360',
    github: 'github.com/108M',
    website: 'markel108.dev',
  },
  summary: {
    en: "Computer Engineer studying a Master's in Cybersecurity, with an interest in GRC and Blue Team. Projects in detection engineering (Sigma, Elastic), OT/ICS security (IEC 62443, Suricata), DevSecOps and compliance (ENS, GDPR, DORA). Previously built AI systems in production.",
    es: 'Ingeniero Informático cursando el Máster en Ciberseguridad, con interés en GRC y Blue Team. Proyectos de ingeniería de detección (Sigma, Elastic), seguridad OT/ICS (IEC 62443, Suricata), DevSecOps y cumplimiento (ENS, RGPD, DORA). Experiencia previa con IA en producción.',
  } as LocalizedString,
  experience: [
    {
      title: {
        en: 'Cybersecurity Legal Compliance and Assurance (Intern)',
        es: 'Cybersecurity Legal Compliance and Assurance (Prácticas)',
      },
      organization: 'Ingeteam',
      location: '',
      period: { en: 'Feb 2027 – Jun 2027', es: 'Feb 2027 – Jun 2027' },
      bullets: {
        en: ["Internship as part of the Master's in Cybersecurity."],
        es: ['Prácticas del Máster en Ciberseguridad.'],
      },
    },
    {
      title: { en: 'AI Software Engineer', es: 'AI Software Engineer' },
      organization: 'Industrial Augmented Reality (iAR) — iAItech',
      location: 'Pamplona',
      period: { en: 'Jun 2026 – Sep 2026', es: 'Jun 2026 – Sep 2026' },
      bullets: {
        en: [
          'Hired after the internship: new production features for iAItech products with LLM agents, RAG and Azure.',
          'Owned features end to end (code, integration tests, Docker, CI/CD with GitHub Actions) with real clients and deadlines.',
        ],
        es: [
          'Contratado tras las prácticas: nuevas funcionalidades en producción de iAItech con agentes LLM, RAG y Azure.',
          'Funcionalidades de principio a fin (código, tests de integración, Docker, CI/CD) con clientes y plazos reales.',
        ],
      },
    },
    {
      title: { en: 'AI Developer (Intern)', es: 'Desarrollador de IA (Prácticas)' },
      organization: 'Industrial Augmented Reality (iAR) — iAItech',
      location: 'Pamplona',
      period: { en: 'Feb 2026 – Jun 2026', es: 'Feb 2026 – Jun 2026' },
      bullets: {
        en: [
          'Designed conversational flows (prompts, state, conditional responses) for an autonomous phone AI platform and tuned NLP for noisy, colloquial calls (TypeScript, Azure Cognitive Services).',
          'Extended a natural-language-to-SQL tool with PDF ingestion: image preprocessing, OCR, embeddings into a vector database and semantic search combined with SQL data (Python, Docker).',
          'Built an AI-driven RPA with Playwright that breaks a goal into steps and navigates the web autonomously, with retries, UI-change detection and audit logs.',
        ],
        es: [
          'Diseño de flujos conversacionales (prompts, estados, respuestas condicionales) para una plataforma de IA telefónica autónoma y ajuste de PLN para llamadas con ruido y lenguaje coloquial (TypeScript, Azure Cognitive Services).',
          'Ampliación de una herramienta de lenguaje natural a SQL con ingesta de PDFs: preprocesado de imagen, OCR, embeddings en base de datos vectorial y búsqueda semántica combinada con datos SQL (Python, Docker).',
          'Desarrollo de un RPA con IA en Playwright que descompone un objetivo en pasos y navega la web de forma autónoma, con reintentos, detección de cambios de UI y logs de auditoría.',
        ],
      },
    },
  ] as CvRole[],
  education: [
    {
      title: { en: "Master's Degree in Cybersecurity", es: 'Máster Universitario en Ciberseguridad' },
      organization: 'Universidad Pública de Navarra (UPNA)',
      location: 'Pamplona',
      period: { en: 'Sep 2026 – Present', es: 'Sep 2026 – Actualidad' },
      detail: {
        en: 'Offensive and defensive security, network analysis and security engineering.',
        es: 'Seguridad ofensiva y defensiva, análisis de redes e ingeniería de seguridad.',
      },
    },
    {
      title: { en: "Bachelor's Degree in Computer Engineering", es: 'Grado en Ingeniería Informática' },
      organization: 'Universidad Pública de Navarra (UPNA)',
      location: 'Pamplona',
      period: { en: '2021 – 2026', es: '2021 – 2026' },
      detail: {
        en: 'Thesis (grade: 10/10): "The AI Paradigm Applied to Software Development: Research on AI-Based Methodologies and Tools to Enrich the Development Lifecycle". Multimodal chatbot prototype (React, FastAPI).',
        es: 'TFG (calificación: 10): «Paradigma de la IA aplicada al desarrollo de software: Investigación sobre metodologías y herramientas basadas en IA para enriquecer el ciclo de desarrollo». Prototipo de chatbot multimodal (React, FastAPI).',
      },
    },
  ] as CvEducation[],
  // Slugs from projects.ts or cvOnlyProjects, in display order
  projects: ['detection-as-code', 'grc-case', 'laboratorio-ot-ics', 'pipeline-devsecops'],
  // Projects that appear in the CV but have no page on the site
  cvOnlyProjects: [
    {
      slug: 'grc-case',
      title: {
        en: "GRC Case Study: Payment Platform (Master's project)",
        es: 'Caso práctico GRC: plataforma de pagos (proyecto del Máster)',
      },
      tags: { en: ['ENS', 'GDPR', 'DORA', 'AI Act', 'ISO 22301'], es: ['ENS', 'RGPD', 'DORA', 'ISO 22301'] },
      year: '2026',
      features: {
        en: [
          'Risk analysis (42 risks), BIA with RTO/RPO, gap analysis of 58 ENS controls and a 38-action remediation plan',
          'DPIA, international transfer assessment (TIA), ICT third-party risk under DORA and AI Act classification',
        ],
        es: [
          'Análisis de 42 riesgos, BIA con RTO/RPO, análisis de brecha de 58 medidas del ENS y plan de 38 acciones',
          'EIPD, transferencias internacionales (TIA), proveedores TIC (DORA) y clasificación según el Reglamento de IA',
        ],
      },
    },
  ],
  // How many feature bullets to show per project
  projectBullets: 2,
  // CV-specific tags and bullets, used instead of the project's own when present
  projectHighlights: {
    'detection-as-code': {
      tags: ['Python', 'Sigma', 'Elastic Security', 'EQL', 'MITRE ATT&CK', 'Atomic Red Team', 'CI/CD'],
      en: [
        'Sigma rules tested in CI against real attack telemetry, converted to EQL and deployed to Elastic Security',
        'Public MITRE ATT&CK coverage report on every merge; own attack captures from a Windows 11 lab VM',
      ],
      es: [
        'Reglas Sigma probadas en CI contra telemetría de ataque real, convertidas a EQL y desplegadas en Elastic Security',
        'Informe público de cobertura MITRE ATT&CK en cada merge; capturas de ataque propias en una VM Windows 11',
      ],
    },
    'laboratorio-ot-ics': {
      tags: ['Python', 'Docker', 'Suricata', 'Modbus', 'MITRE ATT&CK', 'IEC 62443', 'nftables'],
      en: [
        'Modbus TCP attack on a virtual PLC, mapped to MITRE ATT&CK for ICS and detected with custom Suricata rules',
        'IEC 62443 segmentation enforced with nftables: the same unauthorised write is then blocked at the router',
      ],
      es: [
        'Ataque Modbus TCP a un PLC virtual, mapeado a MITRE ATT&CK for ICS y detectado con reglas Suricata propias',
        'Segmentación IEC 62443 aplicada con nftables: la misma escritura no autorizada queda bloqueada en el router',
      ],
    },
  } as Record<string, { tags: string[]; en: string[]; es: string[] }>,
  skills: [
    {
      label: { en: 'GRC', es: 'GRC' },
      items: {
        en: 'ENS, GDPR, DORA, PCI DSS, AI Act, CRA, IEC 62443, risk analysis, BIA (ISO 22301), gap analysis, DPIA',
        es: 'ENS, RGPD, DORA, PCI DSS, CRA, IEC 62443, Reglamento de IA, análisis de riesgos, BIA (ISO 22301), EIPD',
      },
    },
    {
      label: { en: 'Blue Team', es: 'Blue Team' },
      items: 'Sigma, Elastic SIEM, DevSecOps, Suricata, MITRE ATT&CK, Modbus TCP, nftables, Wireshark, nmap',
    },
    {
      label: { en: 'Languages', es: 'Lenguajes' },
      items: 'Python, TypeScript, JavaScript, C, Java, SQL, Bash',
    },
    {
      label: { en: 'Frameworks', es: 'Frameworks' },
      items: 'React, Next.js, Node.js, FastAPI, React Native, Expo, Tailwind CSS',
    },
    {
      label: { en: 'Cloud & DevOps', es: 'Cloud y DevOps' },
      items: 'Azure, Docker, Git, GitHub Actions, CI/CD, Linux, PostgreSQL, Supabase, Firebase, Azure DevOps',
    },
    {
      label: { en: 'AI & Data', es: 'IA y datos' },
      items: 'LLM, RAG, Embeddings, Vector DBs, OCR, NLP, OpenAI API, ElevenLabs, Playwright (RPA)',
    },
    {
      label: { en: 'Building with AI', es: 'Desarrollo con IA' },
      items: {
        en: 'Spec-Driven Development, AI agents, agent skills, MCP, prompt engineering, GitHub Copilot',
        es: 'Spec-Driven Development, agentes, skills, MCP, prompt engineering, GitHub Copilot',
      },
    },
    {
      label: { en: 'Communication', es: 'Comunicación' },
      items: {
        en: "Public speaking, technical presentations and explaining technical topics to non-technical audiences",
        es: 'Exposición en público, presentaciones técnicas y explicación de temas técnicos a público no técnico',
      },
    },
  ] as { label: LocalizedString; items: string | LocalizedString }[],
  languages: [
    { name: { en: 'Spanish', es: 'Castellano' }, level: { en: 'Native', es: 'Nativo' } },
    { name: { en: 'Basque', es: 'Euskera' }, level: { en: 'Native', es: 'Nativo' } },
    {
      name: { en: 'English', es: 'Inglés' },
      level: {
        en: 'Advanced — professional working proficiency (B2 certified)',
        es: 'Avanzado — competencia profesional (certificado B2)',
      },
    },
  ] as { name: LocalizedString; level: LocalizedString }[],
};

export const cvFileName = (lang: Lang) =>
  `Markel-Alvarez-Alonso-CV-${lang.toUpperCase()}.pdf`;

export const cvHref = (lang: Lang) => `/cv/${cvFileName(lang)}`;

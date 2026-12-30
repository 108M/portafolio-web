import type { Lang } from '@/types';

export const languages = {
  en: 'EN',
  es: 'ES',
};

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    // Nav
    'nav.about':      'About',
    'nav.stack':      'Stack',
    'nav.experience': 'Experience',
    'nav.projects':   'Projects',
    'nav.contact':    'Contact',

    // Hero
    'hero.role':      'Cybersecurity\n& Software Engineering',
    'hero.roleShort': 'Cybersecurity & Software Engineering',
    'hero.intro':     'Computer Engineering graduate from UPNA. Background in applied AI, automation, and full-stack development. Currently focused on cybersecurity.',
    'hero.tagline':   'Building systems that hold\nunder pressure.',
    'hero.cta.work':  'See projects',
    'hero.cta.contact':'Contact',
    'hero.cta.github':'GitHub',
    'hero.cta.cv':    'Download CV',
    'hero.badge.available': 'Open to opportunities',
    'hero.exp.value': '1+',
    'hero.exp.label': 'Year of\nwork experience',
    'hero.stack.label': 'Main stack',

    // About
    'about.title':    'About',
    'about.body':     "Computer engineer from UPNA, studying a Master's in Cybersecurity. I'm most interested in GRC and Blue Team: regulatory compliance, detection engineering and industrial security. I come from software development and have shipped AI systems to production, so I also know how the things we protect are built.",

    // Stack
    'stack.title':      'Stack',
    'stack.languages':  'Languages',
    'stack.frameworks': 'Frameworks',
    'stack.tools':      'Cloud & Tools',
    'stack.ai':         'AI & Data',
    'stack.blueteam':   'Blue Team',
    'stack.grc':        'GRC',
    'stack.usedIn':     'Used in',

    // Experience
    'experience.title':     'Experience',
    'experience.intro':     'From academic foundations at UPNA to hands-on work in the industry — now focused on cybersecurity.',
    'experience.education': 'Education',
    'experience.work':      'Work',

    // Projects
    'projects.title':    'Projects',
    'projects.subtitle': 'Selected public work from GitHub. Each project has its own page.',
    'projects.code':     'Code',
    'projects.live':     'Live',
    'projects.featured': 'Featured',
    'projects.view':     'View project',
    'projects.all':      'All on GitHub',
    'project.back':      'Back to projects',
    'project.overview':  'Overview',
    'project.highlights':'Highlights',
    'project.gallery':   'Screenshots',
    'project.stack':     'Stack',
    'project.info':      'Info',
    'project.year':      'Year',
    'project.language':  'Main language',
    'project.category':  'Category',
    'project.next':      'Next project',
    'project.prev':      'Previous project',

    // Internship detail page
    'internship.back':          'Back to experience',
    'internship.context':       'Context',
    'internship.tasks':         'Tasks carried out',
    'internship.competencies':  'Competencies',
    'internship.stack':         'Tech stack',
    'experience.view':          'View details',

    // Contact
    'contact.title':   'Get in touch',
    'contact.body':    "I'm currently open to new opportunities. If you'd like to work together or just say hello, my inbox is open.",
    'contact.email':   'Send an email',
    'contact.github':  'GitHub',
    'contact.linkedin':'LinkedIn',
    'contact.cv':      'Download CV (PDF)',

    // Footer
    'footer.built':    'Built with Astro.',
    'footer.copy':     '© 2026 Markel Álvarez Alonso',
  },
  es: {
    // Nav
    'nav.about':      'Sobre mí',
    'nav.stack':      'Stack',
    'nav.experience': 'Experiencia',
    'nav.projects':   'Proyectos',
    'nav.contact':    'Contacto',

    // Hero
    'hero.role':      'Ciberseguridad\n& Ingeniería de Software',
    'hero.roleShort': 'Ciberseguridad & Ingeniería de Software',
    'hero.intro':     'Graduado en Ingeniería Informática por la UPNA. Experiencia en IA aplicada, automatización y desarrollo full-stack. Ahora enfocado en ciberseguridad.',
    'hero.tagline':   'Construyo sistemas que aguantan\ncuando más importa.',
    'hero.cta.work':  'Ver proyectos',
    'hero.cta.contact':'Contacto',
    'hero.cta.github':'GitHub',
    'hero.cta.cv':    'Descargar CV',
    'hero.badge.available': 'Abierto a oportunidades',
    'hero.exp.value': '1+',
    'hero.exp.label': 'Año de\nexperiencia laboral',
    'hero.stack.label': 'Stack principal',

    // About
    'about.title':    'Sobre mí',
    'about.body':     'Ingeniero informático por la UPNA, cursando el Máster en Ciberseguridad. Me interesan sobre todo el GRC y el Blue Team: cumplimiento normativo, ingeniería de detección y seguridad industrial. Vengo del desarrollo de software y he llevado sistemas de IA a producción, así que también sé cómo se construye lo que hay que proteger.',

    // Stack
    'stack.title':      'Stack',
    'stack.languages':  'Lenguajes',
    'stack.frameworks': 'Frameworks',
    'stack.tools':      'Cloud y tools',
    'stack.ai':         'IA y datos',
    'stack.blueteam':   'Blue Team',
    'stack.grc':        'GRC',
    'stack.usedIn':     'Dónde lo he usado',

    // Experience
    'experience.title':     'Experiencia',
    'experience.intro':     'De las bases académicas en la UPNA al trabajo real en la industria — ahora enfocado en la ciberseguridad.',
    'experience.education': 'Formación',
    'experience.work':      'Trabajo',

    // Projects
    'projects.title':    'Proyectos',
    'projects.subtitle': 'Trabajo público seleccionado de GitHub. Cada proyecto tiene su propia página.',
    'projects.code':     'Código',
    'projects.live':     'Demo',
    'projects.featured': 'Destacado',
    'projects.view':     'Ver proyecto',
    'projects.all':      'Todo en GitHub',
    'project.back':      'Volver a proyectos',
    'project.overview':  'Resumen',
    'project.highlights':'Puntos clave',
    'project.gallery':   'Capturas',
    'project.stack':     'Stack',
    'project.info':      'Info',
    'project.year':      'Año',
    'project.language':  'Lenguaje principal',
    'project.category':  'Categoría',
    'project.next':      'Siguiente proyecto',
    'project.prev':      'Proyecto anterior',

    // Internship detail page
    'internship.back':          'Volver a experiencia',
    'internship.context':       'Contexto',
    'internship.tasks':         'Tareas realizadas',
    'internship.competencies':  'Competencias',
    'internship.stack':         'Stack técnico',
    'experience.view':          'Ver detalles',

    // Contact
    'contact.title':   'Hablamos',
    'contact.body':    'Actualmente estoy abierto a nuevas oportunidades. Si quieres colaborar o simplemente saludar, mi bandeja de entrada está abierta.',
    'contact.email':   'Enviar email',
    'contact.github':  'GitHub',
    'contact.linkedin':'LinkedIn',
    'contact.cv':      'Descargar CV (PDF)',

    // Footer
    'footer.built':    'Construido con Astro.',
    'footer.copy':     '© 2026 Markel Álvarez Alonso',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui[typeof defaultLang]): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
  };
}

export function getAlternatePath(url: URL, targetLang: Lang): string {
  const currentLang = getLangFromUrl(url);
  if (currentLang === targetLang) return url.pathname;
  if (targetLang === defaultLang) {
    return url.pathname.replace(`/${currentLang}`, '') || '/';
  }
  return `/${targetLang}${url.pathname}`;
}

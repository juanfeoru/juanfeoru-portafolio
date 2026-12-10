export const siteConfig = {
  url: "https://juanfeoru-portafolio.vercel.app",
  name: "Juanfeoru",
  title: "Juanfeoru — Desarrollador frontend",
  description:
    "Este es mi pequeño rincón de internet. Aquí guardo las cosas que hago, las ideas que pruebo y los proyectos que voy creando.",
  locale: "es_ES",
  language: "es",
  author: "Juanfeoru",
  email: "felipeortega383@gmail.com",
  social: {
    github: "https://github.com/juanfeoru",
  },
  seo: {
    ogImage: "/og-image.jpg",
  },
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    about: "Sobre mí",
  },
} as const;

export const personalInfo = {
  role: "Desarrollador frontend",
  presentation: "Hola, soy Juan Felipe",
  heroDescription:
    "Siempre hay alguna idea rondándome la cabeza. Algunas se quedan en ideas y otras terminan convirtiéndose en proyectos.",
  description:
    "Me gusta crear cosas para internet. A veces tengo una idea muy clara de lo que quiero hacer y otras veces simplemente empiezo a experimentar para ver qué sale. Me gusta aprender sobre la marcha, probar cosas nuevas y cuidar esos pequeños detalles que hacen que un proyecto se sienta especial.",
  interest:
    "Me interesa todo lo que pasa detrás de una web: cómo se ve, cómo funciona y esos pequeños detalles que hacen que usarla sea una buena experiencia.",
  skills: [
    "Desarrollo de interfaces web",
    "Diseño responsive",
    "Optimización de rendimiento",
  ],
  technologies: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Astro",
    "Git",
    "HTML",
    "CSS",
    "JavaScript",
  ],
} as const;

export const homeContent = {
  meta: {
    title: siteConfig.title,
    description: siteConfig.description,
  },
  title: personalInfo.presentation,
  description: personalInfo.heroDescription,
  buttons: {
    about: {
      text: "Ver sobre mí",
      href: "/about/",
    },
    projects: {
      text: "Ver proyectos",
      href: "/projects/",
    },
  },
} as const;

export const aboutContent = {
  meta: {
    title: `Sobre mí | ${siteConfig.name}`,
    description:
      "Un poquito sobre mí, lo que me gusta, las cosas que me inspiran y todo lo que disfruto creando para internet.",
  },
  title: "Sobre mí",
  role: personalInfo.role,
  description: personalInfo.description,
  interest: personalInfo.interest,
  skills: personalInfo.skills,
  technologies: personalInfo.technologies,
  technologiesTitle: "Tecnologías",
} as const;

export const projectsPage = {
  meta: {
    title: `Proyectos | ${siteConfig.name}`,
    description:
      "Un vistazo a mis proyectos, las ideas detrás de ellos y todo lo que he ido creando y aprendiendo por el camino.",
  },
  title: "Proyectos",
  description:
    "No todas las ideas se quedan en mi cabeza. Algunas terminan convirtiéndose en proyectos, otras en experimentos y unas cuantas en algo que no esperaba. Aquí puedes echarles un vistazo.",
  empty: "Las ideas están en camino. Pronto habrá algo por aquí.",
} as const;

export const notFoundContent = {
  meta: {
    title: `Ups, por aquí no era | ${siteConfig.name}`,
    description:
      "Parece que esta página tomó otro camino. Vuelve al inicio y sigue explorando.",
  },
  title: "Ups, por aquí no era.",
  description:
    "Parece que esta página tomó otro camino. Pero no te preocupes, todavía hay mucho por explorar.",
  home: "Volver al inicio",
  projects: "Ver proyectos",
} as const;

export const footerContent = {
  copyright: "Hecho con código, café y mucha curiosidad.",
} as const;

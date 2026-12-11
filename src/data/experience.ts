export type Highlight = {
  /** Resultado en negrita, al inicio de la frase. */
  lead: string;
  text: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary?: string;
  highlights: Highlight[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "ITTI Digital",
    role: "Senior Software Engineer",
    period: "Dic 2025 – Nov 2026",
    location: "Remoto",
    summary:
      "Squad de Comunicaciones de un grupo financiero (Braze, WhatsApp, backoffice transaccional).",
    highlights: [
      {
        lead: "22 empresas del grupo dejaron de depender del squad",
        text: "para cada cambio de template, credencial o campaña, gracias al modelo multiempresa que definí.",
      },
      {
        lead: "~1 millón de eventos diarios de WhatsApp (Meta) validados y rastreados",
        text: "de punta a punta, generados por campañas de más de 100.000 mensajes por día, con el gateway de webhooks que diseñé y desarrollé en Go.",
      },
      {
        lead: "Los clientes podían encontrar su punto de atención más cercano",
        text: "desde la web y la microapp del Centro de Ayuda, con la geolocalización en Google Maps que implementé.",
      },
      {
        lead: "Desbloqueé integraciones de otros equipos y resolví incidentes productivos",
        text: "en Braze, WhatsApp y backoffice, con diagnóstico en New Relic y Nullplatform.",
      },
      {
        lead: "5 desarrolladores mentoreados,",
        text: "con code review en cada entrega para frenar errores antes de producción.",
      },
    ],
    stack: ["Go", "Java", "React", "Braze", "WhatsApp (Meta)", "Google Maps", "New Relic", "Nullplatform"],
  },
  {
    company: "Gire S.A.",
    role: "Full Stack Developer",
    period: "Abr 2024 – Nov 2025",
    location: "Remoto",
    highlights: [
      {
        lead: "Oficina Virtual en producción en 8 meses,",
        text: "construida desde cero en microservicios con Java 21, Kafka, Oracle y PostgreSQL, junto a consultoras externas.",
      },
      {
        lead: "Datos de usuarios y pagos protegidos frente a accesos indebidos",
        text: "con encriptación y autenticación AWS Cognito y Google Auth en servicios Node.js.",
      },
    ],
    stack: ["Java 21", "Kafka", "Oracle", "PostgreSQL", "Node.js", "AWS Cognito", "Google Auth"],
  },
  {
    company: "Kolektor (vía Trimix SRL)",
    role: "Desarrollador Backend",
    period: "Jun 2022 – Mar 2024",
    location: "Remoto",
    highlights: [
      {
        lead: "Sistema financiero de Rentas de Córdoba en producción,",
        text: "con backend en Java, Spring Boot, Oracle y JasperReports.",
      },
      {
        lead: "Errores atrapados antes de llegar a producción:",
        text: "80% de cobertura de tests con JUnit y Mockito, y despliegues automatizados con Jenkins en OpenShift.",
      },
    ],
    stack: ["Java", "Spring Boot", "Oracle", "JasperReports", "JUnit", "Mockito", "Jenkins", "OpenShift"],
  },
  {
    company: "Sancor Salud (vía Trimix SRL)",
    role: "Desarrollador Frontend",
    period: "Nov 2019 – Jul 2022",
    location: "Remoto",
    highlights: [
      {
        lead: "Aplicación de gestión en salud entregada de punta a punta",
        text: "con liderazgo técnico, además de la evolución de una segunda aplicación.",
      },
      {
        lead: "Datos de AS400 en tiempo real en pantalla, sin recargas manuales,",
        text: "con un frontend en Angular conectado por WebSocket.",
      },
    ],
    stack: ["Angular", "TypeScript", "WebSocket", "AS400"],
  },
  {
    company: "SistemasMDQ",
    role: "Desarrollador Full Stack",
    period: "Feb 2015 – Oct 2019",
    location: "Mar del Plata",
    highlights: [
      {
        lead: "Aplicaciones en producción sin quedar atadas a un framework obsoleto:",
        text: "migré el frontend de Angular 2 a 10, versión por versión.",
      },
      {
        lead: "Aplicaciones web y de escritorio entregadas",
        text: "con Java, Spring Boot y Angular, más la infraestructura propia en Linux, MySQL y Google Cloud.",
      },
    ],
    stack: ["Java", "Spring Boot", "Angular", "Linux", "MySQL", "Google Cloud"],
  },
];

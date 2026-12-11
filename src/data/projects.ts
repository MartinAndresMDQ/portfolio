export type Project = {
  title: string;
  context: string;
  description: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    title: "Gateway de webhooks de WhatsApp",
    context: "ITTI Digital · Grupo financiero",
    description:
      "Gateway en Go que valida y rastrea de punta a punta ~1 millón de eventos diarios de WhatsApp (Meta), generados por campañas de más de 100.000 mensajes por día, para 22 empresas del grupo.",
    tech: ["Go", "WhatsApp (Meta)", "Webhooks", "New Relic"],
  },
  {
    title: "Modelo multiempresa de comunicaciones",
    context: "ITTI Digital · Grupo financiero",
    description:
      "Modelo que permite a cada empresa del grupo gestionar sus propios templates, credenciales y campañas en Braze y WhatsApp sin depender del squad para cada cambio.",
    tech: ["Braze", "WhatsApp (Meta)", "Multiempresa"],
  },
  {
    title: "Oficina Virtual",
    context: "Gire S.A.",
    description:
      "Plataforma construida desde cero en microservicios y puesta en producción en 8 meses, con datos de usuarios y pagos protegidos mediante encriptación y autenticación con AWS Cognito y Google Auth.",
    tech: ["Java 21", "Kafka", "Oracle", "PostgreSQL", "Node.js", "AWS Cognito"],
  },
  {
    title: "Sistema financiero de Rentas de Córdoba",
    context: "Kolektor · Sector público",
    description:
      "Backend financiero en producción con 80% de cobertura de tests y despliegues automatizados con Jenkins sobre OpenShift.",
    tech: ["Java", "Spring Boot", "Oracle", "JasperReports", "Jenkins", "OpenShift"],
  },
  {
    title: "Gestión en salud con datos en tiempo real",
    context: "Sancor Salud",
    description:
      "Aplicación de gestión entregada de punta a punta con liderazgo técnico; frontend en Angular conectado por WebSocket que muestra datos de AS400 sin recargas manuales.",
    tech: ["Angular", "TypeScript", "WebSocket", "AS400"],
  },
  {
    title: "Geolocalización de puntos de atención",
    context: "ITTI Digital · Centro de Ayuda",
    description:
      "Buscador del punto de atención más cercano con Google Maps, disponible en la web y en la microapp del Centro de Ayuda.",
    tech: ["Google Maps", "Microapp", "Web"],
  },
];

export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Lenguajes y frameworks",
    items: [
      "Java",
      "Spring Boot",
      "Go",
      "TypeScript",
      "Node.js",
      "Angular",
      "React",
      "Flutter",
    ],
  },
  {
    title: "Arquitectura",
    items: ["Microservicios", "API REST", "Event-driven", "Kafka", "Webhooks"],
  },
  {
    title: "Datos",
    items: ["SQL", "Oracle", "PostgreSQL", "MySQL"],
  },
  {
    title: "Cloud y DevOps",
    items: [
      "AWS",
      "OpenShift",
      "Docker",
      "CI/CD con Jenkins",
      "Git",
      "Kong",
      "Nullplatform",
    ],
  },
  {
    title: "Calidad y observabilidad",
    items: ["JUnit", "Mockito", "SonarQube", "New Relic"],
  },
  {
    title: "Integraciones",
    items: [
      "Braze",
      "WhatsApp (Meta)",
      "Firebase",
      "Google Maps",
      "OAuth",
      "AWS Cognito",
    ],
  },
];

export const workStyle = [
  "Scrum",
  "Code review",
  "Mentoring",
  "IA para implementar, probar y documentar, con revisión propia",
];

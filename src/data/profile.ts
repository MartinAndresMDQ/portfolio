const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  name: "Martín Lencina",
  initials: "ML",
  role: "Senior Software Engineer",
  tagline: "Backend & Full Stack · Fintech",
  location: "Mar del Plata, Buenos Aires, Argentina",
  email: "martinandres987@gmail.com",
  phone: "+54 223-6055332",
  phoneHref: "tel:+542236055332",
  whatsapp: "https://wa.me/542236055332",
  linkedin: "https://www.linkedin.com/in/martin-lencina/",
  github: "https://github.com/MartinAndresMDQ",
  cvUrl: `${basePath}/CV_Martin_Lencina.pdf`,
  basePath,
  headline:
    "Ingeniero de software con 10+ años en banca, pagos, salud y sector público: sistemas donde un error cuesta dinero, datos sensibles o la confianza del cliente.",
  about: [
    "Diseñé y llevé a producción en Go un gateway que procesaba ~1 millón de eventos de WhatsApp por día para 22 empresas de un grupo financiero.",
    "Me hago cargo de los problemas de punta a punta, desde el diseño hasta producción y los incidentes.",
    "Trabajo con autonomía y en equipo: code review en cada entrega, mentoring y uso de IA para implementar, probar y documentar, siempre con revisión propia.",
  ],
  stats: [
    { value: "10+", label: "años en sistemas críticos" },
    { value: "~1M", label: "eventos de WhatsApp por día" },
    { value: "22", label: "empresas atendidas desde un gateway" },
    { value: "80%", label: "cobertura de tests en backend financiero" },
  ],
  languages: "Español nativo · Inglés básico (lectura técnica)",
  education: [
    {
      title: "Técnico Superior en Programación",
      place: "Universidad Tecnológica Nacional, Mar del Plata",
      period: "2014 – 2017",
    },
    {
      title: "Ingeniería en Sistemas (2 años cursados)",
      place: "UNICEN, Tandil",
      period: "",
    },
    {
      title: "Bachiller en Gestión de Empresas",
      place: "EEM N.º 24 Manuel Belgrano, Mar del Plata",
      period: "2011",
    },
  ],
} as const;

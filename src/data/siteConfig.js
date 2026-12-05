/**
 * Configuración centralizada de la plantilla (Nivel 2 - Web Promocional Interactiva).
 * Edita este archivo para personalizar marca, datos de ejemplo, horarios y textos legales.
 */
export const SITE_CONFIG = {
  brand: {
    name: "Ahri Clinic",
    shortName: "Ahri Clinic",
    tagline: "Medicina Estética & Láser",
    demoBadge: "Plantilla Demo • Nivel 2 Personalizable",
    demoNotice:
      "Sitio de demostración comercial (Nivel 2). Los nombres, direcciones, teléfonos, precios y registros médicos mostrados son ficticios y deben reemplazarse antes de publicar.",
  },

  contact: {
    email: "contacto@ahriclinic.demo",
    phoneDisplay: "+51 900 000 000",
    whatsappNumber: "51900000000", // Número ficticio de ejemplo (código de país + número sin +)
    whatsappPrefill:
      "Hola, estoy probando la plantilla demo de Ahri Clinic y deseo información referencial sobre una evaluación.",
    address: "Av. Ejemplo Clínico 123, Of. 402 — Distrito Referencial, Lima",
    coverageNote:
      "Sede y cobertura ficticias de demostración. Reemplaza esta dirección por la ubicación real de tu consultorio.",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-77.0420%2C-12.1290%2C-77.0180%2C-12.1110&layer=mapnik&marker=-12.1200%2C-77.0300",
    mapReferenceNote:
      "Ubicación referencial de demostración en Lima. Reemplaza las coordenadas o el enlace del mapa por la dirección real de tu consultorio.",
    socialLinks: [
      {
        id: "instagram",
        label: "Instagram",
        handle: "@ahriclinic.demo",
        url: "https://example.com/ahriclinic-instagram",
      },
      {
        id: "facebook",
        label: "Facebook",
        handle: "@ahriclinic.demo",
        url: "https://example.com/ahriclinic-facebook",
      },
      {
        id: "tiktok",
        label: "TikTok",
        handle: "@ahriclinic.demo",
        url: "https://example.com/ahriclinic-tiktok",
      },
    ],
    dataDisclaimer: "Dato de ejemplo",
  },

  hours: [
    { day: "Lunes a Viernes", time: "09:00 a. m. – 07:30 p. m." },
    { day: "Sábados", time: "09:00 a. m. – 02:00 p. m." },
    { day: "Domingos y feriados", time: "Cerrado (Horario referencial)" },
  ],

  navigation: [
    { id: "inicio", label: "Inicio", href: "#inicio" },
    {
      id: "tratamientos",
      label: "Tratamientos",
      href: "#tratamientos",
      children: [
        { label: "Todos los tratamientos", href: "#tratamientos", categoryFilter: "Todas" },
        { label: "Área Facial", href: "#tratamientos", categoryFilter: "Facial" },
        { label: "Área Corporal", href: "#tratamientos", categoryFilter: "Corporal" },
        { label: "Tecnología Láser", href: "#tratamientos", categoryFilter: "Láser" },
      ],
    },
    { id: "proceso", label: "Tu atención", href: "#proceso" },
    { id: "promociones", label: "Paquetes", href: "#promociones" },
    { id: "staff", label: "Staff médico", href: "#staff" },
    { id: "faq", label: "FAQ y sede", href: "#faq" },
  ],

  hero: {
    eyebrow: "ATENCIÓN POR MÉDICOS ESPECIALISTAS • ENFOQUE NATURAL",
    title: "Medicina estética responsable para resultados naturales y armónicos",
    subtitle:
      "Evaluación médica previa en cada caso, aparatología con certificación sanitaria y seguimiento personalizado sin exageraciones.",
    primaryCta: "Solicitar evaluación (Demo)",
    secondaryCta: "Consultar por WhatsApp",
    image: "/img/hero-clinica.jpg",
    imageAlt: "Fotografía referencial del espacio clínico Ahri Clinic",
    highlights: [
      { value: "Médicos colegiados", label: "Evaluación previa en cada caso" },
      { value: "Planes a tu medida", label: "Resultados sutiles y progresivos" },
      { value: "Tecnología médica", label: "Equipos con respaldo sanitario" },
    ],
  },

  processSteps: [
    {
      step: "01",
      phase: "Antes",
      title: "Evaluación médica previa",
      description:
        "Un médico especialista analiza tu piel, anatomía y expectativas para confirmar si el procedimiento es seguro e indicado para ti.",
    },
    {
      step: "02",
      phase: "Durante",
      title: "Plan personalizado con aparatología certificada",
      description:
        "Aplicamos protocolos graduales con insumos trazables y equipos médicos calibrados, priorizando tu comodidad y la naturalidad.",
    },
    {
      step: "03",
      phase: "Después",
      title: "Seguimiento post-tratamiento",
      description:
        "Recibes indicaciones claras de fotoprotección y cuidados en casa, además de control médico programado según el procedimiento.",
    },
  ],

  timeSlots: [
    "Mañana (09:00 – 12:30)",
    "Tarde temprana (12:30 – 16:00)",
    "Tarde / Noche (16:00 – 19:30)",
    "Sábado (09:00 – 14:00)",
  ],

  privacyPolicy: {
    title: "Política de Privacidad y Protección de Datos (Demo — Ley N.° 29733)",
    updatedLabel: "Texto modelo referencial — Personalizar con razón social real",
    sections: [
      {
        heading: "1. Carácter demostrativo y envío de correo (Nivel 2)",
        body: "Esta web corresponde a una plantilla promocional interactiva de Nivel 2 en Modo Demostración. Los datos mínimos ingresados en el formulario se transmiten mediante un servicio externo de correo (EmailJS) exclusivamente con fines de demostración y seguimiento informativo, sin almacenar historiales clínicos ni bases de datos médicas.",
      },
      {
        heading: "2. Finalidad prevista en implementación real (Ley N.° 29733)",
        body: "En una implementación clínica real, los datos mínimos solicitados (nombre completo, teléfono, correo, tratamiento de interés, fecha y franja horaria) deberán emplearse exclusivamente para coordinar una evaluación médica informativa, conforme a la Ley N.° 29733 (Ley de Protección de Datos Personales del Perú) y su reglamento.",
      },
      {
        heading: "3. Principio de minimización de datos sensibles",
        body: "Por seguridad y privacidad del paciente, este formulario comercial no recopila historial clínico, diagnósticos, alergias, medicación ni fotografías médicas. Dichos antecedentes se evalúan únicamente en consulta presencial bajo secreto médico.",
      },
      {
        heading: "4. Derechos ARCO",
        body: "En un entorno productivo, el titular deberá habilitar un canal oficial (por ejemplo, su correo corporativo verificado) para atender solicitudes de Acceso, Rectificación, Cancelación y Oposición (ARCO).",
      },
    ],
  },

  complaintsBook: {
    buttonLabel: "Libro de Reclamaciones (Demo)",
    title: "Libro de Reclamaciones Virtual (Modo Demostración)",
    badge: "Ley N.° 29571 — Código de Protección y Defensa del Consumidor",
    sections: [
      {
        heading: "1. Carácter demostrativo (Nivel 2)",
        body: "Esta web corresponde a una plantilla promocional interactiva de Nivel 2 en Modo Demostración. Actualmente no registra, almacena ni tramita reclamos o quejas reales.",
      },
      {
        heading: "2. Implementación real en Perú (Ley N.° 29571)",
        body: "En una clínica operativa en el Perú, este acceso dirige al Libro de Reclamaciones Virtual oficial del establecimiento de salud, con razón social, RUC, dirección física y código de hoja de reclamación conforme al D. S. N.° 011-2011-PCM.",
      },
      {
        heading: "3. Datos referenciales de ejemplo",
        body: "Razón social referencial: Ahri Clinic S.A.C. (Ejemplo) • RUC referencial: 20000000000 • Dirección ficticia: Av. Ejemplo Clínico 123, Of. 402 — Lima.",
      },
    ],
  },
};

/**
 * Construye el enlace configurable de WhatsApp con un mensaje prellenado seguro.
 */
export function buildWhatsAppUrl(customMessage) {
  const number = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(customMessage || SITE_CONFIG.contact.whatsappPrefill);
  return `https://wa.me/${number}?text=${text}`;
}

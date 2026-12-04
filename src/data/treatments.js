/**
 * Catálogo de tratamientos y paquetes referenciales.
 * Personaliza títulos, categorías, objetivos estéticos, duraciones y precios de ejemplo aquí.
 */
export const TREATMENT_CATEGORIES = ["Todas", "Facial", "Corporal", "Láser"];

export const AESTHETIC_OBJECTIVES = [
  "Todos",
  "Rejuvenecimiento",
  "Manchas y Piel",
  "Contorno",
  "Depilación",
];

export const TREATMENTS = [
  {
    id: "bioestimulacion-colageno",
    title: "Bioestimulación de Colágeno",
    category: "Facial",
    objective: "Rejuvenecimiento",
    duration: "45 min (referencial)",
    image: "/img/tratamiento-colageno.jpg",
    summary:
      "Protocolo médico progresivo que favorece la firmeza y calidad dérmica respetando tus facciones naturales.",
    details: {
      whatItIs:
        "Aplicación médica en planos dérmicos específicos para estimular la producción gradual de colágeno propio sin aportar volumen artificial.",
      requiresMedicalEval:
        "Sí. Requiere evaluación médica previa obligatoria para definir dosis, zonas indicadas y descartar contraindicaciones.",
      basicCare:
        "Evitar exposición solar directa, sauna y ejercicio intenso durante las primeras 24 a 48 horas; usar protector solar FPS 50+.",
    },
  },
  {
    id: "peeling-despigmentante",
    title: "Peeling Médico Despigmentante",
    category: "Facial",
    objective: "Manchas y Piel",
    duration: "35 min (referencial)",
    image: "/img/tratamiento-facial.jpg",
    summary:
      "Renovación controlada de capas superficiales para unificar el tono y atenuar hiperpigmentaciones.",
    details: {
      whatItIs:
        "Exfoliación química médica supervisada con activos reguladores de melanina adaptados al fototipo de piel de cada paciente.",
      requiresMedicalEval:
        "Sí. El especialista evalúa el tipo de mancha (melasma, lentigos o secuela postinflamatoria) antes de seleccionar la fórmula.",
      basicCare:
        "Fotoprotección estricta cada 3 horas, hidratación reparadora y suspensión temporal de ácidos domiciliarios según indicación médica.",
    },
  },
  {
    id: "armonizacion-suave",
    title: "Armonización Facial Conservadora",
    category: "Facial",
    objective: "Contorno",
    duration: "50 min (referencial)",
    image: "/img/tratamiento-armonizacion.jpg",
    summary:
      "Equilibrio sutil de proporciones faciales mediante ácido hialurónico médico biocompatible y reabsorbible.",
    details: {
      whatItIs:
        "Planificación anatómica por tercios faciales para hidratar, dar soporte estructural discreto y suavizar surcos sin alterar la expresión.",
      requiresMedicalEval:
        "Sí. Indispensable valoración presencial para analizar simetría, calidad tisular y plan de sesiones.",
      basicCare:
        "No masajear ni presionar la zona tratada salvo indicación médica; dormir boca arriba la primera noche y evitar calor extremo 48 h.",
    },
  },
  {
    id: "radiofrecuencia-corporal",
    title: "Radiofrecuencia Médica Corporal",
    category: "Corporal",
    objective: "Contorno",
    duration: "50 min (referencial)",
    image: "/img/tratamiento-radiofrecuencia.jpg",
    summary:
      "Calentamiento dérmico controlado no invasivo orientado a mejorar firmeza cutánea en abdomen, brazos o muslos.",
    details: {
      whatItIs:
        "Tecnología de energía térmica regulada que actúa sobre fibras de colágeno profundas para acompañar protocolos de tonificación.",
      requiresMedicalEval:
        "Sí. Se verifica estado de la piel, hábitos y ausencia de dispositivos electrónicos implantados o contraindicaciones.",
      basicCare:
        "Mantener adecuada hidratación oral antes y después de la sesión; aplicar crema hidratante neutra en la zona.",
    },
  },
  {
    id: "remodelacion-no-invasiva",
    title: "Modelamiento Corporal Combinado",
    category: "Corporal",
    objective: "Rejuvenecimiento",
    duration: "60 min (referencial)",
    image: "/img/tratamiento-corporal.jpg",
    summary:
      "Sesiones combinadas para mejorar textura cutánea y flacidez leve sin tiempo de incapacidad.",
    details: {
      whatItIs:
        "Combinación médica de ultrasonido focalizado superficial y drenaje asistido para optimizar la elasticidad de la piel.",
      requiresMedicalEval:
        "Sí. Se diseña el número aproximado de sesiones según objetivos realistas y composición corporal.",
      basicCare:
        "Retorno inmediato a actividades cotidianas; se recomienda constancia en hidratación y actividad física moderada.",
    },
  },
  {
    id: "laser-fraccionado-piel",
    title: "Láser Fraccionado de Renovación",
    category: "Láser",
    objective: "Manchas y Piel",
    duration: "40 min (referencial)",
    image: "/img/tratamiento-laser.jpg",
    summary:
      "Tecnología lumínica de precisión para textura irregular, poros dilatados y secuelas superficiales.",
    details: {
      whatItIs:
        "Emisión láser fraccionada que genera microzonas térmicas controladas dejando tejido sano alrededor para acelerar la recuperación.",
      requiresMedicalEval:
        "Sí. Obligatorio evaluar fototipo, exposición solar reciente y preparación previa de la piel.",
      basicCare:
        "Evitar sol directo durante 14 días, usar bálsamo calmante prescrito y protector solar mineral de amplio espectro.",
    },
  },
  {
    id: "laser-rejuvenecimiento-luminoso",
    title: "Fotorejuvenecimiento Láser Suave",
    category: "Láser",
    objective: "Rejuvenecimiento",
    duration: "35 min (referencial)",
    image: "/img/tratamiento-fotorejuvenecimiento.jpg",
    summary:
      "Estimulación lumínica no ablativa orientada a devolver luminosidad y uniformidad sin descamación intensa.",
    details: {
      whatItIs:
        "Pulsos calibrados que actúan sobre rojeces difusas y tono apagado en rostro, cuello o escote.",
      requiresMedicalEval:
        "Sí. Requiere diagnóstico dermatológico-estético previo para ajustar parámetros de energía.",
      basicCare:
        "Aplicar protector solar diario, evitar exfoliantes físicos por 7 días y mantener hidratación suave.",
    },
  },
  {
    id: "depilacion-laser-diodo",
    title: "Depilación Láser Médica",
    category: "Láser",
    objective: "Depilación",
    duration: "25–45 min (referencial)",
    image: "/img/tratamiento-depilacion.jpg",
    summary:
      "Reducción progresiva del vello con cabezal refrigerado para mayor confort y seguridad epidérmica.",
    details: {
      whatItIs:
        "Emisión selectiva sobre el folículo piloso con enfriamiento por contacto para proteger la superficie de la piel en distintas zonas.",
      requiresMedicalEval:
        "Sí. Se evalúa color de piel, grosor del vello y posibles fotosensibilizantes antes de iniciar el ciclo.",
      basicCare:
        "Acudir rasurado (sin cera ni pinza previa), evitar sol 7 días antes y después, e hidratar la piel con gel calmante.",
    },
  },
];

export const PROMOTIONS = [
  {
    id: "pack-luminosidad-facial",
    badge: "Paquete de ejemplo",
    title: "Protocolo Luminosidad & Piel",
    includes: "Evaluación médica + 1 sesión de Peeling suave + Fotoprotección guiada",
    price: "S/ 320",
    priceNote: "Precio referencial / de ejemplo (Sujeto a evaluación médica)",
    treatmentValue: "Peeling Médico Despigmentante",
  },
  {
    id: "pack-depilacion-inicio",
    badge: "Paquete de ejemplo",
    title: "Inicio Depilación Láser (Zona S)",
    includes: "Valoración de fototipo + 3 sesiones referenciales en zona pequeña",
    price: "S/ 450",
    priceNote: "Precio referencial / de ejemplo (No constituye tarifa final)",
    treatmentValue: "Depilación Láser Médica",
  },
  {
    id: "pack-firmeza-natural",
    badge: "Paquete de ejemplo",
    title: "Plan Firmeza Natural",
    includes: "Evaluación facial médica + Sesión de Bioestimulación + Control",
    price: "S/ 890",
    priceNote: "Precio referencial / de ejemplo (Uso exclusivo demostrativo)",
    treatmentValue: "Bioestimulación de Colágeno",
  },
];

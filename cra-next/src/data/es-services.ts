export interface SpanishService {
  slug: string;
  title: string;
  heading: string;
  description: string;
  intro: string;
  considerations: { title: string; text: string }[];
  documents: string[];
  questions: { question: string; answer: string }[];
  related: string[];
}

export const spanishServices: SpanishService[] = [
  {
    slug: "storm-hurricane",
    title: "Tormentas y huracanes",
    heading: "Ayuda con su reclamación por tormenta o huracán en Florida",
    description: "Revisión en español de daños por tormenta y huracán en Florida. Organice fotos, estimados y documentos con Claim Remedy Adjusters.",
    intro: "Después de una tormenta, los daños del techo, las filtraciones y las pérdidas de otras estructuras pueden aparecer en momentos distintos. Revisamos lo que ocurrió, la documentación disponible y su póliza para ayudarle a entender el siguiente paso.",
    considerations: [
      { title: "Documentar cada parte de la propiedad", text: "Un reclamo puede involucrar el techo, los interiores y estructuras exteriores. Relacionar las fotografías con cada zona dañada ayuda a preparar un alcance claro." },
      { title: "Distinguir la entrada del agua", text: "El agua impulsada por el viento y el agua que sube desde el terreno no son lo mismo. La causa, los términos y las exclusiones de cada póliza determinan qué cobertura puede aplicar." },
      { title: "Revisar lo que ya ofreció la aseguradora", text: "Si recibió un estimado o pago, podemos comparar las partidas documentadas con los daños reportados. Una revisión no garantiza un pago adicional." },
    ],
    documents: ["Fecha aproximada de la tormenta y cuándo notó los daños.", "Fotos generales y de detalle tomadas desde un lugar seguro.", "Póliza, número de reclamación y cartas de la aseguradora.", "Recibos de mitigación, reparaciones temporales y estimados disponibles."],
    questions: [
      { question: "¿Pueden revisar una reclamación que ya tiene un pago?", answer: "Sí, podemos revisar el estimado, el pago y los daños documentados para valorar si hay asuntos pendientes. Las opciones dependen de la póliza, los hechos y los plazos aplicables." },
      { question: "¿Una póliza de vivienda cubre toda el agua de una tormenta?", answer: "No necesariamente. La cobertura depende de cómo entró el agua y de la póliza correspondiente. La inundación puede requerir un seguro separado. Envíenos la información disponible para revisar qué pólizas deben considerarse." },
    ],
    related: ["roof-claims", "water-damage", "denied-claims"],
  },
  {
    slug: "water-damage",
    title: "Daños por agua",
    heading: "Ayuda en español para reclamaciones por daños de agua",
    description: "¿Tiene filtraciones o daños por agua? Claim Remedy Adjusters revisa la documentación y la póliza de su propiedad en Florida. Consulta inicial gratis.",
    intro: "Una tubería, una filtración de techo o un desbordamiento pueden dejar daños que no se ven de inmediato. Le ayudamos a ordenar la información sobre el origen del agua, las áreas afectadas y el trabajo realizado para presentar una reclamación documentada.",
    considerations: [
      { title: "Identificar el origen y la fecha", text: "La causa de la pérdida y cuándo se descubrió son importantes. Guarde los informes del plomero o del técnico y una cronología de lo que observó." },
      { title: "Incluir los materiales afectados", text: "Pisos, gabinetes, paredes y techos pueden requerir documentación distinta. Los informes de humedad o secado disponibles pueden ayudar a explicar el alcance." },
      { title: "Separar reparación y reclamación", text: "El costo de corregir el origen del problema y el costo de los daños resultantes pueden recibir un tratamiento diferente según la póliza. Revisamos esas diferencias sin prometer cobertura." },
    ],
    documents: ["Fotos o videos del área dañada y del origen del agua, si es visible y seguro.", "Informe del plomero, empresa de secado u otro profesional.", "Fechas de descubrimiento, reparación y comunicación con la aseguradora.", "Póliza, estimado de la aseguradora y recibos del trabajo realizado."],
    questions: [
      { question: "¿Pueden ayudar si la aseguradora dice que el daño es antiguo?", answer: "Podemos revisar la explicación escrita, las fotos y los informes disponibles. La duración del problema, la causa y el lenguaje de la póliza son importantes; no todos los daños por agua están cubiertos." },
      { question: "¿Debo esperar una evaluación antes de atender una fuga activa?", answer: "La seguridad y evitar que el daño continúe son prioridades. Contacte a un profesional adecuado para el problema y conserve fotos y recibos. No entre en áreas con agua cerca de instalaciones eléctricas." },
    ],
    related: ["mold-claims", "roof-claims", "denied-claims"],
  },
  {
    slug: "fire-smoke",
    title: "Incendio y humo",
    heading: "Apoyo con reclamaciones por incendio y humo en Florida",
    description: "Ayuda en español para documentar daños por incendio y humo, contenido y gastos relacionados. Solicite una revisión con Claim Remedy Adjusters.",
    intro: "Un incendio puede afectar mucho más que el punto donde comenzó. Ayudamos a organizar los daños visibles, el humo, el contenido afectado y los documentos necesarios para revisar la reclamación con su aseguradora.",
    considerations: [
      { title: "Estructura y áreas cercanas", text: "Las fotos generales, los informes disponibles y los estimados ayudan a distinguir daños por calor, humo y agua utilizada durante la respuesta al incendio." },
      { title: "Inventario de pertenencias", text: "Registre los objetos afectados por habitación con una descripción, fotos y comprobantes disponibles. No dé por hecho que todos los objetos tendrán la misma forma de valoración." },
      { title: "Gastos durante la recuperación", text: "Guarde recibos de alojamiento u otros gastos relacionados con la pérdida. La elegibilidad y los límites dependen de la cobertura de su póliza." },
    ],
    documents: ["Informe de bomberos, si está disponible.", "Fotos de las áreas afectadas tomadas solo cuando sea seguro acceder.", "Inventario del contenido y comprobantes de compra disponibles.", "Póliza, comunicaciones de la aseguradora y recibos de gastos relacionados."],
    questions: [
      { question: "¿También revisan daños por humo fuera de la habitación del incendio?", answer: "Sí. Podemos revisar la documentación de las áreas afectadas por humo y los informes de los profesionales que evalúen la propiedad. El alcance y la cobertura deben determinarse para cada reclamación." },
      { question: "¿Debo desechar los objetos dañados antes de llamar?", answer: "Si puede hacerlo con seguridad, documente los objetos antes de retirarlos y consulte las instrucciones de la aseguradora y de los profesionales a cargo. No conserve materiales que representen un peligro solo para mostrarlos." },
    ],
    related: ["water-damage", "commercial-property", "denied-claims"],
  },
  {
    slug: "roof-claims",
    title: "Reclamos de techo",
    heading: "Revisión de reclamaciones por daños en el techo",
    description: "Ayuda con daños de techo y filtraciones en Florida. Revisamos fotos, estimados y comunicaciones de la aseguradora. Atención en español.",
    intro: "Una reclamación de techo necesita una explicación clara de los daños y de su posible relación con la pérdida reportada. Revisamos la información existente y le ayudamos a entender el alcance documentado, las diferencias entre estimados y los próximos pasos.",
    considerations: [
      { title: "Daño observado y causa reportada", text: "Una teja rota o una filtración no demuestra por sí sola que exista cobertura. La condición del techo, el origen del daño y la póliza deben revisarse juntos." },
      { title: "Techo e interiores", text: "Si también hay manchas o daño interior, documente cada habitación y cuándo apareció. Es útil relacionar esas áreas con los informes de la evaluación del techo." },
      { title: "Comparar el alcance de reparación", text: "Podemos revisar las diferencias entre el estimado de la aseguradora y la documentación disponible. No todas las reclamaciones justifican reemplazar el techo completo." },
    ],
    documents: ["Fotos existentes del techo; no suba para obtenerlas si no es seguro.", "Informe o estimado de un profesional de techos.", "Fotos del daño interior y fecha en que lo notó.", "Póliza, estimado de la aseguradora y antecedentes de reparación disponibles."],
    questions: [
      { question: "¿Pueden revisar una oferta para reparar solo parte del techo?", answer: "Sí. Revisamos el alcance ofrecido, la documentación del daño y los términos de la póliza. La revisión no significa que un reemplazo completo esté cubierto o sea necesario." },
      { question: "¿Tengo que subir al techo antes de contactarlos?", answer: "No. Puede comenzar con las fotos, cartas e informes que ya tenga. Su seguridad es primero; la evaluación de zonas elevadas corresponde a profesionales preparados para ese trabajo." },
    ],
    related: ["storm-hurricane", "water-damage", "appraisal"],
  },
  {
    slug: "appraisal",
    title: "Tasación de daños",
    heading: "¿Hay una diferencia sobre el valor de los daños?",
    description: "Conozca el proceso de tasación o appraisal de una reclamación de propiedad. Claim Remedy Adjusters revisa su póliza y los estimados en español.",
    intro: "Cuando existe una diferencia sobre cuánto cuesta reparar una pérdida, algunas pólizas contemplan un proceso de tasación, conocido como appraisal. Primero revisamos la póliza y el estado de su reclamación para entender si ese proceso puede ser relevante.",
    considerations: [
      { title: "Leer la cláusula aplicable", text: "El proceso, los requisitos y los costos pueden variar por póliza. No toda diferencia con la aseguradora se resuelve mediante tasación." },
      { title: "Entender el desacuerdo", text: "Es importante distinguir una diferencia sobre el monto de los daños de una disputa sobre cobertura. La tasación no reemplaza el análisis de cobertura ni el asesoramiento legal cuando sea necesario." },
      { title: "Comparar documentos completos", text: "Los estimados detallados, fotografías e informes permiten identificar las partidas, cantidades o costos sobre los que existe desacuerdo." },
    ],
    documents: ["Póliza completa y endosos disponibles.", "Estimados de ambas partes, con sus partidas y cantidades.", "Cartas de cobertura, pagos y comunicaciones sobre la disputa.", "Fotos e informes que sustenten el alcance de los daños."],
    questions: [
      { question: "¿La tasación garantiza un pago mayor?", answer: "No. Es un proceso para abordar determinados desacuerdos de valoración cuando corresponde según la póliza. El resultado y los costos dependen del caso; deben revisarse antes de decidir cómo proceder." },
      { question: "¿Sirve si la aseguradora negó toda la cobertura?", answer: "Una denegación requiere revisar sus motivos y la póliza. No debe asumirse que la tasación resolverá una disputa de cobertura. Podemos revisar la documentación inicial y explicar cuándo conviene consultar a un abogado." },
    ],
    related: ["denied-claims", "roof-claims", "commercial-property"],
  },
  {
    slug: "mold-claims",
    title: "Daños por moho",
    heading: "Ayuda para revisar una reclamación por daños de moho",
    description: "Revisión en español de documentación de daños por moho relacionados con una pérdida de agua. La cobertura y los límites dependen de su póliza.",
    intro: "Cuando se reporta moho después de una pérdida de agua, es importante entender la causa, la cronología y el alcance documentado por los profesionales adecuados. Le ayudamos a revisar esa información junto con los límites y condiciones de su póliza.",
    considerations: [
      { title: "Relacionar el daño con el origen del agua", text: "Los informes sobre la fuga o filtración y la fecha de descubrimiento ayudan a entender la secuencia de la pérdida. No todo problema de moho está cubierto." },
      { title: "Revisar límites y exclusiones", text: "La póliza puede incluir condiciones, exclusiones o límites específicos para moho. Revisarlos es parte de una evaluación responsable de la reclamación." },
      { title: "Documentación profesional", text: "Los informes de evaluación, secado o remediación disponibles ayudan a describir los trabajos. Un ajustador público no sustituye una evaluación de salud ni una evaluación técnica de moho." },
    ],
    documents: ["Fotos existentes del área afectada y de la pérdida de agua.", "Informes de evaluación, humedad, secado o remediación disponibles.", "Cronología de descubrimiento y trabajos realizados.", "Póliza completa, comunicaciones de la aseguradora y recibos."],
    questions: [
      { question: "¿La presencia de moho significa que el seguro debe pagar?", answer: "No. Es necesario revisar la causa del daño, la póliza, sus límites y exclusiones, además de los hechos documentados. Podemos ayudarle a entender esa revisión sin garantizar cobertura." },
      { question: "¿Claim Remedy realiza pruebas o elimina el moho?", answer: "Nuestro trabajo es el ajuste público de la reclamación. Las evaluaciones técnicas y la remediación corresponden a los profesionales apropiados. Podemos revisar los informes que usted tenga para documentar el reclamo." },
    ],
    related: ["water-damage", "roof-claims", "denied-claims"],
  },
  {
    slug: "denied-claims",
    title: "Reclamos denegados",
    heading: "¿Su reclamación fue denegada o el pago parece incompleto?",
    description: "Claim Remedy Adjusters revisa cartas de denegación, estimados y documentación de reclamos de propiedad en Florida. Solicite una consulta en español.",
    intro: "Antes de decidir qué hacer, conviene entender la razón escrita de la aseguradora y compararla con la póliza y los documentos de su pérdida. Podemos revisar una denegación o un pago que usted considera incompleto y explicarle qué información falta.",
    considerations: [
      { title: "La explicación escrita es el punto de partida", text: "La carta de la aseguradora debe revisarse junto con las secciones de la póliza que cita. Una respuesta verbal puede no contener todos los motivos de la decisión." },
      { title: "Identificar diferencias concretas", text: "Fotos, informes y estimados detallados permiten señalar áreas que no se incluyeron o información que requiere aclaración. No prometemos revertir una decisión." },
      { title: "Revisar el estado y los plazos", text: "La fecha de pérdida y las comunicaciones previas importan para evaluar los siguientes pasos. Si el asunto requiere asesoramiento legal, le indicaremos que consulte a un abogado." },
    ],
    documents: ["Carta de denegación o explicación del pago.", "Póliza y endosos, número de reclamación y fecha de pérdida.", "Estimado de la aseguradora y estimados alternativos disponibles.", "Fotos, informes y registro de comunicaciones relacionadas con el reclamo."],
    questions: [
      { question: "¿Pueden garantizar que se reabra o se pague mi reclamación?", answer: "No. Una revisión puede identificar documentación pendiente o diferencias de alcance, pero las opciones dependen de los hechos, la póliza y los plazos. Ningún resultado está garantizado." },
      { question: "¿Necesito contratar un abogado para solicitar la revisión?", answer: "Puede solicitar una consulta inicial con nuestro equipo para revisar la documentación. Un ajustador público no brinda asesoramiento legal; si su situación requiere ese tipo de ayuda, debe consultar a un abogado." },
    ],
    related: ["appraisal", "water-damage", "storm-hurricane"],
  },
  {
    slug: "commercial-property",
    title: "Propiedades comerciales",
    heading: "Reclamaciones de seguro para propiedades comerciales en Florida",
    description: "Ayuda en español para propietarios de inmuebles comerciales con daños por agua, incendio o tormenta. Revisión de pólizas y documentación.",
    intro: "Una pérdida en un inmueble comercial puede involucrar el edificio, el contenido y la operación del negocio. Ayudamos a organizar la documentación de los daños y a revisar qué aspectos de la pérdida deben analizarse según las pólizas disponibles.",
    considerations: [
      { title: "Definir qué pertenece a cada parte", text: "Propietarios, inquilinos y asociaciones pueden tener responsabilidades y pólizas distintas. Identificar al asegurado y los bienes afectados evita mezclar documentos de reclamaciones diferentes." },
      { title: "Separar edificio y contenido", text: "Los daños estructurales, equipos, mobiliario e inventario necesitan descripciones y comprobantes adecuados. Organizamos las partidas para que el alcance sea más claro." },
      { title: "Documentar la interrupción", text: "Si la póliza incluye cobertura aplicable a una interrupción del negocio, los registros operativos y financieros pueden ser relevantes. No todas las pérdidas de ingresos están cubiertas." },
    ],
    documents: ["Póliza comercial completa y datos del asegurado.", "Fotos, inventarios de bienes afectados e informes técnicos disponibles.", "Estimados de reparación y comunicaciones de la aseguradora.", "Fechas de cierre o interrupción y registros relacionados, si corresponde."],
    questions: [
      { question: "¿Pueden revisar un reclamo de un local alquilado?", answer: "Sí, podemos revisar la información inicial. Será necesario identificar las pólizas y la responsabilidad sobre el edificio, las mejoras y el contenido. No se debe asumir que la póliza de una parte cubre las pérdidas de la otra." },
      { question: "¿El seguro paga los ingresos perdidos durante las reparaciones?", answer: "Depende de si existe cobertura aplicable, del motivo de la interrupción y de las condiciones y límites de la póliza. Revisamos los documentos para entender qué información necesita la reclamación." },
    ],
    related: ["fire-smoke", "water-damage", "appraisal"],
  },
];

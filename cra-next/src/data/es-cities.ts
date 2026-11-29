export interface SpanishCity {
  slug: string;
  city: string;
  county: string;
  intro: string;
  focus: { title: string; text: string; serviceSlug: string }[];
  preparation: string;
  nearby: string[];
}

export const spanishCities: SpanishCity[] = [
  {
    slug: "miami", city: "Miami", county: "Miami-Dade",
    intro: "Si una pérdida en su propiedad de Miami le dejó preguntas sobre el seguro, puede comenzar con una conversación en español. Revisamos la póliza, los daños reportados y las comunicaciones de la aseguradora para entender el estado de su reclamación.",
    focus: [
      { title: "Filtraciones y daños interiores", text: "Prepare fotos por habitación y cualquier informe sobre el origen del agua. Si vive en un condominio, indique qué áreas son privadas y qué documentos tiene de la asociación.", serviceSlug: "water-damage" },
      { title: "Techo y daños por tormenta", text: "Podemos revisar fotos e informes existentes del techo junto con el daño interior. No necesita subir al techo para solicitar una consulta.", serviceSlug: "storm-hurricane" },
      { title: "Un pago o una denegación que no entiende", text: "La carta y el estimado de la aseguradora nos ayudan a identificar qué daños fueron considerados y qué información podría faltar.", serviceSlug: "denied-claims" },
    ],
    preparation: "Indique si la propiedad está dentro de Miami o en otro municipio de Miami-Dade, su código postal y si se trata de una casa, condominio o inmueble comercial. Esto nos ayuda a revisar el caso y coordinar el siguiente paso.",
    nearby: ["miami-lakes", "hialeah"],
  },
  {
    slug: "miami-lakes", city: "Miami Lakes", county: "Miami-Dade",
    intro: "Nuestra oficina está en 7900 Oak Ln, Suite 400, Miami Lakes, FL 33016. Atendemos consultas en español sobre reclamaciones de daños a la propiedad. Contáctenos primero para hablar de su caso y coordinar cualquier visita.",
    focus: [
      { title: "Daños de techo con filtración", text: "Si el techo y el interior resultaron afectados, reúna las fotografías de ambas áreas y los estimados disponibles. Revisaremos cómo se documentó el alcance de la pérdida.", serviceSlug: "roof-claims" },
      { title: "Fugas y daños por agua", text: "Una cronología sencilla del descubrimiento, la reparación y el secado ayuda a entender el reclamo. Conserve informes de los profesionales y recibos.", serviceSlug: "water-damage" },
      { title: "Propiedades de negocio", text: "Si la pérdida afecta un local u oficina, identifique quién asegura el edificio y quién asegura el contenido. Podemos revisar los documentos iniciales en español.", serviceSlug: "commercial-property" },
    ],
    preparation: "Puede empezar por teléfono o con el formulario. Tenga a mano su número de reclamación, si ya existe, y la carta más reciente de la aseguradora. Confirme una cita antes de trasladarse a nuestra oficina de Miami Lakes.",
    nearby: ["hialeah", "miami"],
  },
  {
    slug: "hialeah", city: "Hialeah", county: "Miami-Dade",
    intro: "Ofrecemos atención en español para propietarios de Hialeah que necesitan entender una reclamación de seguro. Desde nuestra oficina de Miami Lakes, revisamos su información y coordinamos los próximos pasos según la ubicación y el estado del caso.",
    focus: [
      { title: "Daños por agua en la vivienda", text: "Identifique cuándo vio la fuga o la mancha por primera vez y qué trabajos se realizaron. Esa información es útil para revisar los daños reportados a la aseguradora.", serviceSlug: "water-damage" },
      { title: "Incendio, humo y contenido", text: "Las fotos por habitación, un inventario de pertenencias y los informes disponibles permiten separar los daños del edificio y del contenido.", serviceSlug: "fire-smoke" },
      { title: "Diferencias con el estimado", text: "Si el pago no parece incluir todo el daño documentado, envíe el estimado completo y las partidas que le preocupan para una revisión inicial.", serviceSlug: "denied-claims" },
    ],
    preparation: "Incluya la dirección de la propiedad en Hialeah y diga si es propietario, representante autorizado o responsable de un negocio. Si hay otra persona o asociación involucrada en la póliza, tenga sus documentos disponibles para aclarar el alcance.",
    nearby: ["miami-lakes", "miami"],
  },
  {
    slug: "west-palm-beach", city: "West Palm Beach", county: "Palm Beach",
    intro: "Ayudamos a propietarios de West Palm Beach a revisar sus reclamaciones con atención en español. La consulta inicial permite entender los daños, qué ha respondido la aseguradora y qué documentos faltan antes de coordinar una evaluación.",
    focus: [
      { title: "Lluvia que entra por el techo", text: "Describa por dónde parece entrar el agua y cuándo comenzó. La causa de la filtración y los términos de la póliza deben evaluarse antes de afirmar que existe cobertura.", serviceSlug: "roof-claims" },
      { title: "Agua dentro de la propiedad", text: "Si el agua subió desde el terreno, indíquelo al solicitar la consulta y mencione cualquier póliza de inundación. No se debe confundir esa situación con una fuga o filtración de lluvia.", serviceSlug: "water-damage" },
      { title: "Daños de un inmueble comercial", text: "Prepare fotos, datos del asegurado y estimados de los trabajos. Si el negocio interrumpió operaciones, guarde también los registros relacionados.", serviceSlug: "commercial-property" },
    ],
    preparation: "Indique el municipio y código postal exactos: West Palm Beach y otras localidades del condado de Palm Beach son zonas distintas. Confirmaremos la coordinación de su caso antes de concertar una visita; esta página no representa una oficina local.",
    nearby: ["miami", "melbourne"],
  },
  {
    slug: "melbourne", city: "Melbourne", county: "Brevard",
    intro: "Si su propiedad en Melbourne tiene daños y necesita ayuda para entender el reclamo, puede solicitar una revisión en español. Primero revisamos la información del caso y confirmamos cómo coordinar la atención en su ubicación.",
    focus: [
      { title: "Techo e interiores después de una tormenta", text: "Reúna fotos de las áreas dañadas e informes de reparación. Describa qué observó y cuándo, sin asumir que todos los daños tienen la misma causa.", serviceSlug: "storm-hurricane" },
      { title: "Filtraciones y posible inundación", text: "Informe si el agua entró desde arriba, una tubería o el terreno. La cobertura puede depender de pólizas diferentes; indique cuáles tiene disponibles.", serviceSlug: "water-damage" },
      { title: "Revisar una respuesta de la aseguradora", text: "Una carta de denegación o un estimado completo permite valorar los motivos de la decisión y las diferencias de documentación.", serviceSlug: "denied-claims" },
    ],
    preparation: "Al contactarnos, confirme si la propiedad está en Melbourne o en otra localidad de Brevard y comparta su código postal. Nuestra oficina está en Miami Lakes; confirmaremos disponibilidad y coordinación para su caso antes de una visita.",
    nearby: ["west-palm-beach", "miami"],
  },
  {
    slug: "pensacola", city: "Pensacola", county: "Escambia",
    intro: "Atendemos consultas en español sobre daños a la propiedad en Pensacola. Una revisión inicial de la póliza, las fotografías y la respuesta de la aseguradora nos permite entender el caso y confirmar la coordinación del servicio.",
    focus: [
      { title: "Daños en techo y estructuras exteriores", text: "Organice por separado las fotos del techo, cercas, cobertizos y otras áreas afectadas. La cobertura de cada estructura debe revisarse en la póliza.", serviceSlug: "storm-hurricane" },
      { title: "Agua en la vivienda", text: "Explique si hubo entrada por el techo, una fuga o agua desde el terreno. Ese detalle importa para identificar las pólizas y documentos que debemos revisar.", serviceSlug: "water-damage" },
      { title: "Un alcance de reparación incompleto", text: "Si ya recibió un estimado, marque las áreas que considera omitidas y reúna fotos o informes que expliquen la diferencia.", serviceSlug: "denied-claims" },
    ],
    preparation: "Incluya la dirección y aclare si la propiedad está en Pensacola, Gulf Breeze, Pace o Milton. Al coordinar una llamada, confirme la hora: Pensacola usa horario Central y nuestra oficina de Miami Lakes usa horario del Este. Confirmaremos disponibilidad para su ubicación; no tenemos una oficina anunciada en Pensacola.",
    nearby: ["miami-lakes", "melbourne"],
  },
];

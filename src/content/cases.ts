// Casos de estudio.
// Criterio (11/12/2026): narrativa de producto con la evidencia disponible. Sin métricas, sin capturas reales
// y sin datos que identifiquen productos confidenciales. Los visuales son esquemas genéricos.

export type Visual =
  | 'wallet-states'
  | 'wallet-disclosure'
  | 'wallet-audit'
  | 'wallet-handoff'
  | 'agora-map'
  | 'agora-system'
  | 'tutator-loop'
  | 'tutator-report';

export type Chapter = {
  id: string;
  label: string; // título corto del índice
  title: string;
  body: string[];
  points?: { title: string; text: string }[];
  visual?: Visual;
  decision?: { context: string; options: string[]; chosen: string };
};

export type CaseStudy = {
  slug: string;
  name: string;
  company: string;
  industry: string;
  product: string;
  role: string;
  scope: string;
  problem: string;
  summary: string;
  tone: 'night' | 'paper' | 'clay';
  note: string;
  chapters: Chapter[];
};

export const cases: CaseStudy[] = [
  {
    slug: 'billetera-claridad-transacciones',
    name: 'Claridad en cada transacción',
    company: 'Fintech · proyecto confidencial',
    industry: 'Fintech',
    product: 'Billetera digital fintech, en producción',
    role: 'Senior UX/UI Designer · Product design end-to-end',
    scope: 'Auditoría UX · Arquitectura de información · UI · Handoff',
    problem:
      'Las personas no entendían en qué estado estaba su dinero. La información existía, pero no respondía qué pasó ni qué tenían que hacer.',
    summary:
      'Cómo rediseñé la información de transacciones y estados de una billetera que ya estaba en uso, sin frenar la operación.',
    tone: 'night',
    note:
      'Proyecto bajo confidencialidad. Omití el nombre del producto, las capturas y cualquier dato interno. Las ilustraciones son esquemas genéricos que explican las decisiones, no el producto.',
    chapters: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Un producto en producción, no una hoja en blanco.',
        body: [
          'Una billetera digital que ya tenía usuarios activos. Sus flujos se habían construido por capas, a medida que aparecían urgencias, y cada capa sumaba su propia forma de informar lo que pasaba con el dinero.',
          'El encargo no era diseñar una billetera nueva. Era ordenar cómo se comunican las transacciones y sus estados en un producto que no podía detenerse mientras se rediseñaba.',
        ],
      },
      {
        id: 'contexto',
        label: 'Contexto',
        title: 'En fintech, la ambigüedad se paga con confianza.',
        body: [
          'Cuando alguien no sabe si una transferencia salió, repite la operación, escribe a soporte o deja de usar la app. Un estado poco claro no es un detalle visual: es un costo para la persona y para la operación.',
          'Las consultas sobre movimientos eran la señal de que el problema no estaba en una pantalla puntual, sino en cómo el producto hablaba de lo que hacía.',
        ],
      },
      {
        id: 'problema',
        label: 'Problema',
        title: 'Tres síntomas de un mismo problema.',
        body: ['Antes de proponer soluciones, separé los síntomas de la causa. Los tres apuntaban al mismo lugar: no había un modelo común de estados.'],
        points: [
          { title: 'Estados ambiguos', text: 'Nombres parecidos para situaciones distintas, y distintos para la misma, sin un criterio compartido.' },
          { title: 'Sin jerarquía', text: 'Los datos críticos y los técnicos tenían el mismo peso visual. Todo competía por la atención.' },
          { title: 'Sin siguiente paso', text: 'La persona veía un estado, pero no sabía qué esperar ni qué hacer después.' },
        ],
      },
      {
        id: 'rol',
        label: 'Mi rol',
        title: 'Del diagnóstico a producción.',
        body: [
          'Lideré el proceso de diseño de punta a punta: la auditoría UX, la arquitectura de información, la estrategia de divulgación progresiva, el diseño de interfaz y el handoff con desarrollo.',
          'Trabajé codo a codo con el equipo de desarrollo para que cada decisión fuera viable con lo que ya existía.',
        ],
      },
      {
        id: 'proceso',
        label: 'Proceso',
        title: 'Primero entender, después diseñar.',
        body: ['Diseñé la auditoría como un recorrido de lo que existe a lo que conviene resolver primero. Cada paso reducía el problema antes de dibujar una sola pantalla.'],
        visual: 'wallet-audit',
        points: [
          { title: '01 · Inventario', text: 'Relevé todas las pantallas y todos los estados de transacción, tal como estaban.' },
          { title: '02 · Heurísticas', text: 'Usé la visibilidad del estado del sistema como criterio central de la evaluación.' },
          { title: '03 · Evidencia', text: 'Crucé lo observado con las consultas y el feedback de quienes usaban el producto.' },
          { title: '04 · Priorización', text: 'Ordené los hallazgos por impacto en la persona frente al esfuerzo de desarrollo.' },
        ],
      },
      {
        id: 'arquitectura',
        label: 'Arquitectura',
        title: 'Un lenguaje común para los estados.',
        body: [
          'La decisión central no fue visual, fue de arquitectura de información: separar los estados técnicos del sistema de los estados que ve la persona, y traducir unos a otros con reglas explícitas.',
        ],
        visual: 'wallet-states',
        points: [
          { title: 'Un estado, un significado', text: 'Sin sinónimos entre pantallas.' },
          { title: 'Un solo vocabulario', text: 'El mismo en toda la app.' },
          { title: 'Qué pasó y qué sigue', text: 'Cada estado responde las dos preguntas.' },
        ],
        decision: {
          context: '¿Qué estados tiene que ver la persona?',
          options: ['Mostrar los estados tal como los genera el sistema', 'Un modelo reducido para la persona, mapeado desde los estados técnicos'],
          chosen:
            'Elegí el modelo reducido. El detalle técnico sigue disponible para quien lo necesite, pero deja de competir con lo que la persona tiene que entender para decidir.',
        },
      },
      {
        id: 'divulgacion',
        label: 'Divulgación',
        title: 'Claridad primero, detalle a demanda.',
        body: ['Ordené la información de cada movimiento en tres niveles. Quien necesita saber más, llega. Quien no, no se abruma.'],
        visual: 'wallet-disclosure',
        points: [
          { title: 'Nivel 1 · Lista', text: 'Monto, contraparte y estado, de un vistazo.' },
          { title: 'Nivel 2 · Detalle', text: 'La línea de tiempo del estado, la fecha y el medio de pago.' },
          { title: 'Nivel 3 · Avanzado', text: 'Los datos de la operación y la ayuda contextual.' },
        ],
        decision: {
          context: '¿Dónde va la información técnica?',
          options: ['Todo en el detalle, al mismo nivel', 'Tres niveles: lo esencial arriba, lo técnico a un paso'],
          chosen:
            'Elegí los tres niveles. La mayoría de las personas resuelve su duda en la lista; quien necesita un dato para un reclamo lo encuentra sin que ensucie la vista de todos.',
        },
      },
      {
        id: 'ui',
        label: 'UI y sistema',
        title: 'Componentes que sostienen el modelo.',
        body: [
          'Llevé el modelo de estados a componentes reutilizables de la biblioteca del producto, con tokens alineados al sistema existente. Así, el mismo estado se ve y se nombra igual en cada pantalla, y el criterio no depende de quién diseñe el próximo flujo.',
        ],
        visual: 'wallet-handoff',
      },
      {
        id: 'handoff',
        label: 'Handoff',
        title: 'El diseño termina cuando funciona en producción.',
        body: [
          'Entregué cada componente con todos sus estados, también carga, vacío y error, y con los casos borde documentados. Las revisiones con desarrollo fueron conjuntas, usando la lógica de componentes y el box model como idioma común.',
        ],
        decision: {
          context: '¿Cómo se implementa un rediseño en un producto que no puede frenar?',
          options: ['Un rediseño completo, en una sola entrega', 'Cambios por fases, sin romper lo existente'],
          chosen:
            'Elegí las fases. Cada entrega mejora algo concreto y el producto sigue operando. El riesgo se reparte, y el equipo puede aprender de cada paso antes del siguiente.',
        },
      },
      {
        id: 'escala',
        label: 'Escala',
        title: 'El mismo criterio, en productos más difíciles.',
        body: [
          'El mismo criterio sirvió para operaciones financieras más complejas, donde los tiempos de confirmación, los costos y las acciones que no se pueden deshacer vuelven los estados todavía menos intuitivos. La claridad del estado y un lenguaje no técnico escalan entre productos financieros.',
        ],
      },
      {
        id: 'aprendizajes',
        label: 'Aprendizajes',
        title: 'La claridad es una decisión de arquitectura, no de maquillaje.',
        body: ['Lo que este proyecto confirma sobre cómo diseño productos:'],
        points: [
          { title: 'Claridad', text: 'Estados, montos y confirmaciones que se entienden sin explicación.' },
          { title: 'Rigor', text: 'Auditoría, evidencia y priorización antes de proponer.' },
          { title: 'Criterio técnico', text: 'Diseño que conversa con el sistema que lo sostiene.' },
          { title: 'Colaboración', text: 'El handoff como un proceso compartido, no como una entrega.' },
        ],
      },
    ],
  },
  {
    slug: 'agora-plataforma-emprendimiento-social',
    name: 'Interfaces complejas para emprender con impacto',
    company: 'Agora Partnerships',
    industry: 'Impacto social',
    product: 'Plataformas para emprendimientos sociales',
    role: 'Senior UX/UI Designer',
    scope: 'Product design · Design system · Prototipado · Handoff',
    problem:
      'Plataformas con procesos complejos, donde cada interfaz tenía que servir a quien emprende y, a la vez, a los objetivos de la organización.',
    summary:
      'Cómo diseñé y optimicé interfaces complejas, documenté un design system en Figma y mejoré flujos a partir de métricas y feedback.',
    tone: 'clay',
    note: 'Por confidencialidad, el caso no muestra capturas de las plataformas. Los esquemas explican el enfoque de trabajo.',
    chapters: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Productos para quienes emprenden con impacto.',
        body: [
          'Agora Partnerships acompaña a emprendimientos de impacto social. Como Senior UX/UI Designer diseñé y optimicé interfaces para sus plataformas digitales.',
          'Son productos donde conviven objetivos de negocio, necesidades de las personas usuarias y un equipo que tiene que construir rápido y sin perder consistencia.',
        ],
      },
      {
        id: 'desafio',
        label: 'Desafío',
        title: 'Lo complejo no se esconde, se ordena.',
        body: [
          'Una plataforma de este tipo no se resuelve con pantallas lindas. El desafío era que procesos largos y con muchos datos se pudieran recorrer sin perderse, y que cada mejora no rompiera lo que ya funcionaba.',
        ],
        visual: 'agora-map',
      },
      {
        id: 'alineacion',
        label: 'Alineación',
        title: 'Negocio y personas, en la misma mesa.',
        body: [
          'Participé en sesiones colaborativas para alinear los objetivos de negocio con las necesidades de las personas usuarias. Ahí es donde se decide qué se diseña: antes de abrir Figma.',
        ],
      },
      {
        id: 'design-system',
        label: 'Design system',
        title: 'Un sistema documentado para escalar.',
        body: [
          'Desarrollé y documenté el design system y los componentes reutilizables en Figma. La documentación es la que permite que otras personas diseñen y construyan con el mismo criterio, sin depender de una sola diseñadora.',
        ],
        visual: 'agora-system',
      },
      {
        id: 'iteracion',
        label: 'Iteración',
        title: 'Flujos que mejoran con evidencia.',
        body: [
          'Mejoré flujos de usuario a partir de métricas y feedback. La iteración no fue un rediseño por gusto: cada cambio respondía a una señal concreta de dónde se trababan las personas.',
        ],
      },
      {
        id: 'handoff',
        label: 'Handoff',
        title: 'Prototipos que responden preguntas.',
        body: [
          'Entregué prototipos de alta fidelidad y documentación de handoff detallada, para que desarrollo pudiera construir sin adivinar comportamientos ni estados.',
        ],
      },
      {
        id: 'aportes',
        label: 'Aportes',
        title: 'Lo que sumé al producto.',
        body: [],
        points: [
          { title: 'Orden', text: 'Interfaces complejas que se pueden recorrer y mantener.' },
          { title: 'Sistema', text: 'Componentes y documentación que escalan con el equipo.' },
          { title: 'Criterio compartido', text: 'Decisiones alineadas entre negocio, usuarios y desarrollo.' },
        ],
      },
    ],
  },
  {
    slug: 'tutator-plataformas-educativas',
    name: 'Del test de usabilidad al informe accionable',
    company: 'Tutator',
    industry: 'EdTech',
    product: 'Plataformas institucionales y educativas',
    role: 'UX/UI Designer',
    scope: 'UI · Prototipado · Testing · Informes UX · QA',
    problem:
      'Plataformas educativas e institucionales que tenían que funcionar para personas muy distintas y verse en producción igual que en el diseño.',
    summary:
      'Cómo diseñé interfaces funcionales, validé con tests de usabilidad y convertí los hallazgos en informes que el equipo pudiera accionar.',
    tone: 'paper',
    note: 'Por confidencialidad, el caso no muestra capturas de las plataformas. Los esquemas explican el método.',
    chapters: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Plataformas para aprender y gestionar.',
        body: [
          'En Tutator diseñé interfaces funcionales para plataformas institucionales y educativas, dentro de proyectos internacionales que trabajaban con metodologías ágiles.',
        ],
      },
      {
        id: 'testing',
        label: 'Testing',
        title: 'Probar antes de construir.',
        body: [
          'Creé prototipos en Figma y realicé tests de usabilidad. Probar con un prototipo es la forma más barata de equivocarse: el error aparece antes de que cueste horas de desarrollo.',
        ],
        visual: 'tutator-loop',
      },
      {
        id: 'informes',
        label: 'Informes',
        title: 'Hallazgos que se pueden accionar.',
        body: [
          'Elaboré informes UX con hallazgos y recomendaciones de mejora. Un informe sirve si el equipo puede decidir con él: qué pasa, qué tan grave es y qué conviene hacer.',
        ],
        visual: 'tutator-report',
      },
      {
        id: 'produccion',
        label: 'Producción',
        title: 'Consistencia en producción.',
        body: [
          'Trabajé con desarrollo y QA para asegurar la consistencia visual y la fidelidad en producción. El diseño no termina en el archivo: termina cuando lo que se construyó se comporta como se diseñó.',
        ],
      },
      {
        id: 'aportes',
        label: 'Aportes',
        title: 'Lo que me llevo.',
        body: [],
        points: [
          { title: 'Validar temprano', text: 'El prototipo como herramienta para decidir, no para mostrar.' },
          { title: 'Hallazgos accionables', text: 'Informes pensados para que el equipo actúe.' },
          { title: 'Calidad compartida', text: 'Diseño, desarrollo y QA mirando el mismo resultado.' },
        ],
      },
    ],
  },
];

export const getCase = (slug: string) => cases.find(c => c.slug === slug);

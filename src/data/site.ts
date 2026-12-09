import type { ImageMetadata } from 'astro';
import rimworld from '../assets/casa/rimworld.jpg';
import warband from '../assets/casa/mount-blade-warband.jpg';
import ck2 from '../assets/casa/crusader-kings-ii.jpg';
import ck3 from '../assets/casa/crusader-kings-iii.jpg';
import zomboid from '../assets/casa/project-zomboid.jpg';
import fallout4 from '../assets/casa/fallout-4.jpg';
import falloutNv from '../assets/casa/fallout-new-vegas.jpg';
import django from '../assets/casa/django-sin-cadenas.jpg';
import batman from '../assets/casa/the-batman.jpg';
import superman from '../assets/casa/superman-2025.jpg';
import anillos from '../assets/casa/el-senor-de-los-anillos.jpg';
import narnia from '../assets/casa/las-cronicas-de-narnia.jpg';
import andor from '../assets/casa/andor.png';
import vinland from '../assets/casa/vinland-saga.png';
import spd from '../assets/casa/power-rangers-spd.png';
import brooklyn from '../assets/casa/brooklyn-nine-nine.png';
import enjambre from '../assets/casa/enjambre.jpg';
import bunkers from '../assets/casa/los-bunkers.jpg';
import rio from '../assets/casa/rio.jpg';
import enanitos from '../assets/casa/enanitos-verdes.jpg';
import jamiroquai from '../assets/casa/jamiroquai.jpg';
import logoMaqinpro from '../assets/marcas/maqinpro.png';
import logoCorall from '../assets/marcas/corall.png';
import logoComphill from '../assets/marcas/comphill.png';

export type Person = { name: string; url?: string };
export type People = { companeros: Person[]; supervisores: Person[]; gerentes: Person[] };
/** De dónde viene el proyecto: una empresa o un curso. */
export type Origen = { tipo: 'empresa' | 'curso' | 'propio'; nombre: string };
/** Colores y logo de la app. `textoAcento` es el tono del texto de acento sobre `fondo`. */
export type Marca = { fondo: string; acento: string; textoAcento: string; logo: ImageMetadata };
export type Hito = { cifra: string; texto: string };
export type Proyecto = {
  name: string; sprite: string; rol: string; origen: Origen; destacado?: true;
  cliente?: string; resumen: string; did: string; challenge?: string;
  /** Un ítem por módulo o decisión de arquitectura: el edificio tiene un piso por ítem. */
  construi: string[]; hitos?: Hito[]; marca?: Marca;
  people: People; desde: string; hasta?: string; stack: string[];
  /** Enlace al final de la fila abierta. */
  enlace?: { texto: string; href: string };
};
/** Un área de trabajo de Bryan: el monigote no lleva nombre propio, solo su área. `cert`: formación verificable del área. */
export type Oficio = { sprite: string; area: string; tags: string[]; cert?: string };
export type Credit = { title: string; cover?: ImageMetadata; source: string; sourceUrl: string };

const p = (name: string, url?: string): Person => (url ? { name, url } : { name });
const gerentes = [p('Diego Cieza'), p('Alonso Gil')];

const corallDR: Origen = { tipo: 'empresa', nombre: 'CorAll D&R' };
const base = ['React', 'Ant Design', 'Bun', 'Elysia', 'PostgreSQL'];

/** Diseños y planes de este sitio: el enlace de «Este sitio» en los dos idiomas. */
export const procesoHref = 'https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers';

/** Primero los dos destacados; después, el resto en el orden de la sección. */
export const proyectos: Proyecto[] = [
  {
    name: 'MaqinPro',
    sprite: 'capataz',
    rol: 'DESARROLLADOR ÚNICO',
    origen: corallDR,
    destacado: true,
    cliente: 'Maqinpro',
    desde: '2026-08',
    resumen: 'ERP y portal de clientes para Maqinpro, empresa de maquinaria industrial y profesional: del ingreso de un equipo al taller hasta su garantía, con ventas, facturación electrónica e inventario.',
    did: 'Plataforma de gestión para Maqinpro, empresa de maquinaria industrial y profesional: un panel interno para su taller y un portal donde sus clientes siguen sus equipos, aprueban cotizaciones y consultan documentos. Es el proyecto con más personas involucradas, con el apoyo de Luis Hume en el portal del cliente.',
    challenge: 'entender a fondo cómo trabaja el taller y encontrar el equilibrio entre lo que les resulta cómodo y lo que es más eficiente. En el portal, por ejemplo, el cliente entra desde el celular escaneando el QR de su ticket, muchas veces de pie y con una mano. En vez de mostrarle cada etapa interna del taller, que solo lo confundía, las agrupamos en «En proceso en el taller» y siempre le decimos qué sigue.',
    construi: [
      'Servicio técnico: recepción, orden, reparación, cotización por bloques y garantías.',
      'Ventas: oportunidades, cotizaciones, clientes y panel comercial.',
      'Facturación electrónica con SUNAT y detracción.',
      'Compras e inventario.',
      'Portal de clientes: entran con el QR de su ticket, aprueban cotizaciones y ven sus documentos.',
      'Arquitectura: sesión con token corto y renovación rotativa, el portal como app aparte y pruebas SQL de la lógica de negocio.',
    ],
    hitos: [
      { cifra: '636', texto: 'PR integrados' },
      { cifra: '42', texto: 'releases a producción' },
      { cifra: '2 349', texto: 'pruebas automáticas' },
      { cifra: '51', texto: 'requisitos del TDR cubiertos' },
    ],
    marca: { fondo: '#1a1a1a', acento: '#fcba34', textoAcento: '#fcba34', logo: logoMaqinpro },
    people: {
      companeros: [p('Luis Hume'), p('Adrian Cisneros', 'https://acisneros-portfolio.vercel.app/es'), p('Alfredo Guzman'), p('Angelmauricio Oncoy')],
      supervisores: [p('Luis Mostacero')],
      gerentes,
    },
    stack: [...base, 'Drizzle', 'Redis', 'Playwright'],
  },
  {
    name: 'Corall-ERP',
    sprite: 'archivista',
    rol: 'DESARROLLADOR · LEVANTAMIENTO DE PROCESOS',
    origen: corallDR,
    destacado: true,
    cliente: 'CorAll (uso interno)',
    desde: '2026-04',
    resumen: 'El sistema con el que CorAll gestiona su propio trabajo. Antes de programar, conversé con cada área para levantar sus procesos y convertirlos en módulos.',
    did: 'El sistema con el que CorAll gestiona su propio trabajo, de marketing y finanzas a proyectos e inventario. Antes de programar, conversé con las personas de cada área para levantar sus procesos y convertirlos en módulos. Empecé bajo la supervisión de Cristian Ventura y continué con Luis Mostacero.',
    challenge: 'el área contable, con poca experiencia previa en el equipo: las detracciones, el marco legal aplicable y qué pagos y gastos corresponden a una PYME. Hubo que aprender esas reglas antes de modelarlas. Lo resolvimos investigando en equipo y consultando con nuestro supervisor, Cristian Ventura, y con quien entonces llevaba la contabilidad de CorAll.',
    construi: [
      'Arquitectura de la intranet: reorganicé los módulos por dominio (administración, operaciones, ventas, experiencia y ajustes).',
      'RR. HH.: el expediente del empleado (datos, contratos, historial, estudios, activos y onboarding) y el módulo de reclutamiento.',
      'Planillas: motor de nómina con comisiones, bonos y horas extra; boleta con conceptos SUNAT, renta de 5.ª categoría, desglose de AFP y exportación PLAME.',
      'Contabilidad: gastos y caja chica en un solo flujo.',
    ],
    marca: { fondo: '#b11820', acento: '#534437', textoAcento: '#ffd0d1', logo: logoCorall },
    people: {
      companeros: [p('Hugo Marquez'), p('Luis Hume'), p('Adrian Cisneros', 'https://acisneros-portfolio.vercel.app/es'), p('Alfredo Guzman'), p('Angelmauricio Oncoy')],
      supervisores: [p('Cristian Ventura'), p('Luis Mostacero')],
      gerentes,
    },
    stack: [...base, 'Drizzle'],
  },
  {
    name: 'Este sitio',
    sprite: 'maestro',
    rol: 'DISEÑO Y DESARROLLO',
    origen: { tipo: 'propio', nombre: 'Proyecto personal' },
    desde: '2026-11',
    resumen: 'Este portafolio: el diseño, el plan y los tests de cada parte están en su repositorio.',
    did: 'Diseñé y construí el sitio junto a Claude, con el mismo proceso en cada parte: entender qué se necesita, comparar bocetos y aprobar un diseño escrito, un plan por tareas chicas con sus tests escritos antes del código, y code review por tarea y del cambio completo. La IA escribe código rápido; preguntar, entender, decidir y revisar es mi trabajo.',
    construi: [
      'Un diseño escrito y aprobado antes de cada parte, con bocetos para comparar.',
      'Tests escritos antes del código, que corren en cada deploy con GitHub Actions.',
      'Un mundo pixel art dibujado con código, animado solo con CSS y quieto con movimiento reducido.',
      'Lighthouse 100 en móvil en rendimiento, accesibilidad, buenas prácticas y SEO.',
      'Español e inglés con el mismo contenido.',
    ],
    enlace: { texto: 'ver el diseño y el plan de cada parte en GitHub →', href: procesoHref },
    people: { companeros: [], supervisores: [], gerentes: [] },
    stack: ['Astro', 'TypeScript', 'Cloudflare Pages', 'GitHub Actions', 'Vitest', 'Lighthouse'],
  },
  {
    name: 'Comphill',
    sprite: 'electricista',
    rol: 'CIERRE DE PROYECTO',
    origen: corallDR,
    cliente: 'Mercado Mayorista Pesquero COMPHILL',
    desde: '2026-09',
    hasta: '2026-10',
    resumen: 'Sistema de operaciones del Mercado Mayorista Pesquero COMPHILL. Con Luis Mostacero terminamos los módulos pendientes de un sistema que había construido en su mayoría Cristian Ventura.',
    did: 'Sistema integrado de operaciones para el Mercado Mayorista Pesquero COMPHILL: transporte y pesaje, puestos, almacenes, cobros y calidad sanitaria en una sola plataforma. El grueso lo construyó Cristian Ventura; a Luis Mostacero y a mí se nos encargó darle cierre, completando los módulos pendientes: el panel operativo con datos reales, la separación de la información financiera según el rol de cada usuario, el control de acceso en garita con lectores de DNI y QR, y la adaptación del sistema a celulares y tabletas.',
    challenge: 'cerrar un sistema construido en su mayor parte por otra persona: entender cómo venía trabajando, adaptarnos a sus convenciones y completar lo pendiente sin romper lo que ya funcionaba.',
    construi: [
      'Panel operativo con datos reales y reportes de transporte, calidad, almacenes y puestos.',
      'Auditoría de cambios migrada a triggers de la base de datos.',
      'Pruebas end-to-end de todos los módulos, con los errores que aparecieron en el camino.',
      'Celular y tableta: escaneo de QR con la cámara y un QR por equipo.',
      'Garita y balanza; los montos de cobros, ocultos para los roles operativos.',
    ],
    marca: { fondo: '#251f5b', acento: '#44ab52', textoAcento: '#44ab52', logo: logoComphill },
    people: { companeros: [p('Luis Mostacero')], supervisores: [], gerentes },
    stack: base,
  },
  {
    name: 'Totem Multimedia',
    sprite: 'maestro',
    rol: 'DESARROLLADOR',
    origen: corallDR,
    desde: '2026-02',
    hasta: '2026-04',
    resumen: 'Mi primer proyecto en CorAll: construí funcionalidades y presenté cada avance al cliente.',
    did: 'Mi rol fue de desarrollador: construir las funcionalidades asignadas y presentar cada avance al cliente, explicando qué cambiaba y por qué. Fue mi primer producto real, con revisión constante y entregas para usuarios finales.',
    challenge: 'adaptarme a una forma de trabajar muy distinta a la de la universidad: frameworks y tecnologías nuevas, herramientas como Tailscale e Infisical y la IA bien usada como herramienta de trabajo.',
    construi: [],
    people: {
      companeros: [p('Hugo Marquez'), p('Luis Mostacero')],
      supervisores: [p('Kevin Lora'), p('Cristian Ventura')],
      gerentes,
    },
    stack: base,
  },
  {
    name: 'CCAE',
    sprite: 'decorador',
    rol: 'DISEÑO DE UI',
    origen: corallDR,
    desde: '2026-03',
    hasta: '2026-03',
    resumen: 'Diseñé un par de interfaces de la extranet de un sistema de arbitrajes.',
    did: 'Sistema de gestión de arbitrajes para una cámara de comercio: solicitudes, partes involucradas, pagos, documentos y el seguimiento de cada trámite. Mi aporte fue acotado y puntual: el diseño de un par de interfaces de su extranet.',
    construi: ['Diseño de un par de interfaces de su extranet.'],
    people: { companeros: [], supervisores: [p('Cristian Ventura')], gerentes },
    stack: ['React', 'Ant Design'],
  },
  {
    name: 'Control de asistencia IoT',
    sprite: 'doble',
    rol: 'APP ADMINISTRATIVA',
    origen: { tipo: 'curso', nombre: 'UPAO · Internet de las cosas' },
    desde: '2025-11',
    hasta: '2025-12',
    resumen: 'App administrativa de un sistema de asistencia: trabajadores, huella con un ESP32 y tarjetas RFID.',
    did: 'Proyecto del curso Internet de las cosas de la UPAO, hecho junto a Hugo Márquez Diestra: la app administrativa de un sistema de asistencia, donde se administran los trabajadores, se registra su huella en un ESP32 a través de la API y se les asignan tarjetas RFID.',
    construi: [
      'Alta, edición y baja de trabajadores.',
      'Registro de huella en el ESP32 vía la API.',
      'Asignación de tarjetas RFID.',
      'Reportes.',
    ],
    people: { companeros: [p('Hugo Márquez Diestra')], supervisores: [], gerentes: [] },
    stack: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'ESP32'],
  },
  {
    name: 'Reconocimiento facial',
    sprite: 'archivista',
    rol: 'API Y MODELO',
    origen: { tipo: 'curso', nombre: 'UPAO · Percepción computacional' },
    desde: '2025-06',
    hasta: '2025-06',
    resumen: 'API que registra personas con su foto y las reconoce: detección con OpenCV, rasgos LBP y vecino más cercano, con las fotos en S3.',
    did: 'Proyecto del curso Percepción computacional de la UPAO: una API que registra personas con su foto y las reconoce. Detecta el rostro con OpenCV (Haar), extrae rasgos LBP y reconoce con el vecino más cercano (KNN); las fotos se guardan en S3.',
    construi: [
      'Registro de personas con foto.',
      'Detección (Haar) y rasgos LBP.',
      'Reconocimiento con KNN.',
    ],
    people: { companeros: [], supervisores: [], gerentes: [] },
    stack: ['Python', 'FastAPI', 'OpenCV', 'scikit-learn', 'S3'],
  },
];

export const oficios: Oficio[] = [
  {
    sprite: 'capataz',
    area: 'Planificación y método',
    tags: ['Scrum', 'Kanban'],
    cert: 'Programa de especialización en Metodologías Ágiles · IED Stratton · 120 h · 19/20',
  },
  { sprite: 'maestro', area: 'Backend y datos', tags: ['Bun', 'Elysia', 'PostgreSQL', 'Drizzle', 'Redis', 'FastAPI'] },
  { sprite: 'decorador', area: 'Frontend y diseño', tags: ['React', 'Ant Design', 'Astro', 'React Native'] },
  {
    sprite: 'electricista',
    area: 'Infraestructura y despliegue',
    tags: ['Docker', 'Cloudflare', 'GitHub Actions', 'Turborepo'],
  },
  { sprite: 'doble', area: 'Calidad y seguridad', tags: ['Playwright', 'Vitest', 'Lighthouse', 'Sentry'] },
  { sprite: 'archivista', area: 'Documentación y conocimiento', tags: [] },
];

/** Cabecera de la ficha de Stack. */
export const lenguajes: string[] = ['TypeScript', 'SQL', 'Python'];

const steam = (title: string, id: number, cover: ImageMetadata): Credit => ({
  title,
  cover,
  source: 'Steam',
  sourceUrl: `https://store.steampowered.com/app/${id}/`,
});

export const games: Credit[] = [
  steam('RimWorld', 294100, rimworld),
  steam('Mount & Blade: Warband', 48700, warband),
  steam('Crusader Kings II', 203770, ck2),
  steam('Crusader Kings III', 1158310, ck3),
  steam('Project Zomboid', 108600, zomboid),
  steam('Fallout 4', 377160, fallout4),
  steam('Fallout: New Vegas', 22380, falloutNv),
];

const imdb = (title: string, url: string, cover?: ImageMetadata): Credit => ({ title, ...(cover && { cover }), source: 'IMDb', sourceUrl: url });
const imdbTitle = (title: string, id: string, cover?: ImageMetadata) => imdb(title, `https://www.imdb.com/title/${id}/`, cover);
// Las trilogías no tienen una página de título propia: enlazan a la búsqueda.
const imdbSearch = (title: string, query: string, cover: ImageMetadata) =>
  imdb(title, `https://www.imdb.com/find/?q=${encodeURIComponent(query)}&s=tt`, cover);

export const screens: Credit[] = [
  imdbTitle('Django sin cadenas', 'tt1853728', django),
  imdbTitle('The Batman', 'tt1877830', batman),
  imdbTitle('Superman (2025)', 'tt5950044', superman),
  imdbSearch('El Señor de los Anillos (trilogía)', 'The Lord of the Rings', anillos),
  imdbSearch('Las Crónicas de Narnia (trilogía)', 'The Chronicles of Narnia', narnia),
  imdbTitle('Andor', 'tt9253284', andor),
  imdbTitle('Vinland Saga', 'tt10233448', vinland),
  imdbTitle('Power Rangers SPD', 'tt0414762', spd),
  imdbTitle('The Walking Dead', 'tt1520211'),
  imdbTitle('Game of Thrones', 'tt0944947'),
  imdbTitle('Brooklyn Nine-Nine', 'tt2467372', brooklyn),
];

const spotify = (title: string, id: string, cover: ImageMetadata): Credit => ({
  title,
  cover,
  source: 'Spotify',
  sourceUrl: `https://open.spotify.com/artist/${id}`,
});

export const bands: Credit[] = [
  spotify('Enjambre', '1ZdhAl62G6ZlEKqIwUAfZR', enjambre),
  spotify('Los Bunkers', '3RTAXX6KGdljBsOIupyZgT', bunkers),
  spotify('Rio', '1Y08JdtP0X185Yk0tjjc2E', rio),
  spotify('Enanitos Verdes', '4TK1gDgb7QKoPFlzRrBRgR', enanitos),
  spotify('Jamiroquai', '6J7biCazzYhU3gM9j1wfid', jamiroquai),
];

// Sin portada: tarjeta con solo el título.
export const manuales: Credit[] = [
  { title: 'Dungeons & Dragons', source: 'Wizards of the Coast', sourceUrl: 'https://dnd.wizards.com/' },
  { title: 'Cyberpunk RED', source: 'R. Talsorian Games', sourceUrl: 'https://rtalsorian.com/cyberpunk-red/' },
];

export const rol: string[] = ['D&D', 'Cyberpunk RED'];

export const links = {
  github: 'https://github.com/BMarin2003',
  linkedin: 'https://www.linkedin.com/in/bmarin2003',
};

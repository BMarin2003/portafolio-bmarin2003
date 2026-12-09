import { oficios, proyectos, screens } from './site';
import type { Credit, Oficio, Proyecto } from './site';

const corallDR = { tipo: 'empresa', nombre: 'CorAll D&R' } as const;

/** El inglés reemplaza solo los textos; personas, marcas, períodos, stack y enlaces salen de site.ts, así no se desfasan. */
const textos: Record<string, Pick<Proyecto, 'name' | 'rol' | 'origen' | 'cliente' | 'resumen' | 'did' | 'challenge' | 'construi' | 'hitos' | 'enlace'>> = {
  MaqinPro: {
    rol: 'SOLE DEVELOPER',
    origen: corallDR,
    cliente: 'Maqinpro',
    resumen: 'ERP and customer portal for Maqinpro, an industrial and professional machinery company: from a machine’s intake at the workshop to its warranty, with sales, electronic invoicing and inventory.',
    did: 'A management platform for Maqinpro, an industrial and professional machinery company: an internal panel for its workshop and a portal where its customers track equipment, approve quotes and check documents. It is the project with the most people involved, with support from Luis Hume on the customer portal.',
    challenge: 'understanding in depth how the workshop works and finding the balance between what is comfortable for them and what is most efficient. In the portal, for example, customers come in from their phones by scanning the QR code on their ticket, often standing up and with one hand. Instead of showing them every internal workshop stage, which only confused them, we grouped those stages into “In process at the workshop” and always tell them what comes next.',
    construi: [
      'Technical service: intake, work order, repair, quotes by blocks and warranties.',
      'Sales: opportunities, quotes, customers and a sales dashboard.',
      'Electronic invoicing with SUNAT, including detracción (a Peruvian tax withholding).',
      'Purchasing and inventory.',
      'Customer portal: customers come in with the QR code on their ticket, approve quotes and see their documents.',
      'Architecture: session with a short-lived token and rotating renewal, the portal as a separate app and SQL tests of the business logic.',
    ],
    hitos: [
      { cifra: '636', texto: 'merged PRs' },
      { cifra: '42', texto: 'production releases' },
      { cifra: '2,349', texto: 'automated tests' },
      { cifra: '51', texto: 'TDR requirements covered' },
    ],
  },
  'Corall-ERP': {
    rol: 'DEVELOPER · PROCESS DISCOVERY',
    origen: corallDR,
    cliente: 'CorAll (internal use)',
    resumen: 'The system CorAll uses to run its own work. Before coding, I talked with each area to map its processes and turn them into modules.',
    did: 'The system CorAll uses to run its own work, from marketing and finance to projects and inventory. Before coding, I talked with the people in each area to map their processes and turn them into modules. I started under Cristian Ventura’s supervision and continued with Luis Mostacero.',
    challenge: 'the accounting area, where the team had little prior experience: detracciones (a Peruvian tax withholding system), the applicable legal framework and which payments and expenses apply to a small business. We had to learn those rules before modeling them. We solved it by researching as a team and consulting our supervisor, Cristian Ventura, and the person who handled CorAll’s accounting at the time.',
    construi: [
      'Intranet architecture: I reorganized the modules by domain (administration, operations, sales, experience and settings).',
      'HR: the employee file (data, contracts, history, studies, assets and onboarding) and the recruitment module.',
      'Payroll: a payroll engine with commissions, bonuses and overtime; payslip with SUNAT concepts, fifth-category income tax, AFP breakdown and PLAME export.',
      'Accounting: expenses and petty cash in a single flow.',
    ],
  },
  Comphill: {
    rol: 'PROJECT CLOSE-OUT',
    origen: corallDR,
    cliente: 'COMPHILL Wholesale Fish Market',
    resumen: 'Operations system of the COMPHILL Wholesale Fish Market. With Luis Mostacero, we finished the pending modules of a system that Cristian Ventura had mostly built.',
    did: 'An integrated operations system for COMPHILL, a wholesale fish market: transport and weighing, stalls, warehouses, payments and sanitary quality on a single platform. Most of it was built by Cristian Ventura; Luis Mostacero and I were tasked with closing it out by completing the pending modules: the operations dashboard with real data, separating financial information by each user’s role, gate access control with national ID (DNI) and QR readers, and adapting the system to phones and tablets.',
    challenge: 'closing out a system built mostly by someone else: understanding how it had been built, adapting to its conventions and completing what was pending without breaking what already worked.',
    construi: [
      'Operations dashboard with real data and reports on transport, quality, warehouses and stalls.',
      'Change audit migrated to database triggers.',
      'End-to-end tests of every module, with the bugs that turned up along the way.',
      'Phone and tablet: QR scanning with the camera and one QR code per piece of equipment.',
      'Gate and weighing scale; payment amounts hidden from operational roles.',
    ],
  },
  'Totem Multimedia': {
    rol: 'DEVELOPER',
    origen: corallDR,
    resumen: 'My first project at CorAll: I built features and presented each step forward to the client.',
    did: 'My role was developer: building the features assigned to me and presenting each step forward to the client, explaining what changed and why. It was my first real product, with constant review and deliveries for end users.',
    challenge: 'adapting to a way of working very different from university: new frameworks and technologies, tools like Tailscale and Infisical, and using AI well as a work tool.',
    construi: [],
  },
  CCAE: {
    rol: 'UI DESIGN',
    origen: corallDR,
    resumen: 'I designed a couple of interfaces for the extranet of an arbitration management system.',
    did: 'An arbitration management system for a chamber of commerce: requests, parties involved, payments, documents and the follow-up of each case. My contribution was small and specific: the design of a couple of interfaces in its extranet.',
    construi: ['Design of a couple of interfaces for its extranet.'],
  },
  'Control de asistencia IoT': {
    name: 'IoT attendance control',
    rol: 'ADMIN APP',
    origen: { tipo: 'curso', nombre: 'UPAO · Internet of Things' },
    resumen: 'Admin app of an attendance system: workers, fingerprints with an ESP32 and RFID cards.',
    did: 'A project for the Internet of Things course at UPAO, built together with Hugo Márquez Diestra: the admin app of an attendance system, where workers are managed, their fingerprints are enrolled on an ESP32 through the API and RFID cards are assigned to them.',
    construi: [
      'Creating, editing and removing workers.',
      'Fingerprint enrollment on the ESP32 through the API.',
      'RFID card assignment.',
      'Reports.',
    ],
  },
  'Este sitio': {
    name: 'This site',
    rol: 'DESIGN AND DEVELOPMENT',
    origen: { tipo: 'propio', nombre: 'Personal project' },
    resumen: 'This portfolio: the design, plan and tests of every part are in its repository.',
    did: 'I designed and built the site alongside Claude, with the same process for every part: understand what is needed, compare sketches and approve a written design, a plan of small tasks with tests written before the code, and code review per task and of the whole change. AI writes code fast; asking, understanding, deciding and reviewing is my job.',
    construi: [
      'A written, approved design before every part, with sketches to compare.',
      'Tests written before the code, running on every deploy with GitHub Actions.',
      'A pixel art world drawn with code, animated with CSS only and still under reduced motion.',
      'Lighthouse 100 on mobile for performance, accessibility, best practices and SEO.',
      'Spanish and English with the same content.',
    ],
    enlace: { texto: 'see the design and plan of every part on GitHub →', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers' },
  },
  'Reconocimiento facial': {
    name: 'Face recognition',
    rol: 'API AND MODEL',
    origen: { tipo: 'curso', nombre: 'UPAO · Computer Perception' },
    resumen: 'API that registers people with their photo and recognizes them: detection with OpenCV, LBP features and nearest neighbor, with the photos in S3.',
    did: 'A project for the Computer Perception course at UPAO: an API that registers people with their photo and recognizes them. It detects the face with OpenCV (Haar), extracts LBP features and recognizes with the nearest neighbor (KNN); the photos are stored in S3.',
    construi: [
      'Registration of people with a photo.',
      'Detection (Haar) and LBP features.',
      'Recognition with KNN.',
    ],
  },
};

const oficiosTexto: Record<string, Pick<Oficio, 'area' | 'cert'>> = {
  capataz: { area: 'Planning and method', cert: 'Agile Methodologies specialization program · IED Stratton · 120 h · 19/20' },
  maestro: { area: 'Backend and data' },
  decorador: { area: 'Frontend and design' },
  electricista: { area: 'Infrastructure and deployment' },
  doble: { area: 'Quality and security' },
  archivista: { area: 'Documentation and knowledge' },
};

const titulosEn: Record<string, string> = {
  'Django sin cadenas': 'Django Unchained',
  'El Señor de los Anillos (trilogía)': 'The Lord of the Rings (trilogy)',
  'Las Crónicas de Narnia (trilogía)': 'The Chronicles of Narnia (trilogy)',
};

export const proyectosEn: Proyecto[] = proyectos.map((p) => ({ ...p, ...textos[p.name] }));
export const oficiosEn: Oficio[] = oficios.map((o) => ({ ...o, ...oficiosTexto[o.sprite] }));
export const screensEn: Credit[] = screens.map((s) => ({ ...s, title: titulosEn[s.title] ?? s.title }));



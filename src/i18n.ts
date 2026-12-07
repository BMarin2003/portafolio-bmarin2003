import { comoTrabajo, esteSitio, games, oficios, proyectos, screens } from './data/site';
import { comoTrabajoEn, esteSitioEn, oficiosEn, proyectosEn, screensEn } from './data/site.en';
import type { Lang } from './lib/casa/textos';

export type { Lang };

/** Ruta en el idioma pedido: el español va sin prefijo, el inglés bajo /en. */
export const href = (lang: Lang, path: string) => (lang === 'en' ? `/en${path === '/' ? '/' : path}` : path);

/** La misma página en el otro idioma. */
export const otraRuta = (pathname: string): { lang: Lang; path: string } =>
  pathname === '/en' || pathname.startsWith('/en/')
    ? { lang: 'es', path: pathname.slice(3) || '/' }
    : { lang: 'en', path: href('en', pathname) };

export const contenido = (lang: Lang) =>
  lang === 'en'
    ? { proyectos: proyectosEn, esteSitio: esteSitioEn, oficios: oficiosEn, comoTrabajo: comoTrabajoEn, screens: screensEn, games }
    : { proyectos, esteSitio, oficios, comoTrabajo, screens, games };

export const t = {
  es: {
    otroIdioma: 'english',
    pie: ['Bryan Marin Yupanqui · Trujillo, Perú', 'Construido junto a Claude (Anthropic) · pixel art original'],
    ogLocale: 'es_PE',
    ogAlt: 'Bryan Marin y su cuadrilla pixel art trabajando en la obra',
    puesto: 'Ingeniero de sistemas junior',
    pro: {
      title: 'Bryan Marin · ingeniero de sistemas junior, Perú',
      description: 'Ingeniero de sistemas junior en CorAll D&R (Trujillo, Perú). Sistemas web con React, Bun/Elysia y PostgreSQL: un ERP, plataformas de gestión y un portal de clientes.',
      navAria: 'Principal',
      nav: { proyectos: 'experiencia', oficios: 'stack', ia: 'cómo trabajo', casa: 'la casa →' },
      heroTag: 'INGENIERO DE SISTEMAS JUNIOR · CORALL D&R · TRUJILLO, PERÚ',
      h1: 'Desarrollo sistemas web de punta a punta.',
      lede: 'Un ERP, plataformas de gestión y un portal de clientes, con React, Bun/Elysia y PostgreSQL.',
      verObra: 'Ver proyectos',
      conocer: 'ver stack',
      proyectosKicker: '01 · EXPERIENCIA',
      proyectosH2: 'Experiencia',
      reto: 'El reto:',
      proyectosLede: 'Siete proyectos: cinco en CorAll D&R y dos de cursos de la UPAO. Primero, los dos en los que más diseñé, decidí la arquitectura y definí los flujos.',
      detalle: 'qué hice y con quién',
      construi: 'Lo que construí',
      otrosH3: 'Otros proyectos',
      otrosLede: 'Encargos más acotados en CorAll D&R y proyectos de cursos de la UPAO.',
      cartel: { cliente: 'Cliente', origen: 'Origen', periodo: 'Período', rol: 'Rol', equipo: 'Equipo', supervision: 'Supervisión', gerencia: 'Gerencia' },
      escenas: {
        maqinpro: { pie: 'del ingreso a la garantía', etapas: ['recepción', 'cotización', 'aprueba (QR)', 'garantía'] },
        corall: { pie: 'la boleta y el expediente', boleta: 'BOLETA DE PAGO', lineas: ['Sueldo', 'Bonos y comisiones', 'Horas extra', 'AFP: aporte · prima · comisión', 'Renta de 5.ª', 'Neto'] },
        comphill: { pie: 'pesaje, garita y panel' },
      },
      oficiosKicker: '02 · STACK',
      oficiosH2: 'Herramientas por área',
      oficiosLede: 'Herramientas que he usado en trabajo real, agrupadas por área.',
      iaKicker: '03 · CÓMO TRABAJO',
      iaH2: 'Proceso de trabajo con IA',
      ciclo: {
        pasos: [
          { titulo: 'Entender', frase: 'Antes de escribir código: qué se necesita, para quién y con qué datos reales.', prueba: 'Portada del sitio: la referencia fue runkiri.com', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md', sprite: 'archivista' },
          { titulo: 'Decidir', frase: 'Bocetos para comparar y un diseño escrito que apruebo antes de construir.', prueba: 'Portada del sitio: 2 bocetos, elegí la mezcla y aprobé el diseño', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md', sprite: 'capataz' },
          { titulo: 'Construir junto a Claude', frase: 'Un plan por tareas chicas, cada una con sus tests escritos antes del código.', prueba: 'Portada del sitio: plan de 4 tareas', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/plans/2026-11-23-hero-obra-viva.md', sprite: 'maestro' },
          { titulo: 'Revisar', frase: 'Code review por tarea y del cambio completo; mido y verifico en vivo.', prueba: 'Este sitio: los tests corren en cada deploy', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/actions', sprite: 'doble' },
        ],
        cierre: 'El diseño y el plan de cada parte de este sitio están en su repositorio: ',
        cierreEnlace: 'ver el proceso en GitHub →',
        cierreHref: 'https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers',
      },
      puertaKicker: 'DESPUÉS DE LAS 6',
      puertaH2: 'Fuera del trabajo',
      puertaP: 'Rol, juegos, series y lo que suena ahora en Spotify.',
      puertaCta: 'entrar a la casa →',
      areas: {
        enLaObra: 'En proyectos:',
        numero: 'El número: en cuántos proyectos (de Experiencia y este sitio) la usé.',
        sinProyectos: 'Herramientas de uso diario; no forman parte del stack de los proyectos listados.',
      },
    },
    casa: {
      title: 'La casa de Bryan',
      description: 'La casa de Bryan después de las 6: rol, juegos, series y lo que suena ahora en Spotify.',
      ogAlt: 'La casa de Bryan de noche: su cuarto con la PC y los juegos que juega',
      volver: '← volver a la obra',
      h1: 'La casa, después de las 6',
      sub: 'Lo que juego, lo que veo y las partidas de rol.',
      via: 'vía',
      cuarto: ['CUARTO · LO QUE JUEGO', 'Juegos', 'Estrategia, simulación y mundos abiertos.'],
      sala: ['SALA · LO QUE VEO Y LO QUE SUENA', 'Lo que veo'],
      parlante: ['EL PARLANTE · EN VIVO DESDE SPOTIFY', 'Lo que suena', 'Si no suena nada, esto es lo que escucho:'],
      mesa: ['MESA DE ROL · JUEGO Y DIRIJO, EN LÍNEA', 'Rol', 'Juego y dirijo D&D y Cyberpunk RED, en línea.'],
      creditos: 'Las portadas, pósters, logos y fotos de bandas son de sus dueños; se muestran como referencia.',
    },
  },
  en: {
    otroIdioma: 'español',
    pie: ['Bryan Marin Yupanqui · Trujillo, Peru', 'Built alongside Claude (Anthropic) · original pixel art'],
    ogLocale: 'en_US',
    ogAlt: 'Bryan Marin and his pixel-art crew at work on the site',
    puesto: 'Junior systems engineer',
    pro: {
      title: 'Bryan Marin · junior systems engineer, Peru',
      description: 'Junior systems engineer at CorAll D&R (Trujillo, Peru). Web systems with React, Bun/Elysia and PostgreSQL: an ERP, management platforms and a customer portal.',
      navAria: 'Main',
      nav: { proyectos: 'experience', oficios: 'stack', ia: 'how I work', casa: 'the house →' },
      heroTag: 'JUNIOR SYSTEMS ENGINEER · CORALL D&R · TRUJILLO, PERU',
      h1: 'I build web systems end to end.',
      lede: 'An ERP, management platforms and a customer portal, built with React, Bun/Elysia and PostgreSQL.',
      verObra: 'See projects',
      conocer: 'see the stack',
      proyectosKicker: '01 · EXPERIENCE',
      proyectosH2: 'Experience',
      reto: 'The challenge:',
      proyectosLede: 'Seven projects: five at CorAll D&R and two from UPAO courses. First, the two where I did the most design work and made the architecture and workflow decisions.',
      detalle: 'what I did and with whom',
      construi: 'What I built',
      otrosH3: 'Other projects',
      otrosLede: 'Smaller assignments at CorAll D&R and UPAO course projects.',
      cartel: { cliente: 'Client', origen: 'Origin', periodo: 'Period', rol: 'Role', equipo: 'Team', supervision: 'Supervision', gerencia: 'Management' },
      escenas: {
        maqinpro: { pie: 'from intake to warranty', etapas: ['intake', 'quote', 'approves (QR)', 'warranty'] },
        corall: { pie: 'the payslip and the employee file', boleta: 'PAYSLIP', lineas: ['Salary', 'Bonuses and commissions', 'Overtime', 'Pension (AFP): contribution · premium · fee', '5th-category income tax', 'Net'] },
        comphill: { pie: 'weighing, gate and dashboard' },
      },
      oficiosKicker: '02 · STACK',
      oficiosH2: 'Tools by area',
      oficiosLede: 'Tools I have used in real work, grouped by area.',
      iaKicker: '03 · HOW I WORK',
      iaH2: 'My AI-assisted process',
      ciclo: {
        pasos: [
          { titulo: 'Understand', frase: 'Before writing code: what is needed, for whom and with what real data.', prueba: 'Site header: the reference was runkiri.com', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md', sprite: 'archivista' },
          { titulo: 'Decide', frase: 'Sketches to compare and a written design I approve before building.', prueba: 'Site header: 2 sketches, I picked the mix and approved the design', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/specs/2026-11-23-hero-obra-viva-design.md', sprite: 'capataz' },
          { titulo: 'Build alongside Claude', frase: 'A plan of small tasks, each with its tests written before the code.', prueba: 'Site header: a 4-task plan', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/blob/main/docs/superpowers/plans/2026-11-23-hero-obra-viva.md', sprite: 'maestro' },
          { titulo: 'Review', frase: 'Code review per task and of the whole change; I measure and verify live.', prueba: 'This site: tests run on every deploy', href: 'https://github.com/BMarin2003/portafolio-bmarin2003/actions', sprite: 'doble' },
        ],
        cierre: 'The design and plan of every part of this site are in its repository: ',
        cierreEnlace: 'see the process on GitHub →',
        cierreHref: 'https://github.com/BMarin2003/portafolio-bmarin2003/tree/main/docs/superpowers',
      },
      puertaKicker: 'AFTER 6',
      puertaH2: 'Outside work',
      puertaP: 'Role-playing, games, shows and what is playing on Spotify right now.',
      puertaCta: 'enter the house →',
      areas: {
        enLaObra: 'Used on:',
        numero: 'The number: how many projects (in Experience and this site) I used it on.',
        sinProyectos: 'Everyday tools; not part of the stack of the projects listed.',
      },
    },
    casa: {
      title: 'Bryan’s house',
      description: 'Bryan’s house after 6: role-playing, games, shows and what is playing on Spotify right now.',
      ogAlt: 'Bryan’s house at night: his room with the PC and the games he plays',
      volver: '← back to the site',
      h1: 'The house, after 6',
      sub: 'What I play, what I watch and the role-playing sessions.',
      via: 'via',
      cuarto: ['BEDROOM · WHAT I PLAY', 'Games', 'Strategy, simulation and open worlds.'],
      sala: ['LIVING ROOM · WHAT I WATCH AND WHAT’S PLAYING', 'What I watch'],
      parlante: ['THE SPEAKER · LIVE FROM SPOTIFY', 'What’s playing', 'If nothing is playing, this is what I listen to:'],
      mesa: ['RPG TABLE · I PLAY AND RUN GAMES, ONLINE', 'Role-playing', 'I play and run D&D and Cyberpunk RED, online.'],
      creditos: 'Covers, posters, logos and band photos belong to their owners; shown for reference.',
    },
  },
} as const;

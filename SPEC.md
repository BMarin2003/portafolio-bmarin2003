---
id: portfolio
type: goal-and-requirements
status: active
title: Portafolio de Bryan Marin — la obra y la casa
---

## Objetivo

Un sitio que presente a Bryan Marin en lo profesional y en lo personal, para que quien llegue sepa qué construye, cómo trabaja y quién es fuera de horario.

## Problema

Bryan no tiene presencia profesional pública. Su README de GitHub es personal, y su trabajo principal (CorAll D&R) no se puede mostrar en código. Sus amigos y los reclutadores no tienen dónde verlo completo.

## Para quién

- **Amigos y conocidos**, que llegan cuando Bryan publica el portafolio (LinkedIn, redes).
- **Reclutadores y empresas**, que llegan cuando Bryan se postula.

Ambos deben conocerlo en lo profesional y en lo personal; ninguno de los dos lados se esconde.

## Principios

- **Dos páginas.** `/` es la profesional y lo primero que se ve: manda el contenido y los muñequitos acompañan. `/casa` es la personal, de noche, con lo que Bryan hace después de las 6. Cada una lleva a la otra.
- **Un mundo pixel art original.** El arte del mundo, personajes y escenas, es 100 % original y está dibujado con código: nada de packs, assets de terceros ni generadores de imagen. Es el mismo muñequito en las dos páginas. Sobrio: se mueve poco y respeta `prefers-reduced-motion`.
- **Cada monigote es un área de trabajo de Bryan, sin nombre propio.** La cuadrilla no tiene oficios ni personajes: cada monigote se presenta solo por su área (planificación, backend, frontend, infraestructura, calidad, documentación), las áreas que Bryan trabaja apoyado en Claude con skills y conocimiento. Ningún monigote lleva el nombre de una herramienta ni de una marca.
- **Material real, siempre.** Nada inventado: ni cifras, ni descripciones, ni personas. Lo que Bryan no ha dado no se publica.
- **Bryan decide qué proyectos aparecen.** No se lista ninguno sin su confirmación. Quedan fuera Agrotrack (inconcluso y dependía de hardware ajeno), los proyectos de Calradia (primero tienen que existir como paper) y KenshiCoop (no es suyo).
- **Lo de CorAll se cuenta, no se expone.** Ni código, ni repos, ni capturas internas. De cada proyecto va qué hizo Bryan y con quién. Las personas se nombran solo como "Equipo: compañeros …; supervisores …; gerentes …", con enlace a su portafolio si tienen uno.
- **Claude, dicho abiertamente.** Bryan trabaja junto a Claude y el sitio lo dice en el proyecto «Este sitio», con el proceso y el enlace al repo como prueba. No es una sección aparte ni protagonista: el rol, el resumen y lo construido de cada proyecto no lo nombran. Claude no es un integrante de la cuadrilla.
- **El arte ajeno lleva crédito.** Las portadas de juegos y los pósters de series y películas son de terceros: cada uno lleva su crédito y enlaza a su página oficial.

## Capacidades

- **`/` (profesional):**
  - Presentación con una escena de la cuadrilla trabajando.
  - «Experiencia»: ocho proyectos, cada uno con su origen como etiqueta (CorAll D&R, UPAO y su curso, o proyecto personal). Primero, grandes, los dos donde Bryan más diseñó y decidió: MaqinPro y Corall-ERP, con los colores de su app, lo que construyó (un piso de su edificio por módulo), el cartel de obra y una escena animada de su flujo principal. Debajo, «Otros proyectos» en lista compacta: este sitio (su diseño, plan y tests están en el repo), Comphill, Totem Multimedia, CCAE y los dos de cursos de la UPAO; cada fila se abre con qué hizo Bryan y con quién. Donde Bryan lo da, "el reto": un obstáculo concreto y cómo se resolvió.
  - Stack: una ficha técnica con los lenguajes y cinco áreas (planificación y método, backend y datos, frontend y diseño, infraestructura y despliegue, calidad y seguridad), cada una con su monigote y las herramientas de todos los días; el detalle por proyecto está en Experiencia. Documentación queda solo en el hero.
  - La puerta a la casa.
- **`/casa` (personal):** la casa de Bryan como recorrido de tres habitaciones (cuarto: juegos; sala: series y el parlante con lo que suena en Spotify; mesa de rol), cada una con un bloque de contenido accesible en el DOM (portadas, nombres y enlaces a la fuente) y una escena dibujada decorativa (`aria-hidden`) sobre él. Sin PixiJS ni canvas; el reloj de Trujillo es solo texto.
  - Rol (mesa de rol): D&D primero, después Cyberpunk RED.
  - Juegos (PC): RimWorld, Mount & Blade: Warband, Crusader Kings II y III, Project Zomboid, Fallout 4 y Fallout: New Vegas, como lista con portadas.
  - Series y películas (TV): Django sin cadenas, The Batman, Superman (2025), la trilogía de El Señor de los Anillos, la trilogía de Las Crónicas de Narnia, Andor, Vinland Saga, Power Rangers SPD, The Walking Dead, Game of Thrones y Brooklyn Nine-Nine, como lista con pósters.
  - El parlante muestra lo que Bryan escucha en Spotify en ese momento. Si no suena nada, las cinco bandas (Enjambre, Los Bunkers, Rio, Enanitos Verdes y Jamiroquai) quedan siempre a la vista como tarjetas con su foto y su enlace a Spotify. Lo que se mueve son las tiras de portadas y pósters de la escena, y solo con movimiento permitido.
- **Enlaces** a GitHub y LinkedIn.
- **En español y en inglés.** El español va en `/` y `/casa`; el inglés, con el mismo contenido, en `/en/` y `/en/casa`. Cada página enlaza a su par en el otro idioma.

## No-objetivos

- Mostrar código, repositorios o pantallas internas de CorAll.
- Listar toda la biblioteca de Steam: solo los títulos que Bryan destacó.
- Estética de terminal: es la del portafolio de Adrian Cisneros, y este busca otra.

# Notas del blog

Creado y subido a `main` el 12/9/2026, así que **ya está en producción**:
`/blog/` y `/blog/depender-de-los-portales/`.

**Quién decide:** Yerai Jiménez, que lleva la web, aprueba los textos y lo
que se publica (27/9/2026). A Valeria sólo se le piden datos e información.

## Fotos de los artículos

Los dos artículos tienen foto propia desde el 26/9/2026, generada con
ChatGPT, en `public/images/blog/<slug>.webp`. Se reducen a 900×1125 con
`sharp` (ya viene instalado con Astro), como el resto de fotos de la web:
la original de ChatGPT sale a 1122×1402 y pesa más del doble.

Para un artículo nuevo:

1. Generar la foto con los requisitos de abajo.
2. Guardarla como `public/images/blog/<slug>.webp`, a 900×1125.
3. En el Markdown del artículo, poner `image.src`, `width`, `height` y `alt`
   (el alt, describiendo lo que se ve de verdad).
4. `npm run build`, revisar y subir.

Requisitos de la imagen:

- Vertical 4:5, mínimo 900×1125 (mejor 1080×1350). En escritorio se ve
  entera; en móvil se recorta a 4:3 por el centro, así que lo importante
  tiene que ir en el centro.
- Sin texto, sin cifras legibles en pantallas o papeles, sin logotipos.
- Sin caras reconocibles: no puede pasar por alguien del equipo o un cliente.
- Sin dorado. Neutros con algún acento `#24767B` o `#122F35`.
- Opcional: versión 1200×630 para compartir el enlace (hoy se usa
  `og-melero.jpg`; aceptar una por artículo pide un cambio pequeño en
  `[slug].astro`).

Prompt con el que se hizo la del primer artículo:

> Fotografía realista, formato vertical 4:5 (1080x1350). Mesa de trabajo de
> un asesor inmobiliario en un piso luminoso de estilo mediterráneo, suelo
> claro, luz natural cálida de mañana entrando por un ventanal. Sobre una
> mesa de cristal: un móvil boca arriba con la pantalla desenfocada llena de
> notificaciones sin texto legible, una libreta abierta con un esquema de
> flechas dibujado a mano sin palabras ni números, una taza de café y unas
> llaves de piso. Una mano entra por el borde del encuadre, sin que se vea
> la cara de nadie. Encuadre cenital ligeramente inclinado, con los objetos
> principales en el centro. Paleta neutra: blancos, beige, madera clara y
> algún acento en verde azulado oscuro (#24767B) o azul petróleo (#122F35).
> Sin dorado, sin logotipos, sin marcas, sin texto ni cifras en ningún
> sitio. Aspecto de foto de móvil de buena calidad, nada de estética
> publicitaria ni de banco de imágenes.

Resuelto el 26/9/2026: la foto que salía gris en móvil era cosa del panel
de vista previa, que hacía la captura antes de pintarla. Con el CSS
original y esperando 2,5 s antes de capturar, sale bien. No es un fallo de
la web.

## Segundo artículo (26/9/2026)

`/blog/coste-por-lead-y-coste-por-cliente/` — «Los tres números que dicen si
tu captación funciona». Sale de `PRODUCT.md` y `site.ts` (KPIs de negocio,
datos útiles hacia los 20 días, decisiones que rara vez se cierran en cuatro
semanas, «dos o tres números» de `PILARES`). Sin cifras de resultados ni
ejemplos con números. Texto aprobado por Yerai (27/9/2026), igual que el
primero.

Foto definitiva puesta el 26/9/2026:
`public/images/blog/coste-por-lead-y-coste-por-cliente.webp`, generada con
ChatGPT y reducida a 900×1125 (como el resto de fotos de la web). Sustituye
a la provisional `real-guiones.webp`. Prompt con el que se hizo:

> Fotografía realista, formato vertical 4:5 (1080x1350). Vista cenital de
> una mesa de madera clara en una oficina luminosa. Encima: una libreta
> abierta con una tabla de tres columnas dibujada a mano y algunas marcas de
> verificación, sin palabras ni números legibles; una calculadora de
> sobremesa apagada, con la pantalla en blanco; un bolígrafo negro; un juego
> de llaves de piso con llavero de cuero; un móvil boca abajo; una taza de
> café. Una mano sujeta el bolígrafo sobre la libreta, sin que se vea la
> cara de nadie. Luz natural suave de mañana entrando desde un lateral. Los
> objetos principales, en el centro del encuadre. Paleta neutra: blancos,
> beige y madera clara, con algún acento en verde azulado oscuro (#24767B) o
> azul petróleo (#122F35), por ejemplo en la tapa de la libreta. Sin dorado,
> sin logotipos, sin marcas, sin texto ni cifras en ningún sitio, sin
> pantallas encendidas. Aspecto de foto de móvil de buena calidad, nada de
> estética publicitaria ni de banco de imágenes.

Contradicción vista al escribirlo, resuelta el 26/9/2026: la revisión con
el cliente es **cada 15 días**, como decía `PILARES`. Se corrigió «reporte
semanal» en `COMPARISON`, en la tarjeta flotante de la home, en
sobre-nosotros y en `PRODUCT.md`. Se dejó «semana a semana» donde habla de
ajustar las campañas (paso 04 del proceso y el párrafo de introducción de
la home), que es otra cosa.

## Qué hay

- `/blog/` — portada con la lista de artículos.
- `/blog/depender-de-los-portales/` — primer artículo (12/9/2026).
- `/blog/coste-por-lead-y-coste-por-cliente/` — segundo artículo (26/9/2026).
- Los artículos son Markdown en `src/content/blog/`. El nombre del archivo
  es el slug. El frontmatter se valida al compilar (`src/content.config.ts`):
  el build falla si falta la imagen en `public/`, si la descripción no está
  entre 70 y 160 caracteres, si el título no cabe en 60 con « | Melero
  Realty» o si un servicio relacionado no existe en `SERVICES`.
- Los textos fijos del blog (titular, cierre, etiquetas) están en `BLOG`, en
  `src/config/site.ts`.
- Enlace «Blog» en el menú de arriba (también en móvil) y en el pie.

## Pendiente de confirmar

- **Texto de los artículos — aprobado por Yerai (27/9/2026).** Todo sale de
  `PRODUCT.md` y de `site.ts` (dependencia de portales, los tres síntomas,
  nutrición de leads, KPIs de negocio, lo que se mira en el diagnóstico),
  sin cifras, nombres ni promesas de «más clientes». La experiencia de
  primera mano se añadió el 30/9/2026 con lo que contó Valeria de los
  diagnósticos: una sección nueva y una frase en el primer artículo, y dos
  frases en el segundo (ver «Datos de Valeria»).
- **Fecha de publicación — [PENDIENTE DE CONFIRMAR].** Pone 12/9/2026, que es
  el día en que se escribió. Cambiar `publishDate` al día real de salida.
- **Autoría — resuelto el 26/9/2026.** Los artículos los firman Valeria
  Melero y Yerai Jiménez. Firma visible en la cabecera de cada artículo y
  `author` de tipo `Person` en el schema; desde el 27/9/2026 cada nombre
  enlaza a su biografía en sobre-nosotros (`#valeria-melero`,
  `#yerai-jimenez`). El campo `autores` del frontmatter es obligatorio y
  sólo acepta nombres de `TEAM`.
- **Destino del cierre — desde el 24/10/2026: el pago del Diagnóstico.** El
  botón del cierre del blog y el de sobre-nosotros van, como los de la
  home, a `SITE.pagoDiagnosticoUrl` (Stripe, que al cobrar redirige a
  Calendly). Debajo, «O mira antes los planes y precios» hacia `/#planes`
  (`BLOG.cta.planes`). El diagnóstico dura 90 minutos y cuesta 197 € + IVA.
  *Antes:* el 26/9/2026 mandaba Calendly directo, con «O pide el
  diagnóstico por escrito» hacia `/contacto/` y una llamada de 45 minutos.
  El diagnóstico por escrito se quitó el 24/10/2026 (`CLAUDE.md`).
- **Oferta de los 20 días** — retirada el 21/10/2026. Valeria: los anuncios
  sólo si el cliente quiere, y los paga él (`PRODUCT.md`). Los «20 días»
  que quedan en la web son cuándo llegan los primeros datos, no una oferta.
- **Masterclass «Captación sin portales».** Todavía no está disponible
  (Valeria, 30/9/2026): se anunciará por Instagram y LinkedIn. El enlace,
  **[PENDIENTE DE CONFIRMAR]**: lo pasará ella cuando esté publicada. Hasta
  entonces la web no la menciona.
- **Google Business Profile.** Melero tiene ficha, pero Google la ha
  retirado por ahora (26/9/2026). Las mejoras de SEO local del estudio de
  `docs/` quedan en espera hasta recuperarla (ver «Datos de Valeria»).
- **Enlace en el menú superior — resuelto el 26/9/2026.** «Blog» va en el
  menú de arriba de la home y de las interiores, además del pie. En móvil
  es el único enlace del menú que queda visible (clase `nav-keep`).
- **Zonas — [PENDIENTE DE CONFIRMAR].** La web no tiene páginas de zona ni
  publica en qué zonas trabaja (sólo «exclusividad por zona»). Por eso los
  artículos se relacionan con servicios, no con zonas. `PRODUCT.md` menciona
  una investigación de palabras clave para Sevilla y Marbella que no está
  en el repositorio; si se quiere escribir sobre zonas, hace falta.
- **Servicios sin página propia.** Valeria dijo el 30/9/2026 que no hace
  falta una página por servicio y que se deja general. Desde el 19/10/2026
  la home ya no tiene sección de Servicios sino Planes, así que el enlace de
  cada artículo es «Ver los planes y precios» y lleva a `/#planes`
  (`BLOG.verServicios`). Los artículos se siguen relacionando con los títulos
  de `SERVICES`.
- **Imagen al compartir el enlace.** Los artículos usan la tarjeta general
  del sitio (`og-melero.jpg`, 1200×630). No hay imagen 1200×630 propia para
  el artículo; la foto del artículo es vertical y quedaría recortada.
- **Fotos de los artículos — resuelto el 26/9/2026.** Cada artículo tiene
  su foto propia (ver «Fotos de los artículos», arriba). Si alguna vez hace
  falta una provisional, no usar `band-campanas.webp`: en la pantalla del
  portátil se leen cifras (gasto, ROAS) que en un artículo sobre métricas
  pasarían por resultados reales.

## Auditoría SEO del 15/11/2026 (versión nueva, en local)

En `docs/auditoria-seo-2026-11-15.md`. Sana: Lighthouse 100 en escritorio y
97-99 en móvil, JSON-LD válido, 11 URL en el sitemap. Lo principal:
1. Publicar la versión nueva y, después, pedir en Search Console la
   indexación de `/planes/`, `/proceso/` y `/preguntas/` y reenviar el sitemap.
2. Que Valeria pida restituir la ficha de Google (sigue retirada).
3. Acortar el title de `/proceso/` (73) y `/preguntas/` (70) y la description
   de `/proceso/` (176).
4. Fotos del diagnóstico en móvil: versiones de 480 px y `sizes` ajustado
   (~360 KB menos por visita).
5. Cabeceras de seguridad en `vercel.json` (sólo hay HSTS).

## Auditoría SEO: lo que queda (27/9/2026)

La auditoría está en `docs/auditoria-seo.md`, con el estado de cada
problema. Lo técnico está arreglado. Los textos nuevos (títulos de la home,
de sobre-nosotros y de los artículos, antetítulo del hero, descripción de
contacto, «O pide el diagnóstico por escrito», «Publicado el», la 404 y las
biografías) los aprobó Yerai el 27/9/2026. La página de contacto y ese
enlace salieron el 24/10/2026, con el diagnóstico por escrito. Valeria mandó sus datos el
30/9/2026 (ver «Datos de Valeria», abajo). Lo que queda:

- **Biografías.** La de Valeria ya lleva su trayectoria. Las de Yerai y
  Carlos sólo dicen qué hacen en Melero, y así se quedan de momento: Yerai
  no quiere tocarlas por ahora (1/10/2026). Si algún día se amplían, su
  trayectoria y sus perfiles públicos (LinkedIn u otros) irían en `bio` y
  en `perfiles` de `TEAM`.
- **Aviso legal y privacidad.** Identifican a la titular (Valeria Melero
  Maldonado, nombre comercial Melero Realty) con su NIF, añadido el
  28/9/2026 (`SITE.nif`). Queda **[PENDIENTE DE CONFIRMAR]** revisar con
  quien lleve lo legal si hay que publicar domicilio (LSSI-CE, art. 10). La
  casilla de consentimiento de `/contacto`, que obligaba a aceptar
  comunicaciones comerciales, desapareció con el formulario el 24/10/2026:
  la política de privacidad ya sólo habla de Stripe, Calendly, el correo y
  WhatsApp. La política ya no habla de la newsletter, que
  no existe.
- **Artículos con experiencia propia** (problema 2 de la auditoría) —
  hecho el 30/9/2026 con lo que contó Valeria: los dos artículos dicen qué
  se repite en los diagnósticos y llevan `updatedDate`.
- **Caso ARC como artículo** (problema 8) — descartado el 30/9/2026: ARC
  sale de la web. El caso es ahora MundialRooms, que empezó en septiembre
  de 2026; un artículo sobre él tendrá sentido cuando haya más que contar.
- **Páginas de servicios** (problema 9) — descartadas el 30/9/2026: Valeria
  prefiere dejar los servicios en general.
- **Google Business Profile** (problema 6): Melero encaja en las normas por
  la vía de las visitas a clientes. Falta pedir a Google que restituya la
  ficha, y la decisión es suya (ver «Datos de Valeria»).
- **Fotos de al menos 1200 px de ancho** (problema 20), en 16:9, 4:3 y 1:1,
  para Discover y para compartir. Las de ChatGPT salen a 1122 px.
- **Datos que faltan para Google:** el teléfono ya consta como teléfono
  (30/9/2026). Siguen faltando las URLs oficiales de TikTok o de una página
  de empresa en LinkedIn, **[PENDIENTE DE CONFIRMAR]** (Google enseña un
  perfil de TikTok `@melero.realty`; si es el oficial, va en
  `SITE.social` y en `sameAs`), y el estudio de palabras clave de Sevilla y
  Marbella o, en su defecto, las consultas de Search Console.

## Datos de Valeria (30/9/2026)

Respuestas a la lista que se le pidió (la del PDF del 28/9/2026). Qué se
hizo con cada una y qué sigue abierto:

- **Atención en persona.** Sí, de forma puntual, y siempre yendo ella a la
  agencia del cliente. Horario: lunes a viernes, de 9:00 a 14:00 y de
  16:00 a 18:00; sale en el pie (`SITE.horario`). *Cambió dos veces:* el
  30/9/2026 el diagnóstico por videollamada era gratuito y el presencial
  costaba 120 €; el 19/10/2026 el diagnóstico pasó a ser de pago (197 €,
  por videollamada), y el 21/10/2026 Valeria quitó el presencial suelto.
  Hoy la FAQ «¿Trabajáis presencialmente?» dice que las visitas en persona
  sólo se hacen dentro de un plan contratado (`PRODUCT.md`).
- **Ficha de Google.** Las normas de Google admiten a las empresas que
  visitan a sus clientes «estén donde estén»; las llama empresas de
  servicios locales y les pide ocultar la dirección e indicar la zona de
  servicio ([normas][gbp]). Melero encaja ahí, no como local abierto al
  público. Para pedir la restitución: dirección oculta, zona de servicio,
  el horario de arriba y el teléfono. Es un trámite en la cuenta de Google
  de la ficha: no es de código. El 30/9/2026 la ficha no aparecía en Maps.
  Mientras no vuelva, nada de `LocalBusiness` en la web.
- **Trayectoria.** En su biografía de sobre-nosotros (`TEAM`, en
  `site.ts`). El año desde el que trabaja en captación inmobiliaria venía
  en su texto como «[año]»; Yerai dijo el 30/9/2026 que es desde el año
  pasado, así que la biografía dice «desde 2025».
- **Lo que ve en los diagnósticos.** En los dos artículos, con sus
  palabras y sin nombres de clientes.
- **El caso: MundialRooms en lugar de ARC.** El 30/9/2026 la sección «Un
  caso» de la home pasó a enseñar a MundialRooms (`CASO`, en `site.ts`):
  quiénes son, los tres frentes en los que se trabaja y la reseña de su
  CEO, Damián. El 19/10/2026 se quedó en el logotipo y la reseña. Desde el
  24/10/2026 no hay sección «Un caso»: una frase literal de la reseña va
  justo debajo de la portada, con la foto de Valeria y los logotipos de
  MundialRooms y MBMA (`Testimonio.astro`); la reseña entera sigue en
  `CASO.cita` y en el dossier comercial. ARC
  sale entero: caso, +30 %, logotipo (`public/images/caso-arc.webp`,
  borrado) y cita. Sin cifras. El nombre del CEO, el permiso de
  MundialRooms y su logotipo los dio Yerai el 30/9/2026. El logotipo es
  `public/images/caso-mundialrooms.webp`: la imagen que pasó él, recortada
  al dibujo; va sobre el blanco de la sección, sin la píldora oscura que
  llevaba el de ARC (está en el historial, commit `d525b19` y anteriores).
  El trabajo empezó a principios de septiembre de 2026 (lo dijo Yerai el
  1/10/2026). La web llegó a poner «Trabajan con nosotros desde septiembre
  de 2026», en lugar del «llevan un mes» que daba Valeria, que caducaba;
  esa línea salió con la ficha del caso y hoy no aparece.
  **[PENDIENTE DE CONFIRMAR]** (en `PRODUCT.md`): el enlace a la reseña. El
  30/9/2026 la ficha de Melero no aparecía en Google Maps, así que la web
  no dice que la reseña esté en Google.
  La propuesta de la franja de la portada (`docs/`) partía del caso de ARC
  y ha quedado desfasada.
- **Teléfono.** El +34 674 82 90 42 consta como teléfono: enlace `tel:` en
  el pie de todas las páginas y `telephone` en el schema de la
  organización. WhatsApp sigue aparte.
- **Masterclass.** Todavía no está disponible; falta el enlace.
- **Servicios.** Sin página por servicio. Lo demás que contó (revisión
  quincenal, proceso transparente) lo dice la web en «El trato». El trabajo
  a medida y los contratos de 6 meses cambiaron el 19/10/2026: catálogo
  cerrado con precio publicado y permanencia según plan, 3 meses en
  Contenido y Captación y 6 en el resto (`PLANES`).

[gbp]: https://support.google.com/business/answer/3038177?hl=es

## Cambios fuera de las páginas del blog

- `Layout.astro`: prop `ogType` (los artículos van como `article`) y un
  `<slot name="head" />` para el schema del artículo. El resto de páginas no
  cambia.
- `Footer.astro`: enlace «Blog».
- `index.astro`, `home.css` y `Header.astro`: «Blog» en el menú de arriba.
  En móvil el menú esconde las anclas pero no el blog (clase `nav-keep`).
- `package.json`: script `check` y `@astrojs/check` en devDependencies, para
  poder ejecutar `npm run check`.

## Lo que avisa `npm run check`

28 errores de tipos, **todos anteriores al blog**: `CookieNotice.astro` (12),
el script del menú y del motor en `Layout.astro` (10) e `index.astro` (6).
Son scripts de navegador sin tipar (`Element` en vez de `HTMLElement`,
posibles `null`). El build no los mira y compila bien, pero `npm run check`
saldrá en rojo hasta que alguien los arregle. En los archivos del blog no hay
ninguno.

## Notas de prensa (26/11/2026)

Un artículo con `tipo: nota-prensa` comenta una noticia de un periódico:
lleva «Nota de prensa» en el antetítulo y en la lista, la `fuente`
enlazada al final (obligatoria) y el schema `NewsArticle` con `isBasedOn`.
La noticia no se copia: se resume con palabras propias, con como mucho una
cita corta entrecomillada y con su autor. Las fotos de los periódicos no se
usan (son de agencia: EFE, Europa Press…); va una de Unsplash, con licencia
libre y no de Unsplash+, y su `credito` (autor y enlace a la foto).

Primera: `/blog/ventas-caen-precios-suben-notarios-octubre/`, sobre la
noticia de elEconomista.es del 26/11/2026 (notarios, octubre). Foto de Inga
Gaile en Unsplash, recortada a 4:5 para quitar unos rótulos con texto.

Mismo día, a petición de Yerai: se borraron los dos artículos de septiembre
(`depender-de-los-portales` y `coste-por-lead-y-coste-por-cliente`, en git
si vuelven; sus URL redirigen con 308 a `/blog/` en `vercel.json`). La
sección pasó a llamarse «Notas de prensa» en el menú, el pie y la miga
(`BLOG.nombre`), con la foto de tejados de Madrid de Alex Moliski (Unsplash)
de fondo en la cabecera, a opacidad .2. Las notas van sin firma: arriba,
«Fuente: <medio>» enlazado, y de título el titular del periódico.

Tampoco se enseña el crédito de las fotos de Unsplash (Yerai, 26/11/2026):
la licencia no lo pide. Autor y enlace quedan apuntados en `credito` y en
`BLOG.portadaFoto`.

Segunda: `/blog/fomo-foop-negociar-vivienda/` (30/11/2026), sobre la
entrevista de Expansión del 29/11/2026 a Montse Cespedosa (del FOMO al
FOOP: el comprador de 2027 negociará). Expansión no deja leer la página a
WebFetch; se leyó con Chrome. El titular va con «» en `title` y literal en
`fuente.titulo`. Foto de Jakub Zerdzicki en Unsplash (llaves y monedas),
recortada a 4:5 por el centro de las llaves.

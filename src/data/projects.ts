import type { Project, ProjectStatus } from "../types/content";

/**
 * PROYECTOS
 * ---------------------------------------------------------------
 * Este es el único archivo que hay que tocar para editar proyectos.
 *
 * - `visible: false` oculta el proyecto de la home y no genera su página.
 * - `order` decide el orden dentro de su grupo (menor = antes).
 * - `group`: "destacados" | "productos" | "marcas-rd".
 * - Las imágenes van en /public/images/projects/<slug>/.
 * - Busca "TODO" para ver los datos pendientes.
 *
 * Regla: nada de métricas, clientes ni testimonios inventados.
 * Las cifras que aparecen aquí salen de la documentación de cada repositorio.
 */

export const statusLabel: Record<ProjectStatus, string> = {
  publicado: "Publicado",
  "en-uso": "En uso",
  "en-desarrollo": "En desarrollo",
  "producto-propio": "Producto propio",
  "en-diseno": "En diseño",
};

export const projects: Project[] = [
  /* ─────────────────────────────── DESTACADOS ─────────────────────────────── */
  {
    slug: "alertas-inventario",
    shortTitle: "Alertas de inventario",
    title: "Alertas de inventario para una distribuidora",
    client: "Distribuidora de dulces",
    country: "Ecuador",
    kind: "cliente",
    group: "destacados",
    order: 1,
    visible: true,
    status: "en-uso",
    highlight:
      "Revisar de 07:00 a 21:30 y no las 24 horas: nadie actúa sobre una alerta a las 3 de la mañana, y así alcanza el plan gratuito.",
    tagline:
      "Se aceptaban pedidos que no se podían cumplir porque nadie sabía que el stock se estaba acabando.",
    summary:
      "Servicio independiente que lee el inventario de un sistema externo, detecta stock bajo o negativo y avisa por Telegram, sin tocar el sistema del proveedor.",
    role: "Análisis, backend, panel web, despliegue",
    problem: [
      "La empresa trabaja con un sistema de inventario desarrollado por un proveedor externo, y ese sistema no avisa cuando un producto se está acabando.",
      "Se aceptaban pedidos imposibles de cumplir: un cliente pedía 20 unidades y en bodega quedaban 2.",
      "El stock del sistema también se desviaba del físico, porque las reposiciones no siempre se registraban.",
    ],
    constraint: [
      "Sin acceso al código del sistema ni permiso de escritura en su base de datos.",
      "Solo una API de lectura con token, que devuelve un JSON por producto y por bodega.",
      "Presupuesto de infraestructura lo más cercano a cero posible.",
    ],
    solution: [
      "Un servicio aparte consulta la API cada 30 minutos en horario laboral, con reintentos y espera progresiva si la API falla.",
      "Solo cuenta el stock vendible: la API repite cada producto en una bodega de caducados, que se descarta siempre.",
      "Cada producto se evalúa contra su umbral propio, el de la empresa o uno general, en ese orden.",
      "Las alertas llegan por un bot de Telegram, agrupadas en un solo mensaje y solo cuando un producto cambia de estado.",
      "Un panel web con inicio de sesión permite ajustar umbrales y revisar el historial y el estado del sistema.",
    ],
    decisions: [
      {
        title: "Cron en GitHub Actions, no un servidor encendido",
        body: "El chequeo crítico corre como tarea programada de GitHub Actions. No depende de que un servidor gratuito esté despierto en el momento justo.",
      },
      {
        title: "De 07:00 a 21:30, no las 24 horas",
        body: "Revisar cada 30 minutos todo el día agotaría los minutos gratuitos del mes. Y nadie actúa sobre una alerta de stock a las 3 de la mañana.",
      },
      {
        title: "Un latido semanal",
        body: "GitHub desactiva los cron de un repositorio tras 60 días sin cambios. Un mensaje fijo cada lunes convierte el silencio en señal: si no llega, algo se apagó. Si el monitoreo falla, también avisa, y avisa cuando se recupera.",
      },
      {
        title: "Avisar solo cuando algo cambia",
        body: "Un producto que sigue bajo no se repite cada media hora. Cuando las alertas se vuelven ruido, la gente deja de leerlas.",
      },
      {
        title: "Panel en el mismo dominio que la API",
        body: "Separarlo en otro dominio obligaba a relajar la cookie de sesión y perder la protección CSRF, solo para servir unos 220 KB de archivos estáticos que FastAPI ya podía servir.",
      },
      {
        title: "Conexión directa a la base, sin pooler",
        body: "El pooler de Neon en modo transacción rompe las sentencias preparadas del driver asíncrono. Con una consulta cada media hora, el pooling no aportaba nada.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL (Neon)",
      "React",
      "Telegram Bot API",
      "GitHub Actions",
      "Docker",
      "Render",
    ],
    facts: [
      { label: "Frecuencia", value: "Cada 30 min · 07:00–21:30" },
      { label: "Productos vigilados", value: "458" },
      { label: "Tests automatizados", value: "455" },
      { label: "Costo de infraestructura", value: "0 · planes gratuitos" },
    ],
    // TODO: el repositorio es privado. Si lo haces público, revisa que no
    // aparezcan nombres internos ni URLs de la API antes de enlazarlo.
    links: {},
    cover: {
      type: "screenshot",
      frame: "browser",
      light: "/images/projects/alertas-inventario/panel.webp",
      width: 2000,
      height: 1250,
      alt: "Panel «Inventario en vivo»: productos con stock negativo, bajo mínimo y en orden",
      url: "panel de inventario",
    },
    gallery: [
      {
        type: "video",
        src: "/media/alertas-inventario/video.mp4",
        poster: "/images/projects/alertas-inventario/ficha.webp",
        width: 1280,
        height: 720,
        alt: "Video de presentación del sistema de alertas de inventario",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/alertas-inventario/ficha.webp",
        width: 2000,
        height: 1125,
        alt: "Ficha de un producto: stock negativo, ventas por día de los últimos 30 días y umbral de aviso",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/alertas-inventario/alertas-stock.webp",
        width: 2000,
        height: 875,
        alt: "Productos vendidos sin stock, ordenados por gravedad",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/alertas-inventario/ajustes.webp",
        width: 2000,
        height: 1240,
        alt: "Ajustes del monitoreo: frecuencia, avisos por Telegram y umbrales, sin programar",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/alertas-inventario/catalogo.webp",
        width: 2000,
        height: 1240,
        alt: "Catálogo completo con el estado de cada producto",
      },
    ],
  },

  {
    slug: "sur-sport",
    shortTitle: "Sur Sport",
    title: "Sur Sport, sitio institucional",
    client: "Distribuidor mayorista de New Era y '47 Brand",
    country: "República Dominicana",
    kind: "cliente",
    group: "destacados",
    order: 2,
    visible: true,
    status: "publicado",
    highlight:
      "Estático a propósito: sin backend no hay nada que se caiga, que actualizar ni que pagar aparte.",
    tagline:
      "Un distribuidor mayorista necesitaba presentarse con un sitio propio, siempre activo y sin servidor que mantener.",
    summary:
      "Sitio institucional estático y bilingüe para un distribuidor mayorista de New Era y '47 Brand, desplegado en hosting cPanel con dominio .com.do.",
    role: "Diseño, desarrollo, dominio y despliegue",
    problem: [
      "La empresa necesitaba un sitio propio para presentarse ante clientes y socios mayoristas.",
      "Tenía que estar siempre activo y no depender de un backend ni de mantenimiento técnico continuo.",
    ],
    solution: [
      "Sitio de una sola página, sin backend, base de datos ni login: el resultado es una carpeta de archivos que cualquier hosting sirve.",
      "Español e inglés, con selector ES | EN.",
      "Todo el contenido vive en archivos separados de los componentes, para cambiar textos y cifras sin tocar código.",
      "Despliegue en hosting cPanel (Namecheap) con dominio .com.do.",
    ],
    decisions: [
      {
        title: "Estático a propósito",
        body: "Un sitio de presentación no necesita servidor. Sin backend no hay nada que se caiga, que actualizar ni que pagar aparte.",
      },
      {
        title: "Contenido separado del código",
        body: "Textos, cifras y enlaces están en archivos de contenido. Cambiar un teléfono o una frase no exige entender React.",
      },
      {
        title: "Una base pensada para reutilizarse",
        body: "La estructura quedó lista para otra marca del mismo sector. El sitio de Inversiones VAR se construyó sobre ella.",
      },
      {
        title: "Tipografías servidas desde el propio sitio",
        body: "Sin peticiones a servicios de fuentes de terceros: la carga es más predecible y no depende de nadie más.",
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "cPanel", "DNS"],
    facts: [
      { label: "Idiomas", value: "Español · Inglés" },
      { label: "Hosting", value: "cPanel · Namecheap" },
      { label: "Dominio", value: "sursport.com.do" },
    ],
    links: { live: "https://sursport.com.do" },
    cover: {
      type: "screenshot",
      frame: "browser",
      light: "/images/projects/sur-sport/inicio.webp",
      width: 2000,
      height: 1250,
      alt: "Portada del sitio de Sur Sport: productos originales '47 Brand y New Era al por mayor",
      url: "sursport.com.do",
    },
    gallery: [
      {
        type: "video",
        src: "/media/sur-sport/video.mp4",
        poster: "/media/sur-sport/poster.jpg",
        width: 1280,
        height: 720,
        alt: "Video de presentación del sitio de Sur Sport",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/sur-sport/catalogo.webp",
        width: 2000,
        height: 1682,
        alt: "Catálogo: los modelos de New Era y '47 Brand que más se venden",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/sur-sport/contacto.webp",
        width: 2000,
        height: 1289,
        alt: "Sección de contacto con datos de la empresa y formulario comercial",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/sur-sport/formulario.webp",
        width: 1152,
        height: 1470,
        alt: "Formulario para solicitar una relación comercial",
      },
      {
        type: "screenshot",
        frame: "phone",
        light: "/images/projects/sur-sport/mobile.webp",
        width: 780,
        height: 1688,
        alt: "El sitio en un teléfono",
      },
    ],
  },

  /* ─────────────────────────────── PRODUCTOS PROPIOS ─────────────────────────────── */
  {
    slug: "horario",
    shortTitle: "Horario",
    title: "Horario, planificador de tiempo",
    client: "Producto propio",
    country: "Remoto",
    kind: "propio",
    group: "productos",
    order: 1,
    visible: true,
    status: "producto-propio",
    // TODO: añade statusNote cuando definas la etapa (p. ej. "En beta privada").
    highlight:
      "Si el día no alcanza, lo dice y el usuario elige qué recortar. Nunca mueve ni borra nada por su cuenta.",
    tagline:
      "Encajar estudio, idiomas y ejercicio alrededor del trabajo, sin que la aplicación decida por ti.",
    summary:
      "Aplicación web que ubica las actividades flexibles en los huecos libres alrededor de los bloques fijos y avisa antes de cada una. Si el día no alcanza, lo dice y deja que el usuario elija qué recortar.",
    role: "Producto, backend, frontend, infraestructura",
    problem: [
      "Organizar el día alrededor del trabajo con varias metas a la vez (estudio por tema, idiomas, ejercicio) obliga a recalcular el plan a mano cada semana.",
      "Un planificador que mueve o borra actividades por su cuenta hace que el usuario deje de confiar en el plan.",
    ],
    solution: [
      "El usuario define bloques fijos (trabajo, clases) y actividades flexibles con el tiempo que quiere dedicarles.",
      "Horario recomienda en qué huecos libres ubicar cada actividad flexible.",
      "Si lo pedido no cabe en el día, informa qué falta y por qué, y sugiere opciones.",
      "Recordatorios de la actividad siguiente por Telegram o email.",
      "Vista semanal, progreso por categoría e historial. Interfaz en español e inglés, con modo claro y oscuro.",
    ],
    decisions: [
      {
        title: "El usuario mantiene el control",
        body: "Horario nunca recorta, mueve ni elimina nada por sí solo. Cuando el día no alcanza, muestra el conflicto y la decisión queda en manos de quien hace el plan.",
      },
      {
        title: "Un solo proceso para los recordatorios",
        body: "Los recordatorios y el bot corren en un único worker, para que ningún aviso salga duplicado. La API, en cambio, sí puede escalar horizontalmente.",
      },
      {
        title: "Sin Redis",
        body: "Los límites de peticiones y las sesiones viven en PostgreSQL. Es una pieza menos que desplegar, pagar y vigilar.",
      },
      {
        title: "Arranque seguro en producción",
        body: "La API se niega a arrancar si faltan secretos, el SMTP o HTTPS, y registra el motivo. Un despliegue mal configurado falla en voz alta, no en silencio.",
      },
      {
        title: "Integración continua con el stack completo",
        body: "Cada push ejecuta los tests contra PostgreSQL, comprueba que las migraciones coincidan con los modelos, audita dependencias y levanta todo el stack detrás de Caddy para verificarlo.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Telegram Bot API",
      "Docker Compose",
      "Caddy",
    ],
    facts: [
      { label: "Visión", value: "Producto por suscripción" },
      { label: "Idiomas", value: "Español · Inglés" },
      { label: "Avisos", value: "Telegram · Email" },
    ],
    // TODO: repositorio privado. Añade `repo` si lo haces público.
    links: {},
    cover: {
      type: "screenshot",
      frame: "browser",
      light: "/images/projects/horario/week-light.webp",
      width: 2400,
      height: 1500,
      alt: "Vista semanal de Horario: bloques fijos, actividades flexibles y metas",
      dark: "/images/projects/horario/week-dark.webp",
      url: "horario · semana",
    },
    gallery: [
      {
        type: "video",
        src: "/media/horario/video.mp4",
        poster: "/media/horario/poster.jpg",
        width: 1280,
        height: 720,
        alt: "Video de presentación de Horario",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/horario/plan.webp",
        width: 1200,
        height: 1050,
        alt: "Plan del día: Horario propone dónde encajar cada actividad y avisa si no cabe todo",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/horario/history-light.webp",
        width: 1600,
        height: 882,
        alt: "Progreso: horas hechas, cumplimiento de metas y comparación con la semana anterior",
        dark: "/images/projects/horario/history-dark.webp",
      },
      {
        type: "screenshot",
        frame: "phone",
        light: "/images/projects/horario/phone-light.webp",
        width: 780,
        height: 1688,
        alt: "Horario en el teléfono",
        dark: "/images/projects/horario/phone-dark.webp",
      },
    ],
  },

  {
    slug: "finanzas-personales",
    shortTitle: "Finanzas personales",
    title: "Finanzas personales para ingresos variables",
    client: "Producto propio",
    country: "Remoto",
    kind: "propio",
    group: "productos",
    order: 2,
    visible: true,
    status: "producto-propio",
    statusNote: "En uso personal",
    highlight:
      "Las reglas viven en un archivo YAML, no en el código, y dejan traza de cuál se aplicó.",
    tagline:
      "El método 50/30/20 asume un sueldo fijo. Un freelancer cobra distinto cada mes.",
    summary:
      "Aplicación de presupuesto basada en el método 50/30/20 y adaptada a ingresos variables, con motor de reglas, metas, deudas, varias monedas y registro de gastos desde Telegram.",
    role: "Producto, backend, frontend, automatización",
    problem: [
      "El método 50/30/20 parte de un ingreso mensual fijo. Con ingresos de freelance, un presupuesto calculado a principio de mes deja de servir a mitad de mes.",
      "Cobrar y gastar en rublos, dólares y pesos colombianos hace difícil saber cuánto dinero hay en realidad.",
    ],
    solution: [
      "No hay presupuesto fijo: lo sugerido para cada bloque se calcula en tiempo real con los ingresos registrados en el mes.",
      "Un motor de recomendaciones basado en reglas decide a dónde dirigir el 20 %, con el fondo de emergencia como meta separada.",
      "Gastos fijos y variables, historial mensual comparativo y reporte mensual automático en PDF.",
      "Comparador de estrategias de pago de deudas: bola de nieve contra avalancha.",
      "Registro de gastos desde Telegram con frases libres («gasté 15000 en mercado») a través de n8n.",
    ],
    decisions: [
      {
        title: "Reglas en un archivo, no en el código",
        body: "Cada regla tiene prioridad, condición y acción en YAML. Se valida al arrancar y deja traza de qué regla coincidió y cuál se aplicó.",
      },
      {
        title: "Tasa de cambio congelada por movimiento",
        body: "Cada transacción guarda la tasa del momento en que se registró. Actualizar una tasa no reescribe el historial.",
      },
      {
        title: "Dinero como decimal de punta a punta",
        body: "Nada de números de coma flotante: Decimal en el backend y cadenas formateadas con Intl en el frontend.",
      },
      {
        title: "n8n solo reenvía",
        body: "Toda la lógica del bot vive en el backend. n8n recibe el mensaje y devuelve la respuesta, así que cambiar de canal no obliga a reescribir nada.",
      },
      {
        title: "Nada se guarda sin confirmación",
        body: "Lo que el bot no interpreta con certeza queda pendiente hasta confirmarlo o descartarlo desde el chat, y el último movimiento siempre se puede deshacer.",
      },
      {
        title: "Un fondo de emergencia que se ajusta solo",
        body: "Su objetivo es el promedio de gastos fijos multiplicado por N meses: sube o baja con los gastos reales y nunca se da por terminado.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "n8n",
      "Telegram Bot API",
    ],
    facts: [
      { label: "Monedas", value: "RUB · USD · COP" },
      { label: "Entrada de datos", value: "Web · Telegram" },
      { label: "Reporte", value: "PDF mensual" },
    ],
    links: {},
    cover: {
      type: "screenshot",
      frame: "browser",
      light: "/images/projects/finanzas-personales/portada.webp",
      width: 2000,
      height: 1250,
      alt: "Resumen del mes: disponible, ingresos, gastos y reparto 50/30/20",
      url: "finanzas · resumen",
    },
    gallery: [
      {
        type: "video",
        src: "/media/finanzas-personales/video.mp4",
        poster: "/media/finanzas-personales/poster.jpg",
        width: 1280,
        height: 720,
        alt: "Video de presentación de la aplicación de finanzas",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/finanzas-personales/resumen.webp",
        width: 2000,
        height: 1560,
        alt: "Resumen completo del mes: reparto 50/30/20, recomendación y últimos movimientos",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/finanzas-personales/cuentas.webp",
        width: 2000,
        height: 1560,
        alt: "Cuentas en pesos, dólares y rublos, cada una con su saldo y extracto",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/finanzas-personales/gastos.webp",
        width: 2000,
        height: 1490,
        alt: "Gastos del mes clasificados por categoría y tipo",
      },
    ],
  },

  /* ─────────────────────────────── MARCAS EN REPÚBLICA DOMINICANA ─────────────────────────────── */
  {
    slug: "inversiones-var",
    shortTitle: "Inversiones VAR",
    title: "Inversiones VAR, sitio institucional",
    client: "Venta de producto New Era original",
    country: "República Dominicana",
    kind: "cliente",
    group: "marcas-rd",
    order: 1,
    visible: true,
    status: "publicado",
    highlight:
      "Reutilizar la base, no la identidad: cambia todo lo que el visitante ve como marca.",
    tagline:
      "Una empresa del mismo sector, otra marca: misma base técnica que Sur Sport, identidad propia.",
    summary:
      "Sitio institucional estático para una empresa de venta de producto New Era en República Dominicana, construido sobre la base del sitio de Sur Sport y con formulario de contacto que funciona en el propio hosting.",
    role: "Desarrollo, contenido, despliegue",
    problem: [
      "Una segunda empresa del mismo sector necesitaba su sitio institucional.",
      "Mismo tipo de negocio y mismas necesidades que Sur Sport, pero con su propia marca.",
    ],
    solution: [
      "Misma estructura que Sur Sport, con identidad propia: rojo de acento, fotografía y textos de la marca.",
      "Formulario de contacto procesado en el hosting cPanel con PHP, sin servicios externos, con respuesta directa al correo del cliente.",
      "Scripts que convierten las fotos al tamaño y formato del sitio y regeneran el favicon y la imagen para redes.",
      "Un comando genera el paquete listo para subir a cPanel.",
    ],
    decisions: [
      {
        title: "Reutilizar la base, no la identidad",
        body: "La estructura, el despliegue y la forma de editar contenido son los mismos que en Sur Sport. Lo que cambia es todo lo que el visitante ve como marca.",
      },
      {
        title: "Formulario sin terceros",
        body: "El hosting ya ejecuta PHP. Un script propio envía los mensajes por correo y evita depender de un servicio externo con sus límites y costos.",
      },
      {
        title: "Todo el contenido en un solo archivo",
        body: "Teléfono, textos, cifras y opciones del formulario están en un archivo, en el mismo orden que la página.",
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PHP", "cPanel"],
    links: { live: "https://inversionesvar.com.do/" },
    cover: {
      type: "screenshot",
      frame: "browser",
      light: "/images/projects/inversiones-var/inicio.webp",
      width: 2000,
      height: 1250,
      alt: "Portada del sitio de Inversiones VAR: gorras originales New Era al por mayor",
      url: "inversionesvar.com.do",
    },
    gallery: [
      {
        type: "video",
        src: "/media/inversiones-var/video.mp4",
        poster: "/media/inversiones-var/poster.jpg",
        width: 1280,
        height: 720,
        alt: "Video de presentación de Inversiones VAR",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/inversiones-var/productos.webp",
        width: 2000,
        height: 1800,
        alt: "Catálogo por categorías: 59FIFTY, 9FORTY, 9FIFTY, ropa y accesorios",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/inversiones-var/beneficios.webp",
        width: 2000,
        height: 835,
        alt: "Beneficios para socios mayoristas",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/inversiones-var/contacto.webp",
        width: 2000,
        height: 1385,
        alt: "Contacto con formulario, teléfono y mapa",
      },
      {
        type: "screenshot",
        frame: "phone",
        light: "/images/projects/inversiones-var/mobile.webp",
        width: 780,
        height: 1688,
        alt: "El sitio en un teléfono",
      },
    ],
  },

  {
    slug: "doseli",
    shortTitle: "Doseli",
    title: "Doseli, sitio web e identidad visual",
    client: "Tienda de New Era y '47 Brand",
    country: "República Dominicana",
    kind: "cliente",
    group: "marcas-rd",
    order: 2,
    visible: true,
    status: "en-desarrollo",
    highlight:
      "Español e inglés son dos páginas reales, para que cada idioma aparezca por separado en buscadores.",
    tagline:
      "Una tienda nueva sin marca todavía: el logo tenía que existir antes que el sitio.",
    summary:
      "Exploración del logo y sitio de presentación para una tienda de New Era y '47 Brand en República Dominicana. La paleta del sitio sale directamente del logo.",
    role: "Exploración de logo, diseño, desarrollo, dominio",
    problem: [
      "Una tienda nueva necesitaba identidad visual y sitio web al mismo tiempo.",
      "Sin un logo definido, no había de dónde sacar colores ni tono para el sitio.",
    ],
    solution: [
      "Exploración del logo. El concepto elegido es una «D» itálica con corte diagonal, en negro (#0B0B0B) y lima (#C6F432).",
      "La paleta del sitio se deriva de esos dos colores.",
      "Sitio estático en español (/) e inglés (/en/), como dos páginas reales.",
      "Formulario de contacto con campo trampa, verificación de origen y límite de envíos por visitante.",
      "Dominio adicional doseli.com.do, registrado en NIC.do y configurado en cPanel.",
    ],
    decisions: [
      {
        title: "Un idioma, una página",
        body: "Español e inglés son dos páginas reales y no un cambio de textos en el navegador, para que cada idioma aparezca por separado en buscadores.",
      },
      {
        title: "Afirmaciones que dependen del cliente",
        body: "Textos como «100 % original» están detrás de un interruptor y solo se activan cuando el cliente lo confirma. El sitio no promete lo que nadie ha verificado.",
      },
      {
        title: "Antispam sin captcha",
        body: "Campo trampa, origen verificado y un máximo de cinco envíos por hora por visitante. El formulario no guarda mensajes en el servidor.",
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PHP", "cPanel", "NIC.do"],
    facts: [
      { label: "Colores del logo", value: "#0B0B0B · #C6F432" },
      { label: "Idiomas", value: "Español · Inglés" },
    ],
    links: { live: "https://doseli.com.do/" },
    cover: {
      type: "screenshot",
      frame: "browser",
      light: "/images/projects/doseli/inicio.webp",
      width: 2000,
      height: 1250,
      alt: "Portada del sitio de Doseli: «Corona tu calle» junto a la D del logo",
      url: "doseli.com.do",
    },
    gallery: [
      {
        type: "video",
        src: "/media/doseli/video.mp4",
        poster: "/media/doseli/poster.jpg",
        width: 1280,
        height: 720,
        alt: "Video de presentación del sitio de Doseli",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/doseli/nosotros.webp",
        width: 2000,
        height: 1624,
        alt: "Sección «La gorra manda»: quiénes son, en dos párrafos y dos cifras",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/doseli/colecciones.webp",
        width: 2000,
        height: 1639,
        alt: "Colecciones: cada silueta con su descripción y consulta directa",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/doseli/marcas.webp",
        width: 2000,
        height: 1726,
        alt: "Las dos marcas: '47 Brand y New Era",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/doseli/talla.webp",
        width: 2000,
        height: 929,
        alt: "Buscador interactivo de talla",
      },
      {
        type: "screenshot",
        frame: "browser",
        light: "/images/projects/doseli/contacto.webp",
        width: 2000,
        height: 1200,
        alt: "Contacto con llamada, correo, dirección y horario",
      },
      {
        type: "screenshot",
        frame: "phone",
        light: "/images/projects/doseli/movil.webp",
        width: 780,
        height: 1688,
        alt: "El sitio en un teléfono",
      },
    ],
  },

  /* ─────────────────────────────── OCULTO ─────────────────────────────── */
  {
    slug: "reservas-profesores",
    shortTitle: "Reservas para profesores",
    title: "Sistema de reservas para profesores",
    client: "Producto propio",
    country: "Remoto",
    kind: "propio",
    group: "productos",
    order: 3,
    // Pon `true` para mostrarlo.
    visible: false,
    status: "en-diseno",
    tagline: "Reservar clases entre zonas horarias distintas sin hacer cuentas a mano.",
    summary:
      "Reserva y reprogramación de clases sobre los horarios libres del profesor, con conversión automática de zonas horarias.",
    problem: [
      "Coordinar clases entre profesor y estudiantes en zonas horarias distintas (por ejemplo, Moscú y Nueva York) genera errores y mensajes de ida y vuelta.",
    ],
    solution: [
      "Registro de estudiantes y profesor.",
      "Reserva y reprogramación de clases sobre los horarios libres del profesor, con bloqueo de horas ocupadas.",
      "Conversión automática de zonas horarias y calendario visual.",
      "Notificaciones al profesor.",
    ],
    decisions: [],
    stack: [],
    links: {},
    cover: { type: "placeholder", label: "Diseño en curso" },
  },
];

const groupRank = { destacados: 0, productos: 1, "marcas-rd": 2 } as const;

/** Proyectos visibles en el orden de la home: por grupo y luego por `order`. */
export const visibleProjects = projects
  .filter((p) => p.visible)
  .sort((a, b) => groupRank[a.group] - groupRank[b.group] || a.order - b.order);

export function getProject(slug: string) {
  return visibleProjects.find((p) => p.slug === slug);
}

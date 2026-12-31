const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export default {
  home: 'Páme, ir al inicio',
  help: 'Ayuda',
  compare: 'Comparativa',
  install: 'Instalar en Google Play',
  sources: 'Fuentes',
  date: (iso) => {
    const [year, month, day] = iso.split('-').map(Number);
    return `${day} de ${MONTHS[month - 1]} de ${year}`;
  },
  versus: (name) => `Páme o ${name}`,
  better: (name) => `Lo que ${name} hace mejor`,
  move: (name) => `Pasarte desde ${name}`,
  moveMore:
    'Después abre los ajustes de Páme, pulsa <strong>Importar</strong> en <strong>Datos</strong> y elige el archivo. <a href="%home%help/import-export/">Importación paso a paso</a>',
  checked: (name, date) =>
    `Páme es nuestra app. Los datos sobre ${name} vienen de sus propias páginas y fichas de tienda, consultadas el ${date}. No hemos probado la app nosotros mismos.`,
  prices: 'Los precios son los del App Store de EE. UU. y cambian según el país.',
  rows: {
    price: 'Precio',
    limits: 'Límites de la versión gratuita',
    devices: 'Dispositivos',
    plans: 'Planes ya hechos',
    next: 'Calcula tu próximo peso',
    plates: 'Calculadora de discos',
    account: 'Cuenta',
    export: 'Exportación',
  },
  cells: {
    pame: {
      price: 'Gratis',
      limits: 'Hoy ninguno. Extras como la sincronización podrían costar dinero más adelante.',
      devices: 'Android, navegador',
      plans: '9 de Páme y 6 conocidos',
      next: 'Sí, según la regla de tu plan',
      plates: 'Sí',
      account: 'No hace falta',
      export: 'Copia de seguridad (.pame), sin CSV',
    },
    strong: {
      price: 'Gratis, PRO por {month} al mes o {year} al año',
      limits: '{routines} plantillas, no todas las gráficas',
      devices: 'iPhone, Android, Apple Watch, Wear OS',
      plans: 'Algunas plantillas de ejemplo',
      next: 'Su ayuda no lo menciona',
      plates: 'Solo con PRO',
      account: 'Obligatoria',
      export: 'CSV',
    },
    hevy: {
      price: 'Gratis, Pro por {month} al mes, {year} al año o {lifetime} en un solo pago',
      limits: '{routines} rutinas, {exercises} ejercicios propios, {months} meses de estadísticas',
      devices: 'iPhone, iPad, Android, Apple Watch, Wear OS, navegador',
      plans: 'Biblioteca de rutinas y programas',
      next: 'Solo con Pro, en los programas de Hevy Trainer',
      plates: 'Sí',
      account: 'Obligatoria',
      export: 'CSV',
    },
    fitnotes: {
      price: 'Gratis',
      limits: 'Más tipos de ejercicio y unidades por ejercicio requieren la app de pago Supporter',
      devices: 'Android',
      plans: 'No menciona ninguno, creas tus propias rutinas',
      next: 'Su ayuda no lo menciona',
      plates: 'Sí',
      account: 'No hace falta',
      export: 'CSV y copia de seguridad',
    },
    boostcamp: {
      price: 'Gratis, Pro por {month} al mes o {year} al año',
      limits: '{plates} usos de la calculadora de discos, sin Auto Progression',
      devices: 'iPhone, iPad, Android, Apple Watch, editor de programas en el navegador',
      plans: 'Más de {programs}, {coach} de ellos gratuitos y de entrenadores',
      next: 'Solo con Pro (Auto Progression)',
      plates: '{plates} usos gratis, sin límite con Pro',
      account: 'Obligatoria',
      export: 'Sin función de exportación, CSV por correo si lo pides',
    },
  },
  hub: {
    title: 'Páme frente a Strong, Hevy, FitNotes y Boostcamp',
    description:
      'Páme, Strong, Hevy, FitNotes y Boostcamp en una tabla: precio, límites gratuitos, dispositivos, planes, progresión, cuenta y exportación.',
    h1: 'Comparativa de apps de entrenamiento',
    missing: 'Lo que Páme no tiene',
    missingText:
      'No hay app para iPhone ni para reloj, tampoco sincronización entre dispositivos, comunidad ni exportación a CSV. Si necesitas algo de esto, te conviene más otra app de la tabla.',
    checked: (date) =>
      `Páme es nuestra app. Los datos sobre las demás vienen de sus propias páginas y fichas de tienda, consultadas el ${date}. No las hemos probado nosotros mismos. Los enlaces están en cada comparación.`,
  },
  pages: {
    strong: {
      title: 'Páme o Strong: dos apps de entrenamiento comparadas',
      description:
        'Strong funciona en iPhone y reloj y exporta a CSV. Páme es gratis, no pide cuenta y calcula tu próximo peso. Precios y límites.',
      takePame: 'Páme te conviene si entrenas con un Android y quieres que la app calcule tu próximo peso.',
      takeOther: 'Strong te conviene si usas iPhone o reloj, o si quieres tus entrenamientos en varios dispositivos.',
      other: [
        'Funciona en iPhone, Apple Watch y Wear OS. Páme no tiene app para ninguno de ellos.',
        'Tu cuenta mantiene los entrenamientos sincronizados entre dispositivos. Páme no sincroniza.',
        'Exporta tus entrenamientos a CSV para abrirlos en una hoja de cálculo. Páme solo crea su propia copia de seguridad.',
      ],
      pame: [
        'Calcula el peso y las repeticiones de la próxima sesión con la regla de tu plan. En la ayuda de Strong no hemos encontrado esa función.',
        'Guardas todos los planes que quieras. La versión gratuita de Strong llega hasta {routines} plantillas.',
        'La calculadora de discos y la de calentamiento son gratis. En Strong, las dos forman parte de PRO.',
        'Puedes empezar sin cuenta.',
      ],
      move: 'En Strong para Android, abre los ajustes y pulsa <strong>Export Data</strong>.',
    },
    hevy: {
      title: 'Páme o Hevy: límites gratuitos, planes y progresión',
      description:
        'Hevy tiene comunidad y apps para reloj y iPhone. Páme calcula tu próximo peso gratis y sin cuenta. Comparación con fuentes.',
      takePame: 'Páme te conviene si sigues un plan y quieres que suba tus pesos sin suscripción.',
      takeOther: 'Hevy te conviene si quieres compartir tus entrenamientos con amigos, o si usas iPhone o reloj.',
      other: [
        'Puedes seguir a tus amigos, copiar sus rutinas y compararte en clasificaciones. Páme no tiene comunidad.',
        'Funciona en iPhone, iPad, Apple Watch y Wear OS. Páme no tiene app para ninguno de ellos.',
        'Tus entrenamientos se guardan en tu cuenta, así que los ves en todos tus dispositivos.',
        'Exporta entrenamientos y medidas a CSV.',
      ],
      pame: [
        'Calcula tu próximo peso gratis, también en tus propios planes. Hevy solo lo hace en los programas de Hevy Trainer, que forma parte de Pro.',
        'Guardas todos los planes y ejercicios propios que quieras. La versión gratuita de Hevy llega hasta {routines} rutinas y {exercises} ejercicios propios.',
        'Las estadísticas llegan hasta tu primer entrenamiento. La versión gratuita de Hevy muestra {months} meses.',
        'Puedes empezar sin cuenta.',
      ],
      move: 'En Hevy, abre <strong>Profile</strong> y luego <strong>Settings</strong>, <strong>Export &amp; Import Data</strong>, <strong>Export Data</strong> y <strong>Export Workouts</strong>.',
    },
    fitnotes: {
      title: 'Páme o FitNotes: dos apps gratis para Android',
      description:
        'Las dos son gratis, sin anuncios y sin cuenta. FitNotes exporta a CSV, Páme trae planes de entrenamiento y calcula tu próximo peso.',
      takePame: 'Páme te conviene si quieres un plan que te diga el peso de la próxima sesión.',
      takeOther: 'FitNotes te conviene si planificas por tu cuenta y buscas un diario sencillo.',
      other: [
        'Exporta tus entrenamientos a CSV para abrirlos en una hoja de cálculo. Páme solo crea su propia copia de seguridad.',
        'Puede guardar una copia en Google Drive después de cada entrenamiento. En Páme creas la copia tú o usas la copia de seguridad de Android.',
        'Tiene calculadoras aparte para tu máximo (1RM) y para series por porcentaje.',
      ],
      pame: [
        'Calcula el peso y las repeticiones de la próxima sesión con la regla de tu plan. En la ayuda de FitNotes no hemos encontrado esa función.',
        'Trae 15 planes, y tres de los nuestros no necesitan barra. En FitNotes creas tú las rutinas.',
        'Una figura 3D animada te enseña cómo se hacen más de 400 ejercicios.',
        'También funciona en el navegador, donde los entrenamientos se guardan aparte de los del teléfono.',
      ],
      move: 'En FitNotes, abre los ajustes y pulsa <strong>Spreadsheet Export</strong>. Elige los datos de entrenamiento y guarda el archivo CSV.',
    },
    boostcamp: {
      title: 'Páme o Boostcamp: programas y progresión comparados',
      description:
        'Boostcamp tiene más de 14.000 programas. Páme tiene 15 y calcula tu próximo peso gratis y sin cuenta. Precios y límites.',
      takePame: 'Páme te conviene si te basta con unos pocos planes y quieres progresión automática gratis.',
      takeOther: 'Boostcamp te conviene si quieres elegir entre muchos programas, también de entrenadores.',
      other: [
        'Su biblioteca tiene más de {programs} programas, y {coach} programas de entrenadores son gratis. Páme tiene 15 planes.',
        'Funciona en iPhone, iPad y Apple Watch. Páme no tiene app para ninguno de ellos.',
        'Puedes crear programas en el ordenador y entrenar con ellos en el teléfono. En Páme pasas los planes de un dispositivo a otro como archivo.',
      ],
      pame: [
        'Calcula tu próximo peso gratis. En Boostcamp, Auto Progression forma parte de Pro.',
        'La calculadora de discos no tiene límite. La versión gratuita de Boostcamp incluye {plates} usos.',
        'Puedes empezar sin cuenta.',
        'La app está en seis idiomas, también en español. Para Boostcamp, el App Store solo indica inglés.',
      ],
      move: 'Boostcamp no tiene función de exportación. Puedes pedir tus datos por correo, así conseguimos los nuestros. Recibes un archivo CSV que solo contiene los entrenamientos. La extensión de navegador no oficial «Boostcamp Exporter» te da un archivo JSON que también incluye tu plan actual y las series de calentamiento.',
    },
  },
  gzclp: {
    title: 'GZCLP: series, escalones y qué hacer cuando fallas',
    description:
      'Cómo funciona GZCLP: T1, T2 y T3, cuatro sesiones que se alternan, cuándo sube el peso y qué escalón sigue a un fallo.',
    h1: 'GZCLP explicado',
    body: [
      'GZCLP es un programa para principiantes de Cody LeFever. Cada sesión tiene un ejercicio pesado (T1), uno con peso medio (T2) y uno ligero (T3).',
      '# Series y repeticiones',
      [
        ['Escalón', 'T1', 'T2', 'T3'],
        ['1', '5×3+', '3×10', '3×15+'],
        ['2', '6×2+', '3×8', 'no hay'],
        ['3', '10×1+', '3×6', 'no hay'],
      ],
      '5×3 significa cinco series de tres repeticiones. El signo más indica que en la última serie haces todas las repeticiones limpias que puedas.',
      '# Las cuatro sesiones',
      [
        ['Sesión', 'T1', 'T2', 'T3'],
        ['A1', 'Sentadilla', 'Press de banca', 'Jalón al pecho'],
        ['B1', 'Press de hombros', 'Peso muerto', 'Remo con mancuernas'],
        ['A2', 'Press de banca', 'Sentadilla', 'Jalón al pecho'],
        ['B2', 'Peso muerto', 'Press de hombros', 'Remo con mancuernas'],
      ],
      'Con tres días por semana haces A1, B1 y A2 la primera semana y sigues con B2 la segunda. Con cuatro días haces cada sesión una vez por semana.',
      '# Cuándo sube el peso',
      'Si completas todas las repeticiones de T1 o T2, la próxima vez sumas 2,5 kg en press de banca y press de hombros, y 5 kg en sentadilla y peso muerto. En T3 el peso sube cuando llegas a 25 repeticiones en la última serie.',
      '# Si te faltan repeticiones',
      'Mantienes el peso y pasas al siguiente escalón. Así queda en Páme con la sentadilla como T1:',
      [
        ['Peso', 'Escalón', 'Resultado', 'La próxima vez'],
        ['100 kg', '5×3+', 'conseguido', '105 kg, 5×3+'],
        ['105 kg', '5×3+', 'fallo', '105 kg, 6×2+'],
        ['105 kg', '6×2+', 'fallo', '105 kg, 10×1+'],
        ['105 kg', '10×1+', 'fallo', '95 kg, 5×3+'],
      ],
      'En T2, después de fallar en 3×6 vuelves a 3×10. Páme toma tu último peso de 3×10 y suma 5 kg, o 7,5 kg en sentadilla y peso muerto.',
      'Puedes probar tus propios aciertos y fallos en la <a href="%home%#progression">demo de la página de inicio</a>.',
      '# GZCLP en Páme',
      'Páme trae GZCLP para tres y para cuatro días. Introduces los pesos iniciales en el primer entrenamiento. A partir de ahí la app sube el peso, cambia de escalón tras un fallo y muestra los discos de cada lado.',
      'Dos cosas son distintas del original. Páme suma las repeticiones de todas las series, así que una última serie fuerte compensa una floja. Y tras fallar en 10×1+, Cody LeFever te hace buscar un nuevo máximo de cinco repeticiones y volver a empezar con el 85&nbsp;%. Páme omite la prueba y quita un 10&nbsp;%. El plan de la app es una versión no oficial.',
      'En noviembre de 2026, Liftosaur, que también es una app de entrenamiento, probó GZCLP en 19 apps. Tres cambiaron de escalón por sí solas tras una serie fallada. Páme no estaba en esa prueba, pero también lo hace.',
      'Otros programas: <a href="%home%nsuns/">nSuns LP</a> y <a href="%home%ppl/">PPL</a>',
      '<a href="%home%help/plans/">Todos los planes de Páme</a>',
    ],
  },
};

import type { Recipe } from '../types/domain';

export const RECIPES: Recipe[] = [
  // ===================== COCINA VEGANA (6) =====================
  {
    id: 'bowl-quinoa-garbanzo',
    cookbookSlug: 'cocina-vegana',
    title: 'Bowl de Quinoa y Garbanzos Especiados',
    description:
      'Quinoa esponjosa con garbanzos crujientes al pimentón ahumado, aguacate y aderezo cremoso de tahini y limón.',
    imageUrl:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    tag: 'Completo',
    prepMinutes: 10,
    cookMinutes: 15,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'v1-1', name: 'Quinoa enjuagada', quantity: 150, unit: 'g' },
      { id: 'v1-2', name: 'Garbanzos cocidos y escurridos', quantity: 240, unit: 'g' },
      { id: 'v1-3', name: 'Aguacate maduro', quantity: 1, unit: 'pza' },
      { id: 'v1-4', name: 'Pimentón ahumado', quantity: 1, unit: 'cdta' },
      { id: 'v1-5', name: 'Tahini (pasta de ajonjolí)', quantity: 2, unit: 'cdas' },
      { id: 'v1-6', name: 'Jugo de limón', quantity: 2, unit: 'cdas' },
      { id: 'v1-7', name: 'Aceite de oliva', quantity: 1, unit: 'cda' },
    ],
    steps: [
      {
        order: 1,
        title: 'Cocer la quinoa',
        instruction:
          'Coloca la quinoa en una olla con el doble de agua y una pizca de sal. Lleva a hervor, baja el fuego al mínimo y tapa.',
        timerSeconds: 720,
        tip: 'No destapes la olla durante la cocción para que el grano quede suelto.',
      },
      {
        order: 2,
        title: 'Dorar los garbanzos',
        instruction:
          'Seca bien los garbanzos con papel absorbente. Saltéalos en sartén caliente con aceite de oliva, pimentón ahumado y sal hasta que queden crujientes.',
        timerSeconds: 360,
      },
      {
        order: 3,
        title: 'Preparar aderezo de tahini',
        instruction:
          'Mezcla el tahini, el jugo de limón, una pizca de sal y 2 cucharadas de agua tibia hasta lograr una textura cremosa.',
      },
      {
        order: 4,
        title: 'Montar el bowl',
        instruction:
          'Sirve la quinoa como base, agrega los garbanzos calientes, láminas de aguacate y baña con el aderezo de tahini.',
      },
    ],
  },
  {
    id: 'pasta-cremosa-aguacate',
    cookbookSlug: 'cocina-vegana',
    title: 'Pasta Cremosa de Aguacate y Albahaca',
    description:
      'Salsa verde sedosa hecha en frío mientras se cuece la pasta, con toque cítrico y ajo suave.',
    imageUrl:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
    tag: 'Salsa en frío',
    prepMinutes: 8,
    cookMinutes: 10,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'v2-1', name: 'Pasta corta o espagueti', quantity: 200, unit: 'g' },
      { id: 'v2-2', name: 'Aguacate maduro', quantity: 1, unit: 'pza' },
      { id: 'v2-3', name: 'Hojas de albahaca fresca', quantity: 1, unit: 'taza' },
      { id: 'v2-4', name: 'Diente de ajo pequeño', quantity: 1, unit: 'pza' },
      { id: 'v2-5', name: 'Jugo de limón', quantity: 2, unit: 'cdas' },
      { id: 'v2-6', name: 'Aceite de oliva extra virgen', quantity: 2, unit: 'cdas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Cocer la pasta al dente',
        instruction:
          'Hierve abundante agua con sal y cuece la pasta según el empaque hasta que esté al dente. Reserva media taza del agua de cocción.',
        timerSeconds: 540,
      },
      {
        order: 2,
        title: 'Licuar la salsa verde',
        instruction:
          'Procesa aguacate, albahaca, ajo, jugo de limón, aceite de oliva y sal hasta obtener una crema tersa.',
        tip: 'Agrega 2 cucharadas del agua caliente de la pasta si quieres una salsa más ligera.',
      },
      {
        order: 3,
        title: 'Integrar fuera del fuego',
        instruction:
          'Mezcla la pasta escurrida con la salsa de aguacate fuera del fuego para conservar el color verde brillante y sirve de inmediato.',
      },
    ],
  },
  {
    id: 'tacos-coliflor-crujiente',
    cookbookSlug: 'cocina-vegana',
    title: 'Tacos de Coliflor Rostizada',
    description:
      'Floretes de coliflor dorados al sartén con comino y limón, servidos en tortilla de maíz con col morada.',
    imageUrl:
      'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80',
    tag: 'Crujientes',
    prepMinutes: 8,
    cookMinutes: 12,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'v3-1', name: 'Coliflor en floretes pequeños', quantity: 300, unit: 'g' },
      { id: 'v3-2', name: 'Tortillas de maíz', quantity: 6, unit: 'pzas' },
      { id: 'v3-3', name: 'Col morada fileteada', quantity: 1, unit: 'taza' },
      { id: 'v3-4', name: 'Comino molido y paprika', quantity: 1, unit: 'cdta' },
      { id: 'v3-5', name: 'Aceite de oliva', quantity: 2, unit: 'cdas' },
      { id: 'v3-6', name: 'Limón fresco', quantity: 1, unit: 'pza' },
    ],
    steps: [
      {
        order: 1,
        title: 'Sazonar la coliflor',
        instruction:
          'Mezcla los floretes pequeños de coliflor con aceite de oliva, comino, paprika y sal hasta cubrirlos por completo.',
      },
      {
        order: 2,
        title: 'Dorar a fuego medio-alto',
        instruction:
          'Cocina la coliflor en sartén amplio sin mover demasiado para que tome bordes dorados y quede tierna por dentro.',
        timerSeconds: 600,
        tip: 'No satures la sartén; dejar espacio ayuda a que se dore en lugar de cocerse al vapor.',
      },
      {
        order: 3,
        title: 'Armar los tacos',
        instruction:
          'Calienta las tortillas, sirve la coliflor crujiente encima y corona con col morada y jugo de limón fresco.',
      },
    ],
  },
  {
    id: 'hummus-pimiento-asado',
    cookbookSlug: 'cocina-vegana',
    title: 'Hummus Cremoso con Pan Pita',
    description:
      'Dip clásico de garbanzo ultra suave con toque de limón, comino y aceite de oliva listo en 10 minutos.',
    imageUrl:
      'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=800&q=80',
    tag: 'Sin fuego',
    prepMinutes: 10,
    cookMinutes: 0,
    defaultServings: 4,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'v4-1', name: 'Garbanzos cocidos', quantity: 400, unit: 'g' },
      { id: 'v4-2', name: 'Tahini', quantity: 3, unit: 'cdas' },
      { id: 'v4-3', name: 'Jugo de limón', quantity: 3, unit: 'cdas' },
      { id: 'v4-4', name: 'Diente de ajo', quantity: 1, unit: 'pza' },
      { id: 'v4-5', name: 'Aceite de oliva extra virgen', quantity: 3, unit: 'cdas' },
      { id: 'v4-6', name: 'Pan pita o bastones de zanahoria', quantity: 2, unit: 'pzas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Batir la base de tahini',
        instruction:
          'Licúa primero el tahini, el jugo de limón, el ajo y 2 cucharadas de agua fría hasta que se vea pálido y aireado.',
      },
      {
        order: 2,
        title: 'Integrar los garbanzos',
        instruction:
          'Añade los garbanzos escurridos, sal y una pizca de comino. Procesa hasta obtener una crema completamente lisa.',
        timerSeconds: 120,
        tip: 'Añadir un cubo de hielo al licuar deja el hummus extra esponjoso.',
      },
      {
        order: 3,
        title: 'Servir con aceite y pita',
        instruction:
          'Extiende en un plato hondo formando surcos con una cuchara, rocía aceite de oliva y acompaña con pan pita tibio.',
      },
    ],
  },
  {
    id: 'curry-lentejas-coco',
    cookbookSlug: 'cocina-vegana',
    title: 'Curry Suave de Lentejas y Coco',
    description:
      'Guiso reconfortante de lentejas en salsa aromática de tomate, curry amarillo y leche de coco cremosa.',
    imageUrl:
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80',
    tag: 'Una olla',
    prepMinutes: 8,
    cookMinutes: 17,
    defaultServings: 3,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'v5-1', name: 'Lentejas cocidas o lenteja roja', quantity: 250, unit: 'g' },
      { id: 'v5-2', name: 'Leche de coco en lata', quantity: 200, unit: 'ml' },
      { id: 'v5-3', name: 'Tomate triturado', quantity: 200, unit: 'g' },
      { id: 'v5-4', name: 'Cebolla picada finamente', quantity: 0.5, unit: 'pza' },
      { id: 'v5-5', name: 'Curry en polvo suave', quantity: 1.5, unit: 'cdtas' },
      { id: 'v5-6', name: 'Espinaca fresca', quantity: 1, unit: 'taza' },
    ],
    steps: [
      {
        order: 1,
        title: 'Sofreír cebolla y curry',
        instruction:
          'Acitrona la cebolla en una olla con un chorrito de aceite. Añade el curry en polvo y mueve 30 segundos para liberar su aroma.',
        timerSeconds: 240,
      },
      {
        order: 2,
        title: 'Cocinar con tomate y coco',
        instruction:
          'Agrega el tomate triturado, la leche de coco, las lentejas y sal. Cocina a fuego bajo removiendo ocasionalmente hasta espesar.',
        timerSeconds: 720,
      },
      {
        order: 3,
        title: 'Terminar con espinaca',
        instruction:
          'Apaga el fuego, incorpora la espinaca fresca para que se marchite con el calor residual y sirve con arroz o pan.',
      },
    ],
  },
  {
    id: 'tostadas-aguacate-tomate',
    cookbookSlug: 'cocina-vegana',
    title: 'Tostadas de Aguacate y Cherry',
    description:
      'Pan artesanal crujiente con aguacate machacado al limón, jitomates cherry frescos y semillas tostadas.',
    imageUrl:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    tag: '10 min',
    prepMinutes: 7,
    cookMinutes: 3,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'v6-1', name: 'Rebanadas de pan de masa madre', quantity: 2, unit: 'pzas' },
      { id: 'v6-2', name: 'Aguacate maduro', quantity: 1, unit: 'pza' },
      { id: 'v6-3', name: 'Jitomates cherry en mitades', quantity: 8, unit: 'pzas' },
      { id: 'v6-4', name: 'Jugo de limón', quantity: 1, unit: 'cda' },
      { id: 'v6-5', name: 'Semillas de ajonjolí o girasol', quantity: 1, unit: 'cda' },
      { id: 'v6-6', name: 'Sal en escamas y pimienta', quantity: 1, unit: 'pizca' },
    ],
    steps: [
      {
        order: 1,
        title: 'Tostar el pan',
        instruction:
          'Tuesta las rebanadas de pan en tostador o sartén seco hasta que queden firmes y doradas por ambos lados.',
        timerSeconds: 180,
      },
      {
        order: 2,
        title: 'Machacar el aguacate',
        instruction:
          'Aplasta el aguacate con un tenedor junto con jugo de limón, sal y pimienta dejando algunos trozos rústicos.',
      },
      {
        order: 3,
        title: 'Montar y servir',
        instruction:
          'Unta el aguacate sobre el pan caliente, acomoda los cherry encima y termina con semillas y un hilo de aceite de oliva.',
      },
    ],
  },

  // ===================== CARNES FRÍAS Y TABLAS (6) =====================
  {
    id: 'tabla-mediterranea-charcuteria',
    cookbookSlug: 'carnes-frias',
    title: 'Tabla Mediterránea de Carnes Frías',
    description:
      'Montaje equilibrado con jamón serrano, salami, queso manchego, aceitunas marinadas y miel con romero.',
    imageUrl:
      'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80',
    tag: 'Para compartir',
    prepMinutes: 15,
    cookMinutes: 0,
    defaultServings: 4,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'c1-1', name: 'Jamón serrano en lonchas finas', quantity: 120, unit: 'g' },
      { id: 'c1-2', name: 'Salami tipo Génova', quantity: 100, unit: 'g' },
      { id: 'c1-3', name: 'Queso manchego semicurado', quantity: 150, unit: 'g' },
      { id: 'c1-4', name: 'Aceitunas verdes sin hueso', quantity: 80, unit: 'g' },
      { id: 'c1-5', name: 'Uvas verdes o rojas', quantity: 150, unit: 'g' },
      { id: 'c1-6', name: 'Pan rústico o grissinis', quantity: 1, unit: 'pza' },
      { id: 'c1-7', name: 'Miel de abeja', quantity: 2, unit: 'cdas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Atemperar carnes y quesos',
        instruction:
          'Saca los embutidos y el queso del refrigerador antes de servir para que liberen todo su aroma y textura.',
        timerSeconds: 600,
        tip: 'Los quesos curados y embutidos saben mucho mejor a temperatura ambiente.',
      },
      {
        order: 2,
        title: 'Cortar quesos y ubicar anclas',
        instruction:
          'Corta el manchego en triángulos delgados y coloca en la tabla los recipientes pequeños con aceitunas y miel como puntos de anclaje.',
      },
      {
        order: 3,
        title: 'Doblar y montar embutidos',
        instruction:
          'Dobla las lonchas de jamón serrano en abanico y el salami en cuartos formando una línea sinuosa. Rellena espacios con uvas y pan.',
      },
    ],
  },
  {
    id: 'panini-pastrami-mostaza',
    cookbookSlug: 'carnes-frias',
    title: 'Panini Caliente de Pastrami y Suizo',
    description:
      'Pan artesanal crujiente con capas generosas de pastrami, queso suizo fundido, pepinillos y mostaza antigua.',
    imageUrl:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    tag: 'Crujiente',
    prepMinutes: 7,
    cookMinutes: 8,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'c2-1', name: 'Pan ciabatta o masa madre', quantity: 2, unit: 'pzas' },
      { id: 'c2-2', name: 'Pastrami rebanado fino', quantity: 160, unit: 'g' },
      { id: 'c2-3', name: 'Queso suizo o emmental', quantity: 4, unit: 'rebanadas' },
      { id: 'c2-4', name: 'Mostaza antigua', quantity: 2, unit: 'cdas' },
      { id: 'c2-5', name: 'Pepinillos en láminas', quantity: 6, unit: 'pzas' },
      { id: 'c2-6', name: 'Mantequilla suave', quantity: 1, unit: 'cda' },
    ],
    steps: [
      {
        order: 1,
        title: 'Armar el panini',
        instruction:
          'Unta mostaza antigua en la base del pan, acomoda capas sueltas de pastrami, pepinillos y queso suizo encima.',
      },
      {
        order: 2,
        title: 'Tostar con peso en sartén',
        instruction:
          'Unta ligeramente el exterior con mantequilla y cocina en sartén a fuego medio-bajo presionando con una espátula o tapa pesada.',
        timerSeconds: 240,
      },
      {
        order: 3,
        title: 'Voltear y fundir',
        instruction:
          'Voltea con cuidado y dora el otro lado hasta que el pan esté crujiente y el queso completamente derretido.',
        timerSeconds: 180,
      },
    ],
  },
  {
    id: 'crostini-jamon-serrano-higo',
    cookbookSlug: 'carnes-frias',
    title: 'Crostinis de Serrano, Queso y Miel',
    description:
      'Bocadillos dorados de baguette con queso crema batido, jamón serrano doblado y un hilo dulce de miel.',
    imageUrl:
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=800&q=80',
    tag: 'Entrada',
    prepMinutes: 8,
    cookMinutes: 4,
    defaultServings: 4,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'c3-1', name: 'Rebanadas de baguette', quantity: 8, unit: 'pzas' },
      { id: 'c3-2', name: 'Jamón serrano', quantity: 80, unit: 'g' },
      { id: 'c3-3', name: 'Queso crema o queso de cabra', quantity: 100, unit: 'g' },
      { id: 'c3-4', name: 'Miel de abeja', quantity: 1, unit: 'cda' },
      { id: 'c3-5', name: 'Nueces troceadas', quantity: 2, unit: 'cdas' },
      { id: 'c3-6', name: 'Aceite de oliva', quantity: 1, unit: 'cda' },
    ],
    steps: [
      {
        order: 1,
        title: 'Dorar las rebanadas de baguette',
        instruction:
          'Barniza las rebanadas con aceite de oliva y tuéstalas en sartén o comal hasta que estén ligeramente crujientes.',
        timerSeconds: 240,
      },
      {
        order: 2,
        title: 'Untar el queso',
        instruction:
          'Deja entibiar el pan un minuto y unta una capa generosa de queso crema sobre cada crostini.',
      },
      {
        order: 3,
        title: 'Coronar con jamón y miel',
        instruction:
          'Coloca una loncha doblada de jamón serrano en cada pieza, agrega nuez picada y termina con un hilo ligero de miel.',
      },
    ],
  },
  {
    id: 'rollitos-pechuga-pavo-espinaca',
    cookbookSlug: 'carnes-frias',
    title: 'Rollitos Fríos de Pavo y Espinaca',
    description:
      'Bocados frescos de tortilla suave con queso crema, pechuga de pavo ahumada, espinaca y pepino crujiente.',
    imageUrl:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    tag: 'Sin fuego',
    prepMinutes: 10,
    cookMinutes: 0,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'c4-1', name: 'Tortillas grandes de harina', quantity: 2, unit: 'pzas' },
      { id: 'c4-2', name: 'Pechuga de pavo ahumada', quantity: 140, unit: 'g' },
      { id: 'c4-3', name: 'Queso crema suave', quantity: 60, unit: 'g' },
      { id: 'c4-4', name: 'Hojas de espinaca baby', quantity: 1, unit: 'taza' },
      { id: 'c4-5', name: 'Pepino en tiras delgadas', quantity: 0.5, unit: 'pza' },
      { id: 'c4-6', name: 'Mostaza Dijon (opcional)', quantity: 1, unit: 'cdta' },
    ],
    steps: [
      {
        order: 1,
        title: 'Preparar la base untable',
        instruction:
          'Mezcla el queso crema con la mostaza y úntalo de manera uniforme cubriendo toda la tortilla hasta las orillas.',
      },
      {
        order: 2,
        title: 'Acomodar el relleno',
        instruction:
          'Distribuye la espinaca, las rebanadas de pechuga de pavo y las tiras de pepino en el centro sin sobrecargar.',
      },
      {
        order: 3,
        title: 'Enrollar y cortar en bocados',
        instruction:
          'Enrolla firme presionando suavemente y corta cada rollo en 4 o 5 rodajas gruesas con cuchillo de sierra.',
        tip: 'Si los refrigeras 10 minutos envueltos antes de cortar, mantienen la forma perfecta.',
      },
    ],
  },
  {
    id: 'ensalada-antipasto-salami',
    cookbookSlug: 'carnes-frias',
    title: 'Ensalada Antipasto con Salami',
    description:
      'Lechugas crujientes con tiras de salami, bolitas de mozzarella, aceitunas negras y vinagreta italiana.',
    imageUrl:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    tag: 'Fresca',
    prepMinutes: 12,
    cookMinutes: 0,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'c5-1', name: 'Mezcla de lechugas frescas', quantity: 150, unit: 'g' },
      { id: 'c5-2', name: 'Salami en tiras', quantity: 80, unit: 'g' },
      { id: 'c5-3', name: 'Queso mozzarella fresco en cubos', quantity: 100, unit: 'g' },
      { id: 'c5-4', name: 'Jitomates cherry', quantity: 10, unit: 'pzas' },
      { id: 'c5-5', name: 'Aceitunas negras o verdes', quantity: 50, unit: 'g' },
      { id: 'c5-6', name: 'Aceite de oliva y vinagre balsámico', quantity: 3, unit: 'cdas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Batir la vinagreta rápida',
        instruction:
          'Mezcla 2 cucharadas de aceite de oliva, 1 de vinagre balsámico, orégano seco, sal y pimienta en un frasco o taza.',
      },
      {
        order: 2,
        title: 'Combinar ingredientes',
        instruction:
          'Coloca las lechugas secas en un bowl amplio y agrega el salami, la mozzarella, los cherry en mitades y las aceitunas.',
      },
      {
        order: 3,
        title: 'Aderezar al momento',
        instruction:
          'Vierte la vinagreta justo antes de servir y mezcla con suavidad para no aplastar las hojas.',
      },
    ],
  },
  {
    id: 'baguette-prosciutto-arugula',
    cookbookSlug: 'carnes-frias',
    title: 'Baguette de Prosciutto y Arúgula',
    description:
      'Clásico italiano de pan crujiente con aceite de oliva, prosciutto delicado, arúgula fresca y láminas de parmesano.',
    imageUrl:
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
    tag: '10 min',
    prepMinutes: 10,
    cookMinutes: 0,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'c6-1', name: 'Media baguette fresca', quantity: 2, unit: 'pzas' },
      { id: 'c6-2', name: 'Prosciutto o jamón curado', quantity: 100, unit: 'g' },
      { id: 'c6-3', name: 'Arúgula fresca', quantity: 1, unit: 'taza' },
      { id: 'c6-4', name: 'Queso parmesano en láminas', quantity: 40, unit: 'g' },
      { id: 'c6-5', name: 'Jitomate en rodajas finas', quantity: 1, unit: 'pza' },
      { id: 'c6-6', name: 'Aceite de oliva extra virgen', quantity: 2, unit: 'cdas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Abrir y perfumar el pan',
        instruction:
          'Corta la baguette a lo largo sin separarla del todo y rocía la miga con aceite de oliva y pimienta negra recién molida.',
      },
      {
        order: 2,
        title: 'Formar capas ligeras',
        instruction:
          'Acomoda las rodajas de jitomate, las lonchas de prosciutto dobladas con volumen y la arúgula fresca encima.',
      },
      {
        order: 3,
        title: 'Terminar con parmesano',
        instruction:
          'Agrega láminas de parmesano con un pelapapas, cierra la baguette y corta en mitades diagonales.',
      },
    ],
  },

  // ===================== POSTRES Y REPOSTERÍA (6) =====================
  {
    id: 'mousse-chocolate-oscuro',
    cookbookSlug: 'postres',
    title: 'Mousse Aireada de Chocolate Oscuro',
    description:
      'Postre clásico de textura ligera e intensa con chocolate al 70% y toque sutil de vainilla.',
    imageUrl:
      'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=800&q=80',
    tag: 'Sin horno',
    prepMinutes: 15,
    cookMinutes: 5,
    defaultServings: 4,
    difficulty: 'Media',
    ingredients: [
      { id: 'p1-1', name: 'Chocolate oscuro 70% troceado', quantity: 180, unit: 'g' },
      { id: 'p1-2', name: 'Crema para batir muy fría', quantity: 250, unit: 'ml' },
      { id: 'p1-3', name: 'Azúcar glas', quantity: 2, unit: 'cdas' },
      { id: 'p1-4', name: 'Extracto de vainilla', quantity: 1, unit: 'cdta' },
      { id: 'p1-5', name: 'Pizca de sal de mar', quantity: 1, unit: 'pizca' },
    ],
    steps: [
      {
        order: 1,
        title: 'Fundir el chocolate a baño María',
        instruction:
          'Derrite el chocolate en un bowl sobre agua apenas caliente sin que el fondo toque el agua. Retira y deja entibiar.',
        timerSeconds: 240,
        tip: 'Si el chocolate está demasiado caliente al mezclar, bajará el aire de la crema.',
      },
      {
        order: 2,
        title: 'Montar la crema',
        instruction:
          'Bate la crema fría con el azúcar glas y la vainilla hasta formar picos suaves y brillantes.',
      },
      {
        order: 3,
        title: 'Integrar con movimientos envolventes',
        instruction:
          'Incorpora un tercio de la crema al chocolate tibio para igualar densidades y luego dobla el resto con espátula suavemente.',
      },
      {
        order: 4,
        title: 'Refrigerar antes de servir',
        instruction:
          'Reparte en vasitos y refrigera para que tome cuerpo firme y aireado. Termina con una pizca de sal de mar.',
        timerSeconds: 1800,
      },
    ],
  },
  {
    id: 'galletas-chispas-sarten',
    cookbookSlug: 'postres',
    title: 'Galleta Gigante en Sartén',
    description:
      'Bordes dorados y centro suave de chocolate derretido, lista en un solo molde sin refrigerar masa.',
    imageUrl:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    tag: 'Un molde',
    prepMinutes: 10,
    cookMinutes: 16,
    defaultServings: 4,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'p2-1', name: 'Mantequilla derretida', quantity: 80, unit: 'g' },
      { id: 'p2-2', name: 'Azúcar mascabado', quantity: 90, unit: 'g' },
      { id: 'p2-3', name: 'Huevo a temperatura ambiente', quantity: 1, unit: 'pza' },
      { id: 'p2-4', name: 'Harina de trigo', quantity: 140, unit: 'g' },
      { id: 'p2-5', name: 'Polvo para hornear', quantity: 0.5, unit: 'cdta' },
      { id: 'p2-6', name: 'Chispas de chocolate semiamargo', quantity: 100, unit: 'g' },
    ],
    steps: [
      {
        order: 1,
        title: 'Precalentar el horno',
        instruction:
          'Precalienta el horno a 180 °C y engrasa una sartén apta para horno (o molde de 20 cm).',
      },
      {
        order: 2,
        title: 'Mezclar la masa',
        instruction:
          'Bate la mantequilla derretida con el azúcar mascabado y el huevo. Integra harina, polvo para hornear y casi todas las chispas.',
      },
      {
        order: 3,
        title: 'Hornear hasta dorar bordes',
        instruction:
          'Extiende la masa en la sartén, reparte las chispas restantes arriba y hornea hasta que los bordes estén dorados y el centro aún tierno.',
        timerSeconds: 960,
        tip: 'Deja reposar 5 minutos fuera del horno antes de servir con helado.',
      },
    ],
  },
  {
    id: 'parfait-yogurt-frutos-rojos',
    cookbookSlug: 'postres',
    title: 'Parfait de Yogurt y Frutos Rojos',
    description:
      'Capas frescas de yogurt griego endulzado con miel, granola crujiente y frutos rojos de temporada.',
    imageUrl:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    tag: '8 min',
    prepMinutes: 8,
    cookMinutes: 0,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'p3-1', name: 'Yogurt griego natural', quantity: 250, unit: 'g' },
      { id: 'p3-2', name: 'Granola crujiente', quantity: 80, unit: 'g' },
      { id: 'p3-3', name: 'Fresas y moras frescas', quantity: 150, unit: 'g' },
      { id: 'p3-4', name: 'Miel de abeja o maple', quantity: 2, unit: 'cdas' },
      { id: 'p3-5', name: 'Extracto de vainilla', quantity: 0.5, unit: 'cdta' },
    ],
    steps: [
      {
        order: 1,
        title: 'Perfumar el yogurt',
        instruction:
          'Mezcla el yogurt griego con la vainilla y la mitad de la miel hasta dejarlo bien cremoso.',
      },
      {
        order: 2,
        title: 'Cortar la fruta',
        instruction:
          'Lava y seca bien los frutos rojos; corta las fresas en cuartos o láminas delgadas.',
      },
      {
        order: 3,
        title: 'Armar por capas',
        instruction:
          'En dos vasos alterna capas de yogurt, granola y fruta. Termina arriba con frutos rojos y el resto de la miel.',
      },
    ],
  },
  {
    id: 'brownie-taza-microondas',
    cookbookSlug: 'postres',
    title: 'Brownie Tibio en Taza',
    description:
      'Antojo exprés de chocolate húmedo preparado y cocido directamente en una taza en solo 5 minutos.',
    imageUrl:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    tag: '5 min',
    prepMinutes: 3,
    cookMinutes: 2,
    defaultServings: 1,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'p4-1', name: 'Harina de trigo', quantity: 3, unit: 'cdas' },
      { id: 'p4-2', name: 'Cocoa en polvo sin azúcar', quantity: 2, unit: 'cdas' },
      { id: 'p4-3', name: 'Azúcar', quantity: 2, unit: 'cdas' },
      { id: 'p4-4', name: 'Leche', quantity: 3, unit: 'cdas' },
      { id: 'p4-5', name: 'Aceite vegetal o mantequilla fundida', quantity: 1.5, unit: 'cdas' },
      { id: 'p4-6', name: 'Chispas de chocolate', quantity: 1, unit: 'cda' },
    ],
    steps: [
      {
        order: 1,
        title: 'Mezclar secos en la taza',
        instruction:
          'En una taza apta para microondas mezcla con tenedor la harina, la cocoa, el azúcar y una pizca de sal.',
      },
      {
        order: 2,
        title: 'Integrar los líquidos',
        instruction:
          'Añade la leche y el aceite; bate hasta eliminar grumos y hunde las chispas de chocolate en el centro.',
      },
      {
        order: 3,
        title: 'Cocinar en microondas',
        instruction:
          'Cocina a potencia alta por 60 a 75 segundos sin sobrecocer para que el centro quede húmedo. Deja entibiar 1 minuto.',
        timerSeconds: 70,
        tip: 'Cada microondas varía: si a los 60 segundos ya subió y se ve firme en bordes, retíralo.',
      },
    ],
  },
  {
    id: 'fresas-crema-vainilla',
    cookbookSlug: 'postres',
    title: 'Fresas con Crema y Vainilla',
    description:
      'Clásico infalible de fresas frescas bañadas en crema ligeramente dulce con perfume de vainilla.',
    imageUrl:
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
    tag: 'Clásico',
    prepMinutes: 10,
    cookMinutes: 0,
    defaultServings: 3,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'p5-1', name: 'Fresas frescas desinfectadas', quantity: 350, unit: 'g' },
      { id: 'p5-2', name: 'Crema ácida o crema para batir', quantity: 180, unit: 'ml' },
      { id: 'p5-3', name: 'Leche condensada', quantity: 4, unit: 'cdas' },
      { id: 'p5-4', name: 'Extracto de vainilla', quantity: 1, unit: 'cdta' },
      { id: 'p5-5', name: 'Galleta triturada o nuez (opcional)', quantity: 2, unit: 'cdas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Cortar las fresas',
        instruction:
          'Retira el tallo verde de las fresas, sécalas suavemente y córtalas en mitades o cuartos del mismo tamaño.',
      },
      {
        order: 2,
        title: 'Mezclar la crema dulce',
        instruction:
          'Combina la crema fría, la leche condensada y la vainilla batiendo con cuchara o globo hasta que quede sedosa.',
      },
      {
        order: 3,
        title: 'Servir bien frío',
        instruction:
          'Baña las fresas con la crema dulce en vasitos y decora con nuez picada o galleta troceada.',
      },
    ],
  },
  {
    id: 'hotcakes-avena-platano',
    cookbookSlug: 'postres',
    title: 'Hotcakes de Plátano y Avena',
    description:
      'Esponjosos, naturalmente dulces y hechos en licuadora con solo 4 ingredientes básicos.',
    imageUrl:
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    tag: 'Licuadora',
    prepMinutes: 5,
    cookMinutes: 10,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'p6-1', name: 'Plátano maduro', quantity: 1, unit: 'pza' },
      { id: 'p6-2', name: 'Hojuelas de avena', quantity: 1, unit: 'taza' },
      { id: 'p6-3', name: 'Huevo', quantity: 1, unit: 'pza' },
      { id: 'p6-4', name: 'Leche', quantity: 120, unit: 'ml' },
      { id: 'p6-5', name: 'Polvo para hornear y canela', quantity: 1, unit: 'cdta' },
    ],
    steps: [
      {
        order: 1,
        title: 'Licuar la mezcla',
        instruction:
          'Licúa el plátano, la avena, el huevo, la leche, la canela y el polvo para hornear por 40 segundos hasta que quede homogénea.',
      },
      {
        order: 2,
        title: 'Cocinar en sartén antiadherente',
        instruction:
          'Vierte porciones pequeñas en sartén engrasado a fuego medio-bajo y cocina hasta que aparezcan burbujas en la superficie.',
        timerSeconds: 150,
      },
      {
        order: 3,
        title: 'Voltear y dorar',
        instruction:
          'Voltea con espátula y dora 1 a 2 minutos más. Sirve apilados con miel de maple y fruta fresca.',
        timerSeconds: 90,
      },
    ],
  },

  // ===================== COCINA RÁPIDA (6) =====================
  {
    id: 'huevos-shakshuka-expres',
    cookbookSlug: 'cocina-rapida',
    title: 'Shakshuka Exprés en Sartén',
    description:
      'Huevos pochados en salsa especiada de jitomate, comino y pimentón, listos en 15 minutos con pan tostado.',
    imageUrl:
      'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80',
    tag: 'Una sartén',
    prepMinutes: 5,
    cookMinutes: 12,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'r1-1', name: 'Huevos', quantity: 4, unit: 'pzas' },
      { id: 'r1-2', name: 'Puré de tomate triturado', quantity: 400, unit: 'g' },
      { id: 'r1-3', name: 'Dientes de ajo picados', quantity: 2, unit: 'pzas' },
      { id: 'r1-4', name: 'Comino molido', quantity: 0.5, unit: 'cdta' },
      { id: 'r1-5', name: 'Pimentón dulce o picante', quantity: 1, unit: 'cdta' },
      { id: 'r1-6', name: 'Aceite de oliva', quantity: 1, unit: 'cda' },
    ],
    steps: [
      {
        order: 1,
        title: 'Sofreír especias y tomate',
        instruction:
          'Calienta el aceite en sartén, sofríe el ajo con comino y pimentón 30 segundos y añade el tomate triturado con sal.',
        timerSeconds: 300,
      },
      {
        order: 2,
        title: 'Pochar los huevos',
        instruction:
          'Haz 4 huecos en la salsa, casca un huevo en cada hueco, tapa la sartén y cocina a fuego bajo hasta que las claras cuajen y las yemas sigan cremosas.',
        timerSeconds: 360,
      },
      {
        order: 3,
        title: 'Servir directo de la sartén',
        instruction:
          'Retira del fuego, añade pimienta recién molida y acompaña con pan tostado.',
      },
    ],
  },
  {
    id: 'salteado-arroz-teriyaki',
    cookbookSlug: 'cocina-rapida',
    title: 'Salteado de Arroz Teriyaki',
    description:
      'Sartén de fuego alto con brócoli, zanahoria y glaseado brillante de soya y miel listo en 15 minutos.',
    imageUrl:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    tag: '15 min',
    prepMinutes: 6,
    cookMinutes: 9,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'r2-1', name: 'Arroz cocido frío', quantity: 300, unit: 'g' },
      { id: 'r2-2', name: 'Floretes pequeños de brócoli', quantity: 150, unit: 'g' },
      { id: 'r2-3', name: 'Zanahoria en tiras finas', quantity: 1, unit: 'pza' },
      { id: 'r2-4', name: 'Salsa de soya baja en sodio', quantity: 3, unit: 'cdas' },
      { id: 'r2-5', name: 'Miel o jarabe de maple', quantity: 1, unit: 'cda' },
      { id: 'r2-6', name: 'Aceite de ajonjolí o vegetal', quantity: 1, unit: 'cda' },
    ],
    steps: [
      {
        order: 1,
        title: 'Saltear vegetales a fuego alto',
        instruction:
          'Calienta el aceite en sartén amplia y saltea el brócoli y la zanahoria hasta que estén tiernos pero crujientes.',
        timerSeconds: 240,
      },
      {
        order: 2,
        title: 'Añadir arroz y glaseado',
        instruction:
          'Agrega el arroz frío, la salsa de soya y la miel. Saltea moviendo constantemente hasta que el arroz se dore ligeramente y absorba la salsa.',
        timerSeconds: 180,
      },
      {
        order: 3,
        title: 'Servir caliente',
        instruction:
          'Ajusta de sazón y sirve al momento con semillas de ajonjolí si tienes a la mano.',
      },
    ],
  },
  {
    id: 'quesadillas-pollo-pesto',
    cookbookSlug: 'cocina-rapida',
    title: 'Quesadillas Crujientes de Pesto',
    description:
      'Tortillas doradas rellenas de queso fundido, pesto de albahaca y jitomate fresco listas en 10 minutos.',
    imageUrl:
      'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=800&q=80',
    tag: '10 min',
    prepMinutes: 4,
    cookMinutes: 6,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'r3-1', name: 'Tortillas de harina medianas', quantity: 4, unit: 'pzas' },
      { id: 'r3-2', name: 'Queso mozzarella o Oaxaca rallado', quantity: 150, unit: 'g' },
      { id: 'r3-3', name: 'Salsa pesto de albahaca', quantity: 3, unit: 'cdas' },
      { id: 'r3-4', name: 'Jitomate en rebanadas delgadas', quantity: 1, unit: 'pza' },
      { id: 'r3-5', name: 'Mantequilla o aceite', quantity: 1, unit: 'cdta' },
    ],
    steps: [
      {
        order: 1,
        title: 'Rellenar las tortillas',
        instruction:
          'Unta una capa fina de pesto sobre la mitad de cada tortilla, agrega queso rallado y rebanadas de jitomate, y dobla.',
      },
      {
        order: 2,
        title: 'Dorar en sartén',
        instruction:
          'Cocina en sartén a fuego medio 3 minutos por lado hasta que la tortilla quede crujiente y el queso se funda.',
        timerSeconds: 180,
      },
      {
        order: 3,
        title: 'Cortar y servir',
        instruction:
          'Deja reposar 1 minuto para que no escurra el queso, corta en triángulos y sirve caliente.',
      },
    ],
  },
  {
    id: 'wrap-atun-aguacate',
    cookbookSlug: 'cocina-rapida',
    title: 'Wrap Fresco de Atún y Aguacate',
    description:
      'Sin prender la estufa: atún mezclado con aguacate cremoso, limón y lechuga crujiente en tortilla suave.',
    imageUrl:
      'https://images.unsplash.com/photo-1600335895229-6e75511892c8?auto=format&fit=crop&w=800&q=80',
    tag: '8 min',
    prepMinutes: 8,
    cookMinutes: 0,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'r4-1', name: 'Lata de atún en agua escurrido', quantity: 2, unit: 'pzas' },
      { id: 'r4-2', name: 'Aguacate maduro', quantity: 1, unit: 'pza' },
      { id: 'r4-3', name: 'Tortillas grandes de harina', quantity: 2, unit: 'pzas' },
      { id: 'r4-4', name: 'Hojas de lechuga fresca', quantity: 4, unit: 'pzas' },
      { id: 'r4-5', name: 'Jugo de limón', quantity: 1, unit: 'cda' },
      { id: 'r4-6', name: 'Cebolla morada picada (opcional)', quantity: 2, unit: 'cdas' },
    ],
    steps: [
      {
        order: 1,
        title: 'Mezclar el relleno',
        instruction:
          'En un bowl machaca el aguacate con jugo de limón, sal y pimienta. Incorpora el atún escurrido y la cebolla morada.',
      },
      {
        order: 2,
        title: 'Armar el wrap',
        instruction:
          'Coloca las hojas de lechuga sobre cada tortilla y reparte la mezcla de atún con aguacate al centro.',
      },
      {
        order: 3,
        title: 'Enrollar y partir',
        instruction:
          'Dobla los extremos laterales hacia adentro, enrolla firme y corta por la mitad en diagonal.',
      },
    ],
  },
  {
    id: 'pasta-ajo-aceite-chile',
    cookbookSlug: 'cocina-rapida',
    title: 'Pasta Aglio e Olio con Perejil',
    description:
      'Receta italiana minimalista con láminas de ajo dorado en aceite de oliva, hojuelas de chile y perejil.',
    imageUrl:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    tag: 'Clásico',
    prepMinutes: 4,
    cookMinutes: 10,
    defaultServings: 2,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'r5-1', name: 'Espagueti', quantity: 200, unit: 'g' },
      { id: 'r5-2', name: 'Dientes de ajo en láminas', quantity: 4, unit: 'pzas' },
      { id: 'r5-3', name: 'Aceite de oliva extra virgen', quantity: 4, unit: 'cdas' },
      { id: 'r5-4', name: 'Perejil fresco picado', quantity: 3, unit: 'cdas' },
      { id: 'r5-5', name: 'Hojuelas de chile seco', quantity: 0.5, unit: 'cdta' },
    ],
    steps: [
      {
        order: 1,
        title: 'Cocer el espagueti',
        instruction:
          'Cuece la pasta en agua hirviendo con sal hasta que esté al dente. Reserva media taza del agua de cocción antes de escurrir.',
        timerSeconds: 540,
      },
      {
        order: 2,
        title: 'Infusionar ajo y aceite',
        instruction:
          'A fuego muy bajo calienta el aceite de oliva con las láminas de ajo y las hojuelas de chile hasta que el ajo esté apenas dorado.',
        timerSeconds: 120,
        tip: 'No dejes que el ajo se oscurezca o amargará la salsa.',
      },
      {
        order: 3,
        title: 'Emulsionar la pasta',
        instruction:
          'Pasa el espagueti a la sartén con un chorrito del agua de cocción y el perejil; mezcla vigorosamente hasta que brille.',
      },
    ],
  },
  {
    id: 'omelette-espinaca-queso',
    cookbookSlug: 'cocina-rapida',
    title: 'Omelette de Espinaca y Queso',
    description:
      'Huevos suaves y esponjosos doblados con espinaca salteada y queso derretido listos en 10 minutos.',
    imageUrl:
      'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80',
    tag: '10 min',
    prepMinutes: 4,
    cookMinutes: 6,
    defaultServings: 1,
    difficulty: 'Fácil',
    ingredients: [
      { id: 'r6-1', name: 'Huevos', quantity: 3, unit: 'pzas' },
      { id: 'r6-2', name: 'Espinaca fresca', quantity: 1, unit: 'taza' },
      { id: 'r6-3', name: 'Queso rallado para fundir', quantity: 40, unit: 'g' },
      { id: 'r6-4', name: 'Mantequilla', quantity: 1, unit: 'cdta' },
      { id: 'r6-5', name: 'Sal y pimienta al gusto', quantity: 1, unit: 'pizca' },
    ],
    steps: [
      {
        order: 1,
        title: 'Batir los huevos',
        instruction:
          'Bate los huevos con sal y pimienta durante 30 segundos hasta que se integren bien y hagan espuma ligera.',
      },
      {
        order: 2,
        title: 'Saltear espinaca y verter huevo',
        instruction:
          'Derrite la mantequilla en sartén antiadherente, saltea la espinaca 30 segundos y vierte los huevos a fuego medio-bajo.',
        timerSeconds: 180,
      },
      {
        order: 3,
        title: 'Fundir queso y doblar',
        instruction:
          'Cuando el huevo casi haya cuajado, reparte el queso en una mitad, dobla el omelette con espátula y deslízalo al plato.',
      },
    ],
  },
];

export function getRecipesByCookbook(slug: string): Recipe[] {
  return RECIPES.filter((recipe) => recipe.cookbookSlug === slug);
}

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.id === id);
}

/* =========================================================
   MOTOR DE SONIDO WEB AUDIO API (SIN ARCHIVOS EXTERNOS)
========================================================= */
class GameSoundSystem {
  constructor() {
    this.ctx = null;
    this.musicOn = false;
    this.sfxOn = true;
    this.timer = null;
    this.idx = 0;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  tone(freq, dur = 0.2, type = "triangle", vol = 0.14, delay = 0, isMusic = false) {
    if (isMusic && !this.musicOn) return;
    if (!isMusic && !this.sfxOn) return;
    this.ensureCtx();
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  playSelect() {
    this.tone(523.25, 0.1, "sine", 0.14);
    this.tone(659.25, 0.12, "sine", 0.12, 0.05);
  }

  playSuccess() {
    this.tone(523.25, 0.14, "triangle", 0.18, 0);
    this.tone(659.25, 0.14, "triangle", 0.18, 0.1);
    this.tone(783.99, 0.22, "triangle", 0.2, 0.2);
  }

  playError() {
    this.tone(329.63, 0.16, "sine", 0.14, 0);
    this.tone(261.63, 0.22, "sine", 0.14, 0.12);
  }

  playReward() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 0.18, "triangle", 0.2, i * 0.12);
    });
  }

  toggleMusic() {
    this.ensureCtx();
    this.musicOn = !this.musicOn;
    if (this.timer) clearInterval(this.timer);
    if (this.musicOn) {
      const notes = [392, 440, 523.25, 659.25, 523.25, 440, 392, 329.63];
      this.timer = setInterval(() => {
        this.tone(notes[this.idx % notes.length], 0.26, "sine", 0.05, 0, true);
        this.idx++;
      }, 360);
    }
    return this.musicOn;
  }
}

const soundSys = new GameSoundSystem();

/* =========================================================
   DATOS EDUCATIVOS DE LOS 9 DEPARTAMENTOS DE BOLIVIA
========================================================= */
const BOLIVIA_DEPARTMENTS = [
  {
    id: "pando",
    name: "Pando",
    capital: "Cobija",
    location: "Extremo norte de Bolivia (frontera con Brasil y Perú).",
    region: "Amazonía norte",
    biome: "llanos",
    climate: "Cálido y húmedo tropical todo el año.",
    intro: "Es el departamento más al norte y el más joven de Bolivia, cubierto de selva amazónica y grandes ríos.",
    pathD: "M115,65 L245,58 L262,118 L165,134 L105,114 Z",
    labelX: 178, labelY: 102, pinX: 178, pinY: 84, darkLabel: false,
    color: "#22c55e", darkColor: "#15803d",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Camisa ligera de algodón, pantalón fresco y sombrero de ala.",
      colors: "Blanco, tonos tierra y verdes suaves.",
      materials: "Algodón ligero y fibras naturales.",
      when: "Actividades comunitarias, ferias y celebraciones locales.",
      context: "Adaptada al calor de la selva amazónica; las comunidades indígenas amazónicas de Pando conservan adornos con semillas y fibras."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Tipoy o vestido fresco suelto con bordados florales.",
      colors: "Blanco, rosa, celeste y verde.",
      materials: "Algodón fresco y encajes ligeros.",
      when: "Fiestas patronales, encuentros culturales y actos cívicos.",
      context: "Refleja la hospitalidad y frescura de los pueblos amazónicos pandinos."
    },
    dances: [
      {
        name: "Danza de los Siringueros",
        attire: "Ropa ligera de trabajo amazónico y sombrero.",
        meaning: "Representa el trabajo de recolección de la goma (siringa) y la alegría en la selva.",
        celebrations: "Aniversario departamental y festivales culturales."
      },
      {
        name: "Taquirari Amazónico",
        attire: "Tipoy y camisas blancas festivas.",
        meaning: "Expresa alegría, compañerismo y celebración comunitaria.",
        celebrations: "Carnavales y encuentros folklóricos."
      }
    ],
    foundation: {
      date: "24 de septiembre de 1938",
      year: "1938",
      note: "Fecha de creación departamental (Ley promulgada por el presidente Germán Busch, en honor a José Manuel Pando).",
      timeline: ["1880: Antecedentes de organización en el Territorio Nacional de Colonias", "1938: Creación del Departamento de Pando", "Actualidad: Departamento amazónico de Bolivia"],
      curiosity: "Lleva el nombre de José Manuel Pando, explorador y expresidente boliviano."
    },
    flag: {
      colors: "Blanco y verde en dos franjas horizontales.",
      meaning: "El blanco simboliza la paz y pureza; el verde representa la selva amazónica.",
      type: "horizontal",
      palette: ["#ffffff", "#16a34a"]
    },
    foods: [
      {
        name: "Sudado de Surubí",
        ingredients: "Pescado surubí, tomate, cebolla, locoto, cilantro y yuca.",
        desc: "Pescado de río cocido suavemente en su jugo con verduras frescas.",
        special: "Usa pescado fresco de los ríos amazónicos."
      },
      {
        name: "Farofa Amazónica",
        ingredients: "Harina de yuca tostada, mantequilla o aceite, cebolla y hierbas.",
        desc: "Acompañamiento crocante y aromático que se sirve junto a carnes o pescados.",
        special: "Aprovecha la yuca cultivada en la región."
      }
    ],
    special: {
      landscapes: "Selva amazónica, bosques altos y ríos Madre de Dios, Orthon y Acre.",
      tourism: "Reserva Nacional Manuripi y recorridos por la ribera del río Acre.",
      floraFauna: "Castañero, siringa, jaguar, mono araña, guacamayos y águila arpía.",
      economy: "Recolección de castaña, madera sostenible, goma y pesca.",
      traditions: "Respeto a los ríos y saberes de recolección de la selva.",
      sabiasQue: [
        "La castaña de Pando es uno de los productos amazónicos más conocidos de Bolivia.",
        "Sus ríos son vías naturales para viajar y transportar productos.",
        "Es el departamento más joven de Bolivia."
      ]
    },
    clue: "Me encuentro en el extremo norte de Bolivia y estoy cubierto de selva amazónica y árboles de castaña."
  },
  {
    id: "lapaz",
    name: "La Paz",
    capital: "Nuestra Señora de La Paz (Sede de Gobierno)",
    location: "Occidente y noroeste de Bolivia (junto al Lago Titicaca).",
    region: "Altiplano, valles y norte amazónico",
    biome: "altiplano",
    climate: "Frío en el altiplano, templado en valles y cálido en los Yungas.",
    intro: "Combina altas montañas nevadas como el Illimani, el Lago Titicaca y verdes valles yungueños.",
    pathD: "M105,114 L165,134 L262,118 L232,215 L275,296 L195,332 L112,308 L95,205 Z",
    labelX: 175, labelY: 236, pinX: 175, pinY: 216, darkLabel: false,
    color: "#ef4444", darkColor: "#b91c1c",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Poncho tejido, lluch'u (gorro con orejeras), pantalón de bayeta y abarcas.",
      colors: "Rojo punzó, guindo, negro y franjas multicolores.",
      materials: "Lana de oveja y camélidos.",
      when: "Fiestas patronales, actos comunitarios y días fríos.",
      context: "En comunidades aymaras del altiplano cada provincia tiene diseños tejidos propios."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Pollera plisada, manta bordada, blusa y sombrero bombín.",
      colors: "Colores vivos, bordados dorados y plateados.",
      materials: "Telas satinadas, lana y bordados artesanales.",
      when: "Festividades culturales, celebraciones y vida cotidiana en varias zonas.",
      context: "La vestimenta de la chola paceña es un símbolo cultural muy visible en la ciudad y provincias."
    },
    dances: [
      {
        name: "La Morenada",
        attire: "Trajes bordados con pedrería, matracas y sombreros emplumados.",
        meaning: "Expresa historia y devoción popular al ritmo de bandas de bronce.",
        celebrations: "Festividad del Señor Jesús del Gran Poder y carnavales."
      },
      {
        name: "La Kullawada",
        attire: "Trajes con motivos de hilandería y ruecas decoradas.",
        meaning: "Rinde homenaje al trabajo de hilado de la lana en el altiplano.",
        celebrations: "Fiestas patronales y entradas folklóricas."
      }
    ],
    foundation: {
      date: "23 de enero de 1826",
      year: "1826",
      note: "Creación departamental mediante Decreto Supremo del Mariscal Antonio José de Sucre (su ciudad capital fue fundada el 20 de octubre de 1548).",
      timeline: ["1548: Fundación de Nuestra Señora de La Paz", "1826: Creación del Departamento de La Paz", "Actualidad: Sede de Gobierno y centro cultural"],
      curiosity: "Tiene el lago navegable más alto del mundo compartido con Perú: el Lago Titicaca."
    },
    flag: {
      colors: "Rojo punzó arriba y verde esmeralda abajo.",
      meaning: "El rojo representa el valor y la sangre de los patriotas; el verde simboliza la esperanza y riqueza natural.",
      type: "horizontal",
      palette: ["#dc2626", "#16a34a"]
    },
    foods: [
      {
        name: "Plato Paceño",
        ingredients: "Choclo, habas, papa con cáscara, queso frito y llajua.",
        desc: "Plato tradicional sin carne, colorido y nutritivo.",
        special: "Combina productos agrícolas andinos en un solo plato."
      },
      {
        name: "Fricasé Paceño",
        ingredients: "Carne de cerdo, chuño negro, mote de maíz y ají amarillo.",
        desc: "Caldo reconfortante ideal para el clima frío del altiplano.",
        special: "Se sirve tradicionalmente en las primeras horas de la mañana."
      }
    ],
    special: {
      landscapes: "Cordillera Real, nevado Illimani, Lago Titicaca y valles de los Yungas.",
      tourism: "Copacabana, Isla del Sol, Tiwanaku, Valle de la Luna y Coroico.",
      floraFauna: "Kantuta, llama, alpaca, vicuña, cóndor andino y trucha.",
      economy: "Comercio, servicios, industria, turismo, minería y agricultura.",
      traditions: "Ch'allas, ferias artesanales y música autóctona.",
      sabiasQue: [
        "La kantuta es una de las flores nacionales de Bolivia y crece en valles y laderas.",
        "Tiwanaku fue una importante cultura prehispánica cerca del Lago Titicaca.",
        "La Paz tiene montañas nevadas a más de 6.000 metros sobre el nivel del mar."
      ]
    },
    clue: "Estoy en el occidente de Bolivia, tengo el Lago Titicaca y el nevado Illimani."
  },
  {
    id: "beni",
    name: "Beni",
    capital: "Trinidad",
    location: "Norte y noreste de Bolivia.",
    region: "Amazonía y llanos de Moxos",
    biome: "llanos",
    climate: "Cálido y húmedo tropical.",
    intro: "Tierra de grandes ríos, lagunas, pampas inundables y pueblos amazónicos.",
    pathD: "M245,58 L368,118 L392,285 L275,296 L232,215 L262,118 Z",
    labelX: 312, labelY: 190, pinX: 312, pinY: 170, darkLabel: false,
    color: "#14b8a6", darkColor: "#0f766e",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Camisa blanca, pañuelo rojo al cuello y sombrero de ala ancha.",
      colors: "Blanco, rojo y tonos naturales.",
      materials: "Algodón y palma tejida.",
      when: "Fiestas patronales, cabildos y encuentros folklóricos.",
      context: "Expresa la tradición de los llanos benianos y pueblos indígenas moxeños."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Tipoy blanco o bordado con cintas trenzadas.",
      colors: "Blanco con cintas multicolores.",
      materials: "Algodón ligero y cintas tejidas.",
      when: "Festividades religiosas y celebraciones culturales.",
      context: "El tipoy moxeño es una prenda tradicional muy representativa."
    },
    dances: [
      {
        name: "Los Macheteros",
        attire: "Penacho de plumas coloridas y machete de madera.",
        meaning: "Danza ceremonial moxeña que evoca fuerza, respeto y tradición ancestral.",
        celebrations: "Festividad de la Santísima Trinidad y fiestas patronales."
      },
      {
        name: "Moperita",
        attire: "Tipoy tradicional y flores en el cabello.",
        meaning: "Representa la gracia y alegría de la mujer beniana.",
        celebrations: "Festivales culturales y aniversarios."
      }
    ],
    foundation: {
      date: "18 de noviembre de 1842",
      year: "1842",
      note: "Creación departamental decretada por el presidente José Ballivián.",
      timeline: ["1687: Fundación misional de Trinidad", "1842: Creación del Departamento del Beni", "Actualidad: Centro ganadero y amazónico"],
      curiosity: "En sus llanuras existen antiguos camellones y terraplenes prehispánicos."
    },
    flag: {
      colors: "Verde esmeralda con estrellas doradas.",
      meaning: "El verde representa las llanuras y bosques; las estrellas simbolizan sus provincias.",
      type: "beni",
      palette: ["#15803d", "#facc15"]
    },
    foods: [
      {
        name: "Keperí Beniano",
        ingredients: "Corte de res, limón, sal, pimienta y aceite.",
        desc: "Carne marinada y horneada hasta quedar muy tierna.",
        special: "Se acompaña con arroz con queso y yuca."
      },
      {
        name: "Masaco de Plátano",
        ingredients: "Plátano verde asado o frito, charque o queso y mantequilla.",
        desc: "Masa suave y sabrosa hecha machacando plátano con queso o charque.",
        special: "Muy tradicional en el desayuno o merienda beniana."
      }
    ],
    special: {
      landscapes: "Ríos Mamoré, Beni e Iténez, lagunas y sabanas inundables.",
      tourism: "Laguna Suárez, Loma Suárez, río Mamoré y puerta hacia la Amazonía.",
      floraFauna: "Victoria regia, bufeo (delfín rosado de río), caimán, capibara y garzas.",
      economy: "Ganadería bovina, pesca fluvial, castaña y agricultura.",
      traditions: "Cabildos indígenas y navegación en canoas.",
      sabiasQue: [
        "El bufeo es un delfín rosado que vive en los ríos amazónicos.",
        "La victoria regia es una planta acuática con hojas gigantes.",
        "El Beni tiene una de las mayores producciones ganaderas de Bolivia."
      ]
    },
    clue: "Estoy en el norte y noreste de Bolivia, tengo muchos ríos y la danza de Los Macheteros."
  },
  {
    id: "oruro",
    name: "Oruro",
    capital: "Oruro",
    location: "Suroeste del altiplano boliviano.",
    region: "Altiplano andino",
    biome: "altiplano",
    climate: "Frío y seco con cielos despejados.",
    intro: "Capital del folklore boliviano, famosa por su tradición minera y su carnaval.",
    pathD: "M112,308 L195,332 L212,368 L198,428 L116,416 Z",
    labelX: 158, labelY: 376, pinX: 158, pinY: 358, darkLabel: false,
    color: "#a855f7", darkColor: "#7e22ce",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Poncho tejido, gorro de lana y pantalón de bayeta.",
      colors: "Rojo, guindo, negro y franjas geométricas.",
      materials: "Lana de llama y oveja.",
      when: "Actos cívicos, fiestas comunitarias y temporadas frías.",
      context: "Comunidades urus y chipayas mantienen tejidos propios en el altiplano orureño."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Pollera, aguayo, blusa y sombrero de lana.",
      colors: "Fucsia, morado, verde y dorado.",
      materials: "Lana tejida y telas tradicionales.",
      when: "Festividades patronales y encuentros culturales.",
      context: "Varía según las provincias y comunidades del altiplano."
    },
    dances: [
      {
        name: "La Diablada",
        attire: "Máscaras con dragones, capas bordadas y botas.",
        meaning: "Representa la lucha entre el bien (Arcángel Miguel) y el mal.",
        celebrations: "Carnaval de Oruro, Obra Maestra del Patrimonio Oral e Intangible de la Humanidad."
      },
      {
        name: "La Morenada",
        attire: "Trajes bordados con matracas.",
        meaning: "Expresión festiva de gran arraigo popular.",
        celebrations: "Carnaval de Oruro y fiestas patronales."
      }
    ],
    foundation: {
      date: "5 de septiembre de 1826",
      year: "1826",
      note: "Creación departamental por ley promulgada en el gobierno de Antonio José de Sucre.",
      timeline: ["1606: Fundación de San Felipe de Austria (Oruro)", "1826: Creación del Departamento de Oruro", "Actualidad: Capital del Folklore de Bolivia"],
      curiosity: "Su carnaval reúne decenas de conjuntos folklóricos en honor a la Virgen del Socavón."
    },
    flag: {
      colors: "Rojo carmesí.",
      meaning: "Simboliza el valor, la fuerza y la identidad del pueblo orureño.",
      type: "solid",
      palette: ["#dc2626"]
    },
    foods: [
      {
        name: "Charquekan Orureño",
        ingredients: "Charque desmenuzado, mote de maíz, papa, huevo duro y queso.",
        desc: "Plato tradicional de carne deshidratada y frita acompañada de mote y papa.",
        special: "Conserva la técnica andina de deshidratar carne."
      },
      {
        name: "Thimpu Orureño",
        ingredients: "Carne de cordero, papa, chuño, arroz y ají colorado.",
        desc: "Guiso caliente ideal para abrigarse en el altiplano.",
        special: "Muy querido en días festivos y fríos."
      }
    ],
    special: {
      landscapes: "Altiplano, salar de Coipasa, lagos Uru Uru y Poopó, y Parque Nacional Sajama.",
      tourism: "Santuario del Socavón, Parque Nacional Sajama y aguas termales.",
      floraFauna: "Quirquincho, flamenco andino, vicuña, llama y paja brava.",
      economy: "Minería, ganadería de camélidos y cultivo de quinua real.",
      traditions: "Carnaval de Oruro y música de bandas y conjuntos autóctonos.",
      sabiasQue: [
        "En el Parque Nacional Sajama está la montaña más alta de Bolivia.",
        "La quinua real del altiplano sur es un alimento muy nutritivo.",
        "El quirquincho es un animal emblemático del altiplano."
      ]
    },
    clue: "Estoy en el suroeste del altiplano y soy famoso por mi Carnaval y la Diablada."
  },
  {
    id: "cochabamba",
    name: "Cochabamba",
    capital: "Cochabamba",
    location: "Zona central de Bolivia.",
    region: "Valles centrales y trópico",
    biome: "valles",
    climate: "Templado y agradable en los valles; cálido y lluvioso en el trópico.",
    intro: "Conocida como el corazón de Bolivia y el granero del país por sus fértiles valles.",
    pathD: "M195,332 L275,296 L345,322 L328,395 L245,402 L212,368 Z",
    labelX: 272, labelY: 360, pinX: 272, pinY: 342, darkLabel: false,
    color: "#3b82f6", darkColor: "#1d4ed8",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Camisa blanca, chaleco, pantalón oscuro y sombrero de ala.",
      colors: "Blanco, negro y tonos tierra.",
      materials: "Algodón y lana.",
      when: "Ferias, fiestas patronales y actos culturales.",
      context: "En las zonas altas vallunas y del trópico existen otras vestimentas comunitarias."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Pollera de colores vivos, blusa bordada, manta y sombrero blanco de copa alta.",
      colors: "Celeste, fucsia, amarillo, verde y blanco.",
      materials: "Telas ligeras, encajes y lana.",
      when: "Festividades locales, ferias gastronómicas y celebraciones.",
      context: "La valluna cochabambina es parte de la identidad de los valles centrales."
    },
    dances: [
      {
        name: "Cueca Cochabambina",
        attire: "Traje de gala valluno y pañuelo blanco.",
        meaning: "Danza de cortejo alegre con zapateo y uso del pañuelo.",
        celebrations: "Fiestas patrias, ferias y encuentros culturales."
      },
      {
        name: "Caporales",
        attire: "Trajes con cascabeles y bordados.",
        meaning: "Danza rítmica y vistosa muy popular en Bolivia.",
        celebrations: "Carnavales y entradas folklóricas."
      }
    ],
    foundation: {
      date: "23 de enero de 1826",
      year: "1826",
      note: "Creación departamental mediante Decreto Supremo del Mariscal Antonio José de Sucre.",
      timeline: ["1571: Fundación de Villa de Oropesa (Cochabamba)", "1826: Creación del Departamento de Cochabamba", "Actualidad: Centro agrícola y gastronómico"],
      curiosity: "Es el único departamento de Bolivia que no limita con ningún país vecino."
    },
    flag: {
      colors: "Celeste.",
      meaning: "Representa el cielo limpio de los valles y la libertad.",
      type: "solid",
      palette: ["#38bdf8"]
    },
    foods: [
      {
        name: "Silpancho",
        ingredients: "Carne apanada delgada, arroz, papa dorada, huevo frito y ensalada.",
        desc: "Plato abundante donde la carne cubre el arroz y las papas.",
        special: "Su preparación extiende la carne hasta formar un disco grande."
      },
      {
        name: "Pique Macho",
        ingredients: "Trozos de carne, salchicha, papa frita, locoto, cebolla y huevo.",
        desc: "Plato familiar lleno de sabores y colores.",
        special: "Se comparte al centro de la mesa."
      }
    ],
    special: {
      landscapes: "Valles fértiles, Cordillera del Tunari y selva tropical del Chapare.",
      tourism: "Cristo de la Concordia, Parque Nacional Tunari y Villa Tunari.",
      floraFauna: "Jacarandá, molle, orquídeas, oso jukumari y paraba frente roja.",
      economy: "Agricultura (maíz, papa, frutas), avicultura e industria alimentaria.",
      traditions: "Ferias gastronómicas y música con charango y guitarra.",
      sabiasQue: [
        "Cochabamba está ubicada en el centro geográfico de Bolivia.",
        "La paraba frente roja es un ave que solo vive en valles secos de Bolivia.",
        "Por su producción de maíz y cereales se le llama el granero de Bolivia."
      ]
    },
    clue: "Estoy en la zona central de Bolivia, no tengo fronteras con otros países y soy famoso por mi comida."
  },
  {
    id: "santacruz",
    name: "Santa Cruz",
    capital: "Santa Cruz de la Sierra",
    location: "Oriente de Bolivia.",
    region: "Llanos orientales y Chiquitania",
    biome: "llanos",
    climate: "Cálido y tropical.",
    intro: "El departamento más grande de Bolivia en territorio, con llanuras, bosques y misiones históricas.",
    pathD: "M368,118 L485,198 L565,332 L542,465 L375,445 L328,395 L345,322 L275,296 L392,285 Z",
    labelX: 448, labelY: 315, pinX: 448, pinY: 295, darkLabel: false,
    color: "#16a34a", darkColor: "#14532d",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Camisa blanca, pantalón blanco, pañoleta y sombrero de saó.",
      colors: "Blanco con pañoleta verde o roja.",
      materials: "Algodón ligero y hoja de palma de saó.",
      when: "Fiestas tradicionales, cabildos y encuentros cruceños.",
      context: "En la Chiquitania, Guarayos y el Chaco cruceño existen trajes propios de cada pueblo."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Tipoy bordado con flores y encajes.",
      colors: "Blanco y tonos alegres.",
      materials: "Algodón fresco e hilo bordado.",
      when: "Celebraciones culturales, ferias y fiestas patronales.",
      context: "Comparte raíces con la tradición camba y pueblos de los llanos."
    },
    dances: [
      {
        name: "Taquirari",
        attire: "Tipoy y camisas blancas con sombrero de saó.",
        meaning: "Danza ágil y alegre que celebra la amistad y la vida en los llanos.",
        celebrations: "Carnaval cruceño, ferias y fiestas patronales."
      },
      {
        name: "Chovena",
        attire: "Vestimenta tradicional de la Chiquitania.",
        meaning: "Expresión musical y danzaria de las misiones chiquitanas.",
        celebrations: "Festivales de música barroca y fiestas culturales."
      }
    ],
    foundation: {
      date: "23 de enero de 1826",
      year: "1826",
      note: "Creación departamental por Decreto Supremo del Mariscal Antonio José de Sucre (su capital fue fundada el 26 de febrero de 1561 por Ñuflo de Chaves).",
      timeline: ["1561: Fundación de Santa Cruz de la Sierra", "1826: Creación del Departamento de Santa Cruz", "Actualidad: Departamento más extenso de Bolivia"],
      curiosity: "Tiene las Misiones Jesuíticas de Chiquitos, reconocidas por la UNESCO."
    },
    flag: {
      colors: "Verde, blanco y verde en tres franjas horizontales.",
      meaning: "El verde representa los bosques y llanuras; el blanco simboliza la nobleza.",
      type: "horizontal",
      palette: ["#16a34a", "#ffffff", "#16a34a"]
    },
    foods: [
      {
        name: "Majadito",
        ingredients: "Arroz con urucú, charque de res, plátano maduro frito y huevo.",
        desc: "Arroz coloreado naturalmente con urucú acompañado de charque y plátano.",
        special: "El urucú le da su característico color anaranjado."
      },
      {
        name: "Cuñapé",
        ingredients: "Almidón de yuca, queso criollo y leche.",
        desc: "Panecillo suave y quesudo horneado.",
        special: "Se disfruta caliente a cualquier hora del día."
      }
    ],
    special: {
      landscapes: "Llanos orientales, Chiquitania, Pantanal y valles de Samaipata.",
      tourism: "Misiones Jesuíticas de Chiquitos, Fuerte de Samaipata y Parque Amboró.",
      floraFauna: "Tajibo, orquídeas, tucán, paraba azul, jaguar y oso hormiguero.",
      economy: "Agroindustria (soya, caña de azúcar, girasol), ganadería y comercio.",
      traditions: "Cabildos, hamacas en el patio y música de guitarra y tambor.",
      sabiasQue: [
        "Santa Cruz es el departamento más grande de Bolivia.",
        "El tajibo florece de rosado o amarillo anunciando la primavera.",
        "El sombrero de saó se teje con hojas de palmera."
      ]
    },
    clue: "Estoy en el oriente de Bolivia, soy el departamento más grande y uso sombrero de saó."
  },
  {
    id: "potosi",
    name: "Potosí",
    capital: "Potosí",
    location: "Suroeste de Bolivia.",
    region: "Altiplano andino del suroeste",
    biome: "altiplano",
    climate: "Frío y seco.",
    intro: "Tierra de altas montañas, del histórico Cerro Rico y del Salar de Uyuni.",
    pathD: "M116,416 L198,428 L245,402 L272,468 L260,590 L155,582 L105,495 Z",
    labelX: 188, labelY: 518, pinX: 188, pinY: 498, darkLabel: false,
    color: "#f97316", darkColor: "#c2410c",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Montera de cuero, poncho tejido y pantalón de bayeta.",
      colors: "Rojo, guindo, negro y franjas coloridas.",
      materials: "Cuero y lana de camélidos.",
      when: "Fiestas rituales, encuentros agrícolas y celebraciones.",
      context: "En el norte de Potosí cada comunidad conserva tejidos y monterías propias."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Almilla o pollera, axsu tejido y sombrero.",
      colors: "Negro, rojo, fucsia y dorado.",
      materials: "Lana tejida a mano.",
      when: "Festividades patronales y reuniones comunitarias.",
      context: "Los tejidos potosinos destacan por sus figuras geométricas."
    },
    dances: [
      {
        name: "Tinku",
        attire: "Monteras, ponchos y trajes tejidos.",
        meaning: "Significa encuentro; celebra la energía y fertilidad de la tierra.",
        celebrations: "Festividades comunitarias y encuentros culturales."
      },
      {
        name: "Potolos",
        attire: "Trajes ceremoniales andinos.",
        meaning: "Danza tradicional ligada al ciclo agrícola.",
        celebrations: "Fiestas patronales potosinas."
      }
    ],
    foundation: {
      date: "23 de enero de 1826",
      year: "1826",
      note: "Creación departamental por Decreto Supremo del Mariscal Sucre (la villa fue fundada el 1 de abril de 1545).",
      timeline: ["1545: Fundación de la Villa Imperial de Potosí", "1826: Creación del Departamento de Potosí", "Actualidad: Centro histórico y turístico"],
      curiosity: "El Salar de Uyuni es el salar continuo más grande del mundo."
    },
    flag: {
      colors: "Rojo carmesí y blanco en cuatro cuadrantes.",
      meaning: "Tradición histórica de la Villa Imperial.",
      type: "checkered",
      palette: ["#dc2626", "#ffffff"]
    },
    foods: [
      {
        name: "K'alapurka",
        ingredients: "Harina de maíz tostado, carne, papa, ají y una piedra volcánica caliente.",
        desc: "Sopa espesa que se sirve muy caliente con una piedra calentada al fuego.",
        special: "La piedra mantiene el calor del plato."
      },
      {
        name: "Salteña Potosina",
        ingredients: "Masa horneada, carne, papa, arveja y caldo gelatinoso.",
        desc: "Empanada jugosa horneada.",
        special: "Parte de la tradición pastelera de Potosí."
      }
    ],
    special: {
      landscapes: "Salar de Uyuni, lagunas Colorada y Verde, Cerro Rico y desiertos andinos.",
      tourism: "Salar de Uyuni, Casa Nacional de la Moneda y Reserva Eduardo Avaroa.",
      floraFauna: "Flamenco andino, vizcacha, suri, cactus gigantes y yareta.",
      economy: "Minería, turismo y cultivo de quinua y papa.",
      traditions: "Tejidos andinos y música de charango y zampoña.",
      sabiasQue: [
        "En el Salar de Uyuni el cielo se refleja como un espejo gigante en época de lluvias.",
        "La Casa Nacional de la Moneda guarda historia colonial de Bolivia.",
        "Los flamencos andinos viven en lagunas de altura."
      ]
    },
    clue: "Me encuentro en el suroeste de Bolivia y en mi territorio está el Salar de Uyuni."
  },
  {
    id: "chuquisaca",
    name: "Chuquisaca",
    capital: "Sucre (Capital Constitucional)",
    location: "Centro-sur de Bolivia.",
    region: "Valles y Chaco",
    biome: "valles",
    climate: "Templado y soleado en Sucre; cálido en el Chaco.",
    intro: "Cuna de la independencia de Bolivia, con arquitectura blanca y culturas valles-chaqueñas.",
    pathD: "M245,402 L328,395 L375,445 L358,530 L262,524 L272,468 Z",
    labelX: 312, labelY: 472, pinX: 312, pinY: 452, darkLabel: true,
    color: "#eab308", darkColor: "#a16207",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Montera yampara, poncho con pallay y pantalón blanco.",
      colors: "Rojo, guindo, blanco y negro.",
      materials: "Cuero y lana tejida.",
      when: "Fiestas de Tarabuco y celebraciones culturales.",
      context: "La cultura Yampara destaca por sus tejidos con pallay."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Axsu bordado, blusa y sombrero.",
      colors: "Guindo, negro, rojo y dorado.",
      materials: "Lana y bordados artesanales.",
      when: "Festividades patronales y ferias culturales.",
      context: "Expresa identidad de las comunidades de los valles chuquisaqueños."
    },
    dances: [
      {
        name: "Pujllay",
        attire: "Monteras, espuelas y trajes coloridos.",
        meaning: "Danza de juego y celebración agrícola de la cultura Yampara.",
        celebrations: "Fiesta del Pujllay y Ayarichi en Tarabuco."
      },
      {
        name: "Cueca Chuquisaqueña",
        attire: "Traje elegante de gala.",
        meaning: "Danza tradicional con pañuelo y zapateo.",
        celebrations: "Aniversarios cívicos y fiestas culturales."
      }
    ],
    foundation: {
      date: "23 de enero de 1826",
      year: "1826",
      note: "Creación departamental en 1826 (en Sucre se firmó el Acta de la Independencia el 6 de agosto de 1825).",
      timeline: ["1538: Fundación de La Plata (Sucre)", "1825: Independencia de Bolivia en Sucre", "1826: Creación del Departamento de Chuquisaca"],
      curiosity: "Sucre es conocida como la Ciudad Blanca de América."
    },
    flag: {
      colors: "Blanco con cruz roja de San Andrés.",
      meaning: "El blanco simboliza la paz; la cruz roja representa la historia y espíritu libertario.",
      type: "chuquisaca",
      palette: ["#ffffff", "#dc2626"]
    },
    foods: [
      {
        name: "Mondongo Chuquisaqueño",
        ingredients: "Carne de cerdo, ají colorado, mote de maíz amarillo y papa.",
        desc: "Guiso rojo tradicional acompañado de mote y papa.",
        special: "Muy típico en celebraciones familiares."
      },
      {
        name: "Chorizo Chuquisaqueño",
        ingredients: "Chorizo artesanal, pan, lechuga, tomate y escabeche.",
        desc: "Sándwich tradicional muy popular.",
        special: "Se sirve con ensalada fresca."
      }
    ],
    special: {
      landscapes: "Valles templados, serranías, Parque Cretácico y zona chaqueña.",
      tourism: "Casa de la Libertad, Parque Cretácico y mercado de Tarabuco.",
      floraFauna: "Ceibo, tara, cóndor y fauna de valle seco.",
      economy: "Turismo cultural, agricultura, chocolates y ganadería.",
      traditions: "Tejidos yamparas y música tradicional.",
      sabiasQue: [
        "En el Parque Cretácico se observan huellas fósiles de dinosaurios.",
        "La Casa de la Libertad guarda documentos de la independencia de Bolivia.",
        "Sucre conserva calles y casonas blancas."
      ]
    },
    clue: "Estoy en el centro-sur de Bolivia, mi capital es Sucre y tengo huellas de dinosaurios."
  },
  {
    id: "tarija",
    name: "Tarija",
    capital: "Tarija",
    location: "Extremo sur de Bolivia.",
    region: "Valles del sur y Chaco",
    biome: "valles",
    climate: "Templado y soleado en el valle; cálido en el Chaco.",
    intro: "Tierra de viñedos, rosas, coplas alegres y hospitalidad chapaca.",
    pathD: "M262,524 L358,530 L385,592 L278,604 Z",
    labelX: 320, labelY: 570, pinX: 320, pinY: 552, darkLabel: false,
    color: "#fb7185", darkColor: "#be123c",
    clothingMale: {
      title: "Vestimenta de varón",
      garments: "Camisa blanca, pañuelo al cuello, faja y sombrero de ala ancha.",
      colors: "Blanco, rojo y tonos tierra.",
      materials: "Algodón y lana.",
      when: "Fiestas patronales, vendimias y reuniones.",
      context: "En el Chaco tarijeño también está presente la vestimenta chaqueña y guaraní."
    },
    clothingFemale: {
      title: "Vestimenta de mujer",
      garments: "Pollera corta colorida, blusa bordada, manta y rosa en el cabello.",
      colors: "Rojo, rosa, verde y blanco.",
      materials: "Telas ligeras y bordados.",
      when: "Festividades chapacas y ferias culturales.",
      context: "Expresa la alegría de los valles tarijeños."
    },
    dances: [
      {
        name: "Rueda Chapaca",
        attire: "Vestimenta chapaca y sombrero.",
        meaning: "Danza en círculo con coplas alegres y música de erke y caja.",
        celebrations: "Fiesta de San Roque y festivales tarijeños."
      },
      {
        name: "Chacarera",
        attire: "Traje tradicional del sur.",
        meaning: "Baile ágil con zapateo y giro en pareja.",
        celebrations: "Encuentros folklóricos y fiestas."
      }
    ],
    foundation: {
      date: "24 de septiembre de 1831",
      year: "1831",
      note: "Creación departamental por ley promulgada durante el gobierno de Andrés de Santa Cruz.",
      timeline: ["1574: Fundación de Villa de San Bernardo de Tarija", "1831: Creación del Departamento de Tarija", "Actualidad: Tierra de valles y Chaco"],
      curiosity: "El erke es un instrumento de viento tradicional que suena en fiestas chapacas."
    },
    flag: {
      colors: "Rojo y blanco en dos franjas horizontales.",
      meaning: "El rojo simboliza el valor; el blanco representa la nobleza.",
      type: "horizontal",
      palette: ["#dc2626", "#ffffff"]
    },
    foods: [
      {
        name: "Saice Tarijeño",
        ingredients: "Carne picada, papa, arveja, cebolla, arroz y ensalada.",
        desc: "Guiso suave y sabroso servido con arroz y ensalada fresca.",
        special: "Muy tradicional en el almuerzo tarijeño."
      },
      {
        name: "Ranga Ranga",
        ingredients: "Mondongo picado, papa, cebolla y ají suave.",
        desc: "Guiso tradicional de la cocina chapaca.",
        special: "Se acompaña con papa cocida y ensalada."
      }
    ],
    special: {
      landscapes: "Valle del río Guadalquivir, viñedos y llanura del Chaco.",
      tourism: "Ruta de los Viñedos, Valle de la Concepción y Reserva de Sama.",
      floraFauna: "Rosas, lapacho rosado, sauce y fauna de valle y Chaco.",
      economy: "Viticultura, agricultura, ganadería e hidrocarburos.",
      traditions: "Coplas, música con erke y hospitalidad.",
      sabiasQue: [
        "Tarija es conocida por sus viñedos y producción de uvas.",
        "El erke se toca especialmente en épocas festivas del año.",
        "Combina valles templados con la llanura del Chaco."
      ]
    },
    clue: "Estoy en el extremo sur de Bolivia y soy famoso por mis viñedos y la Rueda Chapaca."
  }
];

/* =========================================================
   ESTADO PERSISTENTE EN LOCALSTORAGE
========================================================= */
const STORAGE_KEY = "mi_gran_aventura_bolivia_v1";

const defaultState = {
  score: 0,
  explored: [],
  completedGames: [],
  currentDeptIdx: 0,
  started: false
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      score: Number(parsed.score) || 0,
      explored: Array.isArray(parsed.explored) ? parsed.explored : [],
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      currentDeptIdx: Number(parsed.currentDeptIdx) || 0,
      started: Boolean(parsed.started)
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncHUD();
}

function addPoints(pts) {
  state.score += pts;
  saveState();
}

function syncHUD() {
  document.getElementById("hud-score").textContent = state.score;
  document.getElementById("hud-explored").textContent = state.explored.length;
  document.getElementById("map-progress-banner").textContent =
    `¡Has descubierto ${state.explored.length} de 9 departamentos!`;
  document.getElementById("map-progress-fill").style.width =
    `${(state.explored.length / 9) * 100}%`;

  document.getElementById("rewards-total-score").textContent = state.score;
  document.getElementById("rewards-total-stars").textContent = state.explored.length;
  document.getElementById("rewards-total-badges").textContent = state.completedGames.length;
}

/* =========================================================
   GUÍA EXPLORADOR Y BIOMAS
========================================================= */
function setGuide(message, mood = "alegre") {
  const moods = {
    alegre: { label: "😊 Alegre", mouth: "M64 60 Q75 70 86 60" },
    sorprendido: { label: "😮 Sorprendido", mouth: "M70 62 A5 5 0 1 1 80 62 A5 5 0 1 1 70 62" },
    pensativo: { label: "🤔 Pensativo", mouth: "M66 64 L84 64" },
    emocionado: { label: "🤩 Emocionado", mouth: "M62 58 Q75 74 88 58" },
    celebrando: { label: "🎉 Celebrando", mouth: "M62 58 Q75 74 88 58" }
  };
  const m = moods[mood] || moods.alegre;
  document.getElementById("guide-message").textContent = message;
  document.getElementById("guide-mood-badge").textContent = m.label;
  document.getElementById("guide-mouth").setAttribute("d", m.mouth);
}

function setBiome(biome) {
  document.body.setAttribute("data-biome", biome);
  const props = {
    portada: ["🏔️", "🦙", "🌸"],
    altiplano: ["🏔️", "🦙", "🌊"],
    valles: ["🌳", "🌸", "🍇"],
    llanos: ["🦜", "🌴", "🦋"]
  };
  const p = props[biome] || props.portada;
  document.getElementById("biome-prop-1").textContent = p[0];
  document.getElementById("biome-prop-2").textContent = p[1];
  document.getElementById("biome-prop-3").textContent = p[2];
}

/* =========================================================
   NAVEGACIÓN ENTRE PANTALLAS
========================================================= */
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");

  document.querySelectorAll(".nav-btn[data-nav]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === screenId);
  });

  const isCover = screenId === "screen-cover";
  document.getElementById("main-navbar").classList.toggle("hidden", isCover);
  document.getElementById("guide-companion").classList.toggle("hidden", isCover && !state.started);

  if (screenId === "screen-cover") setBiome("portada");
  if (screenId === "screen-map") {
    setBiome("portada");
    renderMapSidebar();
  }
  if (screenId === "screen-rewards") renderRewardsScreen();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   RENDERIZADO DE MAPAS VECTORIALES (SVG)
========================================================= */
function renderMapLayer(svgGroupEl, onSelectCallback, showLabels = true) {
  svgGroupEl.innerHTML = "";
  BOLIVIA_DEPARTMENTS.forEach(dept => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.classList.add("map-dept-group");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `Departamento de ${dept.name}`);
    g.setAttribute("data-id", dept.id);

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", dept.pathD);
    path.setAttribute("fill", dept.color);
    g.appendChild(path);

    if (showLabels) {
      const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
      txt.setAttribute("x", dept.labelX);
      txt.setAttribute("y", dept.labelY);
      txt.textContent = dept.name;
      txt.classList.add("map-dept-text");
      if (dept.darkLabel) txt.classList.add("dark");
      g.appendChild(txt);

      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", dept.pinX);
      dot.setAttribute("cy", dept.pinY);
      dot.setAttribute("r", "5");
      dot.classList.add("map-pulse-dot");
      g.appendChild(dot);
    }

    if (onSelectCallback) {
      g.addEventListener("mouseenter", () => {
        soundSys.playSelect();
        const label = document.getElementById("map-floating-label");
        if (label) {
          label.textContent = `📍 ${dept.name} — Capital: ${dept.capital}`;
          label.classList.remove("hidden");
        }
      });
      g.addEventListener("mouseleave", () => {
        const label = document.getElementById("map-floating-label");
        if (label) label.classList.add("hidden");
      });
      g.addEventListener("click", () => onSelectCallback(dept.id));
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectCallback(dept.id);
        }
      });
    }

    svgGroupEl.appendChild(g);
  });
}

function renderMapSidebar() {
  const wrap = document.getElementById("map-dept-buttons");
  wrap.innerHTML = "";
  BOLIVIA_DEPARTMENTS.forEach((dept, idx) => {
    const done = state.explored.includes(dept.id);
    const btn = document.createElement("button");
    btn.className = "dept-choice-btn";
    btn.style.background = dept.color;
    btn.innerHTML = `<span>${idx + 1}. ${dept.name}</span><span>${done ? "⭐" : "🔍"}</span>`;
    btn.addEventListener("click", () => openDepartmentSheet(dept.id));
    wrap.appendChild(btn);
  });
}

/* =========================================================
   FICHA EDUCATIVA COMPLETA (SECCIONES A - G)
========================================================= */
function buildFlagMarkup(flag) {
  if (flag.type === "solid") {
    return `<div style="width:100%;height:100%;background:${flag.palette[0]}"></div>`;
  }
  if (flag.type === "checkered") {
    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;width:100%;height:100%;">
        <div style="background:#dc2626"></div><div style="background:#ffffff"></div>
        <div style="background:#ffffff"></div><div style="background:#dc2626"></div>
      </div>`;
  }
  if (flag.type === "chuquisaca") {
    return `
      <svg viewBox="0 0 130 80" style="width:100%;height:100%;background:#ffffff;display:block;">
        <line x1="0" y1="0" x2="130" y2="80" stroke="#dc2626" stroke-width="14"/>
        <line x1="130" y1="0" x2="0" y2="80" stroke="#dc2626" stroke-width="14"/>
      </svg>`;
  }
  if (flag.type === "beni") {
    return `
      <svg viewBox="0 0 130 80" style="width:100%;height:100%;background:#15803d;display:block;">
        <circle cx="65" cy="40" r="20" fill="none" stroke="#facc15" stroke-width="4" stroke-dasharray="5 5"/>
      </svg>`;
  }
  return `<div style="display:flex;flex-direction:column;width:100%;height:100%;">
    ${flag.palette.map(c => `<div style="flex:1;background:${c}"></div>`).join("")}
  </div>`;
}

function openDepartmentSheet(deptId) {
  soundSys.playSelect();
  const idx = BOLIVIA_DEPARTMENTS.findIndex(d => d.id === deptId);
  const dept = BOLIVIA_DEPARTMENTS[idx];
  state.currentDeptIdx = idx;

  if (!state.explored.includes(dept.id)) {
    state.explored.push(dept.id);
    addPoints(10);
    soundSys.playReward();
    setGuide(`¡Muy bien! Has encontrado un nuevo departamento: ${dept.name}.`, "emocionado");
  } else {
    setGuide(`¡Vamos a descubrir qué plato típico se prepara en ${dept.name}!`, "alegre");
  }
  saveState();

  const sheet = document.getElementById("detail-sheet");
  sheet.style.setProperty("--dept-color", dept.color);
  sheet.style.setProperty("--dept-dark", dept.darkColor);
  setBiome(dept.biome);

  document.getElementById("detail-pager-text").textContent = `${idx + 1} de 9`;
  document.getElementById("detail-region-pill").textContent = dept.region;
  document.getElementById("detail-dept-name").textContent = `Departamento de ${dept.name}`;
  document.getElementById("detail-capital-line").textContent = `🏛️ Capital: ${dept.capital}`;

  // Sección A
  document.getElementById("sec-a-info").innerHTML = `
    <p><strong>Nombre:</strong> ${dept.name}</p>
    <p><strong>Capital:</strong> ${dept.capital}</p>
    <p><strong>Ubicación:</strong> ${dept.location}</p>
    <p><strong>Región geográfica:</strong> ${dept.region}</p>
    <p><strong>Clima predominante:</strong> ${dept.climate}</p>
    <p style="margin-top:8px;">${dept.intro}</p>
  `;
  const miniSvg = document.getElementById("detail-minimaps-svg");
  renderMapLayer(miniSvg, null, false);
  miniSvg.querySelectorAll(".map-dept-group").forEach(g => {
    const isSel = g.getAttribute("data-id") === dept.id;
    g.querySelector("path").setAttribute("fill", isSel ? "#facc15" : "#cbd5e1");
    g.querySelector("path").setAttribute("stroke", isSel ? "#0f172a" : "#ffffff");
  });

  // Sección B
  document.getElementById("sec-b-content").innerHTML = `
    <div class="two-col-cards">
      <div class="sub-edu-box">
        <h4>🧍 ${dept.clothingMale.title}</h4>
        <p><strong>Prendas:</strong> ${dept.clothingMale.garments}</p>
        <p><strong>Colores:</strong> ${dept.clothingMale.colors}</p>
        <p><strong>Materiales:</strong> ${dept.clothingMale.materials}</p>
        <p><strong>Cuándo se usa:</strong> ${dept.clothingMale.when}</p>
      </div>
      <div class="sub-edu-box">
        <h4>🧍‍♀️ ${dept.clothingFemale.title}</h4>
        <p><strong>Prendas:</strong> ${dept.clothingFemale.garments}</p>
        <p><strong>Colores:</strong> ${dept.clothingFemale.colors}</p>
        <p><strong>Materiales:</strong> ${dept.clothingFemale.materials}</p>
        <p><strong>Cuándo se usa:</strong> ${dept.clothingFemale.when}</p>
      </div>
    </div>
    <p style="margin-top:10px;"><strong>Contexto cultural:</strong> ${dept.clothingMale.context} ${dept.clothingFemale.context}</p>
  `;

  // Sección C
  document.getElementById("sec-c-content").innerHTML = `
    <div class="two-col-cards">
      ${dept.dances.map(dn => `
        <div class="sub-edu-box">
          <h4><span class="dancer-anim">💃</span> ${dn.name}</h4>
          <p><strong>Vestimenta:</strong> ${dn.attire}</p>
          <p><strong>Qué representa:</strong> ${dn.meaning}</p>
          <p><strong>Celebraciones:</strong> ${dn.celebrations}</p>
        </div>
      `).join("")}
    </div>
  `;

  // Sección D
  document.getElementById("sec-d-content").innerHTML = `
    <p><strong>📆 Fecha de creación / fundación:</strong> ${dept.foundation.date} (Año ${dept.foundation.year})</p>
    <p>${dept.foundation.note}</p>
    <div class="timeline-strip">
      ${dept.foundation.timeline.map(step => `<span class="timeline-step">🗓️ ${step}</span>`).join("")}
    </div>
    <p><strong>Dato histórico:</strong> ${dept.foundation.curiosity}</p>
  `;

  // Sección E
  document.getElementById("sec-e-content").innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
      <div class="waving-dept-flag">${buildFlagMarkup(dept.flag)}</div>
      <div>
        <p><strong>Colores:</strong> ${dept.flag.colors}</p>
        <p><strong>Significado documentado:</strong> ${dept.flag.meaning}</p>
      </div>
    </div>
  `;

  // Sección F
  document.getElementById("sec-f-content").innerHTML = `
    <div class="two-col-cards">
      ${dept.foods.map(fd => `
        <div class="sub-edu-box">
          <h4>🍲 ${fd.name}</h4>
          <p><strong>Ingredientes principales:</strong> ${fd.ingredients}</p>
          <p><strong>Descripción:</strong> ${fd.desc}</p>
          <p><strong>Qué lo hace especial:</strong> ${fd.special}</p>
        </div>
      `).join("")}
    </div>
  `;

  // Sección G
  document.getElementById("sec-g-content").innerHTML = `
    <p><strong>🏔️ Paisajes naturales:</strong> ${dept.special.landscapes}</p>
    <p><strong>📸 Lugares turísticos:</strong> ${dept.special.tourism}</p>
    <p><strong>🦙 Flora y fauna:</strong> ${dept.special.floraFauna}</p>
    <p><strong>🌾 Actividades económicas:</strong> ${dept.special.economy}</p>
    <p><strong>🎭 Costumbres y tradiciones:</strong> ${dept.special.traditions}</p>
    <ul class="sabias-list">
      <li><strong>¿SABÍAS QUE...?</strong></li>
      ${dept.special.sabiasQue.map(item => `<li>✨ ${item}</li>`).join("")}
    </ul>
  `;

  showScreen("screen-detail");
}

/* =========================================================
   SECCIÓN DE 5 MINIJUEGOS EDUCATIVOS
========================================================= */
const MINIGAMES_LIST = [
  { id: 1, num: "Minijuego 1", title: "Ubica el departamento", desc: "Toca el departamento correcto en el mapa sin nombres." },
  { id: 2, num: "Minijuego 2", title: "Adivina quién soy", desc: "Lee la pista y elige el departamento." },
  { id: 3, num: "Minijuego 3", title: "Une las parejas", desc: "Voltea tarjetas y encuentra pares culturales." },
  { id: 4, num: "Minijuego 4", title: "¿De qué departamento soy?", desc: "Identifica a qué departamento pertenece cada elemento." },
  { id: 5, num: "Minijuego 5", title: "Construye el mapa de Bolivia", desc: "Coloca los 9 departamentos en su lugar del mapa." }
];

function renderMinigamesHub() {
  const grid = document.getElementById("minigames-grid");
  grid.innerHTML = "";
  MINIGAMES_LIST.forEach(g => {
    const done = state.completedGames.includes(g.id);
    const card = document.createElement("div");
    card.className = "minigame-card";
    card.innerHTML = `
      <span class="pager-badge">${g.num} ${done ? "🏅" : ""}</span>
      <h3>${g.title}</h3>
      <p>${g.desc}</p>
      <button class="btn-secondary-pill btn-accent" style="margin-top:10px;">${done ? "Jugar otra vez" : "Jugar"}</button>
    `;
    card.addEventListener("click", () => launchMinigame(g.id));
    grid.appendChild(card);
  });
}

function setPlayFeedback(ok, msg) {
  const box = document.getElementById("play-feedback-box");
  box.textContent = msg;
  box.className = `play-feedback ${ok ? "ok" : "no"}`;
  box.classList.remove("hidden");
}

function clearPlayFeedback() {
  document.getElementById("play-feedback-box").classList.add("hidden");
}

function finishMinigame(gameId, summaryMsg) {
  if (!state.completedGames.includes(gameId)) {
    state.completedGames.push(gameId);
  }
  saveState();
  soundSys.playReward();
  launchConfetti();
  setGuide(`¡Excelente trabajo! Ya conoces más sobre nuestra cultura. ${summaryMsg}`, "celebrando");
  openModal("🏅 ¡Insignia desbloqueada!", `<p>${summaryMsg}</p><p>Puntaje actual: <strong>${state.score} pts</strong></p>`);
  renderMinigamesHub();
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function launchMinigame(gameId) {
  soundSys.playSelect();
  document.getElementById("minigames-grid").classList.add("hidden");
  document.getElementById("minigame-play-area").classList.remove("hidden");
  clearPlayFeedback();

  if (gameId === 1) startGame1();
  if (gameId === 2) startGame2();
  if (gameId === 3) startGame3();
  if (gameId === 4) startGame4();
  if (gameId === 5) startGame5();
}

function startGame1() {
  document.getElementById("play-game-title").textContent = "🗺️ Minijuego 1: Ubica el departamento";
  const pool = shuffle(BOLIVIA_DEPARTMENTS).slice(0, 5);
  let idx = 0;

  function step() {
    clearPlayFeedback();
    const target = pool[idx];
    document.getElementById("play-game-step").textContent = `Pregunta ${idx + 1} / 5`;
    const body = document.getElementById("play-game-body");
    body.innerHTML = `
      <div class="game-prompt-card">¿Dónde se encuentra el departamento de ${target.name}?</div>
      <div style="max-width:420px;margin:0 auto;">
        <svg id="g1-map" viewBox="0 0 640 680" class="bolivia-vector-map"></svg>
      </div>
    `;
    renderMapLayer(document.getElementById("g1-map"), chosenId => {
      if (chosenId === target.id) {
        soundSys.playSuccess();
        addPoints(10);
        setGuide("¡Muy bien! Has encontrado el departamento correcto.", "emocionado");
        setPlayFeedback(true, `¡Correcto! ${target.name} está en esa ubicación (+10 puntos).`);
        setTimeout(() => {
          idx++;
          if (idx < pool.length) step();
          else finishMinigame(1, "Completaste «Ubica el departamento».");
        }, 950);
      } else {
        soundSys.playError();
        setGuide(`Pista: ${target.name} está en la región de ${target.region}. ¡Inténtalo otra vez!`, "pensativo");
        setPlayFeedback(false, `Pista: ${target.name} pertenece a ${target.region}. Inténtalo de nuevo.`);
      }
    }, false);
  }
  step();
}

function startGame2() {
  document.getElementById("play-game-title").textContent = "🕵️ Minijuego 2: Adivina quién soy";
  const pool = shuffle(BOLIVIA_DEPARTMENTS).slice(0, 5);
  let idx = 0;

  function step() {
    clearPlayFeedback();
    const target = pool[idx];
    document.getElementById("play-game-step").textContent = `Pista ${idx + 1} / 5`;
    const others = shuffle(BOLIVIA_DEPARTMENTS.filter(d => d.id !== target.id)).slice(0, 2);
    const opts = shuffle([target, ...others]);

    document.getElementById("play-game-body").innerHTML = `
      <div class="game-prompt-card">«${target.clue}» ¿Quién soy?</div>
      <div class="choices-row">
        ${opts.map(o => `<button class="choice-btn" data-id="${o.id}">${o.name}</button>`).join("")}
      </div>
    `;

    document.querySelectorAll(".choice-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.getAttribute("data-id") === target.id) {
          soundSys.playSuccess();
          addPoints(10);
          setGuide("¡Excelente trabajo! Adivinaste el departamento.", "emocionado");
          setPlayFeedback(true, `¡Muy bien! Era ${target.name} (+10 puntos).`);
          setTimeout(() => {
            idx++;
            if (idx < pool.length) step();
            else finishMinigame(2, "Completaste «Adivina quién soy».");
          }, 950);
        } else {
          soundSys.playError();
          setGuide("¡Casi! Lee la pista con calma y vuelve a intentarlo.", "pensativo");
          setPlayFeedback(false, "¡Inténtalo otra vez! Revisa la pista.");
        }
      });
    });
  }
  step();
}

function startGame3() {
  document.getElementById("play-game-title").textContent = "🃏 Minijuego 3: Une las parejas";
  document.getElementById("play-game-step").textContent = "4 parejas";
  const selected = shuffle(BOLIVIA_DEPARTMENTS).slice(0, 4);
  const cards = shuffle(selected.flatMap(d => [
    { pairKey: d.id, label: `📍 ${d.name}` },
    { pairKey: d.id, label: `🍲 ${d.foods[0].name}` }
  ]));

  let opened = [];
  let matched = 0;

  document.getElementById("play-game-body").innerHTML = `
    <div class="game-prompt-card">Toca dos tarjetas para unir cada departamento con su plato típico.</div>
    <div class="memory-grid" id="memory-board">
      ${cards.map((c, i) => `<div class="memory-tile" data-idx="${i}" data-key="${c.pairKey}">❓</div>`).join("")}
    </div>
  `;

  document.querySelectorAll(".memory-tile").forEach(tile => {
    tile.addEventListener("click", () => {
      if (tile.classList.contains("flipped") || tile.classList.contains("matched") || opened.length === 2) return;
      soundSys.playSelect();
      const i = Number(tile.getAttribute("data-idx"));
      tile.textContent = cards[i].label;
      tile.classList.add("flipped");
      opened.push(tile);

      if (opened.length === 2) {
        if (opened[0].getAttribute("data-key") === opened[1].getAttribute("data-key")) {
          soundSys.playSuccess();
          addPoints(10);
          opened.forEach(t => {
            t.classList.remove("flipped");
            t.classList.add("matched");
          });
          opened = [];
          matched++;
          setPlayFeedback(true, "¡Pareja encontrada! (+10 puntos)");
          if (matched === 4) {
            setTimeout(() => finishMinigame(3, "Completaste «Une las parejas»."), 900);
          }
        } else {
          soundSys.playError();
          setPlayFeedback(false, "No es pareja. ¡Sigue intentando!");
          setTimeout(() => {
            opened.forEach(t => {
              t.textContent = "❓";
              t.classList.remove("flipped");
            });
            opened = [];
          }, 900);
        }
      }
    });
  });
}

function startGame4() {
  document.getElementById("play-game-title").textContent = "🖼️ Minijuego 4: ¿De qué departamento soy?";
  const pool = shuffle(BOLIVIA_DEPARTMENTS).slice(0, 5);
  let idx = 0;

  function step() {
    clearPlayFeedback();
    const target = pool[idx];
    document.getElementById("play-game-step").textContent = `Pregunta ${idx + 1} / 5`;
    const others = shuffle(BOLIVIA_DEPARTMENTS.filter(d => d.id !== target.id)).slice(0, 2);
    const opts = shuffle([target, ...others]);

    document.getElementById("play-game-body").innerHTML = `
      <div class="game-prompt-card">
        Danza tradicional: «${target.dances[0].name}»<br/>
        <span style="font-size:1rem;">¿De qué departamento soy?</span>
      </div>
      <div class="choices-row">
        ${opts.map(o => `<button class="choice-btn" data-id="${o.id}">${o.name}</button>`).join("")}
      </div>
    `;

    document.querySelectorAll(".choice-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.getAttribute("data-id") === target.id) {
          soundSys.playSuccess();
          addPoints(10);
          setPlayFeedback(true, `¡Muy bien! «${target.dances[0].name}» es de ${target.name} (+10 puntos).`);
          setTimeout(() => {
            idx++;
            if (idx < pool.length) step();
            else finishMinigame(4, "Completaste «¿De qué departamento soy?»");
          }, 950);
        } else {
          soundSys.playError();
          setPlayFeedback(false, "¡Inténtalo otra vez!");
        }
      });
    });
  }
  step();
}

function startGame5() {
  document.getElementById("play-game-title").textContent = "🧩 Minijuego 5: Construye el mapa de Bolivia";
  document.getElementById("play-game-step").textContent = "9 departamentos";
  const shuffled = shuffle(BOLIVIA_DEPARTMENTS);
  let selectedPieceId = null;
  let placed = 0;

  document.getElementById("play-game-body").innerHTML = `
    <div class="game-prompt-card">Arrastra o toca un nombre y luego toca su departamento en el mapa.</div>
    <div class="puzzle-grid">
      <div class="piece-bank" id="g5-bank">
        ${shuffled.map(d => `<div class="puzzle-piece" draggable="true" data-id="${d.id}">${d.name}</div>`).join("")}
      </div>
      <div style="max-width:440px;margin:0 auto;width:100%;">
        <svg id="g5-map" viewBox="0 0 640 680" class="bolivia-vector-map"></svg>
      </div>
    </div>
  `;

  const svg = document.getElementById("g5-map");
  renderMapLayer(svg, null, true);
  svg.querySelectorAll(".map-dept-text").forEach(t => { t.textContent = "?"; });

  document.querySelectorAll(".puzzle-piece").forEach(piece => {
    piece.addEventListener("dragstart", e => {
      selectedPieceId = piece.getAttribute("data-id");
      e.dataTransfer.setData("text/plain", selectedPieceId);
    });
    piece.addEventListener("click", () => {
      document.querySelectorAll(".puzzle-piece").forEach(p => p.classList.remove("selected-piece"));
      piece.classList.add("selected-piece");
      selectedPieceId = piece.getAttribute("data-id");
    });
  });

  svg.querySelectorAll(".map-dept-group").forEach(grp => {
    const targetId = grp.getAttribute("data-id");
    grp.addEventListener("dragover", e => e.preventDefault());
    grp.addEventListener("drop", e => {
      e.preventDefault();
      handleDrop(e.dataTransfer.getData("text/plain") || selectedPieceId, grp, targetId);
    });
    grp.addEventListener("click", () => {
      if (selectedPieceId) handleDrop(selectedPieceId, grp, targetId);
    });
  });

  function handleDrop(pieceId, grp, targetId) {
    if (pieceId === targetId) {
      const dept = BOLIVIA_DEPARTMENTS.find(d => d.id === targetId);
      const chip = document.querySelector(`.puzzle-piece[data-id="${targetId}"]`);
      if (chip && !chip.classList.contains("used")) {
        chip.classList.add("used");
        grp.querySelector("text").textContent = dept.name;
        selectedPieceId = null;
        placed++;
        soundSys.playSuccess();
        addPoints(10);
        setPlayFeedback(true, `¡Colocaste ${dept.name}! (+10 puntos)`);
        if (placed === BOLIVIA_DEPARTMENTS.length) {
          setTimeout(() => {
            finishMinigame(5, "¡FELICIDADES! ¡HAS COMPLETADO EL MAPA DE BOLIVIA!");
          }, 900);
        }
      }
    } else {
      soundSys.playError();
      setPlayFeedback(false, "Ese nombre va en otra región del mapa. ¡Inténtalo de nuevo!");
    }
  }
}

/* =========================================================
   RECOMPENSAS Y MEDALLA FINAL
========================================================= */
function renderRewardsScreen() {
  const medalBox = document.getElementById("final-grand-medal");
  const statusEl = document.getElementById("grand-medal-status");
  const allUnlocked = state.explored.length === 9 && state.completedGames.length === 5;

  medalBox.classList.toggle("unlocked", allUnlocked);
  statusEl.textContent = allUnlocked
    ? "¡FELICIDADES! Has desbloqueado la medalla GRAN EXPLORADOR DE BOLIVIA."
    : `Progreso: ${state.explored.length}/9 departamentos y ${state.completedGames.length}/5 minijuegos.`;

  const rewSvg = document.getElementById("rewards-map-svg");
  renderMapLayer(rewSvg, null, false);
  rewSvg.querySelectorAll(".map-dept-group").forEach(g => {
    const id = g.getAttribute("data-id");
    const dept = BOLIVIA_DEPARTMENTS.find(d => d.id === id);
    const done = state.explored.includes(id);
    g.querySelector("path").setAttribute("fill", done ? dept.color : "#cbd5e1");
  });

  const badgesGrid = document.getElementById("dept-badges-grid");
  badgesGrid.innerHTML = BOLIVIA_DEPARTMENTS.map(d => {
    const done = state.explored.includes(d.id);
    return `<div class="dept-badge-chip ${done ? "unlocked" : ""}">${done ? "🏅" : "🔒"} ${d.name}</div>`;
  }).join("");
}

/* =========================================================
   MODAL DE AYUDA Y SONIDO
========================================================= */
function openModal(title, html) {
  document.getElementById("modal-heading").textContent = title;
  document.getElementById("modal-body-content").innerHTML = html;
  document.getElementById("info-modal").classList.remove("hidden");
}

document.getElementById("btn-close-modal").addEventListener("click", () => {
  soundSys.playSelect();
  document.getElementById("info-modal").classList.add("hidden");
});

document.getElementById("btn-cover-how").addEventListener("click", () => {
  soundSys.playSelect();
  openModal("❓ ¿Cómo se juega?", `
    <p>1. Pulsa <strong>¡COMENZAR A EXPLORAR!</strong> en la portada.</p>
    <p>2. Toca cualquiera de los 9 departamentos en el mapa para abrir su ficha con 7 secciones (ubicación, vestimenta, danzas, historia, bandera, gastronomía y curiosidades).</p>
    <p>3. Entra a <strong>Minijuegos</strong> para completar los 5 retos y ganar puntos y medallas.</p>
  `);
});

function openSoundConfigModal() {
  soundSys.playSelect();
  openModal("🔊 Configuración de sonido", `
    <p>Música ambiental: <strong>${soundSys.musicOn ? "Activada" : "Desactivada"}</strong></p>
    <p>Efectos de sonido: <strong>${soundSys.sfxOn ? "Activados" : "Desactivados"}</strong></p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
      <button id="modal-toggle-music" class="btn-secondary-pill">🎵 Alternar música</button>
      <button id="modal-toggle-sfx" class="btn-secondary-pill">🔔 Alternar efectos</button>
    </div>
  `);
  document.getElementById("modal-toggle-music").addEventListener("click", () => {
    soundSys.toggleMusic();
    openSoundConfigModal();
  });
  document.getElementById("modal-toggle-sfx").addEventListener("click", () => {
    soundSys.sfxOn = !soundSys.sfxOn;
    openSoundConfigModal();
  });
}

document.getElementById("btn-cover-sound").addEventListener("click", openSoundConfigModal);
document.getElementById("btn-sound-menu").addEventListener("click", openSoundConfigModal);

document.getElementById("btn-open-help").addEventListener("click", () => {
  soundSys.playSelect();
  openModal("❓ Ayuda", `
    <p>Usa el menú superior para ir a <strong>Inicio</strong>, <strong>Mapa</strong>, <strong>Departamentos</strong>, <strong>Minijuegos</strong> o <strong>Recompensas</strong>.</p>
    <p>Tu progreso se guarda automáticamente en este dispositivo.</p>
  `);
});

/* =========================================================
   CONFETI DE CELEBRACIÓN
========================================================= */
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#ef4444", "#facc15", "#22c55e", "#0ea5e9", "#f97316", "#a855f7"];
  const bits = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: Math.random() * 9 + 5,
    h: Math.random() * 6 + 4,
    c: colors[Math.floor(Math.random() * colors.length)],
    vy: Math.random() * 3.5 + 2,
    vx: (Math.random() - 0.5) * 2.5
  }));
  let n = 0;
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits.forEach(b => {
      b.y += b.vy;
      b.x += b.vx;
      ctx.fillStyle = b.c;
      ctx.fillRect(b.x, b.y, b.w, b.h);
    });
    n++;
    if (n < 110) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  frame();
}

/* =========================================================
   EVENTOS GLOBALES Y ARRANQUE
========================================================= */
document.getElementById("btn-cover-start").addEventListener("click", () => {
  state.started = true;
  saveState();
  soundSys.playSelect();
  if (!soundSys.musicOn) soundSys.toggleMusic();
  setGuide("¡Hola, explorador! ¿Estás listo para conocer Bolivia? ¡Vamos a descubrir sus nueve departamentos!", "alegre");
  showScreen("screen-map");
});

document.querySelectorAll(".nav-btn[data-nav]").forEach(btn => {
  btn.addEventListener("click", () => {
    soundSys.playSelect();
    const target = btn.getAttribute("data-nav");
    if (target === "screen-detail") {
      openDepartmentSheet(BOLIVIA_DEPARTMENTS[state.currentDeptIdx].id);
    } else if (target === "screen-games") {
      document.getElementById("minigames-grid").classList.remove("hidden");
      document.getElementById("minigame-play-area").classList.add("hidden");
      renderMinigamesHub();
      showScreen("screen-games");
    } else {
      showScreen(target);
    }
  });
});

document.getElementById("btn-map-to-games").addEventListener("click", () => {
  soundSys.playSelect();
  document.getElementById("minigames-grid").classList.remove("hidden");
  document.getElementById("minigame-play-area").classList.add("hidden");
  renderMinigamesHub();
  showScreen("screen-games");
});

document.getElementById("btn-detail-back-map").addEventListener("click", () => {
  soundSys.playSelect();
  showScreen("screen-map");
});

document.getElementById("btn-detail-continue-games").addEventListener("click", () => {
  soundSys.playSelect();
  document.getElementById("minigames-grid").classList.remove("hidden");
  document.getElementById("minigame-play-area").classList.add("hidden");
  renderMinigamesHub();
  showScreen("screen-games");
});

document.getElementById("btn-prev-dept").addEventListener("click", () => {
  const prev = (state.currentDeptIdx - 1 + BOLIVIA_DEPARTMENTS.length) % BOLIVIA_DEPARTMENTS.length;
  openDepartmentSheet(BOLIVIA_DEPARTMENTS[prev].id);
});

document.getElementById("btn-next-dept").addEventListener("click", () => {
  const next = (state.currentDeptIdx + 1) % BOLIVIA_DEPARTMENTS.length;
  openDepartmentSheet(BOLIVIA_DEPARTMENTS[next].id);
});

document.getElementById("btn-back-minigames-menu").addEventListener("click", () => {
  soundSys.playSelect();
  document.getElementById("minigames-grid").classList.remove("hidden");
  document.getElementById("minigame-play-area").classList.add("hidden");
  renderMinigamesHub();
});

document.getElementById("btn-reset-game").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = { ...defaultState };
  syncHUD();
  soundSys.playSelect();
  showScreen("screen-cover");
});

document.addEventListener("DOMContentLoaded", () => {
  renderMapLayer(document.getElementById("cover-map-paths"), null, false);
  renderMapLayer(document.getElementById("interactive-map-layer"), openDepartmentSheet, true);
  renderMinigamesHub();
  syncHUD();
});
/* ============================================================
   Guatiní — datos de cabecera (sin textos de especies).
   Contiene:
     · meta      : colores, mapa, idiomas y juegos (icono y tipo)
     · textos    : títulos y nombres de los juegos por idioma
     · filtros   : categorías y opciones de los filtros por idioma
     · especies  : lista de especies; cada una apunta a sus archivos
                   por idioma (js/data/especies/<slug>.<idioma>.js)
     · fichas    : se rellena al cargar los archivos de cada especie
   Para añadir un ave: crea sus archivos por idioma y añade su
   entrada a la lista «especies». Ver README.md.
   ============================================================ */
const GUATINI = {
 "meta": {
  "titulo": "Guatiní",
  "colores": {
   "primario": "#0F4281",
   "acento": "#BD1522"
  },
  "mapa": {
   "imagen": "map/cu.svg",
   "top_left_lat": 23.3,
   "top_left_long": -84.97,
   "height_lat": 3.485,
   "width_long": 10.845,
   "viewbox_w": 1000,
   "viewbox_h": 344
  },
  "idiomaPorDefecto": "es",
  "idiomas": [
   "es",
   "en",
   "pt"
  ],
  "juegos": [
   {
    "n": 1,
    "icono": "ciencia",
    "tipo": "select"
   },
   {
    "n": 2,
    "icono": "fotos",
    "tipo": "select"
   },
   {
    "n": 3,
    "icono": "escuchar",
    "tipo": "write",
    "audioDelay": 10000
   },
   {
    "n": 4,
    "icono": "letras",
    "tipo": "letters"
   }
  ]
 },
 "textos": {
  "es": {
   "titulo": "Guatiní — Aves de Cuba",
   "descripcion": "Enciclopedia didáctica de las aves de Cuba",
   "juegos": {
    "1": {
     "nombre": "Seleccionar Nombre Científico",
     "descripcion": "Seleccione el nombre científico de una especie a partir de su nombre común y foto."
    },
    "2": {
     "nombre": "Seleccionar Foto",
     "descripcion": "Identifique la foto correspondiente a la especie nombrada."
    },
    "3": {
     "nombre": "Identificar Sonido",
     "descripcion": "Escuche atentamente y escriba el nombre del ave que emite el sonido."
    },
    "4": {
     "nombre": "Construir Nombre",
     "descripcion": "Construya el nombre del ave que aparece en la foto a partir de las letras dadas."
    }
   }
  },
  "en": {
   "titulo": "Guatiní — Birds of Cuba",
   "descripcion": "Educational encyclopedia of the birds of Cuba",
   "juegos": {
    "1": {
     "nombre": "Pick the Scientific Name",
     "descripcion": "Choose the scientific name of a species from its common name and photo."
    },
    "2": {
     "nombre": "Pick the Photo",
     "descripcion": "Identify the photo that matches the named species."
    },
    "3": {
     "nombre": "Identify the Sound",
     "descripcion": "Listen carefully and type the name of the bird making the sound."
    },
    "4": {
     "nombre": "Build the Name",
     "descripcion": "Build the name of the bird in the photo from the given letters."
    }
   }
  },
  "pt": {
   "titulo": "Guatiní — Aves de Cuba",
   "descripcion": "Enciclopédia didática das aves de Cuba",
   "juegos": {
    "1": {
     "nombre": "Escolher o Nome Científico",
     "descripcion": "Escolha o nome científico de uma espécie a partir do seu nome comum e da sua foto."
    },
    "2": {
     "nombre": "Escolher a Foto",
     "descripcion": "Identifique a foto correspondente à espécie mencionada."
    },
    "3": {
     "nombre": "Identificar o Som",
     "descripcion": "Ouça com atenção e escreva o nome da ave que emite o som."
    },
    "4": {
     "nombre": "Construir o Nome",
     "descripcion": "Construa o nome da ave que aparece na foto a partir das letras dadas."
    }
   }
  }
 },
 "filtros": {
  "es": {
   "categorias": {
    "endemismo": "Endemismo",
    "actividad": "Actividad",
    "abundancia": "Abundancia",
    "habitat": "Hábitat",
    "dieta": "Dieta",
    "conservacion": "Conservación"
   },
   "opciones": {
    "endemismo": [
     {
      "clave": "cuba",
      "nombre": "Cuba"
     },
     {
      "clave": "caribe",
      "nombre": "Caribe"
     },
     {
      "clave": "america-central",
      "nombre": "América Central"
     },
     {
      "clave": "america-central-caribe",
      "nombre": "América Central y el Caribe"
     },
     {
      "clave": "antillas-mayores",
      "nombre": "Las Antillas Mayores"
     },
     {
      "clave": "antillas-menores",
      "nombre": "Las Antillas Menores"
     },
     {
      "clave": "antillas",
      "nombre": "Las Antillas"
     },
     {
      "clave": "cuba-espanola",
      "nombre": "Cuba y La Española"
     },
     {
      "clave": "cuba-bahamas",
      "nombre": "Cuba y Bahamas"
     },
     {
      "clave": "cuba-jamaica",
      "nombre": "Cuba y Jamaica"
     },
     {
      "clave": "norteamerica-caribe",
      "nombre": "América del Norte y el Caribe"
     },
     {
      "clave": "sudamerica-caribe",
      "nombre": "América del Sur y el Caribe"
     },
     {
      "clave": "americas",
      "nombre": "Las Américas"
     }
    ],
    "actividad": [
     {
      "clave": "diurno",
      "nombre": "Diurno"
     },
     {
      "clave": "crepuscular",
      "nombre": "Crepuscular"
     },
     {
      "clave": "nocturno",
      "nombre": "Nocturno"
     }
    ],
    "abundancia": [
     {
      "clave": "alto",
      "nombre": "Alto"
     },
     {
      "clave": "medio",
      "nombre": "Medio"
     },
     {
      "clave": "bajo",
      "nombre": "Bajo"
     }
    ],
    "habitat": [
     {
      "clave": "manglar",
      "nombre": "Manglar"
     },
     {
      "clave": "vegetacion-costera",
      "nombre": "Vegetación costera"
     },
     {
      "clave": "humedal",
      "nombre": "Humedal"
     },
     {
      "clave": "sabana",
      "nombre": "Sabana"
     },
     {
      "clave": "pueblo",
      "nombre": "Pueblo"
     },
     {
      "clave": "bosque",
      "nombre": "Bosque"
     },
     {
      "clave": "pinar",
      "nombre": "Pinar"
     }
    ],
    "dieta": [
     {
      "clave": "mamiferos",
      "nombre": "Mamíferos"
     },
     {
      "clave": "insectos",
      "nombre": "Insectos"
     },
     {
      "clave": "frutas",
      "nombre": "Frutas"
     },
     {
      "clave": "semillas",
      "nombre": "Semillas"
     },
     {
      "clave": "flores",
      "nombre": "Flores"
     },
     {
      "clave": "crustaceos",
      "nombre": "Crustáceos"
     },
     {
      "clave": "reptiles",
      "nombre": "Réptiles"
     },
     {
      "clave": "aves",
      "nombre": "Aves"
     },
     {
      "clave": "moluscos",
      "nombre": "Moluscos"
     }
    ],
    "conservacion": [
     {
      "clave": "ex",
      "nombre": "Extinto"
     },
     {
      "clave": "ew",
      "nombre": "Extinto en estado silvestre"
     },
     {
      "clave": "cr",
      "nombre": "En peligro crítico"
     },
     {
      "clave": "en",
      "nombre": "En peligro"
     },
     {
      "clave": "vu",
      "nombre": "Vulnerable"
     },
     {
      "clave": "nt",
      "nombre": "Casi amenazada"
     },
     {
      "clave": "lc",
      "nombre": "Preocupación menor"
     },
     {
      "clave": "dd",
      "nombre": "Datos insuficientes"
     }
    ]
   }
  },
  "en": {
   "categorias": {
    "endemismo": "Endemism",
    "actividad": "Activity",
    "abundancia": "Abundance",
    "habitat": "Habitat",
    "dieta": "Diet",
    "conservacion": "Conservation"
   },
   "opciones": {
    "endemismo": [
     {
      "clave": "cuba",
      "nombre": "Cuba"
     },
     {
      "clave": "caribe",
      "nombre": "Caribbean"
     },
     {
      "clave": "america-central",
      "nombre": "Central America"
     },
     {
      "clave": "america-central-caribe",
      "nombre": "Central America and the Caribbean"
     },
     {
      "clave": "antillas-mayores",
      "nombre": "Greater Antilles"
     },
     {
      "clave": "antillas-menores",
      "nombre": "Lesser Antilles"
     },
     {
      "clave": "antillas",
      "nombre": "The Antilles"
     },
     {
      "clave": "cuba-espanola",
      "nombre": "Cuba and Hispaniola"
     },
     {
      "clave": "cuba-bahamas",
      "nombre": "Cuba and Bahamas"
     },
     {
      "clave": "cuba-jamaica",
      "nombre": "Cuba and Jamaica"
     },
     {
      "clave": "norteamerica-caribe",
      "nombre": "North America and the Caribbean"
     },
     {
      "clave": "sudamerica-caribe",
      "nombre": "South America and the Caribbean"
     },
     {
      "clave": "americas",
      "nombre": "The Americas"
     }
    ],
    "actividad": [
     {
      "clave": "diurno",
      "nombre": "Diurnal"
     },
     {
      "clave": "crepuscular",
      "nombre": "Crepuscular"
     },
     {
      "clave": "nocturno",
      "nombre": "Nocturnal"
     }
    ],
    "abundancia": [
     {
      "clave": "alto",
      "nombre": "High"
     },
     {
      "clave": "medio",
      "nombre": "Medium"
     },
     {
      "clave": "bajo",
      "nombre": "Low"
     }
    ],
    "habitat": [
     {
      "clave": "manglar",
      "nombre": "Mangrove"
     },
     {
      "clave": "vegetacion-costera",
      "nombre": "Coastal vegetation"
     },
     {
      "clave": "humedal",
      "nombre": "Wetland"
     },
     {
      "clave": "sabana",
      "nombre": "Savanna"
     },
     {
      "clave": "pueblo",
      "nombre": "Town"
     },
     {
      "clave": "bosque",
      "nombre": "Forest"
     },
     {
      "clave": "pinar",
      "nombre": "Pine forest"
     }
    ],
    "dieta": [
     {
      "clave": "mamiferos",
      "nombre": "Mammals"
     },
     {
      "clave": "insectos",
      "nombre": "Insects"
     },
     {
      "clave": "frutas",
      "nombre": "Fruits"
     },
     {
      "clave": "semillas",
      "nombre": "Seeds"
     },
     {
      "clave": "flores",
      "nombre": "Flowers"
     },
     {
      "clave": "crustaceos",
      "nombre": "Crustaceans"
     },
     {
      "clave": "reptiles",
      "nombre": "Reptiles"
     },
     {
      "clave": "aves",
      "nombre": "Birds"
     },
     {
      "clave": "moluscos",
      "nombre": "Molluscs"
     }
    ],
    "conservacion": [
     {
      "clave": "ex",
      "nombre": "Extinct"
     },
     {
      "clave": "ew",
      "nombre": "Extinct in the Wild"
     },
     {
      "clave": "cr",
      "nombre": "Critically Endangered"
     },
     {
      "clave": "en",
      "nombre": "Endangered"
     },
     {
      "clave": "vu",
      "nombre": "Vulnerable"
     },
     {
      "clave": "nt",
      "nombre": "Near Threatened"
     },
     {
      "clave": "lc",
      "nombre": "Least Concern"
     },
     {
      "clave": "dd",
      "nombre": "Data Deficient"
     }
    ]
   }
  },
  "pt": {
   "categorias": {
    "endemismo": "Endemismo",
    "actividad": "Atividade",
    "abundancia": "Abundância",
    "habitat": "Habitat",
    "dieta": "Dieta",
    "conservacion": "Conservação"
   },
   "opciones": {
    "endemismo": [
     {
      "clave": "cuba",
      "nombre": "Cuba"
     },
     {
      "clave": "caribe",
      "nombre": "Caribe"
     },
     {
      "clave": "america-central",
      "nombre": "América Central"
     },
     {
      "clave": "america-central-caribe",
      "nombre": "América Central e o Caribe"
     },
     {
      "clave": "antillas-mayores",
      "nombre": "Grandes Antilhas"
     },
     {
      "clave": "antillas-menores",
      "nombre": "Pequenas Antilhas"
     },
     {
      "clave": "antillas",
      "nombre": "Antilhas"
     },
     {
      "clave": "cuba-espanola",
      "nombre": "Cuba e Hispaniola"
     },
     {
      "clave": "cuba-bahamas",
      "nombre": "Cuba e Bahamas"
     },
     {
      "clave": "cuba-jamaica",
      "nombre": "Cuba e Jamaica"
     },
     {
      "clave": "norteamerica-caribe",
      "nombre": "América do Norte e o Caribe"
     },
     {
      "clave": "sudamerica-caribe",
      "nombre": "América do Sul e o Caribe"
     },
     {
      "clave": "americas",
      "nombre": "As Américas"
     }
    ],
    "actividad": [
     {
      "clave": "diurno",
      "nombre": "Diurno"
     },
     {
      "clave": "crepuscular",
      "nombre": "Crepuscular"
     },
     {
      "clave": "nocturno",
      "nombre": "Noturno"
     }
    ],
    "abundancia": [
     {
      "clave": "alto",
      "nombre": "Alto"
     },
     {
      "clave": "medio",
      "nombre": "Médio"
     },
     {
      "clave": "bajo",
      "nombre": "Baixo"
     }
    ],
    "habitat": [
     {
      "clave": "manglar",
      "nombre": "Manguezal"
     },
     {
      "clave": "vegetacion-costera",
      "nombre": "Vegetação costeira"
     },
     {
      "clave": "humedal",
      "nombre": "Área úmida"
     },
     {
      "clave": "sabana",
      "nombre": "Savana"
     },
     {
      "clave": "pueblo",
      "nombre": "Povoado"
     },
     {
      "clave": "bosque",
      "nombre": "Floresta"
     },
     {
      "clave": "pinar",
      "nombre": "Pinheiral"
     }
    ],
    "dieta": [
     {
      "clave": "mamiferos",
      "nombre": "Mamíferos"
     },
     {
      "clave": "insectos",
      "nombre": "Insetos"
     },
     {
      "clave": "frutas",
      "nombre": "Frutas"
     },
     {
      "clave": "semillas",
      "nombre": "Sementes"
     },
     {
      "clave": "flores",
      "nombre": "Flores"
     },
     {
      "clave": "crustaceos",
      "nombre": "Crustáceos"
     },
     {
      "clave": "reptiles",
      "nombre": "Répteis"
     },
     {
      "clave": "aves",
      "nombre": "Aves"
     },
     {
      "clave": "moluscos",
      "nombre": "Moluscos"
     }
    ],
    "conservacion": [
     {
      "clave": "ex",
      "nombre": "Extinto"
     },
     {
      "clave": "ew",
      "nombre": "Extinto na Natureza"
     },
     {
      "clave": "cr",
      "nombre": "Em Perigo Crítico"
     },
     {
      "clave": "en",
      "nombre": "Em Perigo"
     },
     {
      "clave": "vu",
      "nombre": "Vulnerável"
     },
     {
      "clave": "nt",
      "nombre": "Quase Ameaçada"
     },
     {
      "clave": "lc",
      "nombre": "Pouco Preocupante"
     },
     {
      "clave": "dd",
      "nombre": "Dados Insuficientes"
     }
    ]
   }
  }
 },
 "especies": [
  {
   "id": 187,
   "archivos": {
    "es": "especies/gavilan-cubano.es.js",
    "en": "especies/gavilan-cubano.en.js",
    "pt": "especies/gavilan-cubano.pt.js"
   }
  },
  {
   "id": 188,
   "archivos": {
    "es": "especies/mayito-de-cienaga.es.js",
    "en": "especies/mayito-de-cienaga.en.js",
    "pt": "especies/mayito-de-cienaga.pt.js"
   }
  },
  {
   "id": 189,
   "archivos": {
    "es": "especies/guabairo.es.js",
    "en": "especies/guabairo.en.js",
    "pt": "especies/guabairo.pt.js"
   }
  },
  {
   "id": 190,
   "archivos": {
    "es": "especies/gavilan-batista.es.js",
    "en": "especies/gavilan-batista.en.js",
    "pt": "especies/gavilan-batista.pt.js"
   }
  },
  {
   "id": 191,
   "archivos": {
    "es": "especies/gavilan-caguarero.es.js",
    "en": "especies/gavilan-caguarero.en.js",
    "pt": "especies/gavilan-caguarero.pt.js"
   }
  },
  {
   "id": 192,
   "archivos": {
    "es": "especies/carpintero-churroso.es.js",
    "en": "especies/carpintero-churroso.en.js",
    "pt": "especies/carpintero-churroso.pt.js"
   }
  },
  {
   "id": 193,
   "archivos": {
    "es": "especies/gallinuela-de-santo-tomas.es.js",
    "en": "especies/gallinuela-de-santo-tomas.en.js",
    "pt": "especies/gallinuela-de-santo-tomas.pt.js"
   }
  },
  {
   "id": 194,
   "archivos": {
    "es": "especies/ferminia.es.js",
    "en": "especies/ferminia.en.js",
    "pt": "especies/ferminia.pt.js"
   }
  },
  {
   "id": 195,
   "archivos": {
    "es": "especies/camao.es.js",
    "en": "especies/camao.en.js",
    "pt": "especies/camao.pt.js"
   }
  },
  {
   "id": 196,
   "archivos": {
    "es": "especies/siju-platanero.es.js",
    "en": "especies/siju-platanero.en.js",
    "pt": "especies/siju-platanero.pt.js"
   }
  },
  {
   "id": 197,
   "archivos": {
    "es": "especies/solibio.es.js",
    "en": "especies/solibio.en.js",
    "pt": "especies/solibio.pt.js"
   }
  },
  {
   "id": 198,
   "archivos": {
    "es": "especies/siju-cotunto.es.js",
    "en": "especies/siju-cotunto.en.js",
    "pt": "especies/siju-cotunto.pt.js"
   }
  },
  {
   "id": 199,
   "archivos": {
    "es": "especies/zunzuncito.es.js",
    "en": "especies/zunzuncito.en.js",
    "pt": "especies/zunzuncito.pt.js"
   }
  },
  {
   "id": 200,
   "archivos": {
    "es": "especies/ruisenor.es.js",
    "en": "especies/ruisenor.en.js",
    "pt": "especies/ruisenor.pt.js"
   }
  },
  {
   "id": 201,
   "archivos": {
    "es": "especies/sinsontillo.es.js",
    "en": "especies/sinsontillo.en.js",
    "pt": "especies/sinsontillo.pt.js"
   }
  },
  {
   "id": 202,
   "archivos": {
    "es": "especies/tocororo.es.js",
    "en": "especies/tocororo.en.js",
    "pt": "especies/tocororo.pt.js"
   }
  },
  {
   "id": 203,
   "archivos": {
    "es": "especies/catey.es.js",
    "en": "especies/catey.en.js",
    "pt": "especies/catey.pt.js"
   }
  },
  {
   "id": 204,
   "archivos": {
    "es": "especies/toti.es.js",
    "en": "especies/toti.en.js",
    "pt": "especies/toti.pt.js"
   }
  },
  {
   "id": 205,
   "archivos": {
    "es": "especies/paloma-perdiz.es.js",
    "en": "especies/paloma-perdiz.en.js",
    "pt": "especies/paloma-perdiz.pt.js"
   }
  },
  {
   "id": 206,
   "archivos": {
    "es": "especies/chillina.es.js",
    "en": "especies/chillina.en.js",
    "pt": "especies/chillina.pt.js"
   }
  },
  {
   "id": 207,
   "archivos": {
    "es": "especies/pechero.es.js",
    "en": "especies/pechero.en.js",
    "pt": "especies/pechero.pt.js"
   }
  },
  {
   "id": 208,
   "archivos": {
    "es": "especies/tomeguin-del-pinar.es.js",
    "en": "especies/tomeguin-del-pinar.en.js",
    "pt": "especies/tomeguin-del-pinar.pt.js"
   }
  },
  {
   "id": 209,
   "archivos": {
    "es": "especies/cartacuba.es.js",
    "en": "especies/cartacuba.en.js",
    "pt": "especies/cartacuba.pt.js"
   }
  },
  {
   "id": 210,
   "archivos": {
    "es": "especies/cabrerito-de-la-cienaga.es.js",
    "en": "especies/cabrerito-de-la-cienaga.en.js",
    "pt": "especies/cabrerito-de-la-cienaga.pt.js"
   }
  },
  {
   "id": 211,
   "archivos": {
    "es": "especies/juan-chivi.es.js",
    "en": "especies/juan-chivi.en.js",
    "pt": "especies/juan-chivi.pt.js"
   }
  },
  {
   "id": 212,
   "archivos": {
    "es": "especies/carpintero-verde.es.js",
    "en": "especies/carpintero-verde.en.js",
    "pt": "especies/carpintero-verde.pt.js"
   }
  }
 ],
 "fichas": {}
};

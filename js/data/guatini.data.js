// Datos generados desde la base de datos de Guatini v1.0
// {"especies": 26, "fotos": 50, "sonidos": 25, "videos": 2}
const GUATINI = {
 "meta": {
  "titulo": "Guatiní",
  "descripcion": "Enciclopedia didáctica de las aves de Cuba",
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
  "juegos": [
   {
    "n": 1,
    "nombre": "Seleccionar Nombre Científico",
    "descripcion": "Seleccione el nombre científico de una especie a partir de su nombre común y foto.",
    "icono": "games/cient.png",
    "tipo": "select"
   },
   {
    "n": 2,
    "nombre": "Seleccionar Foto",
    "descripcion": "Identifique la foto correspondiente a la especie nombrada.",
    "icono": "games/select.png",
    "tipo": "select"
   },
   {
    "n": 3,
    "nombre": "Identificar Sonido",
    "descripcion": "Escuche atentamente y escriba el nombre del ave que emite el sonido.",
    "icono": "games/sonido.png",
    "tipo": "write",
    "audioDelay": 10000
   },
   {
    "n": 4,
    "nombre": "Construir Nombre",
    "descripcion": "Construya el nombre del ave que aparece en la foto a partir de las letras dadas.",
    "icono": "games/letras.png",
    "tipo": "letters"
   }
  ]
 },
 "especies": [
  {
   "id": 187,
   "nombre": "Gavilán cubano",
   "cientifico": "Accipiter gundlachi",
   "descripcion": "De apariencia alargada. Color gris plomizo azulado por el dorso. Cola larga, redondeada y con bandas pardas, extremo bordeada de blanco. Hembra de mayor tamaño que el macho y con coloración menos llamativa.\nAl volar despliega su larga cola redondeada en la punta, convirtiéndose en un bello regalo de la naturaleza verlos por los aires. A pesar de su fiereza está considerado un buen padre de familia; son muy solícitos en el cuidado y alimentación de sus pichones.\n\nEs un Ave rapaz semejante en aspecto y proporción al Gavilán de Cooper (Accipiter cooperii), el cual no está presente en la isla. Sus alas, relativamente cortas y redondeadas, y su larga cola, unidas a una visión binocular, le permiten maniobrar entre la vegetación con gran habilidad. Sus presas principales son aves, pero también caza un gran número de roedores, muchos de los cuales, causan grandes pérdidas a los agricultores.",
   "nidificacion": "Marzo-junio, ocasionalmente a finales de enero. Nido situado en ramas fuertes de árboles altos (entre 7 y 20 m sobre el suelo), construido con ramas y relleno con hierba seca a modo de plataforma rústica debajo del dosel. Huevos: 2-4, blanco grisáceo o verde azulado pálido.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Accipiter",
    "familia": "Accipitridae",
    "orden": "Accipitriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "En peligro",
      "icon": "icon/conserv/en.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Humedal",
      "icon": "icon/habitat/humedal.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Mamíferos",
      "icon": "icon/diet/mamif.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Aves",
      "icon": "icon/diet/ave.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Accipiter_gundlachi_image_20190708_222103_0.jpg",
     "fecha": "07/11/2017",
     "lat": 22.77427101135254,
     "lon": -81.7938232421875,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Accipiter_gundlachi_image_20190708_222104_1.jpg",
     "fecha": "07/11/2017",
     "lat": 22.77427101135254,
     "lon": -81.7938232421875,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Accipiter_gundlachi_image_20190708_222358_0.jpg",
     "fecha": "07/11/2017",
     "lat": 22.77427101135254,
     "lon": -81.7938232421875,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Accipiter_gundlachi_audio_20181024_123729_0.mp3",
     "fecha": "31/05/2018",
     "lat": 20.0040340423584,
     "lon": -77.32276916503906,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 188,
   "nombre": "Mayito de ciénaga",
   "cientifico": "Agelaius assimilis",
   "descripcion": "También es conocido como turpial de hombros rojos. Los machos son muy similares a los de tordo sargento (Agelaius phoeniceus), mientras que las hembras no presentan vetas ventrales como las de esa especie sino que son completamente negras, similares a los machos pero sin las franjas rojas y amarillas en las alas. \nA pesar de que su área de distribución cubre sólo 4.100 km², ha sido clasificado como especie bajo preocupación menor. Ante la ausencia de evidencia de decrecimiento poblacional o amenazas significativas, algunos investigadores opinan que su número es estable. Anteriormente se le consideraba una subespecie de tordo sargento (Agelaius phoeniceus). Fueron las diferencias en su comportamiento los primeros indicios que sugirieron a los biólogos que podría tratarse de una especie distinta; más recientemente esto fue confirmado a través de técnicas moleculares y parece que el mayito de la ciénaga y el tordo sargento constituyen respectivamente el pariente más próximo de la otra especie.",
   "nidificacion": "Abril-agosto. Nido en forma de copa, cerca del suelo, entre hierba cortadera alta, ramitas o juncos, hecho de hierba seca, pelos y plumas. Ocasionalmente en colonias. Huevos: 3-4 (23 x 17 mm), blancos azulosos, manchados de pardo y púrpura pálido.\nSe reproduce únicamente en las ciénagas del oeste de Cuba y la isla de la Juventud. Pasan todo el año en las ciénagas e incluso se alimentan dentro de sus territorios: no salen de ellos para procurarse alimento en áreas alejadas de sus nidos como sí hacen otros ictéridos norteamericanos .",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Agelaius",
    "familia": "Icteridae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Humedal",
      "icon": "icon/habitat/humedal.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Agelaius_assimilis_image_20181031_225641_1.jpg",
     "fecha": "30/10/2018",
     "lat": 22.401025772094727,
     "lon": -81.51526641845703,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Agelaius_assimilis_audio_20181031_225641_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.3873291015625,
     "lon": -81.4869384765625,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 189,
   "nombre": "Guabairo",
   "cientifico": "Antrostomus cubanensis",
   "descripcion": "Mide aproximadamente 28 cm. Color pardo grisáceo  con finos diseños irregulares negros, manchado de blanco en el pecho. Pico corto con vibrisas largas y curvas hacia abajo. Alas y cola redondeadas El macho tiene las plumas exteriores de la cola marcadas de blanco que son más oscuras en la hembra. Es un ave difícil de ver, debido a que no vocaliza comúnmente durante el día y su patrón visual lo enmascara con el sustrato donde se aposa que generalmente  es sobe el suelo y troncos. Suele adoptar una posición longitudinal, en la que permanece durante largo tiempo. Vuela repentinamente cuando se le acerca algún intruso. Es común encontrarlo  aposado durante la noche en postes de cercas y otras estructuras similares.",
   "nidificacion": "Usualmente entre Marzo y Julio. Deposita los huevos sobre la horajasca del suelo. Los huevos son de color crema o gris verdoso. Se confunden con el sustrato. Usualmente pone 2 huevos.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Antrostomus",
    "familia": "Caprimulgidae",
    "orden": "Caprimulgiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Crepuscular",
      "icon": "icon/activity/crepuscular.png"
     },
     {
      "nombre": "Nocturno",
      "icon": "icon/activity/nocturno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Antrostomus_cubanensis_image_20190612_113945_1.jpg",
     "fecha": "09/06/2019",
     "lat": 21.175134658813477,
     "lon": -78.38978576660156,
     "autor": "Internet",
     "licencia": "Desconocida"
    },
    {
     "ruta": "image/Antrostomus_cubanensis_image_20190612_113945_2.jpg",
     "fecha": "11/06/2019",
     "lat": 21.55865478515625,
     "lon": -77.70047760009766,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Antrostomus_cubanensis_audio_20190612_113944_0.mp3",
     "fecha": "11/06/2019",
     "lat": 22.13393211364746,
     "lon": -79.57009887695312,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 190,
   "nombre": "Gavilán Batista",
   "cientifico": "Buteogallus gundlachii",
   "descripcion": "Mide entre 51 y 58 cm. Color general pardo achocolatado muy oscuro. Alas con un visible parche blanco en las primarias. Cola corta con anchas bandas blancas y negras. Pico y patas amarillo naranja. Durante el vuelo las alas se ven anchas y redondeadas. Se mantiene por largo rato planeando a la manera de otros gavilanes. Estudios recientes de ADN evidenciaron su separación específica del Buzardo Negro Norteño (Buteogallus anthracinus).",
   "nidificacion": "Enero-julio, preferentemente de abril a junio. Nido grande, construido con ramas largas sobre árboles de moderada altura. Huevos: 1-4 (56 x 24,6 mm), elípticos, de color crema oliváceo, manchados de pardo o púrpura pálido hacia un extremo.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Buteogallus",
    "familia": "Accipitridae",
    "orden": "Accipitriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Casi amenazada",
      "icon": "icon/conserv/nt.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Mamíferos",
      "icon": "icon/diet/mamif.png"
     },
     {
      "nombre": "Crustáceos",
      "icon": "icon/diet/crust.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Aves",
      "icon": "icon/diet/ave.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Buteogallus_gundlachii_image_20181024_124806_1.jpg",
     "fecha": "23/10/2018",
     "lat": 21.647686004638672,
     "lon": -82.85611724853516,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Buteogallus_gundlachii_audio_20181024_124806_0.mp3",
     "fecha": "31/05/2018",
     "lat": 21.764110565185547,
     "lon": -82.85611724853516,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 191,
   "nombre": "Gavilán caguarero",
   "cientifico": "Chondrohierax wilsonii",
   "descripcion": "Mide entre 38 y 43 cm. Robusto, con el pico alargado y ganchudo de color amarillo. La cera y la piel de la cara azules e iris blanco azulado. Alas anchas y cuadradas en sus extremo, barreadas por debajo. Presenta dimorfismo sexual. Las hembras presentan el dorso pardo mientras que en los machos es gris ceniciento.\nEn el siglo XX sólo se reportaba en los sistemas montañosos de Sagua-Baracoa en las provincias de Holguín, Santiago de Cuba y Guantánamo. Estudios recientes parecen indicar que la especie está confinado a una pequeño área en el oriente de Cuba, entre Moa y Baracoa, y posiblemente algunas otras partes de las provincias de Holguín y Guantánamo. Es en la actualidad el ave rapaz más rara de Cuba, y en peligro crítico de extinción.",
   "nidificacion": "No se encontro información al respecto.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Chondrohierax",
    "familia": "Accipitridae",
    "orden": "Accipitriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "En peligro crítico",
      "icon": "icon/conserv/cr.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Chondrohierax_wilsonii_image_20181024_122517_1.jpg",
     "fecha": "23/10/2018",
     "lat": 20.401248931884766,
     "lon": -75.25485229492188,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Chondrohierax_wilsonii_audio_20181024_122517_0.mp3",
     "fecha": "31/05/2018",
     "lat": 20.38755226135254,
     "lon": -75.38704681396484,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 192,
   "nombre": "Carpintero churroso",
   "cientifico": "Colaptes fernandinae",
   "descripcion": "En griego Colaptes es “cincel” y fernandinae en latín viene de ser dedicado al Conde de la Fernandina. Se le llama carpintero de la tierra por ser de hábitos terrestres y carpintero churroso por su coloración pardo amarillenta, con fajas oscuras, poco vistosa y mimética con el suelo. En Hispanoamérica los picidae son llamados “carpinteros” y en España se llaman “picos”. En inglés se le denomina Fernandina’s flicker.\nMiden los machos unos 34 cm de largo, 49 cm de envergadura de alas y 12 cm de cola. Las hembras miden unos 32,5 cm de largo, 48 cm de envergadura y 11 cm de cola. La corornilla y la nuca son amarillento-bermejas y allí en el macho cada pluma tiene una línea negra. La cara es del mismo color pero las plumas sin línea. Las demás partes dorsales tienen plumas con barras anchas negras y fajas de color pajizo, algo más parduzcas en la punta de la cola. Las partes inferiores son amarillas pálidas con fajas morenas. Los mástiles de las plumas timoneles son morenas dorsalmente y por abajo amarillo grisáceas con fajas amarillo pálidas. Los machos tienen una placa negra en forma de bigote y las hembras la tienen de color gris con líneas negras. La garganta es blanca amarillenta, con cada pluma con una línea ancha negra. El pico es negruzco y los pies grises. Los ojos son castaño-oscuros. El inmaduro es más opaco. Son poco asustadizos. Se ven habitualmente en suelo alimentándose de hormigas y otros insectos y larvas entre la hojarasca.\nEs un ave considerada vulnerable. Es rara, endémica y está restringida a pequeñas áreas de la Isla de Cuba.",
   "nidificacion": "Algunos especialistan opinan que anida de Febrero-junio y otros que de Febrero a Junio. Excava sus nidos en palmas, árboles muertos o enfermos cuya madera sea blanda, en un hueco descendente poco profundo y puede estar situado a baja altura del suelo. Este nido lo usa sucesivamente por varios años. Huevos: 4-5 (26 x 20 mm), blancos.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Colaptes",
    "familia": "Picidae",
    "orden": "Piciformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Vulnerable",
      "icon": "icon/conserv/vu.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Colaptes_fernandinae_image_20190709_215128_0.jpg",
     "fecha": "29/07/2017",
     "lat": 22.80508963267021,
     "lon": -81.850480853575,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Colaptes_fernandinae_image_20190709_215130_1.jpg",
     "fecha": "29/07/2017",
     "lat": 22.80508963267021,
     "lon": -81.850480853575,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Colaptes_fernandinae_image_20190709_215130_2.jpg",
     "fecha": "29/07/2017",
     "lat": 22.763998349507776,
     "lon": -81.79382548906409,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Colaptes_fernandinae_audio_20181031_114522_0.mp3",
     "fecha": "31/05/2018",
     "lat": 21.038164138793945,
     "lon": -77.65325927734375,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 193,
   "nombre": "Gallinuela de Santo Tomás",
   "cientifico": "Cyanolimnas cerverai",
   "descripcion": "Mide 29 cm. Su color en general es pardo oliváceo y gris, muy plano, sin manchas en el cuerpo. Pico largo de color verde y rojo en la base. Patas e iris rojos. Dorsalmente es de color Olivaceo-pardo, con las partes ventrales grises. Garganta blanca con línea superciliar clara. Flancos con barras grises poco conspicuas. Vuelo débil. Se conoce muy poco sobre su historia natural y distribución. Muy pocas personas la han escuchado u observado. Su distribución está limitada a una zona de la ciénaga de zapata.\nAparentemente su distribución original se extendía a otras regiones de la isla. Se conocen restos fósiles procedentes de Pinar del Rio, la antigua provincia de La Habana e Isla de la Juventud. Habita en las sabanas inundadas de agua dulce.",
   "nidificacion": "Desconocida. Probablemente entre noviembre y enero. Existe referencia a un solo registro, el cual es considerado como dudoso. Huevos: Desconocido.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Cyanolimnas",
    "familia": "Rallidae",
    "orden": "Gruiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     },
     {
      "nombre": "Crepuscular",
      "icon": "icon/activity/crepuscular.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "En peligro crítico",
      "icon": "icon/conserv/cr.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Humedal",
      "icon": "icon/habitat/humedal.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Crustáceos",
      "icon": "icon/diet/crust.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Cyanolimnas_cerverai_image_20181024_114844_0.jpg",
     "fecha": "22/10/2018",
     "lat": 22.407873895433315,
     "lon": -81.52471250763732,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [],
   "videos": []
  },
  {
   "id": 194,
   "nombre": "Ferminia",
   "cientifico": "Ferminia cerverai",
   "descripcion": "Ferminia es derivado de Fermín y cerverai es “dedicado a Cervera”. La especie fue colectada por primera vez en 1926 por el naturalista español Fermín Zanón Cervera, y en su honor fue nombrada. En inglés se la nombra Zapata wren, aunque en un principio en la Revista Auk se la denominó Cervera´s Wren.\nMide unos 16 cm de largo. El color general es castaño grisáceo. La cabeza tiene manchas pequeñas y en la espalda, las alas y la cola tiene barras negras. Por abajo es de color blanco parduzco, con los flancos barreados de negro. Los ojos son castaños. El pico es largo, de color beige grisáceo. La cola es larga y la suele poner hacia abajo cuando está posada. Las alas son cortas. Vuela poco, camina sobre la hierba sigilosamente. Canta fuerte y melodiosamente. Come lagartijas, insectos, moluscos, arañas y pequeñas frutas.",
   "nidificacion": "Enero-julio, preferentemente entre marzo y mayo. Construido con hierbas secas y tapizado interiormente con fibra vegetal y plumas, situado entre 0,3 y 1 m sobre el suelo y bien escondido entre la hierba cortadera. Su estructura y coloración lo hacen indistinguible entre la vegetación herbácea. Nido globular con una entrada lateral de 41 mm, similar al de los tomeguines y negritos. Huevos: 2, de color blanco.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Ferminia",
    "familia": "Troglodytidae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "En peligro",
      "icon": "icon/conserv/en.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Humedal",
      "icon": "icon/habitat/humedal.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Crustáceos",
      "icon": "icon/diet/crust.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Ferminia_cerverai_image_20181031_205454_1.jpg",
     "fecha": "30/10/2018",
     "lat": 22.43526840209961,
     "lon": -81.43029022216797,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Ferminia_cerverai_audio_20181031_205454_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.43526840209961,
     "lon": -81.55303955078125,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 195,
   "nombre": "Camao",
   "cientifico": "Geotrygon caniceps",
   "descripcion": "Mide cerca de 28 cm de largo. En el macho la frente es gris muy claro, que se va oscureciendo hacia el vértice de la cabeza. En el dorso y los laterales desde la nuca hacia atrás comienzan las coloraciones iridiscentes. En el cuello arriba es gris oscuro y atrás se vuelve verde metálico. En los hombros y arriba en la espalda el color es azul violáceo brillante. En la rabadilla y las cobertoras sobre la cola el color es azul. La cola es de color negruzco. Las alas tienen cobertoras iridiscentes que van del violáceo cerca de la espalda al verde al alejarse, las plumas primarias son de color castaño. La garganta es gris muy clara. En el cuello delante y el pecho es castaño claro y del vientre hacia atrás se hace más pálido. El iris del ojo es rojo coral. El pico en la base es rojo coral y en la punta es beige oscuro. Los tarsos son largos comparados con otras especies. Las patas son rosadas. En la hembra la coloración es menos vistosa, menos intensa en el tono y el brillo de las iridiscencias, lo que es aún menor en los inmaduros, más parduscos.\n\nCamina por el suelo bamboleando el cuerpo. La voz es una repetición rápida en prolongadas series de un “hup” bajo u otra menos repetida, más alta y al final más intensa “hu-up”. Se alimenta de frutos y semillas. Le gustan mucho las semillas de güira. Es un ave huidiza. A menudo se le encuentra solitaria o en parejas caminando por el suelo en lugares sombrios donde es dificil localizarlas",
   "nidificacion": "Enero-agosto. Construye un nido rústico con ramitas y hojas entre 1-4 m del suelo, en troncos, ramas de árboles o pencas de guano de costa. Huevos: 1-2 (33,7 x 25,8 mm) ovales y de color crema.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Geotrygon",
    "familia": "Columbidae",
    "orden": "Columbiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Vulnerable",
      "icon": "icon/conserv/vu.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Geotrygon_caniceps_image_20181022_153228_1.jpg",
     "fecha": "31/05/2018",
     "lat": 22.311994552612305,
     "lon": -81.54359436035156,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Geotrygon_caniceps_audio_20181022_153228_0.mp3",
     "fecha": "01/06/2018",
     "lat": 22.353085517883397,
     "lon": -81.55304018989277,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "videos": []
  },
  {
   "id": 196,
   "nombre": "Sijú platanero",
   "cientifico": "Glaucidium siju",
   "descripcion": "El sijú platanero, sijucito, o simplemente sijú, es una especie de ave estrigiforme de la familia de los búhos (Strigidae). Es endémica de Cuba. Es un mochuelo o búho pequeño, común en todo el país, que habita en los bosques y en sitios arbolados del campo y de las afueras de ciudades. Es el más pequeño de los búhos antillanos.\nEn latín Glaucidium significa “del color del glaucio” (una hierba) y siju por el nombre común y aborigen sijú; vittatum significa en latín “fajado”. Los indios lo llamaban también cuyaya. Se le llama platanero no por comer plátanos, sino por ser frecuente en los platanales. En inglés es llamado Cuban pygmy-owl.\nEste sijú mide unos 17 cm de largo, la hembra es mayor que el macho. Su cuerpo es compacto. La cabeza por la parte superior es de color castaño claro con moteados blancuzcos. La espalda es castaña con barrados blancuzcos. Su cara y la garganta son claras pardo amarillentas. El pecho es variante en blanco moteado de castaño claro. Las otras partes inferiores más posteriores son blancas. La cola es muy corta con timoneras oscuras con barrados transversos blancos. Los ojos son amarillos. El pico y la cara adyacente son verdosos. Las patas son cortas y completamente cubiertas por plumas cortas y blancuzcas. Los dedos son de color verdoso. En la nuca tiene dos manchas negras a modo de falsos ojos que pueden poner hacia el frente al girar la cabeza 180 grados. Los juveniles tienen el dorso castaño rojizo sin barrados y la parte superior de la cabeza sin moteados y el vientre a veces con manchas rayadas oscuras.\n\nEn épocas de cortejo el macho levanta su cola hasta tocar casi su espalda y la mueve hacia los lados sin mover su cuerpo. El sijú platanero tiene hábitos de caza nocturnos y diurnos. Es difícil de ver, aunque se le escucha frecuentemente en los lugares que habita y suele permitir que se le aproximen. Su vuelo de caza es veloz, pero si no, vuela lentamente y cortas distancias. Se alimenta de lagartijas, pequeñas aves, insectos y larvas pues por su pequeñez no puede atacar roedores u otras aves. Si la presa es pequeña la traga entera, si no, puede despedazarla.\n\nPueden ser mansos cuando son mantenidos en cautiverio desde polluelos, aunque resulta difícil por su voracidad y por sus requerimientos de alimento vivo, ya que a base de carne no viven mucho tiempo.",
   "nidificacion": "Diciembre-mayo, preferentemente entre marzo y mayo. Cavidades naturales en árboles o huecos abandonados por pájaros carpinteros.  Pone de tres a cuatro huevos blancos de 3 cm por 2,5 cm.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Glaucidium",
    "familia": "Strigidae",
    "orden": "Strigiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     },
     {
      "nombre": "Crepuscular",
      "icon": "icon/activity/crepuscular.png"
     },
     {
      "nombre": "Nocturno",
      "icon": "icon/activity/nocturno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Mamíferos",
      "icon": "icon/diet/mamif.png"
     },
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Aves",
      "icon": "icon/diet/ave.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Glaucidium_siju_image_20190709_220557_0.jpg",
     "fecha": "11/12/2016",
     "lat": 22.763998349507773,
     "lon": -81.9071362180859,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Glaucidium_siju_image_20190709_220557_1.jpg",
     "fecha": "08/04/2018",
     "lat": 22.7948168118796,
     "lon": -81.87880853583044,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Glaucidium_siju_audio_20181024_120028_0.mp3",
     "fecha": "01/06/2018",
     "lat": 21.003921720716704,
     "lon": -77.90821173969148,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "videos": []
  },
  {
   "id": 197,
   "nombre": "Solibio",
   "cientifico": "Icterus melanopsis",
   "descripcion": "Mide entre 20 y 22 cm. Color negro con parches amarillo brillante en los hombros, rabadilla y coberteras inferiores. De color verde oliváceo más amarillo ventralmente, con la garganta y alas negras.\nSe encuentra frecuentemente en parejas, perchando en los extremos de espigas de flores.  Anteriormente tratado como subespecie de Icterus dominicensis. En la actualidad es considerada una especie independiente sobre la base de estudios genéticos, morfológico y diferencias en las vocalizaciones.\nTmbien es conocido como Turpial cubano.",
   "nidificacion": "Febrero-julio, preferentemente de marzo a junio, irregularmente todo el año. Nido globular, muy elaborado y con entrada lateral, amarrado a la parte inferior de pencas, hojas de plátano, racimos de mango y debajo de techos de guano. Construid con fibras de palma y otros vegetales. Huevos: 3-4 (25,4 x 18,5 mm) ovales, blancos con tinte verde-azulado y manchas pardas o liliáceas hacia el extremo ensanchado.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Icterus",
    "familia": "Icteridae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Flores",
      "icon": "icon/diet/flor.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Icterus_melanopsis_image_20181031_224517_1.jpg",
     "fecha": "31/10/2018",
     "lat": 20.86695077684191,
     "lon": -76.51071274842259,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Icterus_melanopsis_audio_20181031_224517_0.mp3",
     "fecha": "01/06/2018",
     "lat": 20.949133343166785,
     "lon": -76.67123628120348,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "videos": []
  },
  {
   "id": 198,
   "nombre": "Sijú cotunto",
   "cientifico": "Margarobyas lawrencii",
   "descripcion": "Gymnoglaux en griego es “lechuza desnuda”, lawrencii en latín es “dedicado a Lawrence” y exsul es “desterrado”. Como a otras lechuzas, se le llama sijú, que es de origen taino, otra denominación aborigen es también cucuba. En inglés se denomina Cuban screech-owl (antes también bare-legged owl).\nGymnoglaux lawrencii mide cerca de 22 cm de largo (la hembra algo menor). Por el dorso es de color castaño oscuro con algunos moteados en blanco en la espalda y las cobertoras de alas. La cara es gris pardo verduzco con cejas blancas. Ojos y pico de color castaño oscuro. La garganta es blancuzca y el pecho es más oscuro por manchas lineales pardas en las plumas, que se aclara hacia las partes posteriores. Las remeras en el ala son de color castaño oscuro con borde externo manchado de blanco. La cola es de color castaño oscuro, por debajo tiene barra tenue blancuzca. Patas largas de color amarillo claro y con tarsos desnudos.\n\nSus hábitos de caza son exclusivamente nocturnos. Durante el día permanece al abrigo no muy profundo en cuevas o en lugares oscuros. Si durante el día queda accidentalmente ha descubierto, suelen atacarlo con saña muchos pájaros, al sorprenderlo así indefenso por su pobre vista diurna. Consume grandes insectos nocturnos, sobre todo mariposas, y también reptiles y pequeñas aves.",
   "nidificacion": "Diciembre-junio, preferentemente de abril a mayo. No construye nido, utiliza huecos abandonados por pájaros carpinteros, cavidades naturales en árboles y palmas huecas, cuevas y agujeros en la roca. Huevos: 2-3 (usualmente 2), (32 x 27 mm), blancos y semiesféricos.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Margarobyas",
    "familia": "Strigidae",
    "orden": "Strigiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Nocturno",
      "icon": "icon/activity/nocturno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Mamíferos",
      "icon": "icon/diet/mamif.png"
     },
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Aves",
      "icon": "icon/diet/ave.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Margarobyas_lawrencii_image_20181024_121636_1.jpg",
     "fecha": "23/10/2018",
     "lat": 21.017488479614258,
     "lon": -75.7146224975586,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Margarobyas_lawrencii_audio_20181024_121636_0.mp3",
     "fecha": "31/05/2018",
     "lat": 21.026092529296875,
     "lon": -75.712646484375,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 199,
   "nombre": "Zunzuncito",
   "cientifico": "Mellisuga helenae",
   "descripcion": "El zunzuncito, colibrí zunzuncito, pájaro mosca o elfo de las abejas (Mellisuga helenae) es la especie más pequeña de los colibríes y hasta no hace mucho se le consideraba la menor de las aves en general. Habita en la isla de Cuba y en la Isla de la Juventud (Isla de Pinos).\nFue descubierto por el naturalista y científico alemán Juan Cristóbal Gundlach en 1844. Se dio a conocer por primera vez en el libro \"Las Aves de Cuba\", escrito por el naturalista y profesor gallego Juan Lembeye en 1850. El nombre científico Mellisuga hace referencia a sus costumbres de succionar miel o néctar, y helenae a Helena Booth, esposa de Carlos Booth, el compañero de estudios de Gundlach en Alemania, que invitó y alojó a este en Cuba para estudiar la fauna del país.\nFue descubierto por el naturalista y científico alemán Juan Cristóbal Gundlach en 1844. Se dio a conocer por primera vez en el libro \"Las Aves de Cuba\", escrito por el naturalista y profesor gallego Juan Lembeye en 1850. El nombre científico Mellisuga hace referencia a sus costumbres de succionar miel o néctar, y helenae a Helena Booth, esposa de Carlos Booth, el compañero de estudios de Gundlach en Alemania, que invitó y alojó a este en Cuba para estudiar la fauna del país.",
   "nidificacion": "Marzo-junio. Nido en forma de copa, similar al del Zunzún, hecho de algodón, hierba, pelo y otros materiales suaves, recubierto con líquenes y tela de araña, situado alrededor de 2,5 m de altura al suelo. Huevos: 2 (11,1 x 8 mm) de color blanco.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Mellisuga",
    "familia": "Trochilidae",
    "orden": "Trochiliformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Casi amenazada",
      "icon": "icon/conserv/nt.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Flores",
      "icon": "icon/diet/flor.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Mellisuga_helenae_image_20181022_154831_1.jpg",
     "fecha": "21/10/2018",
     "lat": 21.962718963623047,
     "lon": -84.3669204711914,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Mellisuga_helenae_audio_20181022_154831_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.606481552124023,
     "lon": -81.42084503173828,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 200,
   "nombre": "Ruiseñor",
   "cientifico": "Myadestes elisabeth",
   "descripcion": "Mide cerca de 19 cm de largo. El dorso es de color gris-oliváceo o gris-parduzco. Abajo desde la garganta a la base de la cola tiene color blanco-grisáceo que hacia el medio del vientre y de la garganta se vuelve blanco. Un anillo blanco rodea al ojo, y este es castaño. El pico es grisáceo. A los lados del pico tiene bandas como bigotes color castaño. Los extremos de las plumas exteriores de la cola tienen bordes blancos. Las patas son amarillas. Ambos sexos son similares. El inmaduro tiene el dorso más oliváceo y muy levemente punteado de castaño ventralmente. Se posa en las ramas para realizar su canto, que no cambia y no es penetrante. Se parece a la fricción de un dedo mojado en el borde de una copa de cristal. Se alimentan de frutos, semillas e insectos que busca en vuelo entre los árboles.\nExiste en bosques semicaducifolios o de pinos que tengan barrancos cársticos. Éstos sólo en las montañas de la Sierra de los Órganos y de la Sierra del Rosario en Pinar del Río en el occidente, y en las de la Sierra Maestra y del Macizo de Sagua-Baracoa en el oriente. Está ausente en las montañas de Guamuhaya en el centro de la Isla Cuba. En la Isla de la Juventud tenía una subespecie descrita en 1905, que no se ha vuelto a encontrar, por lo que se considera extinta.",
   "nidificacion": "Alguos autores refieren que anida entre Febrero-julio, preferentemente de febrero a abril.\nOtros refieren que anida entre Mayo y Julio.\n Nido en forma de copa irregular, situado en cavidades de rocas y árboles; construido con fibras animales y vegetales, cubiertas de musgos, líquenes y otras plantas. En ocasiones, ocultos entre bromelias. Huevos: 3, de color verde pálido, muy manchados de pardo.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Myadestes",
    "familia": "Turdidae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Casi amenazada",
      "icon": "icon/conserv/nt.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Myadestes_elisabeth_image_20181031_210428_1.jpg",
     "fecha": "30/10/2018",
     "lat": 20.216339111328125,
     "lon": -75.3681640625,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Myadestes_elisabeth_audio_20181031_210428_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.544845581054688,
     "lon": -83.5643081665039,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 201,
   "nombre": "Sinsontillo",
   "cientifico": "Polioptila lembeyei",
   "descripcion": "Mide aproximadamente 11 cm. Es un ave inquieta y grácil. Mide aproximadamente 11 cm. Tiene un pico largo y fino. Dorso gris azulado y blanco-grisáceo por debajo. Cola larga que usualmente mantiene levantada y de color negro con plumas exteriores blancas. Tiene un color negro semilunar estrecho, desde los ojos hasta detrás de las auriculares el cual es más grueso en el macho. Ojos bordeados de blanco.",
   "nidificacion": "Marzo-julio. Nido en forma de copa, similar y algo más grande que el de un Zunzún, construido en ramitas horizontales y ramificaciones entre plantas espinosas, a baja altura, utilizando pelos de caballo, fibras vegetales, hojas pequeñas y recubiertos, interior y exteriormente, con líquenes, tela de araña y materiales suaves. Huevos: 3-5 (14 x 11 mm), blancos, con algunos puntos pardo oscuros.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Polioptila",
    "familia": "Polioptilidae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Polioptila_lembeyei_image_20181031_204340_1.jpg",
     "fecha": "30/10/2018",
     "lat": 20.955982208251953,
     "lon": -75.67032623291016,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Polioptila_lembeyei_audio_20181031_204340_0.mp3",
     "fecha": "31/05/2018",
     "lat": 20.96282958984375,
     "lon": -75.67976379394531,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 202,
   "nombre": "Tocororo",
   "cientifico": "Priotelus temnurus",
   "descripcion": "El tocororo o trogón tocororo (Priotelus temnurus)[2] es una especie de ave de la familia y orden de los trogones y quetzales (Trogoniformes, Trogonidae). Es endémica de Cuba. Su plumaje es colorido. Es reconocida como el ave nacional de Cuba.\nSu nombre genérico Priotelus significa en latín aserrado y el específico temnurus significa desdeñoso. Su nombre más común es tocororo. También es llamado tocoloro y en algunos lugares del oriente del país, guatiní, vocablo de origen taino.\nSólo existe en Cuba, incluyendo Isla de la Juventud ( antes Isla de Pinos), Cayo Guanaja y Cayo Sabinal del archipiélago Jardines del Rey (Sabana-Camagüey). Es común en los bosques de todo el país, que pueden ser diversos, incluidos los pinares, pero densos y que tengan árboles altos.\nSu longitud es de 27 – 28,5 cm y la envergadura de sus alas de 39 - 39,5 cm. La cola mide 14,3 – 14,8 cm. La parte superior de la cabeza y la nuca son azul-violáceas, la espalda y la rabadilla son de color verde oscuro iridiscente, la garganta y el pecho son blanco-grisáceos, el vientre es rojo al igual que la base de la cola adyacente,  poseen pecho de plumaje blanco y vientre rojo. Las alas y la cola tienen patrones abigarrados con partes de azul y verde iridiscente y otras con bandas alternas de blanco y negro. La cola tiene plumas largas y peculiares, que le dan a su punta apariencia horquillada y aserrada por los lados. Los ojos son rojos. El pico es oscuro arriba y rojo abajo. Los dedos los coloca en la posición de agarre típica de los Trogonidae, primero y segundo hacia atrás, y tercero y cuarto hacia adelante. Ambos sexos tienen similar apariencia.\nResulta un ave bastante quieta, permanece posada largo tiempo, sin movimientos graciosos y vuela esporádicamente para tomar sus alimentos al vuelo. Su vuelo es repentino pero corto, ondulado y algo ruidoso.\nResulta casi imposible de mantener en cautiverio en buenas condiciones. Sobrevive muy poco tiempo y pierde fácilmente las plumas, y con ellas todo su atractivo.",
   "nidificacion": "Marzo-agosto, preferentemente entre abril y julio. No construye nido, utiliza nidos abandonados de pájaros carpinteros y cavidades naturales en árboles. Huevos: 3-4 (27,6 x 21,4 mm), elípticos/ovales, blancos.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Priotelus",
    "familia": "Trogonidae",
    "orden": "Trogoniformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Flores",
      "icon": "icon/diet/flor.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Priotelus_temnurus_image_20190709_222530_0.jpg",
     "fecha": "13/04/2016",
     "lat": 22.77427117029838,
     "lon": -81.9637915825968,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Priotelus_temnurus_image_20190709_222531_1.jpg",
     "fecha": "13/04/2016",
     "lat": 22.78454399108899,
     "lon": -81.94962774146907,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Priotelus_temnurus_image_20190709_222531_2.jpg",
     "fecha": "13/04/2016",
     "lat": 22.77427117029838,
     "lon": -81.87880853583044,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Priotelus_temnurus_image_20190709_222531_3.jpg",
     "fecha": "13/04/2016",
     "lat": 22.78454399108899,
     "lon": -81.87880853583044,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Priotelus_temnurus_image_20190709_222531_4.jpg",
     "fecha": "13/04/2016",
     "lat": 22.80508963267021,
     "lon": -81.9071362180859,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Priotelus_temnurus_audio_20181031_105408_0.mp3",
     "fecha": "31/05/2018",
     "lat": 20.96967887878418,
     "lon": -76.87897491455078,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": [
    {
     "ruta": "video/Priotelus_temnurus_video_20190602_152700_0.mp4",
     "fecha": "01/06/2019",
     "lat": 23.085880279541016,
     "lon": -82.32733154296875,
     "autor": "Internet",
     "licencia": "Desconocida"
    },
    {
     "ruta": "video/Priotelus_temnurus_video_20190602_152701_1.mp4",
     "fecha": "01/06/2019",
     "lat": 23.099576950073242,
     "lon": -82.25179290771484,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ]
  },
  {
   "id": 203,
   "nombre": "Catey",
   "cientifico": "Psittacara euops",
   "descripcion": "El término específico euops viene del griego y significa “buena cara”. Catey es un vocablo de los taínos, quienes también lo llamaban xaxabi. Periquito es el diminutivo de perico, que se deriva de paraca, una de las formas en que los aborígenes llamaban a la Amazona leucocephala y a otras especies antillanas similares.\nEl macho mide unos 28,5 cm y la hembra 27,5. La cola es larga y puntiaguda. El color predominante es el verde intenso, con un área roja bajo el doblez del ala y algunas plumas rojas dispersas, sin patrón fijo, en la cabeza, el cuello y el pecho. El iris de los ojos es amarillo. La aureola que rodea los ojos y el pico es blanco-rojiza. Las patas son pardo-grisáceas. Los jóvenes tienen colores más apagados y sin plumas rojas dispersas. Alcanzan la madurez sexual después de varios años de edad.\nSe agrupan en bandadas pequeñas y suelen posarse juntos. Sus gritos son agudos, repetidos, producidos mayormente mientras vuelan; cuando están posados hacen un murmullo bajo. El vuelo es rápido y recto.",
   "nidificacion": "Marzo-septiembre, preferentemente abril-mayo. No construye nido, utiliza los huecos abandonados de pájaros carpinteros en troncos de palmas secas y otras cavidades en árboles. Puede existir más de un nido en cada tronco. Ocasionalmente utiliza cavidades en farallones y cuevas. Huevos: 2-5 (33 x 18,5 mm) blancos y elípticos.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Psittacara",
    "familia": "Psittacidae",
    "orden": "Psittaciformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Vulnerable",
      "icon": "icon/conserv/vu.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Flores",
      "icon": "icon/diet/flor.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Psittacara_euops_image_20181031_121348_1.jpg",
     "fecha": "30/10/2018",
     "lat": 22.346237182617188,
     "lon": -81.10923767089844,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Psittacara_euops_audio_20181031_121348_0.mp3",
     "fecha": "31/05/2018",
     "lat": 21.10664939880371,
     "lon": -77.34165954589844,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 204,
   "nombre": "Totí",
   "cientifico": "Ptiloxena atroviolacea",
   "descripcion": "Mide unos 27 cm de largo, la hembra algo menor. Es completamente negro con brillos violáceos y verdosos, más brillante en los machos. El ave inmaduro es más opaco. Los ojos son de color castaño oscuro. El pico y las patas son negros. Suele confundirse con las hembras del Quiscalus niger, especie que tiene los ojos amarillentos. Aparece en bandadas pequeñas, a menudo asociados con Quiscalus niger. Suele caminar con pasos por las ramas o el suelo. Su alimentación es muy variable e incluye granos, frutos de palmas y otras frutas, insectos, reptiles pequeños, y hasta se dice que comen garrapatas del ganado.",
   "nidificacion": "Marzo-julio, preferiblemente abril-junio. En forma de copa, entre pencas, ramilletes de frutos de palmas y bromelias también en oquedades en techos de construcciones humanas. Utiliza hierbas secas, raíces, fibras vegetales, plumas, pelos y otros materiales suaves. Huevos: 3-4 (28,3 x 19,8 mm) blanco grisáceos o blanco verdosos con manchitas grises y pardas muy variadas, forma oval u oval/elongada.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Ptiloxena",
    "familia": "Icteridae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Humedal",
      "icon": "icon/habitat/humedal.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Ptiloxena_atroviolacea_image_20191001_160833_0.jpg",
     "fecha": "01/10/2019",
     "lat": 22.81536293029785,
     "lon": -81.89297485351562,
     "autor": "Nils Navarro Pacheco",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Ptiloxena_atroviolacea_audio_20181031_230504_0.mp3",
     "fecha": "01/06/2018",
     "lat": 22.928363482157522,
     "lon": -82.30844505003812,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "videos": []
  },
  {
   "id": 205,
   "nombre": "Paloma perdiz",
   "cientifico": "Starnoenas cyanocephala",
   "descripcion": "Mide entre 30 y 33 cm. Es una paloma terrestre con apariencia y postura de gallina pequeña. Es más corpulenta que el resto de las palomas terrestres cubanas. Color mayoritariamente pardo acanelado oliváceo, más oscuro en el dorso y con la corona de color azul metálico. Antifaz negro que atraviesa los ojos. Franja maxilar blanca conspicua. Parche amplio negro y azul iridiscente en el pecho, bordeado de blanco y tonos iridiscentes malváceos. Lados del cuello estriados. Pico rojo cadmio en la base y el resto grisáceo. Patas rojo coral. Patas rojo coral. Hábitos terrestres aunque ocasionalmente  percha en troncos, muchas veces por encima de los 8 metros de altura, desde donde vocaliza con frecuencia.\nUsualmente se encuentra en parejas. Se han observados congregaciones de 18 individuos alrededor de pequeños depósitos de agua durante la estación de seca.",
   "nidificacion": "Abril-julio. Nido rústico construido con ramitas y hojas, entre 0 y 8 m de altura, en tocones, ramas, bromelias, entre raíces, horquetas o lianas enmarañadas en el suelo. Huevos: 2 (32,1 x 25,5 cm), blancos y elípticos.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Starnoenas",
    "familia": "Columbidae",
    "orden": "Columbiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "En peligro",
      "icon": "icon/conserv/en.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Flores",
      "icon": "icon/diet/flor.png"
     },
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Starnoenas_cyanocephala_image_20181022_150807_1.jpg",
     "fecha": "31/05/2018",
     "lat": 22.527921676635742,
     "lon": -83.78758239746094,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Starnoenas_cyanocephala_audio_20181022_150807_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.03058433532715,
     "lon": -78.77151489257812,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 206,
   "nombre": "Chillina",
   "cientifico": "Teretistris fernandinae",
   "descripcion": "La chillina mide cerca de 13 cm de largo. Ambos sexos son de igual apariencia. La cabeza y la nuca son amarillo verdosas, que pueden parecer más amarillas en contraste con follaje verde. Los lados del cuello son verde amarillentos. La garganta y el aro que rodea el ojo son amarillos. La espalda, la rabadilla, las alas y la cola son grises. El resto de las partes inferiores son blanco grisáceas. Suele reunirse en bandos chillones, en vuelo corto. No son asustadizas. Registran la vegetación a baja altura y el suelo en busca de insectos, arañas y lagartijitas.",
   "nidificacion": "Marzo-julio. Nido en forma de copa, ubicado sobre ramitas horizontales y, en ocasiones, entre plantas parásitas dentro de vegetación enmarañada. Confeccionado con hierbas secas, guajaca y otras bromelias, pequeñas raíces y otros materiales vegetales. No presenta fondo suave. Huevos: 2-3 (19,6 x 13,1 mm), ovales/elngados, blancos con ligero tono verde-azulado y marcas pardas o purpúreas hacia el extremo ensanchado.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Teretistris",
    "familia": "Teretistridae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Teretistris_fernandinae_image_20181031_212427_1.jpg",
     "fecha": "30/10/2018",
     "lat": 21.702472686767578,
     "lon": -82.7994613647461,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Teretistris_fernandinae_audio_20181031_212427_0.mp3",
     "fecha": "31/05/2018",
     "lat": 21.69562530517578,
     "lon": -82.7900161743164,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 207,
   "nombre": "Pechero",
   "cientifico": "Teretistris fornsi",
   "descripcion": "El pechero mide cerca de 13 cm de largo. Ambos sexos son de igual apariencia. El vértice de la cabeza, la nuca, la espalda, la rabadilla, las alas y la cola son grises. La cara, los lados del cuello y las partes inferiores son amarillos, excepto la parte baja del abdomen y anal que son blanco grisáceas. Suele reunirse en bandos chillones, en vuelo corto. No son asustadizos. Registran la vegetación a baja altura y el suelo en busca de insectos, arañas y lagartijitas.\nTeretistris fornsi es una chinchillita común en la parte centro-oriental de Cuba de donde es endémica, pero se está expandiendo hacia el occidente del país, llegando hasta Matanzas por la costa norte. Vive en bosques y matorrales a cualquier elevación. Nunca cohabita con la especie hermana Teretistris fernandinae (Chillina)",
   "nidificacion": "Abril-julio. Nidos en forma de copa, construidos sobre ramitas dentro de vegetación. Usa hierbas secas, raicillas y otras fibras vegetales. Huevos: 2-3 (19 x 14 mm) blancos con tinte verdoso muy pálido con manchas purpúreas y carmelita rojizo, más o menos grandes hacia el extremo engrosado.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Teretistris",
    "familia": "Teretistridae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Teretistris_fornsi_image_20181031_223651_1.jpg",
     "fecha": "30/10/2018",
     "lat": 20.243732452392578,
     "lon": -74.25394439697266,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Teretistris_fornsi_audio_20181031_223651_0.mp3",
     "fecha": "31/05/2018",
     "lat": 20.243732452392578,
     "lon": -74.24449920654297,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 208,
   "nombre": "Tomeguín del pinar",
   "cientifico": "Tiaris canorus",
   "descripcion": "En latín Tiaris significa “con ornamento de cabeza” y canorus “que canta”. Tomeguín del pinar es el nombre en Cuba occidental, se considera que es una deformación de “tomeguín del espinar” porque no sólo existe en pinares y porque anida en árboles y arbustos espinosos. En el oriente del país se le llama senserenico. En inglés es llamado Cuban grassquit.]].En España es conocido como Yerbero de Cuba.\nMiden 11 cm de largo o algo menos. El macho por el dorso es de un color verde-olivo oscuro, y gris en el vértice de la cabeza. El pico es negro, rodeado de una máscara negra que cubre la garganta y hasta los ojos, que son castaño oscuro. Un collarín ancho de color amarillo rodea la máscara partiendo desde arriba de los ojos hasta el pecho. Allí separa la máscara negra de una gran mancha negra en el pecho. En el vientre el color es gris parduzco. Las patas son de color negro el macho y castaño claro rojizo la hembra. La hembra es similar pero con el collarín menos extenso y de color amarillo más apagado, en la máscara y la mancha del pecho en vez de negro, el color es grisáceo. Los inmaduros son como las hembras pero de colores más apagados.\n\nCuando no están en época de apareamiento se agrupa en pequeñas bandas familiares. Buscan su alimento de semillas gramíneas, pequeñas frutas y brotes entre las hierbas e insectos. En época de cría las parejas establecen una unión muy fuerte. Los machos se vuelven muy celosos y pelean entre sí por su territorio.\nEn Cuba es de los pájaros que más comúnmente se capturan para enjaular. Muchos mueren por cada uno que logra adaptarse al cautiverio. El celo pendenciero de los machos es usado para “pelearlos como gallos”. La especie fue muy exportada a Europa hasta mediados del siglo XX. Se ha logrado su reproducción en cautividad en voladeras grandes y en jaulas de cría y se aconseja poner una escoba de paja virada hacia arriba como nido.",
   "nidificacion": "Anidan todo el año solo paran cuando se encuentran en muda para descansar. Su nido es globular, de entrada por arriba, grande respecto al tamaño del ave. Prefieren hacerlos sobre árboles o arbustos espinosos. Es construido con pajas, fibras y raíces finas, y su interior revestido con materiales mullidos y pelos. La puesta es de dos o tres huevos que miden 1,6 por 1,2 cm, blancuzcos, con tono ligero verde azulado, con manchas pardas y moradas en el extremo más ancho.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Tiaris",
    "familia": "Thraupidae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Medio",
      "icon": "icon/abundance/medio.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Pueblo",
      "icon": "icon/habitat/pueblo.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Tiaris_canorus_image_20190612_115358_1.jpg",
     "fecha": "12/06/2019",
     "lat": 20.955982208251953,
     "lon": -76.89785766601562,
     "autor": "Internet",
     "licencia": "Desconocida"
    },
    {
     "ruta": "image/Tiaris_canorus_image_20190612_115358_2.jpg",
     "fecha": "12/06/2019",
     "lat": 20.955982208251953,
     "lon": -76.89785766601562,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Tiaris_canorus_audio_20190612_115357_0.mp3",
     "fecha": "11/06/2019",
     "lat": 22.161325454711914,
     "lon": -80.61822509765625,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 209,
   "nombre": "Cartacuba",
   "cientifico": "Todus multicolor",
   "descripcion": "La Cartacuba tiene el cuerpo rechoncho y de pequeño tamaño con la cola corta, mide 106 mm. No tiene bien definido el cuello, solo supera en tamaño a los zunzunes. Predomina el color verde en la región dorsal, con la combinación del rojo en la garganta y el blanco grisáceo con algunas plumas rosadas en los laterales de la región ventral, le aporta un toque distintivo y único entre las aves.\n\nEl pico es largo y aplastado, la parte superior es carmelitosa y la inferior rojiza-anaranjada. Las patas son de este mismo color, e iris del ojo blanco. Se reproduce de marzo a abril.\n\nTiene la particularidad de construir túneles de unos 250 mm de profundidad de acuerdo con su tamaño en los barrancos de la tierra arcillosa y al final, en una cámara más amplia, deposita de 3 a 4 huevos blancos. También aprovecha huecos de troncos podridos para nidificar. En el lugar donde construye el nido, generalmente abre varias cavidades y se ha podido observar que antes de entrar al nido el ave se asegura de que no haya ningún intruso cerca, con el objetivo de proteger sus huevos y pichones. La incubación varía entre 11 y 13 días en la que participan ambos.\n\nSu canto o reclamo es un ”to-to-to”, sonido que le ha conferido el nombre científico de Todus al género, y de Todidae a la familia a que corresponde, el mismo delata su presencia. El sonido que emite con las alas, lo emite a voluntad, quizás para espantar a los insectos que se hallen cerca y así poder capturarlos.\nHabita en toda la Isla de Cuba e Isla de la Juventud. Es común en áreas boscosas, también en barrancos y farallones, muchas veces donde habitan los Tocororos.\n\nEn el Caribe insular existen otras cuatro especies de este género muy similares, pero la diferencia fundamental es que la especie cubana presenta unas manchas azules a ambos lados de la parte superior y lateral del cuello.",
   "nidificacion": "Abril-julio. Excava agujeros en forma de túneles de alrededor de 25 cm de profundidad y 2,5 cm de diámetro, con una cámara situada al final, donde deposita de 3 a 5 huevos. Huevos: blancos elípticos/ovales (15,5 x 11,6 mm). Construye su nido a los lados de los caminos, en montículos de tierra o arena, troncos vivos o muertos y cavidades naturales de caliza y otros materiales. En ocasiones, utiliza agujeros hechos por cangrejos. Por lo general, excava más de un orificio alrededor de la entrada principal.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Todus",
    "familia": "Todidae",
    "orden": "Coraciiformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Todus_multicolor_image_20190708_223712_0.jpg",
     "fecha": "05/07/2017",
     "lat": 22.753725528717162,
     "lon": -81.83631701244727,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223713_1.jpg",
     "fecha": "09/08/2017",
     "lat": 22.753725528717162,
     "lon": -81.83631701244727,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223713_2.jpg",
     "fecha": "07/07/2019",
     "lat": 22.753725528717162,
     "lon": -81.83631701244727,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223713_3.jpg",
     "fecha": "07/07/2019",
     "lat": 22.753725528717162,
     "lon": -81.82215317131954,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223713_4.jpg",
     "fecha": "10/06/2016",
     "lat": 22.815362453460818,
     "lon": -81.93546390034135,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223922_0.jpg",
     "fecha": "08/06/2017",
     "lat": 22.77427117029838,
     "lon": -81.9071362180859,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223922_1.jpg",
     "fecha": "30/06/2018",
     "lat": 22.753725528717162,
     "lon": -81.86464469470272,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Todus_multicolor_image_20190708_223922_2.jpg",
     "fecha": "05/07/2018",
     "lat": 22.753725528717162,
     "lon": -81.86464469470272,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Todus_multicolor_audio_20181031_110622_0.mp3",
     "fecha": "01/06/2018",
     "lat": 23.031091690063615,
     "lon": -82.27067480703084,
     "autor": "Internet",
     "licencia": "Propietaria"
    }
   ],
   "videos": []
  },
  {
   "id": 210,
   "nombre": "Cabrerito de la ciénaga",
   "cientifico": "Torreornis inexpectata",
   "descripcion": "Mide aproximadamente 16,5 cm. De apariencia grisácea. Lados gris oliváceos. Corona carmelita. Lados de la cara gris plomizo. Garganta blanca, bordeada por una estría negra. Parte superior gris oliváceo. Alas desproporcionadamente cortas  y redondas. Cola larga. Pico grueso de color gris oscuro. Patas rosáceas e iris pardo rojizo. La raza oriental posee colores más apagados en la corona y el vientre. Es más abundante en Cayo Coco, aunque  suele vérsele con relativa facilidad en pequeños grupos en la Ciénaga de Zapata y Guantánamo.",
   "nidificacion": "Entre marzo y agosto. Nido en forma de copa, tejido y escondido entre las partes altas de las hierbas, a menos de 1 m del suelo. Huevos: 1-2, blancos con tinte verdoso y puntos rojizos, rosados o pardos, más concentrados hacia el extremo ancho.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Torreornis",
    "familia": "Passerellidae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Alto",
      "icon": "icon/abundance/alto.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "En peligro",
      "icon": "icon/conserv/en.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Humedal",
      "icon": "icon/habitat/humedal.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     },
     {
      "nombre": "Moluscos",
      "icon": "icon/diet/mol.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Torreornis_inexpectata_image_20181031_211305_1.jpg",
     "fecha": "30/10/2018",
     "lat": 22.503753662109375,
     "lon": -81.59081268310547,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Torreornis_inexpectata_audio_20181031_211305_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.496904373168945,
     "lon": -81.55303955078125,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 211,
   "nombre": "Juan Chivi",
   "cientifico": "Vireo gundlachii",
   "descripcion": "Mide aproximadamente  13 cm. Posee un cuerpo más compacto que una bijirita y un pico más fuerte, alargado y de color rosáceo, pardo en la parte superior.\nOjos grandes y oscuros. Coloración general poco conspicua, verde olivo grisáceo en el dorso y amarillento pálido por debajo. Tiene un anillo claro alrededor de los ojos. Franjas poco marcadas en las alas. En ocasiones se mezcla en bandos mixtos con la Chillina o el perchero. Vuela cortas distancias dentro de la vegetación donde percha y forrajea a abaja altura, usualmente entre 1 y 3 metros de altura. Debido a su coloración es difícil de detectar aunque se localiza fácilmente por su canto.",
   "nidificacion": "Marzo-agosto, preferentemente entre abril y junio. Nido en forma de copa colgante en horquetas de ramas, hecho con hierbas, pelos, musgo, líquenes, raíces y pequeñas plumas con los materiales más suaves hacia el interior del nido. Huevos: 3 (19,8 x 13,8 mm), blancos punteados de marrón, ovales/ovales elongados.",
   "dimorfismo": "No - No hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Vireo",
    "familia": "Vireonidae",
    "orden": "Passeriformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Vireo_gundlachii_image_20181031_202958_1.jpg",
     "fecha": "30/10/2018",
     "lat": 22.270902633666992,
     "lon": -79.70230102539062,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Vireo_gundlachii_audio_20181031_202958_0.mp3",
     "fecha": "31/05/2018",
     "lat": 22.3873291015625,
     "lon": -80.17442321777344,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  },
  {
   "id": 212,
   "nombre": "Carpintero verde",
   "cientifico": "Xiphidiopicus percussus",
   "descripcion": "Xiphidiopicus percussus, carpintero verde, guasusa, jorre jorre o ruan especie de ave endémica de Cuba, al igual que su género, del que es la única especie. Pertenece a la familia Picidae del orden Piciformes. Es una de las aves más bellas de Cuba.\nMiden unos 23 cm de largo (la hembra ligeramente más pequeña). La espalda es verde oliváceo intenso y el pecho y el vientre son amarillos con rayados longitudinales oscuros que en el abdomen se consolidan a los lados formando bandas negras. La cabeza es blanca por los lados con una banda negra detrás del ojo, y la corona (desde la frente a la nuca) en el macho es roja y en la hembra es rayada de negro y blanco delante y roja detrás. En la garganta abajo y la parte alta del pecho tienen una mancha roja. El pico es azuloso, el iris del ojo rojo y las patas gris-verdosas. Los inmaduros tienen el dorso mas opaco, la garganta y pecho alto negros y la corona roja.\n\nSus voces de reclamo suenan “tajá” y “roán” o “jorr” repetidas. Andan en bandos pequeños o aparejados. Vuelan sonoramente a diferencia de los otros carpinteros cubanos. Picotean los troncos, con golpes que tamborilean. Buscan su alimento debajo de la corteza y entre las ramas y hojas sin bajar nunca al suelo. Son muy activos y ágiles. Pueden pararse en las ramas en posiciones invertidas. Comen insectos, larvas y ranas pequeñas, y también pequeños frutos.",
   "nidificacion": "Enero-agosto, preferiblemente entre marzo y mayo. Cavidades que perfora en troncos vivos o muertos, entrada estrecha situada entre 2 y 12 m del suelo. Huevos: 3-4 (25,9 x 18,3 mm), blancos, ovales y lisos.",
   "dimorfismo": "Sí - Hay Diferencias apreciables entre macho y hembra",
   "taxonomia": {
    "genero": "Xiphidiopicus",
    "familia": "Picidae",
    "orden": "Piciformes"
   },
   "atributos": {
    "Endemismo": [
     {
      "nombre": "Cuba",
      "icon": "icon/new/cuba.png"
     }
    ],
    "Abundancia": [
     {
      "nombre": "Bajo",
      "icon": "icon/abundance/bajo.png"
     }
    ],
    "Actividad": [
     {
      "nombre": "Diurno",
      "icon": "icon/activity/diurno.png"
     }
    ],
    "Conservación": [
     {
      "nombre": "Preocupación menor",
      "icon": "icon/conserv/lc.jpg"
     }
    ],
    "Habitat": [
     {
      "nombre": "Manglar",
      "icon": "icon/habitat/manglar.png"
     },
     {
      "nombre": "Vegetación costera",
      "icon": "icon/habitat/veget_cost.png"
     },
     {
      "nombre": "Sabana",
      "icon": "icon/habitat/sabana.png"
     },
     {
      "nombre": "Bosque",
      "icon": "icon/habitat/bosque.png"
     },
     {
      "nombre": "Pinar",
      "icon": "icon/habitat/pinar.png"
     }
    ],
    "Dieta": [
     {
      "nombre": "Insectos",
      "icon": "icon/diet/insec.png"
     },
     {
      "nombre": "Frutas",
      "icon": "icon/diet/fruta.png"
     },
     {
      "nombre": "Semillas",
      "icon": "icon/diet/sem.png"
     },
     {
      "nombre": "Flores",
      "icon": "icon/diet/flor.png"
     },
     {
      "nombre": "Réptiles",
      "icon": "icon/diet/rept.png"
     }
    ]
   },
   "fotos": [
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_215708_0.jpg",
     "fecha": "28/12/2016",
     "lat": 22.763998349507773,
     "lon": -81.850480853575,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_215708_1.jpg",
     "fecha": "28/12/2016",
     "lat": 22.763998349507773,
     "lon": -81.850480853575,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_215708_2.jpg",
     "fecha": "28/12/2016",
     "lat": 22.753725528717162,
     "lon": -81.87880853583044,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_220212_0.jpg",
     "fecha": "28/12/2016",
     "lat": 22.763998349507773,
     "lon": -81.86464469470272,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_220212_1.jpg",
     "fecha": "28/12/2016",
     "lat": 22.77427117029838,
     "lon": -81.87880853583044,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_220212_2.jpg",
     "fecha": "29/12/2016",
     "lat": 22.753725528717162,
     "lon": -81.83631701244727,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    },
    {
     "ruta": "image/Xiphidiopicus_percussus_image_20190709_220212_3.jpg",
     "fecha": "09/07/2019",
     "lat": 22.7948168118796,
     "lon": -81.80798933019182,
     "autor": "Juan Carlos Sepúlveda Peña",
     "licencia": "Propietaria"
    }
   ],
   "sonidos": [
    {
     "ruta": "audio/Xiphidiopicus_percussus_audio_20181031_115703_0.mp3",
     "fecha": "31/05/2018",
     "lat": 21.723018646240234,
     "lon": -79.20184326171875,
     "autor": "Internet",
     "licencia": "Desconocida"
    }
   ],
   "videos": []
  }
 ],
 "filtros": {
  "Actividad": [
   {
    "nombre": "Diurno",
    "icon": "icon/activity/diurno.png"
   },
   {
    "nombre": "Crepuscular",
    "icon": "icon/activity/crepuscular.png"
   },
   {
    "nombre": "Nocturno",
    "icon": "icon/activity/nocturno.png"
   }
  ],
  "Conservación": [
   {
    "nombre": "Extinto",
    "icon": "icon/conserv/ex.jpg"
   },
   {
    "nombre": "Extinto en estado silvestre",
    "icon": "icon/conserv/ew.jpg"
   },
   {
    "nombre": "En peligro crítico",
    "icon": "icon/conserv/cr.jpg"
   },
   {
    "nombre": "En peligro",
    "icon": "icon/conserv/en.jpg"
   },
   {
    "nombre": "Vulnerable",
    "icon": "icon/conserv/vu.jpg"
   },
   {
    "nombre": "Casi amenazada",
    "icon": "icon/conserv/nt.jpg"
   },
   {
    "nombre": "Preocupación menor",
    "icon": "icon/conserv/lc.jpg"
   },
   {
    "nombre": "Datos insuficientes",
    "icon": "icon/conserv/dd.jpg"
   }
  ],
  "Dieta": [
   {
    "nombre": "Mamíferos",
    "icon": "icon/diet/mamif.png"
   },
   {
    "nombre": "Insectos",
    "icon": "icon/diet/insec.png"
   },
   {
    "nombre": "Frutas",
    "icon": "icon/diet/fruta.png"
   },
   {
    "nombre": "Semillas",
    "icon": "icon/diet/sem.png"
   },
   {
    "nombre": "Flores",
    "icon": "icon/diet/flor.png"
   },
   {
    "nombre": "Crustáceos",
    "icon": "icon/diet/crust.png"
   },
   {
    "nombre": "Réptiles",
    "icon": "icon/diet/rept.png"
   },
   {
    "nombre": "Aves",
    "icon": "icon/diet/ave.png"
   },
   {
    "nombre": "Moluscos",
    "icon": "icon/diet/mol.png"
   }
  ],
  "Abundancia": [
   {
    "nombre": "Alto",
    "icon": "icon/abundance/alto.png"
   },
   {
    "nombre": "Medio",
    "icon": "icon/abundance/medio.png"
   },
   {
    "nombre": "Bajo",
    "icon": "icon/abundance/bajo.png"
   }
  ],
  "Endemismo": [
   {
    "nombre": "Cuba",
    "icon": "icon/new/cuba.png"
   },
   {
    "nombre": "Caribe",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "América Central",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "América Central y el Caribe",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Las Antillas Mayores",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Las Antillas Menores",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Las Antillas",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Cuba y La Española",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Cuba y Bahamas",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Cuba y Jamaica",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "América del Norte y el Caribe",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "América del Sur y el Caribe",
    "icon": "icon/new/america.png"
   },
   {
    "nombre": "Las Américas",
    "icon": "icon/new/america.png"
   }
  ],
  "Habitat": [
   {
    "nombre": "Manglar",
    "icon": "icon/habitat/manglar.png"
   },
   {
    "nombre": "Vegetación costera",
    "icon": "icon/habitat/veget_cost.png"
   },
   {
    "nombre": "Humedal",
    "icon": "icon/habitat/humedal.png"
   },
   {
    "nombre": "Sabana",
    "icon": "icon/habitat/sabana.png"
   },
   {
    "nombre": "Pueblo",
    "icon": "icon/habitat/pueblo.png"
   },
   {
    "nombre": "Bosque",
    "icon": "icon/habitat/bosque.png"
   },
   {
    "nombre": "Pinar",
    "icon": "icon/habitat/pinar.png"
   }
  ]
 }
};

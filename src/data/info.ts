import type { IconName } from './types';

// Artículos de "Información útil" (tareas 7.1 y 7.3), en español e inglés.
// Información referencial de conocimiento general: horarios, frecuencias y tarifas cambian.
// TODO(equipo): verificar con fuentes oficiales (municipalidad, empresas de transbordadores y buses) antes de publicar.

export interface ArticleSection {
  heading: string;
  body?: string;
  bullets?: string[];
}

interface ArticleText {
  title: string;
  summary: string;
  sections: ArticleSection[];
}

export interface InfoArticle {
  slug: string;
  icon: IconName;
  widget?: 'weather'; // muestra el clima en vivo dentro del artículo
  links?: { url: string; es: string; en: string }[];
  es: ArticleText;
  en: ArticleText;
}

const TURISMO_MUNICIPAL = { url: 'https://www.municipalidadquinchao.cl/cquinchao/turismo-2/', es: 'Turismo · Municipalidad de Quinchao', en: 'Tourism · Municipality of Quinchao' };

export const articles: InfoArticle[] = [
  {
    slug: 'como-llegar',
    icon: 'boat-outline',
    links: [TURISMO_MUNICIPAL],
    es: {
      title: 'Cómo llegar',
      summary: 'Transbordadores, buses y rutas para llegar hasta el archipiélago.',
      sections: [
        {
          heading: 'Desde Puerto Montt a Chiloé',
          body: 'Por la Ruta 5 hasta Pargua (aprox. 60 km) y cruce del canal de Chacao en transbordador (unos 30 minutos, con salidas frecuentes de día y de noche). Desde Chacao se continúa hacia Castro.',
        },
        {
          heading: 'De Castro a Dalcahue',
          body: 'Unos 20 km por carretera pavimentada. Hay buses y colectivos durante el día desde Castro.',
        },
        {
          heading: 'Cruce a la isla Quinchao',
          body: 'Desde Dalcahue sale el transbordador a la isla Quinchao; el cruce es corto (alrededor de 10 minutos) y hay salidas frecuentes durante el día. Ya en la isla, la ruta principal pasa por Curaco de Vélez y llega a Achao.',
        },
        {
          heading: 'En bus',
          bullets: [
            'Buses rurales Castro–Achao con varias salidas diarias (el pasaje incluye el cruce en transbordador).',
            'Los fines de semana y festivos hay menos salidas: revisa el horario el día anterior.',
          ],
        },
        {
          heading: 'En avión',
          body: 'El aeródromo de Mocopulli, entre Castro y Dalcahue, recibe vuelos desde Santiago y Puerto Montt. Desde allí se llega a Dalcahue en pocos minutos en auto.',
        },
      ],
    },
    en: {
      title: 'Getting here',
      summary: 'Ferries, buses and routes to reach the archipelago.',
      sections: [
        {
          heading: 'From Puerto Montt to Chiloé',
          body: 'Take Route 5 to Pargua (about 60 km) and cross the Chacao channel by ferry (around 30 minutes, with frequent departures day and night). From Chacao, continue towards Castro.',
        },
        {
          heading: 'From Castro to Dalcahue',
          body: 'About 20 km on a paved road. Buses and shared taxis run from Castro during the day.',
        },
        {
          heading: 'Crossing to Quinchao island',
          body: 'A ferry leaves Dalcahue for Quinchao island; the crossing is short (about 10 minutes) with frequent departures during the day. On the island, the main road goes through Curaco de Vélez and on to Achao.',
        },
        {
          heading: 'By bus',
          bullets: [
            'Rural buses run Castro–Achao several times a day (the fare includes the ferry crossing).',
            'There are fewer departures on weekends and holidays: check the schedule the day before.',
          ],
        },
        {
          heading: 'By plane',
          body: 'Mocopulli airfield, between Castro and Dalcahue, has flights from Santiago and Puerto Montt. Dalcahue is a few minutes away by car.',
        },
      ],
    },
  },
  {
    slug: 'moverse',
    icon: 'bus-outline',
    es: {
      title: 'Moverse por Quinchao',
      summary: 'Transporte local, distancias y recomendaciones.',
      sections: [
        {
          heading: 'En Achao',
          body: 'El centro de Achao se recorre a pie: la plaza, la iglesia, la costanera y el muelle están a pocas cuadras.',
        },
        {
          heading: 'Por la isla',
          bullets: [
            'Buses rurales y colectivos unen Achao con Curaco de Vélez y el embarcadero.',
            'Villa Quinchao y su iglesia patrimonial están a unos 10 km al sur de Achao.',
            'Hay pocas estaciones de servicio: carga combustible en Castro o Dalcahue antes de cruzar.',
            'En los caminos rurales maneja despacio: es común encontrar animales y peatones.',
          ],
        },
        {
          heading: 'A las islas menores',
          body: 'Desde el muelle de Achao salen lanchas hacia islas de la comuna como Llingua, Meulín, Quenac, Caguach y Apiao. Las salidas dependen del clima y la marea: consulta en el muelle o en la municipalidad.',
        },
      ],
    },
    en: {
      title: 'Getting around Quinchao',
      summary: 'Local transport, distances and tips.',
      sections: [
        {
          heading: 'In Achao',
          body: 'Downtown Achao is easy to explore on foot: the square, the church, the waterfront and the pier are a few blocks apart.',
        },
        {
          heading: 'Around the island',
          bullets: [
            'Rural buses and shared taxis connect Achao with Curaco de Vélez and the ferry landing.',
            'Villa Quinchao and its heritage church are about 10 km south of Achao.',
            'There are few gas stations: fill up in Castro or Dalcahue before crossing.',
            'Drive slowly on rural roads: animals and pedestrians are common.',
          ],
        },
        {
          heading: 'To the smaller islands',
          body: 'Boats leave Achao pier for islands in the municipality such as Llingua, Meulín, Quenac, Caguach and Apiao. Departures depend on the weather and tides: ask at the pier or at the municipality.',
        },
      ],
    },
  },
  {
    slug: 'clima',
    icon: 'partly-sunny-outline',
    widget: 'weather',
    es: {
      title: 'Clima y temporada',
      summary: 'Qué esperar del tiempo y cuál es la mejor época para venir.',
      sections: [
        {
          heading: 'Clima templado lluvioso',
          body: 'En Chiloé llueve durante todo el año, con más intensidad entre mayo y agosto. El tiempo cambia rápido: un mismo día puede tener sol, viento y chubascos.',
        },
        {
          heading: 'Mejor época',
          body: 'De diciembre a marzo los días son largos (atardece cerca de las 21:30) y las temperaturas suelen ir de 10 a 20 °C. Es la temporada de fiestas costumbristas y de navegación a las islas.',
        },
        {
          heading: 'Fechas destacadas',
          bullets: [
            '8 de diciembre: fiesta de Nuestra Señora de Gracia en Villa Quinchao.',
            'Enero y 30 de agosto: fiestas de Jesús Nazareno en isla Caguach.',
            'Febrero: Encuentro Folclórico de las islas en Achao.',
          ],
        },
        {
          heading: 'Qué llevar',
          bullets: ['Chaqueta impermeable y ropa en capas.', 'Calzado que no se moje.', 'Protector solar: el sol de verano es fuerte aunque esté nublado.'],
        },
      ],
    },
    en: {
      title: 'Weather and seasons',
      summary: 'What to expect from the weather and the best time to visit.',
      sections: [
        {
          heading: 'Mild, rainy climate',
          body: 'It rains in Chiloé all year round, more heavily from May to August. The weather changes quickly: one day can bring sun, wind and showers.',
        },
        {
          heading: 'Best time to visit',
          body: 'From December to March days are long (sunset around 21:30) and temperatures usually range from 10 to 20 °C. It is the season for traditional festivals and boat trips to the islands.',
        },
        {
          heading: 'Key dates',
          bullets: [
            'December 8: Our Lady of Grace festival in Villa Quinchao.',
            'January and August 30: Jesús Nazareno festivals on Caguach island.',
            'February: Islands Folk Gathering in Achao.',
          ],
        },
        {
          heading: 'What to pack',
          bullets: ['Waterproof jacket and layers.', 'Waterproof footwear.', 'Sunscreen: the summer sun is strong even when it is cloudy.'],
        },
      ],
    },
  },
  {
    slug: 'patrimonio',
    icon: 'library-outline',
    links: [TURISMO_MUNICIPAL],
    es: {
      title: 'Patrimonio y cultura',
      summary: 'Iglesias de madera, mingas y la cocina chilota.',
      sections: [
        {
          heading: 'Iglesias Patrimonio de la Humanidad',
          body: 'Dos de las 16 iglesias de Chiloé declaradas Patrimonio de la Humanidad por la UNESCO están en la comuna: Santa María de Loreto de Achao, la más antigua del archipiélago, y Nuestra Señora de Gracia de Quinchao.',
        },
        {
          heading: 'La minga',
          body: 'Trabajo comunitario en que los vecinos se ayudan en una tarea grande, como trasladar una casa por tierra o por mar, y que termina con una comida compartida.',
        },
        {
          heading: 'Sabores',
          bullets: ['Curanto: mariscos, carnes, milcao y chapalele cocidos al vapor.', 'Papas nativas y ajo chilote.', 'Kuchen de murta y licor de oro.'],
        },
      ],
    },
    en: {
      title: 'Heritage and culture',
      summary: 'Wooden churches, mingas and Chilote cuisine.',
      sections: [
        {
          heading: 'World Heritage churches',
          body: 'Two of the 16 churches of Chiloé declared World Heritage Sites by UNESCO are in the municipality: Santa María de Loreto in Achao, the oldest in the archipelago, and Our Lady of Grace in Quinchao.',
        },
        {
          heading: 'The minga',
          body: 'Community work in which neighbors help each other with a big task, such as moving a house over land or by sea, ending with a shared meal.',
        },
        {
          heading: 'Flavors',
          bullets: ['Curanto: shellfish, meats, milcao and chapalele steamed together.', 'Native potatoes and Chilote garlic.', 'Murta berry kuchen and licor de oro.'],
        },
      ],
    },
  },
  {
    slug: 'consejos',
    icon: 'shield-checkmark-outline',
    es: {
      title: 'Consejos para tu visita',
      summary: 'Pequeñas claves para una experiencia responsable y segura.',
      sections: [
        {
          heading: 'Antes de salir',
          bullets: [
            'Lleva efectivo: en sectores rurales y en las islas no siempre se puede pagar con tarjeta.',
            'La señal de celular es débil fuera de Achao: descarga el contenido de la app para usarla sin conexión.',
            'Revisa el clima y la marea si vas a caminar por la playa o navegar.',
          ],
        },
        {
          heading: 'Visita responsable',
          bullets: [
            'Usa los puntos verdes y llévate tu basura de vuelta.',
            'Pide permiso antes de fotografiar a personas o entrar a un predio.',
            'En las iglesias guarda silencio y respeta los horarios de misa.',
            'Compra a productores y artesanos locales.',
          ],
        },
        {
          heading: 'Emergencias',
          body: 'Salud 131 · Bomberos 132 · Carabineros 133 · Emergencias marítimas 137. Funcionan sin saldo y sin internet.',
        },
      ],
    },
    en: {
      title: 'Tips for your visit',
      summary: 'A few keys for a responsible and safe experience.',
      sections: [
        {
          heading: 'Before you go',
          bullets: [
            'Carry cash: cards are not always accepted in rural areas and on the islands.',
            'Mobile signal is weak outside Achao: download the app content to use it offline.',
            'Check the weather and tides before walking on the beach or going out by boat.',
          ],
        },
        {
          heading: 'Visit responsibly',
          bullets: [
            'Use the recycling points and take your trash back with you.',
            'Ask permission before photographing people or entering private land.',
            'Keep quiet in churches and respect mass times.',
            'Buy from local producers and craftspeople.',
          ],
        },
        {
          heading: 'Emergencies',
          body: 'Ambulance 131 · Fire 132 · Police 133 · Maritime emergencies 137. They work without credit or internet.',
        },
      ],
    },
  },
];

export const getArticle = (slug: string | undefined) => articles.find((a) => a.slug === slug);

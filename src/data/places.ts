import { greenPointPlaces } from './greenPoints';
import type { OpeningRule, Place } from './types';

// Fotos de ejemplo (Unsplash, usadas en el boceto). Reemplazar por imágenes autorizadas por la municipalidad (tarea 2.7).
const u = (id: string) => `https://images.unsplash.com/${id}?w=1080&q=80&fm=jpg&fit=crop`;
export const photos = {
  hero: u('photo-1770465502516-bf06a8c36315'),
  church: u('photo-1688151027303-ff4e8f5e24fc'),
  coast: u('photo-1630890386406-8ccf8d6b8b91'),
  food: u('photo-1571167366136-b57e07761625'),
  food2: u('photo-1672636402078-4b957a572e4e'),
  cabin: u('photo-1593053272490-e0ed6d6a42c5'),
  kayak: u('photo-1569965335962-2317ff2a7658'),
};

// Horarios (formato en types.ts → OpeningRule)
const ALL = [0, 1, 2, 3, 4, 5, 6];
const MON_SAT = [1, 2, 3, 4, 5, 6];
const MON_FRI = [1, 2, 3, 4, 5];
const TUE_SUN = [0, 2, 3, 4, 5, 6];
const h = (days: number[], open: string, close: string): OpeningRule => ({ days, open, close });
const ALWAYS: OpeningRule[] = [h(ALL, '00:00', '24:00')];

// ─────────────────────────────────────────────────────────────────────────────────────────────
// DATOS FICTICIOS DE DEMOSTRACIÓN (demo: true). Los nombres de negocios, teléfonos, correos, sitios web,
// horarios y precios son inventados para mostrar cómo se ve la app. Coordenadas aproximadas.
// - Teléfonos ficticios con el patrón +56 9 0000 0xxx (no asignado) para no llamar a personas reales.
// - Los números de emergencia 131 / 132 / 133 / 137 sí son los oficiales de Chile.
// - Son reales: Iglesia de Achao, Iglesia de Quinchao (Patrimonio UNESCO) y el santuario de Caguach.
// TODO(equipo): reemplazar por datos confirmados por la municipalidad (tareas 2.1–2.5 y 2.8).
// ─────────────────────────────────────────────────────────────────────────────────────────────
const samplePlaces: Place[] = [
  // ── Gastronomía ──
  {
    id: 'cocineria-el-fogon', category: 'gastronomia', title: 'Cocinería El Fogón de Achao', area: 'Achao', tag: 'Cocina chilota',
    image: photos.food, images: [photos.food, photos.food2, photos.coast], featured: true, demo: true,
    note: 'Mar–Dom · 12:30–16:00 y 19:30–22:30',
    hours: [h(TUE_SUN, '12:30', '16:00'), h(TUE_SUN, '19:30', '22:30')],
    description: 'Cocina casera chilota frente a la costanera: curanto en olla, milcao, chapalele y cazuela de mariscos. Ingredientes de pescadores y huertas de la isla.',
    address: 'Arturo Prat 112, Achao', phone: '+56 9 0000 0101', lat: -42.4712, lng: -73.4893,
    contact: { whatsapp: '56900000101', email: 'reservas.fogon@example.com', instagram: 'fogon.achao.demo' },
    details: { price: 'Platos desde $8.500 · curanto $14.000', tips: 'El curanto se sirve viernes, sábado y domingo. Reserva en temporada alta.' },
    en: {
      tag: 'Chilote cuisine', note: 'Tue–Sun · 12:30–16:00 & 19:30–22:30',
      description: 'Homestyle Chilote cooking by the waterfront: curanto in a pot, milcao, chapalele and seafood stew. Ingredients from island fishers and gardens.',
      details: { price: 'Dishes from CLP 8,500 · curanto CLP 14,000', tips: 'Curanto is served Friday to Sunday. Book ahead in high season.' },
    },
  },
  {
    id: 'restaurant-mar-adentro', category: 'gastronomia', title: 'Restaurant Mar Adentro', area: 'Achao', tag: 'Pescados y mariscos',
    image: photos.food2, images: [photos.food2, photos.food], demo: true,
    note: 'Todos los días · 12:00–23:00', hours: [h(ALL, '12:00', '23:00')],
    description: 'Pescado del día a la plancha, ostras de la zona y paila marina. Ventanales con vista al canal y a la isla Llingua.',
    address: 'Costanera Achao 340', phone: '+56 9 0000 0102', lat: -42.4723, lng: -73.4878,
    contact: { whatsapp: '56900000102', website: 'https://example.com/mar-adentro' },
    details: { price: 'Promedio $15.000 por persona', tips: 'Pide la mesa junto a la ventana al atardecer.' },
    en: {
      tag: 'Fish & seafood', note: 'Every day · 12:00–23:00',
      description: 'Grilled catch of the day, local oysters and seafood soup. Large windows overlooking the channel and Llingua island.',
      details: { price: 'Average CLP 15,000 per person', tips: 'Ask for a window table at sunset.' },
    },
  },
  {
    id: 'cafe-minga-dulce', category: 'gastronomia', title: 'Café La Minga Dulce', area: 'Achao', tag: 'Café y repostería',
    image: photos.coast, demo: true,
    note: 'Lun–Sáb · 09:00–19:00', hours: [h(MON_SAT, '09:00', '19:00')],
    description: 'Café de grano, kuchen de murta, chochoca y pan amasado recién horneado. Ideal para una pausa después de visitar la iglesia.',
    address: 'Serrano 21, Achao', phone: '+56 9 0000 0103', lat: -42.4705, lng: -73.4915,
    contact: { instagram: 'mingadulce.demo', email: 'hola.mingadulce@example.com' },
    details: { price: 'Café $2.500 · kuchen $3.200', tips: 'Tiene wifi y opciones sin gluten.' },
    en: {
      tag: 'Coffee & pastries', note: 'Mon–Sat · 09:00–19:00',
      description: 'Specialty coffee, murta berry kuchen, chochoca and freshly baked bread. A perfect stop after visiting the church.',
      details: { price: 'Coffee CLP 2,500 · kuchen CLP 3,200', tips: 'Wi-Fi and gluten-free options available.' },
    },
  },
  {
    id: 'mercado-costero', category: 'gastronomia', title: 'Mercado Costero de Achao', area: 'Achao', tag: 'Mercado',
    image: photos.hero, demo: true,
    note: 'Todos los días · 08:00–18:00', hours: [h(ALL, '08:00', '18:00')],
    description: 'Puestos de productores locales: papas nativas, ajo chilote, mariscos frescos, ahumados y artesanía en lana.',
    address: 'Muelle de Achao s/n', lat: -42.4731, lng: -73.4869,
    details: { tips: 'Llega temprano para encontrar mariscos recién desembarcados. Lleva efectivo.' },
    en: {
      tag: 'Market', note: 'Every day · 08:00–18:00',
      description: 'Stalls from local producers: native potatoes, Chilote garlic, fresh shellfish, smoked goods and wool crafts.',
      details: { tips: 'Arrive early for freshly landed shellfish. Bring cash.' },
    },
  },
  {
    id: 'picada-don-lalo', category: 'gastronomia', title: 'Picada Don Lalo', area: 'Quinchao', tag: 'Empanadas y sopaipillas',
    image: photos.food, demo: true,
    note: 'Vie–Dom · 11:00–20:00', hours: [h([0, 5, 6], '11:00', '20:00')],
    description: 'Empanadas de mariscos, sopaipillas y mote con huesillo a pasos de la iglesia de Villa Quinchao.',
    address: 'Camino a Villa Quinchao km 12', phone: '+56 9 0000 0104', lat: -42.5318, lng: -73.4268,
    contact: { whatsapp: '56900000104' },
    details: { price: 'Empanada $2.800' },
    en: {
      tag: 'Empanadas & sopaipillas', note: 'Fri–Sun · 11:00–20:00',
      description: 'Seafood empanadas, sopaipillas and mote con huesillo a few steps from the Villa Quinchao church.',
      details: { price: 'Empanada CLP 2,800' },
    },
  },
  {
    id: 'cerveceria-islena', category: 'gastronomia', title: 'Cervecería Isleña', area: 'Palqui', tag: 'Cerveza artesanal',
    image: photos.food2, demo: true,
    note: 'Jue–Sáb · 17:00–01:00', hours: [h([4, 5, 6], '17:00', '01:00')],
    description: 'Cervecería artesanal con estilos elaborados con agua de vertiente y lúpulo del sur. Tablas de ahumados para compartir.',
    address: 'Ruta W-59, sector Palqui', phone: '+56 9 0000 0105', lat: -42.5085, lng: -73.4627,
    contact: { website: 'https://example.com/cerveceria-islena', instagram: 'cerveceriaislena.demo' },
    details: { price: 'Schop $4.000 · tabla $12.000', tips: 'Consume con moderación: no conduzcas si bebiste alcohol.' },
    en: {
      tag: 'Craft beer', note: 'Thu–Sat · 17:00–01:00',
      description: 'Craft brewery making beer with spring water and southern hops. Smoked-food platters to share.',
      details: { price: 'Draft CLP 4,000 · platter CLP 12,000', tips: 'Drink responsibly: never drink and drive.' },
    },
  },

  // ── Hoteles y hospedajes ──
  {
    id: 'cabanas-mirador', category: 'hospedajes', title: 'Cabañas Mirador del Canal', area: 'Putique', tag: 'Cabañas',
    image: photos.cabin, images: [photos.cabin, photos.coast, photos.hero], featured: true, demo: true,
    note: 'Desde $65.000 / noche', hours: [h(ALL, '08:00', '22:00')],
    description: 'Cabañas para 2 a 6 personas con vista al canal Dalcahue, estufa a leña, cocina equipada y quincho.',
    address: 'Sector Putique, camino al embarcadero', phone: '+56 9 0000 0201', lat: -42.4005, lng: -73.4985,
    contact: { whatsapp: '56900000201', email: 'reservas.mirador@example.com', website: 'https://example.com/cabanas-mirador' },
    details: { price: 'Desde $65.000 la noche (2 personas)', entry: 'Check-in 15:00 · check-out 11:00', tips: 'Aceptan mascotas pequeñas con aviso previo.' },
    en: {
      tag: 'Cabins', note: 'From CLP 65,000 / night',
      description: 'Cabins for 2 to 6 guests overlooking the Dalcahue channel, with wood stove, equipped kitchen and barbecue area.',
      details: { price: 'From CLP 65,000 per night (2 guests)', entry: 'Check-in 15:00 · check-out 11:00', tips: 'Small pets welcome with prior notice.' },
    },
  },
  {
    id: 'hostal-la-minga', category: 'hospedajes', title: 'Hostal La Minga', area: 'Achao', tag: 'Hostal',
    image: photos.coast, demo: true,
    note: 'Desayuno incluido', hours: ALWAYS,
    description: 'Hostal familiar en el centro de Achao, a dos cuadras de la plaza. Habitaciones privadas y compartidas.',
    address: 'Delicias 45, Achao', phone: '+56 9 0000 0202', lat: -42.4698, lng: -73.4893,
    contact: { whatsapp: '56900000202', email: 'hostal.laminga@example.com' },
    details: { price: 'Habitación doble $42.000 con desayuno', entry: 'Recepción 24 horas' },
    en: {
      tag: 'Hostel', note: 'Breakfast included',
      description: 'Family-run hostel in downtown Achao, two blocks from the square. Private and shared rooms.',
      details: { price: 'Double room CLP 42,000 with breakfast', entry: '24-hour reception' },
    },
  },
  {
    id: 'refugio-quinchao', category: 'hospedajes', title: 'Refugio Isla Quinchao', area: 'Palqui', tag: 'Turismo rural',
    image: photos.hero, demo: true,
    note: 'Reserva previa',
    description: 'Alojamiento de turismo rural en un campo familiar: huerta, animales y cocina a leña. Desayuno y cena con productos propios.',
    address: 'Sector Palqui, parcela 7', phone: '+56 9 0000 0203', lat: -42.5105, lng: -73.4602,
    contact: { whatsapp: '56900000203', website: 'https://example.com/refugio-quinchao' },
    details: { price: '$55.000 por persona con media pensión', tips: 'Pregunta por el taller de pan amasado.' },
    en: {
      tag: 'Rural tourism', note: 'Booking required',
      description: 'Rural lodging on a family farm: vegetable garden, animals and wood-fired kitchen. Breakfast and dinner made with farm produce.',
      details: { price: 'CLP 55,000 per person, half board', tips: 'Ask about the bread-making workshop.' },
    },
  },
  {
    id: 'hotel-plaza-achao', category: 'hospedajes', title: 'Hotel Plaza Achao', area: 'Achao', tag: 'Hotel',
    image: photos.church, demo: true,
    note: 'Recepción 24 horas', hours: ALWAYS,
    description: 'Hotel de 14 habitaciones frente a la plaza y la iglesia de Achao. Restaurante propio y estacionamiento.',
    address: 'Plaza de Armas 8, Achao', phone: '+56 9 0000 0204', lat: -42.4702, lng: -73.4905,
    contact: { email: 'reservas.hotelplaza@example.com', website: 'https://example.com/hotel-plaza-achao' },
    details: { price: 'Desde $78.000 la noche', entry: 'Check-in 14:00 · check-out 12:00' },
    en: {
      tag: 'Hotel', note: '24-hour reception',
      description: '14-room hotel facing the square and the Achao church. On-site restaurant and parking.',
      details: { price: 'From CLP 78,000 per night', entry: 'Check-in 14:00 · check-out 12:00' },
    },
  },
  {
    id: 'camping-bahia-quinchao', category: 'hospedajes', title: 'Camping Bahía Quinchao', area: 'Quinchao', tag: 'Camping',
    image: photos.kayak, demo: true,
    note: 'Temporada: diciembre a marzo',
    description: 'Sitios para carpas junto a la playa, con baños, duchas con agua caliente y fogones.',
    address: 'Playa de Villa Quinchao', phone: '+56 9 0000 0205', lat: -42.5355, lng: -73.4232,
    contact: { whatsapp: '56900000205' },
    details: { price: '$8.000 por persona / noche', tips: 'Lleva carpa resistente al viento y ropa impermeable.' },
    en: {
      tag: 'Camping', note: 'Season: December to March',
      description: 'Tent sites by the beach with restrooms, hot showers and fire pits.',
      details: { price: 'CLP 8,000 per person / night', tips: 'Bring a wind-resistant tent and waterproof clothing.' },
    },
  },
  {
    id: 'hospedaje-llingua', category: 'hospedajes', title: 'Hospedaje Familiar Llingua', area: 'Isla Llingua', tag: 'Casa de familia',
    image: photos.cabin, demo: true,
    note: 'Con pensión completa',
    description: 'Habitaciones en casa de familia en la isla Llingua. Ideal para conocer la vida isleña y la artesanía local.',
    address: 'Isla Llingua, sector muelle', phone: '+56 9 0000 0206', lat: -42.4165, lng: -73.4432,
    contact: { whatsapp: '56900000206' },
    details: { price: '$45.000 por persona con pensión completa', tips: 'Coordina el traslado en lancha con la familia anfitriona.' },
    en: {
      tag: 'Homestay', note: 'Full board',
      description: 'Rooms in a family home on Llingua island. Ideal for experiencing island life and local crafts.',
      details: { price: 'CLP 45,000 per person, full board', tips: 'Arrange the boat transfer with your host family.' },
    },
  },

  // ── Experiencias ──
  {
    id: 'iglesia-achao', category: 'experiencias', title: 'Iglesia Santa María de Loreto de Achao', area: 'Achao', tag: 'Patrimonio',
    image: photos.church, images: [photos.church, photos.hero], featured: true, demo: true,
    note: 'Mar–Dom · 10:00–18:00', hours: [h(TUE_SUN, '10:00', '18:00')],
    description: 'Construida durante el siglo XVIII, es la iglesia más antigua de Chiloé y una obra maestra de la arquitectura religiosa en madera. Fue declarada Patrimonio de la Humanidad por la UNESCO en el año 2000.',
    address: 'Progreso 04, Achao', lat: -42.4709, lng: -73.4909,
    details: { entry: 'Gratuita · aporte voluntario', tips: 'Respeta los horarios de misa. No uses flash en el interior.' },
    en: {
      tag: 'Heritage', note: 'Tue–Sun · 10:00–18:00',
      description: 'Built in the 18th century, it is the oldest church in Chiloé and a masterpiece of wooden religious architecture. It was declared a UNESCO World Heritage Site in 2000.',
      details: { entry: 'Free · voluntary donation', tips: 'Respect mass times. Do not use flash inside.' },
    },
  },
  {
    id: 'iglesia-quinchao', category: 'experiencias', title: 'Iglesia Nuestra Señora de Gracia de Quinchao', area: 'Quinchao', tag: 'Patrimonio',
    image: photos.church, featured: true, demo: true,
    note: 'Sáb–Dom · 11:00–17:00', hours: [h([0, 6], '11:00', '17:00')],
    description: 'Una de las iglesias de madera más grandes de Chiloé, en Villa Quinchao. Patrimonio de la Humanidad desde el año 2000; cada 8 de diciembre recibe a miles de peregrinos.',
    address: 'Villa Quinchao', lat: -42.5330, lng: -73.4255,
    details: { entry: 'Gratuita', tips: 'Visítala en la fiesta de la Virgen de Gracia (8 de diciembre).' },
    en: {
      tag: 'Heritage', note: 'Sat–Sun · 11:00–17:00',
      description: 'One of the largest wooden churches in Chiloé, in Villa Quinchao. A World Heritage Site since 2000; every December 8 it welcomes thousands of pilgrims.',
      details: { entry: 'Free', tips: 'Visit during the Virgen de Gracia festival (December 8).' },
    },
  },
  {
    id: 'kayak-dalcahue', category: 'experiencias', title: 'Kayak por el canal Dalcahue', area: 'Putique', tag: 'Aventura',
    image: photos.kayak, images: [photos.kayak, photos.coast], featured: true, demo: true,
    note: 'Salidas 10:30 y 15:30', hours: [h(ALL, '10:00', '18:00')],
    description: 'Navegación guiada de 3 horas, nivel inicial. Con suerte verás toninas, cormoranes y lobos marinos.',
    address: 'Embarcadero de Putique', phone: '+56 9 0000 0301', lat: -42.4102, lng: -73.4951,
    contact: { whatsapp: '56900000301', instagram: 'kayakquinchao.demo', website: 'https://example.com/kayak-quinchao' },
    details: { price: '$35.000 por persona (incluye equipo)', entry: 'Edad mínima: 12 años', tips: 'Lleva ropa de cambio y protector solar, aunque esté nublado.' },
    en: {
      tag: 'Adventure', note: 'Departures 10:30 & 15:30',
      description: '3-hour guided paddle, beginner level. With luck you will see Chilean dolphins, cormorants and sea lions.',
      details: { price: 'CLP 35,000 per person (gear included)', entry: 'Minimum age: 12', tips: 'Bring a change of clothes and sunscreen, even if it is cloudy.' },
    },
  },
  {
    id: 'ruta-iglesias', category: 'experiencias', title: 'Ruta de las iglesias', area: 'Quinchao', tag: 'Patrimonio',
    image: photos.church, demo: true,
    note: 'Salidas martes y sábado',
    description: 'Recorrido de día completo con guía por las iglesias de Achao y Villa Quinchao, con almuerzo típico incluido.',
    address: 'Salida desde la plaza de Achao', phone: '+56 9 0000 0302', lat: -42.4455, lng: -73.4370,
    contact: { email: 'rutas.patrimonio@example.com' },
    details: { price: '$28.000 por persona con almuerzo', tips: 'Reserva con 48 horas de anticipación.' },
    en: {
      tag: 'Heritage', note: 'Departures Tuesday and Saturday',
      description: 'Full-day guided tour of the Achao and Villa Quinchao churches, with a traditional lunch included.',
      details: { price: 'CLP 28,000 per person with lunch', tips: 'Book 48 hours in advance.' },
    },
  },
  {
    id: 'navegacion-llingua', category: 'experiencias', title: 'Navegación a Isla Llingua', area: 'Isla Llingua', tag: 'Islas y artesanía',
    image: photos.coast, demo: true,
    note: 'Salidas diarias en verano · 11:00',
    description: 'Cruce en lancha desde el muelle de Achao para conocer la isla Llingua, sus artesanas y su capilla de madera.',
    address: 'Muelle de Achao', phone: '+56 9 0000 0303', lat: -42.4180, lng: -73.4470,
    contact: { whatsapp: '56900000303' },
    details: { price: '$15.000 ida y vuelta', tips: 'Lleva efectivo para comprar artesanía y abrigo para la travesía.' },
    en: {
      tag: 'Islands & crafts', note: 'Daily departures in summer · 11:00',
      description: 'Boat crossing from Achao pier to visit Llingua island, its craftswomen and its wooden chapel.',
      details: { price: 'CLP 15,000 round trip', tips: 'Bring cash to buy crafts and warm clothes for the crossing.' },
    },
  },
  {
    id: 'santuario-caguach', category: 'experiencias', title: 'Santuario de Jesús Nazareno de Caguach', area: 'Isla Caguach', tag: 'Fe y tradición',
    image: photos.hero, demo: true,
    note: 'Fiestas: enero y 30 de agosto',
    description: 'Centro de una de las fiestas religiosas más importantes de Chiloé. Peregrinos de todo el archipiélago llegan en lanchas a la isla Caguach.',
    address: 'Isla Caguach', lat: -42.4887, lng: -73.2553,
    details: { entry: 'Gratuita', tips: 'Durante la fiesta las lanchas se llenan: viaja con tiempo.' },
    en: {
      tag: 'Faith & tradition', note: 'Festivals: January and August 30',
      description: 'Home of one of the most important religious festivals in Chiloé. Pilgrims from all over the archipelago arrive by boat at Caguach island.',
      details: { entry: 'Free', tips: 'Boats fill up during the festival: plan your trip early.' },
    },
  },
  {
    id: 'taller-telar-palqui', category: 'experiencias', title: 'Taller de tejido en telar', area: 'Palqui', tag: 'Cultura viva',
    image: photos.cabin, demo: true,
    note: 'Mié y Sáb · 15:00–18:00', hours: [h([3, 6], '15:00', '18:00')],
    description: 'Aprende a hilar y tejer en telar chilote con una agrupación de artesanas de Palqui. Te llevas tu propia pieza.',
    address: 'Sede social de Palqui', phone: '+56 9 0000 0304', lat: -42.5098, lng: -73.4590,
    contact: { whatsapp: '56900000304', email: 'tejedoras.palqui@example.com' },
    details: { price: '$20.000 por persona (materiales incluidos)', entry: 'Cupos limitados: 8 personas' },
    en: {
      tag: 'Living culture', note: 'Wed & Sat · 15:00–18:00',
      description: 'Learn to spin and weave on a Chilote loom with a group of Palqui craftswomen. Take home your own piece.',
      details: { price: 'CLP 20,000 per person (materials included)', entry: 'Limited to 8 people' },
    },
  },

  // ── Servicios y emergencias ──
  {
    id: 'hospital-achao', category: 'emergencias', title: 'Hospital de Achao', area: 'Achao', tag: 'Salud',
    image: photos.coast, demo: true,
    note: 'Urgencias 24 horas · 131', hours: ALWAYS,
    description: 'Atención de urgencia las 24 horas. Ante una emergencia de salud llama al 131 (SAMU).',
    address: 'W-59 251, Achao', phone: '131', lat: -42.4728, lng: -73.4887,
    contact: { email: 'oirs.hospitalachao@example.com' },
    en: { tag: 'Health', note: '24-hour emergency room · 131', description: '24-hour emergency care. For a medical emergency call 131 (SAMU ambulance).' },
  },
  {
    id: 'carabineros-achao', category: 'emergencias', title: 'Carabineros de Achao', area: 'Achao', tag: 'Seguridad',
    image: photos.hero, demo: true,
    note: 'Atención 24 horas · 133', hours: ALWAYS,
    description: 'Tenencia de Carabineros. Denuncias, constancias y emergencias policiales.',
    address: 'Ramón Freire 20, Achao', phone: '133', lat: -42.4701, lng: -73.4901,
    en: { tag: 'Police', note: 'Open 24 hours · 133', description: 'Carabineros police station. Reports, certificates and police emergencies.' },
  },
  {
    id: 'bomberos-achao', category: 'emergencias', title: 'Bomberos de Achao', area: 'Achao', tag: 'Bomberos',
    image: photos.coast, demo: true,
    note: 'Emergencias 24 horas · 132', hours: ALWAYS,
    description: 'Cuerpo de Bomberos voluntarios. Incendios, rescates y accidentes de tránsito.',
    address: 'Pedro Montt 55, Achao', phone: '132', lat: -42.4717, lng: -73.4921,
    en: { tag: 'Fire department', note: '24-hour emergencies · 132', description: 'Volunteer fire department. Fires, rescues and traffic accidents.' },
  },
  {
    id: 'capitania-puerto', category: 'emergencias', title: 'Alcaldía de Mar de Achao', area: 'Achao', tag: 'Emergencia marítima',
    image: photos.coast, demo: true,
    note: 'Emergencias · 137', hours: ALWAYS,
    description: 'Autoridad marítima local. Emergencias en el mar, zarpes y estado de los puertos.',
    address: 'Costanera s/n', phone: '137', lat: -42.4708, lng: -73.4875,
    en: { tag: 'Maritime emergency', note: 'Emergencies · 137', description: 'Local maritime authority. Emergencies at sea, departure permits and port status.' },
  },
  {
    id: 'posta-villa-quinchao', category: 'emergencias', title: 'Posta de Salud Rural Villa Quinchao', area: 'Quinchao', tag: 'Salud',
    image: photos.church, demo: true,
    note: 'Lun–Vie · 08:30–17:00', hours: [h(MON_FRI, '08:30', '17:00')],
    description: 'Atención primaria, controles y entrega de medicamentos. Fuera de horario, dirígete al Hospital de Achao.',
    address: 'Villa Quinchao', phone: '+56 9 0000 0401', lat: -42.5322, lng: -73.4280,
    en: { tag: 'Health', note: 'Mon–Fri · 08:30–17:00', description: 'Primary care, check-ups and medication pickup. After hours, go to Achao Hospital.' },
  },
  {
    id: 'farmacia-isla', category: 'emergencias', title: 'Farmacia Isla', area: 'Achao', tag: 'Farmacia',
    image: photos.hero, demo: true,
    note: 'Lun–Sáb · 09:00–20:00', hours: [h(MON_SAT, '09:00', '20:00')],
    description: 'Medicamentos, artículos de primeros auxilios y productos de higiene.',
    address: 'Serrano 60, Achao', phone: '+56 9 0000 0402', lat: -42.4711, lng: -73.4898,
    contact: { whatsapp: '56900000402' },
    en: { tag: 'Pharmacy', note: 'Mon–Sat · 09:00–20:00', description: 'Medicines, first-aid supplies and toiletries.' },
  },
  {
    id: 'municipalidad-quinchao', category: 'emergencias', title: 'Municipalidad de Quinchao', area: 'Achao', tag: 'Servicios municipales',
    image: photos.church, demo: true,
    note: 'Lun–Vie · 08:30–14:00', hours: [h(MON_FRI, '08:30', '14:00')],
    description: 'Oficina de partes, informaciones turísticas, permisos y atención a vecinos.',
    address: 'Plaza de Achao', phone: '+56 9 0000 0403', lat: -42.4704, lng: -73.4912,
    contact: { email: 'contacto.municipal@example.com', website: 'https://www.municipalidadquinchao.cl' },
    en: { tag: 'Municipal services', note: 'Mon–Fri · 08:30–14:00', description: 'Front desk, tourist information, permits and resident services.' },
  },

  // ── Reciclaje ──
  {
    id: 'punto-limpio-costanera', category: 'reciclaje', title: 'Punto Limpio Costanera', area: 'Achao', tag: 'Papel · Vidrio · Latas',
    image: photos.coast, demo: true,
    note: 'Disponible 24 horas', hours: ALWAYS,
    description: 'Contenedores de papel, vidrio y latas.', address: 'Costanera de Achao', lat: -42.4715, lng: -73.4908,
    details: { tips: 'Enjuaga y aplasta los envases antes de depositarlos.' },
    en: { tag: 'Paper · Glass · Cans', note: 'Available 24 hours', description: 'Containers for paper, glass and cans.', details: { tips: 'Rinse and flatten containers before dropping them off.' } },
  },
  {
    id: 'estacion-verde-putique', category: 'reciclaje', title: 'Estación Verde Putique', area: 'Putique', tag: 'Plásticos PET · Cartón',
    image: photos.church, demo: true,
    note: 'Lun–Sáb · 09:00–18:00', hours: [h(MON_SAT, '09:00', '18:00')],
    description: 'Recepción de plásticos PET y cartón.', address: 'Sede vecinal Putique', lat: -42.4012, lng: -73.4978,
    en: { tag: 'PET plastic · Cardboard', note: 'Mon–Sat · 09:00–18:00', description: 'Drop-off point for PET plastic and cardboard.' },
  },
  {
    id: 'acopio-municipal', category: 'reciclaje', title: 'Punto de acopio municipal', area: 'Achao', tag: 'Electrónicos · Pilas',
    image: photos.hero, demo: true,
    note: 'Solo días hábiles', hours: [h(MON_FRI, '08:30', '17:00')],
    description: 'Recepción de residuos electrónicos y pilas.', address: 'Av. 21 de Mayo 01', phone: '+56 9 0000 0501', lat: -42.4735, lng: -73.4875,
    details: { tips: 'Las pilas deben ir en una bolsa cerrada.' },
    en: { tag: 'Electronics · Batteries', note: 'Business days only', description: 'Drop-off point for electronic waste and batteries.', details: { tips: 'Put batteries in a sealed bag.' } },
  },
];

// Puntos verdes reales del GeoJSON municipal (ver greenPoints.ts); toman el sector de los lugares de arriba
export const greenPoints: Place[] = greenPointPlaces(samplePlaces);

export const places: Place[] = [...samplePlaces, ...greenPoints];

export const getPlace = (id: string) => places.find((p) => p.id === id);
export const placesByCategory = (key: string) => places.filter((p) => p.category === key);

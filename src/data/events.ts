import { colors } from '@/theme';
import type { EventItem, EventType, IconName } from './types';

// Las etiquetas visibles de cada tipo están en src/i18n/strings.ts (events.types)
export const eventTypes: { key: EventType | 'todas'; label: string; icon: IconName; color: string }[] = [
  { key: 'todas', label: 'Todas', icon: 'calendar-outline', color: colors.primary },
  { key: 'cultural', label: 'Culturales', icon: 'musical-notes-outline', color: colors.sun },
  { key: 'deportiva', label: 'Deportivas', icon: 'bicycle-outline', color: colors.turquoise },
  { key: 'recreativa', label: 'Recreativas', icon: 'happy-outline', color: colors.green },
  { key: 'comunitaria', label: 'Comunitarias', icon: 'people-outline', color: colors.navy },
];

// AGENDA FICTICIA DE DEMOSTRACIÓN. Reemplazar o ampliar con la programación oficial cuando esté disponible.
// Las fiestas de Caguach y el Encuentro Folclórico existen, pero sus fechas aquí son referenciales.
// La pantalla muestra solo las actividades desde hoy en adelante.
export const events: EventItem[] = [
  { id: 'fiesta-costumbrista-achao', title: 'Fiesta costumbrista de Achao', date: '2026-11-07', type: 'cultural', place: 'Plaza de Achao', time: '12:00 a 19:00', description: 'Música, oficios y sabores tradicionales de Quinchao.', en: { title: 'Achao traditional festival', place: 'Achao square', time: '12:00 to 19:00', description: 'Music, crafts and traditional flavors of Quinchao.' } },
  { id: 'corrida-familiar-quinchao', title: 'Corrida familiar por Quinchao', date: '2026-11-14', type: 'deportiva', place: 'Costanera de Achao', time: '09:30', description: 'Recorrido abierto para todas las edades junto al borde costero.', en: { title: 'Quinchao family run', place: 'Achao waterfront', description: 'A run open to all ages along the coastline.' } },
  { id: 'taller-juegos-chilotes', title: 'Tarde de juegos chilotes', date: '2026-11-21', type: 'recreativa', place: 'Gimnasio municipal', time: '15:00 a 18:00', description: 'Juegos tradicionales y actividades para compartir en familia.', en: { title: 'Chilote games afternoon', place: 'Municipal gym', time: '15:00 to 18:00', description: 'Traditional games and family activities.' } },
  { id: 'asamblea-barrial-palqui', title: 'Asamblea barrial de Palqui', date: '2026-11-26', type: 'comunitaria', place: 'Sede social de Palqui', time: '18:30', description: 'Encuentro vecinal para conversar sobre iniciativas del sector.', en: { title: 'Palqui neighborhood meeting', place: 'Palqui community hall', description: 'Neighbors meet to discuss local initiatives.' } },
  { id: 'encuentro-musica-islas', title: 'Encuentro de música de las islas', date: '2026-12-05', type: 'cultural', place: 'Centro cultural de Achao', time: '19:00', description: 'Presentación de agrupaciones locales y repertorio chilote.', en: { title: 'Island music gathering', place: 'Achao cultural center', description: 'Local groups performing Chilote music.' } },
  { id: 'feria-navidena-artesanos', title: 'Feria navideña de artesanos', date: '2026-12-12', type: 'comunitaria', place: 'Plaza de Achao', time: '11:00 a 20:00', description: 'Tejidos, cestería, conservas y regalos hechos en las islas de la comuna.', en: { title: 'Christmas crafts fair', place: 'Achao square', time: '11:00 to 20:00', description: 'Knitwear, basketry, preserves and gifts made on the islands of the municipality.' } },
  { id: 'regata-botes-achao', title: 'Regata de botes a vela', date: '2026-12-19', type: 'deportiva', place: 'Costanera de Achao', time: '10:00', description: 'Botes chilotes de vela compiten frente a la costanera. Premiación en el muelle.', en: { title: 'Sailing boat regatta', place: 'Achao waterfront', description: 'Traditional Chilote sailing boats race off the waterfront. Awards at the pier.' } },
  { id: 'concierto-navidad', title: 'Concierto de Navidad', date: '2026-12-23', type: 'cultural', place: 'Iglesia de Achao', time: '20:00', description: 'Coros de la comuna interpretan villancicos y música sacra chilota.', en: { title: 'Christmas concert', place: 'Achao church', description: 'Local choirs perform carols and Chilote sacred music.' } },
  { id: 'minga-limpieza-playas', title: 'Minga de limpieza de playas', date: '2027-01-09', type: 'comunitaria', place: 'Playa de Achao', time: '10:00 a 13:00', description: 'Jornada voluntaria para limpiar el borde costero. Se entregan guantes y bolsas.', en: { title: 'Beach clean-up minga', place: 'Achao beach', time: '10:00 to 13:00', description: 'Volunteer day to clean the shoreline. Gloves and bags provided.' } },
  { id: 'trail-isla-quinchao', title: 'Trail Isla Quinchao 10K', date: '2027-01-16', type: 'deportiva', place: 'Villa Quinchao', time: '09:00', description: 'Carrera por senderos rurales con vista a los canales. Distancias de 5 y 10 km.', en: { title: 'Quinchao Island 10K trail', place: 'Villa Quinchao', description: 'Trail race on rural paths overlooking the channels. 5 and 10 km distances.' } },
  { id: 'cine-bajo-estrellas', title: 'Cine bajo las estrellas', date: '2027-01-23', type: 'recreativa', place: 'Plaza de Achao', time: '21:30', description: 'Película familiar al aire libre. Trae tu manta y tu silla.', en: { title: 'Movies under the stars', place: 'Achao square', description: 'Outdoor family movie night. Bring a blanket and a chair.' } },
  { id: 'fiesta-caguach-enero', title: 'Fiesta de Jesús Nazareno de Caguach', date: '2027-01-31', type: 'cultural', place: 'Isla Caguach', time: 'Todo el día', description: 'Peregrinación tradicional en lanchas desde distintas islas hasta el santuario de Caguach.', en: { title: 'Jesús Nazareno festival in Caguach', place: 'Caguach island', time: 'All day', description: 'Traditional boat pilgrimage from several islands to the Caguach sanctuary.' } },
  { id: 'encuentro-folclorico-achao', title: 'Encuentro Folclórico de las islas', date: '2027-02-05', type: 'cultural', place: 'Achao', time: '18:00', description: 'Agrupaciones folclóricas del archipiélago, cocina tradicional y artesanía durante tres días.', en: { title: 'Islands Folk Gathering', place: 'Achao', description: 'Folk groups from across the archipelago, traditional food and crafts over three days.' } },
  { id: 'fiesta-costumbrista-palqui', title: 'Fiesta costumbrista de Palqui', date: '2027-02-13', type: 'cultural', place: 'Sector Palqui', time: '12:00 a 20:00', description: 'Curanto al hoyo, juegos criollos y música en vivo.', en: { title: 'Palqui traditional festival', place: 'Palqui', time: '12:00 to 20:00', description: 'Pit-cooked curanto, rural games and live music.' } },
  { id: 'torneo-futbol-rural', title: 'Torneo de fútbol rural', date: '2027-02-20', type: 'deportiva', place: 'Cancha de Putique', time: '10:00', description: 'Equipos de los sectores de la isla compiten por la copa comunal.', en: { title: 'Rural football tournament', place: 'Putique field', description: 'Teams from around the island compete for the municipal cup.' } },
  { id: 'cabildo-abierto', title: 'Cabildo abierto comunal', date: '2027-03-06', type: 'comunitaria', place: 'Gimnasio municipal', time: '18:00', description: 'Conversación abierta con vecinos sobre prioridades para la comuna.', en: { title: 'Open town hall', place: 'Municipal gym', description: 'Open conversation with residents about priorities for the municipality.' } },
];

export const eventType = (type: EventType) => eventTypes.find((item) => item.key === type);

// Fecha de hoy (AAAA-MM-DD) en hora local, para ocultar actividades pasadas
export const todayIso = (): string => {
  const d = new Date();
  const two = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};

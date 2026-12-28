/** Todos los textos y enlaces de la invitación. */
const MAPS = {
  parroquia: 'https://maps.app.goo.gl/FUCSekDFcLPhoXyHA',
  hacienda: 'https://maps.app.goo.gl/Uuwpbq9s1KEuoXf6A',
  autobus: 'https://maps.app.goo.gl/moYzJRtxfxKe84f67',
}

type Bus = { time: string; from: string; to: string }

/**
 * Horario de autobuses. Mientras la lista esté vacía, la web muestra
 * "Horario próximamente". Una línea por autobús, por ejemplo:
 *   { time: '00:00', from: 'Lugar de salida', to: 'Lugar de llegada' },
 */
const buses: Bus[] = []

type Hotel = { name: string; url: string }

/**
 * Hoteles recomendados. Mientras la lista esté vacía, la web muestra
 * "Recomendaciones próximamente". Una línea por hotel, por ejemplo:
 *   { name: 'Nombre del hotel', url: 'https://…' },
 */
const hotels: Hotel[] = []

export const wedding = {
  names: 'Juan y Rocío',
  weekday: 'Sábado',
  date: '12 febrero 2028',
  isoDate: '2028-02-12',
  city: 'Córdoba',
  ceremony: { time: '12:30', place: 'Iglesia de San Juan y Todos Los Santos\n(La Trinidad)' },
  celebration: { time: '14:30', place: 'Hacienda Vallehermoso' },
  form: {
    title: 'Confirma tu asistencia',
    button: 'Ir al formulario',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSd59HtmTBsQ1MYLSm2Dstddf_JhyDoOLuPTxm0VG3l6d8suww/viewform',
  },
  directions: {
    title: 'Direcciones',
    stops: [
      { id: 'trinidad', label: 'Iglesia de San Juan y Todos Los Santos\n(La Trinidad)', map: MAPS.parroquia },
      { id: 'autobus', label: 'Autobús', map: MAPS.autobus },
      { id: 'vallehermoso', label: 'Hacienda Vallehermoso', map: MAPS.hacienda },
    ],
  },
  bus: { title: 'Autobuses', pending: 'Horario próximamente', map: MAPS.autobus, buses },
  hotels: { title: 'Hoteles', pending: 'Recomendaciones próximamente', list: hotels },
}

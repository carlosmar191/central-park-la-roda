// Única fuente de los datos del local. Origen y estado de cada dato: CLAUDE.md, punto 2.
export const negocio = {
  nombre: 'Central Park La Roda',
  calle: 'C. Ramón Menéndez Pidal, 15',
  localidad: '02630 La Roda, Albacete',
  telefono: '604 87 31 70',
  telefonoEnlace: 'tel:+34604873170',
  ruta: 'https://www.google.com/maps/dir/?api=1&destination=39.2028157,-2.1573741',
  ficha: 'https://www.google.com/maps?cid=9500350362131370750&hl=es',
  mapa: 'https://www.google.com/maps?q=39.2028157,-2.1573741&z=17&hl=es&output=embed',
  latitud: 39.2028157,
  longitud: -2.1573741,
  zona: 'Europe/Madrid',
};

export type Tramo = { abre: number; cierra: number };

// Índice 0 = domingo. Horas en punto; 24 es medianoche y se muestra como 00:00.
// El viernes hasta medianoche está pendiente de confirmar.
export const horario: Tramo[] = [
  { abre: 9, cierra: 21 },
  { abre: 9, cierra: 21 },
  { abre: 9, cierra: 21 },
  { abre: 9, cierra: 21 },
  { abre: 9, cierra: 21 },
  { abre: 9, cierra: 24 },
  { abre: 9, cierra: 21 },
];

// Días con horario distinto: 'AAAA-MM-DD' con su tramo, o null si está cerrado.
export const festivos: Record<string, Tramo | null> = {};

export const horarioTexto = [
  { dias: 'Sábado a jueves', horas: '9:00–21:00', indices: [6, 0, 1, 2, 3, 4] },
  { dias: 'Viernes', horas: '9:00–00:00', indices: [5] },
];

// Días en los que el horario habitual puede no valer: la web pide confirmar por teléfono
// en vez de asegurar que está abierto. Si el local da su horario para ese día, va en `festivos`.
// Festivos nacionales, el de Castilla-La Mancha y las vísperas de Navidad. Faltan los locales.
export const diasDudosos = ['01-01', '01-06', '05-01', '05-31', '08-15', '10-12', '11-01', '12-06', '12-08', '12-24', '12-25', '12-31'];
export const viernesSanto = ['2027-03-26', '2028-04-14', '2029-03-30', '2030-04-19'];

// Hora a la que la web pasa de AM a PM.
export const horaPM = 17;

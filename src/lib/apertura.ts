import { diasDudosos, festivos, horario, negocio, type Tramo, viernesSanto } from '../data/negocio';

const dia = 86_400_000;

function enLaRoda(fecha: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: negocio.zona, hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    }).formatToParts(fecha).map((x) => [x.type, x.value]),
  );
  return { clave: `${p.year}-${p.month}-${p.day}`, hora: Number(p.hour) + Number(p.minute) / 60 };
}

/** Suma días de calendario a 'AAAA-MM-DD' sin depender del cambio de hora. */
function masDias(clave: string, n: number) {
  return new Date(Date.parse(`${clave}T12:00:00Z`) + n * dia);
}

function tramo(clave: string): Tramo | null {
  if (clave in festivos) return festivos[clave];
  return horario[masDias(clave, 0).getUTCDay()];
}

/** Día de la semana en La Roda. 0 = domingo. */
export const diaLocal = (fecha = new Date()) => masDias(enLaRoda(fecha).clave, 0).getUTCDay();

/** Festivo o víspera sin horario confirmado por el local. */
const dudoso = (clave: string) =>
  !(clave in festivos) && (diasDudosos.includes(clave.slice(5)) || viernesSanto.includes(clave));

export const horaLocal = (fecha = new Date()) => enLaRoda(fecha).hora;

export function estado(fecha = new Date()): { abierto: boolean; texto: string } {
  const { clave, hora } = enLaRoda(fecha);
  if (dudoso(clave)) return { abierto: false, texto: `Hoy el horario puede cambiar, llama al ${negocio.telefono.replaceAll(' ', '\u00a0')}` };
  const hoy = tramo(clave);
  if (hoy && hora >= hoy.abre && hora < hoy.cierra) {
    return { abierto: true, texto: `Abierto ahora, hasta las ${hoy.cierra === 24 ? '00' : hoy.cierra}:00` };
  }
  if (hoy && hora < hoy.abre) return { abierto: false, texto: `Cerrado, abre hoy a las ${hoy.abre}:00` };
  for (let n = 1; n <= 7; n++) {
    const f = masDias(clave, n);
    const t = tramo(f.toISOString().slice(0, 10));
    if (!t) continue;
    if (dudoso(f.toISOString().slice(0, 10))) return { abierto: false, texto: `Cerrado, llama para confirmar cuándo abre` };
    const cuando = n === 1 ? 'mañana' : `el ${new Intl.DateTimeFormat('es-ES', { weekday: 'long', timeZone: 'UTC' }).format(f)}`;
    return { abierto: false, texto: `Cerrado, abre ${cuando} a las ${t.abre}:00` };
  }
  return { abierto: false, texto: 'Cerrado estos días' };
}

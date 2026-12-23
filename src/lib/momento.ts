export type Momento = 'am' | 'pm';

export const leerMomento = (): Momento =>
  document.documentElement.dataset.momento === 'pm' ? 'pm' : 'am';

/** Cambia AM/PM en toda la web, lo recuerda y avisa con el evento "momento". */
export function ponerMomento(m: Momento) {
  if (m === leerMomento()) return;
  document.documentElement.dataset.momento = m;
  try { localStorage.setItem('momento', m); } catch { /* sin almacenamiento: vale para esta visita */ }
  document.dispatchEvent(new CustomEvent<Momento>('momento', { detail: m }));
}

export type Momento = 'am' | 'pm';

export const leerMomento = (): Momento =>
  document.documentElement.dataset.momento === 'pm' ? 'pm' : 'am';

/** Cambia AM/PM en toda la web, lo recuerda y avisa con el evento "momento". Con `telon`, anima toda la página. */
export function ponerMomento(m: Momento, { telon = false } = {}) {
  if (m === leerMomento()) return;
  const raiz = document.documentElement;
  if (telon && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Durante el telón los colores saltan de golpe en la página nueva: quien funde es la captura.
    raiz.classList.add('cambiando');
    const t = document.startViewTransition(() => aplicar(m));
    t.finished.finally(() => raiz.classList.remove('cambiando'));
    t.ready.catch(() => { /* otro cambio la ha interrumpido: el ambiente ya está puesto */ });
  } else {
    aplicar(m);
  }
}

function aplicar(m: Momento) {
  document.documentElement.dataset.momento = m;
  try { localStorage.setItem('momento', m); } catch { /* sin almacenamiento: vale para esta visita */ }
  document.dispatchEvent(new CustomEvent<Momento>('momento', { detail: m }));
}

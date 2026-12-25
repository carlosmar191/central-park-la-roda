export type Momento = 'am' | 'pm';

export const leerMomento = (): Momento =>
  document.documentElement.dataset.momento === 'pm' ? 'pm' : 'am';

/** Cambia AM/PM en toda la web y avisa con el evento "momento". Con `telon`, anima toda la página.
 *  Con `recordar`, lo guarda en el navegador: solo cuando la persona lo elige con el interruptor. */
export function ponerMomento(m: Momento, { telon = false, recordar = false } = {}) {
  if (m === leerMomento()) return;
  const raiz = document.documentElement;
  if (telon && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Durante el telón los colores saltan de golpe en la página nueva: quien funde es la captura.
    raiz.classList.add('cambiando');
    const t = document.startViewTransition(() => aplicar(m, recordar));
    t.finished.finally(() => raiz.classList.remove('cambiando'));
    t.ready.catch(() => { /* otro cambio la ha interrumpido: el ambiente ya está puesto */ });
  } else {
    aplicar(m, recordar);
  }
}

function aplicar(m: Momento, recordar: boolean) {
  document.documentElement.dataset.momento = m;
  if (recordar) try { localStorage.setItem('momento', m); } catch { /* sin almacenamiento: vale para esta visita */ }
  document.dispatchEvent(new CustomEvent<Momento>('momento', { detail: m }));
}

/** Borra lo único que la web guarda en el navegador. */
export function olvidarMomento() {
  try { localStorage.removeItem('momento'); } catch { /* sin almacenamiento no hay nada que borrar */ }
}

// Datos que la ley pide y que solo puede dar el local. null = pendiente.
// `npm run publicable` no deja publicar mientras falte alguno.
type Legal = {
  titular: string | null;
  nif: string | null;
  domicilio: string | null;
  correo: string | null;
  /** Solo si es una sociedad: datos del Registro Mercantil. '' si es autónomo. */
  registro: string | null;
  /** true cuando el local confirme que los precios de la carta llevan el IVA incluido */
  ivaIncluido: boolean | null;
  /** Suplemento de terraza u otros recargos. '' si no hay ninguno. */
  recargos: string | null;
  /** true cuando el local confirme el horario del viernes */
  viernesConfirmado: boolean;
};

export const legal: Legal = {
  titular: null,
  nif: null,
  domicilio: null,
  correo: null,
  registro: null,
  ivaIncluido: null,
  recargos: null,
  viernesConfirmado: false,
};

export const actualizado = '25 de diciembre de 2026';

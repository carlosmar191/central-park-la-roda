// Nota media vista en la ficha de Google. Es una foto fija: al actualizarla se cambia también la fecha.
// Las opiniones no se copian aquí: son de quien las escribe y Google no permite guardarlas.
// Con `featurable` puesto, la web las pide en vivo y la nota y el total salen de ahí.
type Resenas = {
  nota: number;
  total: number;
  fecha: string;
  /** ID del widget: en featurable.com, Embed > API. null = aún sin conectar. */
  featurable: string | null;
};

export const resenas: Resenas = {
  nota: 5.0,
  total: 21,
  fecha: '23 de diciembre de 2026',
  featurable: null,
};

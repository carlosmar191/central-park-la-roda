import datos from './carta.json';

export type Categoria = 'cafe' | 'tostadas' | 'dulces' | 'picoteo' | 'bebidas' | 'para-casa';

export type Producto = {
  id: string;
  nombre: string;
  descripcion?: string;
  categoria: Categoria;
  momento: ('am' | 'pm')[];
  precio: number;
  /** true hasta que el local confirme el precio */
  precioDePrueba: boolean;
  /** null = sin datos. Nunca se deducen ni se inventan. */
  alergenos: string[] | null;
  /** Sale en grande en la portada */
  destacado?: boolean;
};

export const carta = datos as Producto[];

export const categorias: { id: Categoria; nombre: string }[] = [
  { id: 'cafe', nombre: 'Café' },
  { id: 'tostadas', nombre: 'Tostadas' },
  { id: 'dulces', nombre: 'Bollería y dulces' },
  { id: 'picoteo', nombre: 'Picoteo' },
  { id: 'bebidas', nombre: 'Bebidas' },
  { id: 'para-casa', nombre: 'Para casa' },
];

export const hayPreciosDePrueba = carta.some((p) => p.precioDePrueba);

export function producto(id: string): Producto {
  const p = carta.find((x) => x.id === id);
  if (!p) throw new Error(`No existe el producto "${id}" en carta.json`);
  return p;
}

const formato = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
export const euros = (n: number) => formato.format(n);

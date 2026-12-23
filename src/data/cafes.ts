// Qué café encaja con cada gusto, y de qué se llena la taza (partes sobre 100, de abajo arriba).
export type Mezcla = { producto: string; texto: string; cafe: number; leche: number; espuma: number };

export const mezclas: Record<string, Mezcla> = {
  'suave-leche': { producto: 'latte', texto: 'Mucha leche, y el café de fondo.', cafe: 24, leche: 56, espuma: 10 },
  'intenso-leche': { producto: 'cortado', texto: 'La leche justa para redondearlo.', cafe: 30, leche: 20, espuma: 4 },
  'suave-solo': { producto: 'cold-brew', texto: 'Hecho en frío, largo y sin prisa.', cafe: 86, leche: 0, espuma: 0 },
  'intenso-solo': { producto: 'espresso', texto: 'Corto y directo.', cafe: 28, leche: 0, espuma: 5 },
};

// Qué se sirve en la mesa de la portada según la hora elegida.
export type Momento = { desde: number; titulo: string; texto: string; productos: [string, string, string] };

export const momentos: Momento[] = [
  { desde: 9, titulo: 'El desayuno', texto: 'Café recién hecho y una tostada que se come con cubiertos.', productos: ['latte', 'top-nox', 'cruasan-pistacho'] },
  { desde: 12, titulo: 'La media mañana', texto: 'Para cuando el primer café ya queda lejos.', productos: ['cappuccino', 'aguacate-huevo', 'cruasan'] },
  { desde: 14, titulo: 'La sobremesa', texto: 'Café corto, algo de chocolate y sin prisa.', productos: ['espresso', 'brownie', 'muffin'] },
  { desde: 17, titulo: 'La tarde', texto: 'Se enciende el rótulo y la barra cambia de tercio.', productos: ['cana', 'empanadillas', 'vino'] },
];

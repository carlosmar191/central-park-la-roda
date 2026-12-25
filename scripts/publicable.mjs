// Comprueba que no se publica nada pendiente o de prueba. Falla si falta algo.
import { readFile } from 'node:fs/promises';
import { legal } from '../src/data/legal.ts';

const carta = JSON.parse(await readFile(new URL('../src/data/carta.json', import.meta.url), 'utf8'));
const falta = [];
for (const [campo, nombre] of Object.entries({
  titular: 'nombre del titular', nif: 'NIF', domicilio: 'domicilio del titular', correo: 'correo de contacto',
  registro: "registro mercantil ('' si es autónomo)", ivaIncluido: 'confirmar si los precios llevan IVA', recargos: "recargos, como terraza ('' si no hay)",
})) if (legal[campo] === null) falta.push(nombre);
if (legal.ivaIncluido === false) falta.push('precios finales, con el IVA incluido');
if (!legal.viernesConfirmado) falta.push('horario del viernes');
const precios = carta.filter((p) => p.precioDePrueba).length;
if (precios) falta.push(`${precios} productos con precio de prueba`);
const alergenos = carta.filter((p) => p.alergenos === null).length;
if (alergenos) falta.push(`${alergenos} productos sin alérgenos`);

if (falta.length) {
  console.error(`Todavía no se puede publicar. Falta:\n- ${falta.join('\n- ')}`);
  process.exit(1);
}
console.log('Todo listo para publicar.');

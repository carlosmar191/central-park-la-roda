// Convierte dist/ en vista-previa/: páginas sueltas que se abren con doble clic, sin servidor.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { rolldown } from 'rolldown';

const origen = path.resolve('dist');
const destino = path.resolve(process.argv[2] ?? 'vista-previa');
await rm(destino, { recursive: true, force: true });
await mkdir(destino, { recursive: true });

for (const pagina of (await readdir(origen)).filter((f) => f.endsWith('.html'))) {
  let html = await readFile(path.join(origen, pagina), 'utf8');

  // Los módulos externos no cargan desde file://, así que se juntan y se incrustan.
  const modulos = [...html.matchAll(/<script type="module" src="([^"]+)"><\/script>/g)];
  if (modulos.length) {
    const entrada = '\0entrada';
    const paquete = await rolldown({
      input: entrada,
      plugins: [{
        name: 'entrada',
        resolveId: (id) => (id === entrada ? id : null),
        load: (id) => (id === entrada ? modulos.map((m) => `import ${JSON.stringify(path.join(origen, m[1]))};`).join('\n') : null),
      }],
    });
    const { output } = await paquete.generate({ format: 'iife', minify: true });
    for (const m of modulos) html = html.replace(m[0], '');
    const codigo = output[0].code.replaceAll('</script', '<\\/script');
    html = html.replace('</body>', () => `<script>${codigo}</script></body>`);
  }

  const fuentes = new Set([...html.matchAll(/\/_astro\/[\w.-]+\.woff2/g)].map((m) => m[0]));
  for (const f of fuentes) {
    html = html.replaceAll(f, `data:font/woff2;base64,${(await readFile(path.join(origen, f))).toString('base64')}`);
  }
  html = html.replace(/href="\/([\w/-]+\.(?:html|txt))/g, 'href="$1').replaceAll('href="/"', 'href="index.html"');
  if (html.includes('/_astro/')) throw new Error(`${pagina} todavía depende de archivos externos`);
  await writeFile(path.join(destino, pagina), html);
}
await cp(path.join(origen, 'licencias'), path.join(destino, 'licencias'), { recursive: true });
console.log(`Vista previa lista en ${destino}`);

# Central Park La Roda · web de la cafetería

Contexto completo para construir la web. Léelo antes de tocar nada.

**Cómo leer los datos:** ✅ comprobado, con su fuente · 👁 deducido de fotos, falta confirmarlo · 🧪 de prueba, inventado para maquetar.
Un dato 👁 o 🧪 no se publica como real hasta que Carlos lo confirme. Al confirmarlo, actualiza este archivo.

## 1. Qué hacemos

Una web muy interactiva, moderna e inmersiva para una cafetería de estilo neoyorquino en La Roda (Albacete). Debe sentirse como entrar en el local y, a la vez, resolver en segundos lo que busca un cliente: **qué hay, cuánto cuesta, si está abierto y cómo llegar**.

- Público: vecinos de La Roda y gente de paso, casi siempre desde el móvil.
- Acciones principales: ver la carta, llamar, abrir la ruta en Google Maps.
- Idioma: español de España, de tú.
- Fuera de alcance por ahora: pedidos, pagos y reservas online.

## 2. El negocio

Fuente de los datos ✅: [ficha de Google Maps](https://www.google.com/maps/search/?api=1&query=Central%20Park%20La%20Roda), consultada el 23/12/2026 sin iniciar sesión.

| Dato | Valor | Estado |
|---|---|---|
| Nombre | Central Park La Roda | ✅ |
| Tipo | Cafetería | ✅ |
| Dirección | C. Ramón Menéndez Pidal, 15, 02630 La Roda, Albacete | ✅ |
| Coordenadas | 39.2028157, -2.1573741 | ✅ |
| Teléfono | 604 87 31 70 (`tel:+34604873170`) | ✅ |
| Horario de sábado a jueves | 9:00–21:00 | ✅ |
| Horario del viernes | 9:00–00:00. Se vio en la semana de Navidad, con aviso de posible cambio | Confirmar |
| Valoración | 5,0 con 21 reseñas. Cambia: no la fijes en el diseño sin fecha | ✅ |
| Accesibilidad | Acceso y aseo adaptados para silla de ruedas | ✅ |
| Gasto por persona | 1–10 € en la mayoría de reseñas visibles, 10–20 € en una | ✅ |
| Terraza, música ambiente, venta de café en bolsa | Lo cuenta una reseña | Confirmar |
| Café | Café de especialidad (reseñas). Tostador D·Origen (bolsa y sobres en fotos) | 👁 |
| Web propia | La ficha no tiene ninguna | ✅ |
| Instagram, WhatsApp, correo | No encontrados | Pedir |

Lo que más repiten los clientes: el café, las tostadas, el ambiente y el trato. El local es pequeño.

## 3. Identidad visual

Sale de las fotos de la ficha, no de un "Nueva York" genérico.

### Lo que hay en el local
- **Fachada:** verde oliva apagado, zócalo de azulejo verde vertical con junta rojiza y carpintería negra. La imagen principal de la ficha parece un render y la fachada real puede diferir.
- **Rótulo:** caja de luz vertical color hueso con CENTRAL PARK en rojo oscuro, letra a letra hacia abajo. Es el elemento más reconocible.
- **Vinilos rojos:** "CAFÉ / CERVEZA / COMIDA / GENTE", una taza con "AM" y una copa de cerveza con "PM".
- **Interior:** suelo de terrazo, mesas de madera, sillas de cuero verde acanalado, lámparas de globo, azulejo blanco, barra verde y plantas colgantes.
- **Pared de carteles** de viaje vintage de Nueva York y Manhattan en marcos negros.
- **Vajilla:** platos crema con borde oscuro y tazas blancas con un pequeño logo negro. Camiseta del equipo con un dibujo a la espalda.

### Idea central: de AM a PM
El local ya cuenta su propia historia: **café por la mañana, cerveza por la tarde**. La web entera gira sobre ese cambio.
- **AM:** fondo hueso, luz de mañana, café, tostadas y bollería primero.
- **PM:** fondo verde noche, rótulo encendido, cerveza, picoteo y copas primero.
- Arranca según la hora de `Europe/Madrid` (PM desde las 17:00 🧪) y se cambia con un interruptor visible, taza ↔ copa. Se recuerda la elección.

### Color
Muestreados de la foto de fachada y ajustados para pantalla.

| Token | Hex | Uso |
|---|---|---|
| `--hueso` | `#F4EAE2` | Fondo AM, texto en PM |
| `--tinta` | `#1C1D16` | Texto en AM |
| `--verde-park` | `#4E533D` | Color de marca, superficies |
| `--verde-azulejo` | `#29281B` | Superficies en PM |
| `--verde-noche` | `#171812` | Fondo PM |
| `--rojo-rotulo` | `#952821` | Acento sobre hueso, botón principal |
| `--rojo-neon` | `#FF6A55` | Acento sobre fondos PM |
| `--ambar` | `#F2B66D` | Luz cálida y detalles, solo en PM |

Contrastes calculados (AA exige 4,5): tinta/hueso 14,3 · rojo-rotulo/hueso 6,8 · verde-park/hueso 6,7 · hueso/verde-noche 15,1 · rojo-neon/verde-noche 6,3. No uses `--rojo-rotulo` para texto sobre fondos PM.

### Tipografía
- **Titulares:** sans condensada, negrita y en mayúsculas, como los vinilos. Propuesta: *Barlow Condensed* 700.
- **Texto y carta:** *Barlow* 400/500/600. Precios con cifras tabulares.
- Autoalojadas en `woff2`, con caracteres españoles. Si aparece la tipografía real del logo, manda esa.

### Evitar
Skyline genérico, bandera de EE. UU., taxi amarillo como recurso fácil, serie *Friends* (marca ajena y otro local), degradados morados, tarjetas de cristal, emojis como iconos y textos de plantilla ("Bienvenidos a una experiencia única").

## 4. Estructura

Una portada larga y una página de carta.

| Sección | Contenido | Interacción |
|---|---|---|
| 1. Fachada | Rótulo vertical, "Café, cerveza, comida, gente", estado abierto/cerrado, botones Carta y Cómo llegar | El rótulo se enciende y al bajar se entra por la puerta |
| 2. AM / PM | Qué apetece a cada hora | El interruptor cambia luz, colores y productos |
| 3. Favoritos | 5 productos en grande (`destacado` en `carta.json`) | Arrastrar o deslizar, con botones y teclado |
| 4. La pared | Láminas ilustradas propias en marcos negros; se cambian por fotos del local cuando haya | Pulsar un cuadro lo descuelga y amplía |
| 5. El café | Origen, tostador y bolsas para casa | Selector sencillo: suave/intenso, con leche/solo |
| 6. Reseñas | Nota media de Google, enlace a la ficha y opiniones en vivo cuando se conecte Featurable | Deslizar, con botones y teclado |
| 7. Visítanos | Horario, mapa, teléfono, accesibilidad | Ruta en Maps; el mapa carga al pulsarlo |
| `/aviso-legal`, `/privacidad`, `/cookies` | Textos legales, enlazados desde el pie | Botón que borra la preferencia guardada |
| `/carta` | Carta completa con precios y alérgenos | Categorías fijas, buscador y filtro mañana/tarde. Los de dieta y alérgeno, cuando haya datos |

En móvil, barra inferior fija con **Carta · Llamar · Cómo llegar**.

`/carta` es la página que abrirá el QR de las mesas: carga inmediata, sin animación de entrada y legible sin JavaScript.

### Cómo funcionan las transiciones
A Carlos le pareció tosca la primera versión, sobre todo al deslizar. Ahora:
- **Entrada:** la fachada se queda fija y tapa a la sección de la mesa. Al bajar, la cámara avanza hacia la puerta y la mesa se ve por el hueco, creciendo a la vez. Sin fundidos a color plano ni tramos vacíos.
- **AM/PM:** View Transitions con una máscara difuminada; la noche baja y el día sube. Sin soporte, los colores se funden.

### Reglas de interacción
- La interacción nunca se interpone: carta, horario y teléfono están a un toque desde el primer segundo. Sin pantalla de carga ni sonido automático.
- El scroll es el del navegador. Nada de secuestrarlo.
- Una animación protagonista por sección; el resto son respuestas de 150–250 ms.
- Con `prefers-reduced-motion`, fundidos cortos o nada, y todo el contenido visible.
- Todo lo que funciona con el ratón funciona con el dedo y con el teclado.

## 5. Carta

**No hay carta ni precios públicos localizados.** Google solo muestra parte de las fotos y reseñas sin iniciar sesión. Lo único con nombre comprobado es la tostada **Top Nox**, con salmón y queso (reseña).

**Todos los precios son 🧪.** Mientras quede uno, la web muestra "Carta de ejemplo" y no se indexa.

| Categoría | Momento | Producto | Precio 🧪 | Producto existe |
|---|---|---|---|---|
| Café | AM | Espresso | 1,60 € | 👁 |
| Café | AM | Cortado | 1,80 € | 🧪 |
| Café | AM | Flat white | 2,60 € | 🧪 |
| Café | AM | Cappuccino con cacao | 2,60 € | 👁 |
| Café | AM | Latte | 2,50 € | 👁 |
| Café | AM | Cold brew | 3,20 € | 🧪 |
| Tostadas | AM | Top Nox: salmón, crema de queso, rúcula y sésamo | 7,50 € | ✅ nombre, salmón y queso · 👁 resto |
| Tostadas | AM | Aguacate, huevo frito y beicon | 7,00 € | 👁 |
| Tostadas | AM | Tomate y aceite de oliva | 2,80 € | 🧪 |
| Bollería y dulces | AM | Cruasán | 1,90 € | ✅ reseña |
| Bollería y dulces | AM | Cruasán con crema de pistacho | 3,50 € | 👁 |
| Bollería y dulces | AM y PM | Muffin de chocolate | 2,80 € | 👁 |
| Bollería y dulces | AM y PM | Brownie con chocolate y frutos secos | 3,90 € | 👁 |
| Picoteo | PM | Empanadillas | 4,50 € | 👁 |
| Picoteo | PM | Ensaladilla | 5,00 € | 🧪 |
| Picoteo | PM | Sándwich de la casa | 5,90 € | 🧪 |
| Bebidas | PM | Caña | 1,80 € | 🧪 |
| Bebidas | PM | Cerveza en botella | 2,80 € | 👁 |
| Bebidas | PM | Copa de vino | 2,80 € | 🧪 |
| Bebidas | AM y PM | Refresco | 2,20 € | 🧪 |
| Para casa | AM y PM | Bolsa de café en grano | 12,00 € | ✅ reseña |

**Alérgenos:** nunca los deduzcas ni los inventes, tampoco como prueba. Es información de seguridad y la tiene que dar el local. Hasta entonces, `alergenos: null` y el texto "Consulta los alérgenos en barra". Los filtros por dieta y alérgeno se activan cuando existan los datos.

## 6. Tecnología

**Decisión de Carlos (23/12/2026): web a medida y sin pagar nada.** Se hace con Astro, con el código en este repositorio. WordPress queda descartado.

**Coste cero en todo:** alojamiento, dirección web, tipografías, librerías, imágenes, mapas y formularios. Se publica con la dirección gratuita del alojamiento (`*.pages.dev`), sin comprar dominio. No propongas servicios de pago ni pruebas que pidan tarjeta.

| | A medida (elegida) | WordPress.com |
|---|---|---|
| Interacción AM/PM, rótulo, pared | Control total | Exige igualmente programar un tema |
| Velocidad en móvil | Páginas estáticas con poco JavaScript | Depende del tema y los plugins |
| Cambiar precios | Editar un archivo o pedírselo a Claude | Panel visual, su gran ventaja |
| Coste sin dominio | 0 € en un alojamiento estático gratuito | Desde 48 €/año (Personal), dominio del primer año incluido |

El conector de WordPress funciona, pero la cuenta no tiene ningún sitio (23/12/2026). La tabla queda como registro de por qué se descartó.

- **Astro + TypeScript**, salida estática.
- **CSS propio** con variables. Los dos modos se cambian con `data-momento="am|pm"` en `<html>`.
- **GSAP + ScrollTrigger** solo en las secciones que lo necesiten. Lo sencillo, en CSS.
- **Sin React** ni librerías de componentes mientras no hagan falta. Sin 3D pesado.
- **Publicación:** Cloudflare Pages, plan gratuito. El plan gratuito de Vercel no sirve para la web final: sus [condiciones](https://vercel.com/terms) lo limitan a uso personal o no comercial.

```
src/
  data/negocio.ts     datos del punto 2, única fuente
  data/carta.json     carta del punto 5
  data/momentos.ts    qué hay en la mesa a cada hora
  data/cafes.ts       selector de café
  data/legal.ts       titular, IVA y recargos (null = pendiente)
  data/resenas.ts     nota de Google y fecha en que se vio
  components/         una sección por archivo
  layouts/  pages/    index.astro, carta.astro, legales
  styles/tokens.css   colores, tipografía, espacios
  assets/fotos/       solo imágenes con permiso
```

```ts
type Producto = {
  id: string; nombre: string; descripcion?: string;
  categoria: 'cafe' | 'tostadas' | 'dulces' | 'picoteo' | 'bebidas' | 'para-casa';
  momento: ('am' | 'pm')[];
  precio: number;              // euros
  precioDePrueba: boolean;     // true hasta que lo confirme el local
  alergenos: string[] | null;  // null = sin datos, nunca [] por defecto
  destacado?: boolean; foto?: string;
};
```

### Trabajar con el proyecto
- `npm install` y después `npm run dev` para verla en local. `npm run check` revisa los tipos.
- `npm run vista-previa` genera `vista-previa/`, páginas sueltas que se abren con doble clic, sin servidor.
- Carpeta de Carlos: `C:\Users\carlo\OneDrive\Desktop\CENTRAL PARK`. Cada avance se deja ahí y también en GitHub. Está en OneDrive: no guardes en ella `node_modules/` ni `dist/`.

Los componentes leen de `src/data/`. Ningún precio, horario o teléfono se escribe a mano en una página.

## 7. Fotos

Las fotos de Google Maps son del local o de sus clientes: **sirven de referencia, no se copian a la web ni al repositorio**, que es público. Para publicar hacen falta fotos propias o cedidas por el local.

Mientras tanto: ilustración propia, composiciones con color y tipografía o huecos marcados "Foto pendiente". No generes con IA imágenes que parezcan fotos reales de sus platos o del local.

Fotos que conviene pedir: fachada de día y de noche, barra, pared de carteles, terraza, latte en primer plano, Top Nox, tostada de aguacate y huevo, cruasán, brownie y cerveza con picoteo.

## 8. Calidad mínima

- Diseño desde 360 px hacia arriba. Revisar a 360, 768 y 1440 px, en AM y en PM.
- Lighthouse móvil: 90 o más en rendimiento y 95 o más en accesibilidad, buenas prácticas y SEO.
- LCP menor de 2,5 s, CLS menor de 0,1 y portada por debajo de 150 KB de JavaScript comprimido.
- WCAG 2.2 AA: foco visible, zonas táctiles de 44 px, textos alternativos y encabezados en orden.
- SEO local: título con "cafetería en La Roda", JSON-LD `CafeOrCoffeeShop` con datos ✅ y Open Graph.
- "Abierto ahora" se calcula en `Europe/Madrid`, con el cierre de medianoche del viernes y una lista de festivos editable.
- `npm run publicable` es la única forma de compilar para publicar: falla mientras falten datos del titular, IVA, recargos, horario del viernes, precios reales o alérgenos.

### Reglas legales (los 20 puntos que pidió Carlos el 25/12/2026)
- **Reseñas:** Carlos eligió Featurable, plan gratuito (25/12/2026). Se activa poniendo el ID del widget en `featurable` de `src/data/resenas.ts`; con él, las opiniones se cargan en vivo y los textos legales se adaptan solos. Mientras sea `null` o si falla, salen la nota con su fecha y el enlace a Google.
  - Las reseñas de ejemplo de Featurable no se muestran nunca. El plan gratuito exige "Powered by Featurable" y el widget no debe filtrar por nota.
  - Antes de publicar: sus [condiciones](https://featurable.com/terms) (5.1) hablan de uso "personal, no comercial" aunque se venden para negocios. Pedirles confirmación por escrito.
  - Los textos no se copian al repositorio: Google no permite guardarlos y son de quien los escribe.
  - Nunca se inventan, se filtran ni se piden a cambio de algo. Sin `aggregateRating` en el JSON-LD.
- **Datos:** la web no recoge ninguno. Si algún día hay formulario, boletín, reservas o estadísticas, hay que revisar antes privacidad, cookies, casillas sin premarcar y baja en los correos.
- **Cookies:** ninguna propia. Solo `localStorage.momento`, y solo si se pulsa el interruptor, la taza o la copa. Google Maps carga al pulsarlo. Al publicar, comprobar que Cloudflare no añade cookies ni analítica.
- **Venta online:** no hay, por eso no hay política de devoluciones propia ni cargos ocultos. Si la hay, cambia todo este apartado.
- **Textos:** nada que no esté ✅, como "café de especialidad" o "el mejor".
- **Licencias:** Barlow lleva su licencia OFL en `public/licencias/`. Todo recurso nuevo se acredita en el aviso legal.
- **Festivos:** en `diasDudosos` la web pide llamar en vez de afirmar que está abierto.
- **Accesibilidad:** foco de dos tonos, enlace "Saltar al contenido" y axe-core sin fallos en todas las páginas, en AM y PM.
- Los textos legales no los ha revisado un abogado.

## 9. Forma de trabajar

Hecho: pasos 1 a 4, con carta de ejemplo e ilustraciones propias (23/12/2026), y reseñas y textos legales (25/12/2026). Falta el resto del paso 5.

1. Base del proyecto, tokens y datos.
2. Fachada y cambio AM/PM: aquí se decide el tono. Enseñar a Carlos antes de seguir.
3. `/carta` completa.
4. Resto de secciones.
5. Datos y fotos reales, revisión de calidad, textos legales y publicación.

- Al enseñar un avance, dar enlace o capturas de móvil y escritorio.
- Textos cortos y con carácter, como los vinilos. Nada de inventar historia, premios, reseñas ni nombres del equipo.
- El repositorio es público: sin claves, datos personales ni nombres de clientes.
- Publicar la web en abierto o escribir al local requiere el sí de Carlos. No se contrata nada de pago.

## 10. Pendiente de confirmar

- [ ] Carta real con precios y alérgenos
- [ ] Logo original y tipografía
- [ ] Fotos con permiso de uso
- [ ] Horario del viernes y de festivos
- [ ] Instagram, WhatsApp y correo
- [ ] Terraza, tostador y venta de café en bolsa
- [ ] Quién actualizará la carta y con qué frecuencia
- [ ] Titular del negocio: nombre, NIF, domicilio y correo, y registro si es sociedad
- [ ] Si los precios llevan IVA y si hay recargo de terraza
- [ ] Festivos locales de La Roda

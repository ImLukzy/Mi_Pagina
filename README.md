# Mi página

Página personal de ZERO: la caja de edición limitada de un jugador. Tarjeta 3D que sale de su caja, setup interactivo, ficha de Valorant con emblema 3D, mira copiable, logros como sellos, misiones, fotos, cosas en venta y redes.

## Uso

```bash
npm ci
npm run dev        # http://localhost:4321
npm run verify     # typecheck + lint + tests + build
```

## Cambiar el contenido

Todo está en [`src/perfil.config.ts`](src/perfil.config.ts). Los datos actuales son **de ejemplo** (`ejemplo: true`): mientras sea así la página lleva `noindex` y un aviso al pie. El esquema de [`src/lib/perfil.ts`](src/lib/perfil.ts) valida cada campo al compilar.

## Stack

Astro 7 estático · React 19 · TypeScript estricto · Tailwind 4 · Three.js · Zod · Vitest · Biome.

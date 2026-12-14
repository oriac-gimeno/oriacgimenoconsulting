# Oriac Gimeno Consulting

Web estática en Astro, cuatro idiomas, para Cloudflare Pages.

- Inglés en la raíz: `/`
- Español: `/es/`
- Francés: `/fr/`
- Catalán: `/ca/`

Mismo patrón de URLs que oriacgimeno.com.

## Dónde se edita el contenido

Todo el texto de las 36 páginas está en **un solo archivo**: `src/data/content.js`.
No hay que tocar HTML para cambiar textos.

- `ui` → etiquetas de menú, botones y pie, por idioma.
- `pages` → contenido de cada página, por idioma.
- `DRAFT` → páginas aún incompletas. Salen con `noindex` y fuera del sitemap.
  Cuando termines una, quítala de ese array y Google ya podrá indexarla.

Los avisos naranjas de la web marcan lo que falta por rellenar. Desaparecen al borrar
el bloque `{ kind: 'todo', ... }` correspondiente.

## Pendiente de completar

1. **Testimonios**: las frases exactas de los tres clientes (en `pages.cases` y en la home).
2. **NIF y domicilio** en `privacy`. Obligatorio por LSSI antes de publicar.
3. **ID de Formspree** en `src/pages/[...path].astro` (constante `FORMSPREE`), o borrar el formulario.
4. **Blog**: única página aún en `DRAFT`, con noindex y fuera del sitemap. Decide si traes
   los artículos o enlazas a los de Framer.

Lo demás (Home, About, Services, Experience, Cases, Credentials, Contact, Privacy) ya lleva
tu contenido real en los cuatro idiomas.

Nota: los textos se han reescrito a partir de los datos de tu web de Framer, no copiados
palabra por palabra. Si prefieres tu redacción exacta, pégala encima en `src/data/content.js`.

## Desplegar

### Opción A, sin build (lo más rápido)
La carpeta `dist/` ya está construida. En Cloudflare: Workers & Pages → Create → Pages →
Upload assets, y arrastra el contenido de `dist/`.

### Opción B, con Git (recomendada a medio plazo)
Sube el repo a GitHub y conéctalo en Cloudflare Pages con:

- Build command: `npm run build`
- Output directory: `dist`

Cada push despliega solo.

### Dominio
En el proyecto de Pages → Custom domains → `oriacgimenoconsulting.com` y
`www.oriacgimenoconsulting.com`. El DNS ya está en tu cuenta, lo configura solo.

## Local

```
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Añadir un idioma

En `src/data/content.js`: añade el código a `LANGS`, su nombre a `LANG_NAMES`,
y la traducción en `ui` y en cada página. Las rutas y los hreflang se generan solos.

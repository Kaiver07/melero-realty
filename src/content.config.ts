import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { existsSync } from 'node:fs';
import { SERVICES, TEAM } from './config/site';

/* Los artículos sólo pueden relacionarse con servicios que existen en
   SERVICES, escritos igual que allí. Si alguien renombra un servicio en
   site.ts, el build falla aquí en vez de dejar un enlace a nada. */
const SERVICIOS = SERVICES.map((s) => s.title) as [string, ...string[]];

/* Quién firma. Sólo personas de TEAM, escritas igual que allí: la firma
   enlaza al equipo de sobre-nosotros y tiene que llevar a alguien que está. */
const AUTORES = TEAM.map((m) => m.name) as [string, ...string[]];

/* « | Melero Realty» son 16 caracteres. Con 44 de título, la pestaña y el
   resultado de Google se quedan en 60 y no se cortan. */
const MAX_TITULO_SEO = 44;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      // Sólo si el título visible es demasiado largo para la pestaña.
      seoTitle: z.string().optional(),
      description: z.string().min(70).max(160),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Ruta dentro de public/. Se comprueba que el archivo exista: una
      // imagen rota en un artículo no la ve nadie hasta que ya está publicada.
      image: z.object({
        src: z
          .string()
          .startsWith('/')
          .refine((src) => existsSync(`public${src}`), {
            message: 'La imagen no existe en public/',
          }),
        alt: z.string().min(10),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
      }),
      servicios: z.array(z.enum(SERVICIOS)).default([]),
      // Los artículos los firman personas, no la marca. Las notas de prensa
      // no llevan firma: arriba sale el medio de donde viene la noticia.
      autores: z.array(z.enum(AUTORES)).default([]),
      // «nota-prensa»: comenta una noticia de un periódico. Lleva la
      // etiqueta «Nota de prensa» y su fuente enlazada. La noticia no se
      // copia: se resume con palabras propias y se enlaza.
      tipo: z.enum(['articulo', 'nota-prensa']).default('articulo'),
      fuente: z
        .object({
          medio: z.string(),
          titulo: z.string(),
          url: z.string().url(),
          firma: z.string().optional(),
          fecha: z.coerce.date(),
        })
        .optional(),
      // Para fotos de terceros (Unsplash): quién la hizo y dónde está. No se
      // enseña en la web (26/11/2026): sólo queda apuntado.
      // Las fotos de los periódicos no se usan: tienen derechos de agencia.
      credito: z.object({ autor: z.string(), url: z.string().url() }).optional(),
    })
    .refine((d) => d.tipo === 'nota-prensa' || d.autores.length > 0, {
      message: 'Un artículo necesita al menos un autor de TEAM',
      path: ['autores'],
    })
    .refine((d) => d.tipo !== 'nota-prensa' || d.fuente !== undefined, {
      message: 'Una nota de prensa necesita su fuente (medio, título, url y fecha)',
      path: ['fuente'],
    })
    .refine((d) => (d.seoTitle ?? d.title).length <= MAX_TITULO_SEO, {
      message: `El título pasa de ${MAX_TITULO_SEO} caracteres y se cortará en Google: añade un seoTitle más corto`,
      path: ['seoTitle'],
    }),
});

export const collections = { blog };

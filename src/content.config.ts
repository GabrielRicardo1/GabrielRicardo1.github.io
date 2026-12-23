import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIAS } from './data/categorias';
import { paridade } from './i18n/paridade';

const chaveCategoria = z.enum(Object.keys(CATEGORIAS) as [string, ...string[]]);

// texto com uma versão para quem decide e, opcionalmente, o detalhe técnico
const bloco = z.object({
  texto: z.string(),
  tecnico: z.string().optional(),
});

const imagem = z.object({
  src: z.string(), // chave em src/data/imagens.json, ex.: lastro/visao
  titulo: z.string(),
  legenda: z.string(),
  simulado: z.boolean().default(false),
});

const metrica = z.object({
  valor: z.string(),
  rotulo: z.string(),
  nota: z.string().optional(),
});

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    resumo: z.string(),
    categorias: z.array(chaveCategoria).min(1),
    // estrategico: página completa; secundario: página curta; arquivo: só na lista
    nivel: z.enum(['estrategico', 'secundario', 'arquivo']),
    ordem: z.number(),
    ano: z.number(),
    contexto_tipo: z.string(), // ex.: Projeto pessoal, Faculdade, Ensino
    status: z.enum(['no-ar', 'codigo', 'estudo']),
    repos: z.array(z.string()).min(1),
    demo: z.url().optional(),
    docs: z.url().optional(),
    capa: z.string().optional(),
    stack: z.array(z.object({ nome: z.string(), uso: z.string() })),
    // posição no mapa tecnologia / dados / mercado (soma 1)
    mapa: z.object({ t: z.number(), d: z.number(), m: z.number() }).optional(),
    cartao: z.object({ problema: z.string(), objetivo: z.string(), valor: z.string() }).optional(),
    destaques: z.array(metrica).default([]),
    executivo: z.object({ problema: z.string(), solucao: z.string(), valor: z.string() }).optional(),
    contexto: bloco.optional(),
    problema: bloco.optional(),
    objetivo: bloco.optional(),
    solucao: bloco.extend({ passos: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]) }).optional(),
    visual: z
      .object({
        texto: z.string().optional(),
        demo_embutida: z.boolean().default(false),
        graficos: z.array(z.string()).default([]),
        galeria: z.array(imagem).default([]),
      })
      .optional(),
    engenharia: bloco
      .extend({
        fluxo: z.array(z.object({ etapa: z.string(), itens: z.array(z.string()) })).default([]),
        decisoes: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
        codigo: z.object({ linguagem: z.string(), titulo: z.string(), conteudo: z.string() }).optional(),
      })
      .optional(),
    resultados: bloco
      .extend({
        metricas: z.array(metrica).default([]),
        graficos: z.array(z.string()).default([]),
      })
      .optional(),
    aprendizados: z
      .object({
        texto: z.string(),
        desafios: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
        proximos: z.array(z.string()).default([]),
      })
      .optional(),
    avisos: z.array(z.string()).default([]),
    // versão em inglês: os mesmos campos de texto, na mesma ordem. A forma é conferida
    // abaixo, e um texto sem tradução derruba o build com o caminho do campo.
    en: z.record(z.string(), z.unknown()),
  }).superRefine(({ en, ...pt }, ctx) => {
    for (const erro of paridade(pt, en)) ctx.addIssue({ code: 'custom', message: erro });
  }),
});

export const collections = { projetos };

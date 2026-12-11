import { defineArrayMember, defineField, defineType } from 'sanity';

const CATEGORIES = [
  { title: 'Educação Infantil', value: 'educacao-infantil' },
  { title: 'Alfabetização', value: 'alfabetizacao' },
  { title: 'Artes e ludicidade', value: 'artes-ludicidade' },
  { title: 'Ciências', value: 'ciencias' },
];

const AGE_RANGES = [
  { title: '3–5 anos', value: '3-5 anos' },
  { title: '6–7 anos', value: '6-7 anos' },
  { title: '8–10 anos', value: '8-10 anos' },
  { title: 'Multisseriada', value: 'Multisseriada' },
];

export const pedagogicalProject = defineType({
  name: 'pedagogicalProject',
  title: 'Projeto pedagógico',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoria',
      type: 'string',
      options: { list: CATEGORIES },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'ageRange',
      title: 'Faixa etária',
      type: 'string',
      options: { list: AGE_RANGES },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Resumo (lista)',
      type: 'text',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'fullNarrative',
      title: 'Relato completo',
      type: 'text',
      rows: 8,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'bnccObjectives',
      title: 'Objetivos BNCC',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'materials',
      title: 'Materiais',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'outcomes',
      title: 'Resultados',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'coverImage',
      title: 'Imagem de capa',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Galeria',
      type: 'array',
      of: [defineArrayMember({ type: 'image', options: { hotspot: true } })],
    }),
  ],
  preview: {
    select: { title: 'title', media: 'coverImage' },
  },
});
import { defineArrayMember, defineField, defineType } from 'sanity';

const DISCIPLINES = [
  { title: 'Didática', value: 'didatica' },
  { title: 'Legislação Educacional', value: 'legislacao' },
  { title: 'Plano de Aula', value: 'plano-de-aula' },
  { title: 'Língua Portuguesa', value: 'lingua-portuguesa' },
];

const EXAM_BOARDS = [
  { title: 'CNU', value: 'CNU' },
  { title: 'SEDUC', value: 'SEDUC' },
  { title: 'Prefeituras', value: 'Prefeituras' },
  { title: 'Processo Seletivo', value: 'Processo Seletivo' },
  { title: 'Geral', value: 'Geral' },
];

export const recordedClass = defineType({
  name: 'recordedClass',
  title: 'Videoaula',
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
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'discipline',
      title: 'Disciplina',
      type: 'string',
      options: { list: DISCIPLINES },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'examBoard',
      title: 'Banca / público',
      type: 'string',
      options: { list: EXAM_BOARDS },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'durationMinutes',
      title: 'Duração (minutos)',
      type: 'number',
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'youtubeId',
      title: 'ID do YouTube',
      type: 'string',
      description: 'Apenas o ID do vídeo, ex.: dQw4w9WgXcQ',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Resumo',
      type: 'text',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'topics',
      title: 'Tópicos',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'supportMaterial',
      title: 'Arquivo de apoio',
      type: 'file',
      description: 'Envie PDF, Word (.doc/.docx) ou PowerPoint. Preferível ao link externo.',
      options: {
        accept:
          '.pdf,.doc,.docx,.ppt,.pptx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      },
    }),
    defineField({
      name: 'supportMaterialUrl',
      title: 'Link externo (opcional)',
      type: 'url',
      description: 'Use se o arquivo estiver em outro lugar (Drive, site da escola, etc.).',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Miniatura',
      type: 'image',
      description: 'Opcional; se vazio, o site usa a miniatura do YouTube.',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'discipline', media: 'thumbnail' },
  },
});
import { defineArrayMember, defineField, defineType } from 'sanity';

export const teacherProfile = defineType({
  name: 'teacherProfile',
  title: 'Perfil da professora',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nome', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Título (marca)', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tagline', title: 'Subtítulo', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'photo',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'philosophy',
      title: 'Filosofia / texto sobre',
      type: 'text',
      rows: 6,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'areas',
      title: 'Áreas de prática',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'key', title: 'ID', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'icon', title: 'Ícone (emoji)', type: 'string' }),
            defineField({ name: 'title', title: 'Título', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'description',
              title: 'Descrição',
              type: 'text',
              rows: 3,
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'key' },
          },
        }),
      ],
    }),
    defineField({
      name: 'timeline',
      title: 'Formação & experiências',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'year', title: 'Ano / período', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'title', title: 'Cargo / curso', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'institution',
              title: 'Instituição',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'description',
              title: 'Descrição',
              type: 'text',
              rows: 3,
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'year' },
          },
        }),
      ],
    }),
    defineField({
      name: 'social',
      title: 'Contato social',
      type: 'object',
      fields: [
        defineField({ name: 'linkedin', title: 'LinkedIn (URL)', type: 'url' }),
        defineField({ name: 'email', title: 'E-mail', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
        defineField({ name: 'youtube', title: 'YouTube', type: 'url' }),
        defineField({ name: 'whatsapp', title: 'WhatsApp', type: 'string' }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Perfil da professora' }),
  },
});
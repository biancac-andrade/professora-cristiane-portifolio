import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Conteúdo')
    .items([
      S.listItem()
        .title('Perfil (site)')
        .id('teacherProfile')
        .child(S.document().schemaType('teacherProfile').documentId('teacherProfile')),
      S.divider(),
      S.documentTypeListItem('pedagogicalProject').title('Projetos com crianças'),
      S.documentTypeListItem('recordedClass').title('Videoaulas'),
    ]);
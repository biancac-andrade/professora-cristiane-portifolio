import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Conteúdo do site')
    .items([
      S.documentTypeListItem('pedagogicalProject').title('Projetos com Crianças'),
      S.documentTypeListItem('recordedClass').title('VideosAulas'),
    ]);
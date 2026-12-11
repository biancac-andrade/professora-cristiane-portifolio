export type ProjectCategory =
  | 'todos'
  | 'educacao-infantil'
  | 'alfabetizacao'
  | 'artes-ludicidade'
  | 'ciencias';

export type AgeRange =
  | '3-5 anos'
  | '6-7 anos'
  | '8-10 anos'
  | 'Multisseriada';

export interface PedagogicalProject {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'todos'>;
  ageRange: AgeRange;
  summary: string;
  bnccObjectives: string[];
  materials: string[];
  imageUrl: string;
  gallery: string[];
  fullNarrative: string;
  outcomes: string[];
}
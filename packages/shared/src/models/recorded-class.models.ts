export type ClassDiscipline =
  | 'didatica'
  | 'legislacao'
  | 'plano-de-aula'
  | 'lingua-portuguesa';

export type ExamBoard = 'CNU' | 'SEDUC' | 'Prefeituras' | 'Processo Seletivo' | 'Geral';

export interface RecordedClass {
  id: string;
  slug: string;
  title: string;
  discipline: ClassDiscipline;
  examBoard: ExamBoard;
  durationMinutes: number;
  youtubeId: string;
  summary: string;
  topics: string[];
  supportMaterialUrl?: string;
  supportMaterialFilename?: string;
  thumbnailUrl: string;
}
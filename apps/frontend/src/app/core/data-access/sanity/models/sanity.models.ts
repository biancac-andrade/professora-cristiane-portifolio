import type { ClassDiscipline, ExamBoard, ProjectCategory } from '@portifolocris/shared';

export type SanityImage = {
  asset?: {
    _ref?: string;
    _type?: string;
  };
} | null;

export type SanityProjectDoc = {
  _id: string;
  title: string;
  slug: string;
  category: Exclude<ProjectCategory, 'todos'>;
  ageRange: string;
  summary: string;
  fullNarrative: string;
  bnccObjectives?: string[];
  materials?: string[];
  outcomes?: string[];
  coverImage?: SanityImage;
  gallery?: SanityImage[];
};

export type SanityClassDoc = {
  _id: string;
  title: string;
  slug: string;
  discipline: ClassDiscipline;
  examBoard: ExamBoard;
  durationMinutes: number;
  youtubeId: string;
  summary: string;
  topics?: string[];
  supportMaterialUrl?: string;
  supportMaterialFile?: {
    url?: string;
    originalFilename?: string;
    extension?: string;
  } | null;
  thumbnail?: SanityImage;
};

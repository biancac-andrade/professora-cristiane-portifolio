export interface AreaOfPractice {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  institution: string;
  description: string;
}

export interface AboutPageContent {
  areas: AreaOfPractice[];
  timeline: TimelineEntry[];
}
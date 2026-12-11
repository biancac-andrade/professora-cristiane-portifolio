export interface TeacherProfile {
  name: string;
  title: string;
  tagline: string;
  photoUrl: string;
  philosophy: string;
  areas: AreaOfPractice[];
  timeline: TimelineEntry[];
  social: SocialLinks;
}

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

export interface SocialLinks {
  linkedin: string;
  email: string;
  instagram?: string;
  youtube?: string;
  whatsapp?: string;
}
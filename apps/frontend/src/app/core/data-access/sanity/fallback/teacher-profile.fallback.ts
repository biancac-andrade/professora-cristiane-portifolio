import { TeacherProfile } from '@portifolocris/shared';

export const FALLBACK_TEACHER_PROFILE: TeacherProfile = {
  name: 'Cristiane Soares',
  title: 'Professora Cristiane Soares',
  tagline: 'Pedagoga e neuropsicopedagoga · Sumaré, SP - Brasil',
  photoUrl:
    'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=800&q=80',
  philosophy:
    'Carreira desenvolvida na área de Pedagogia, com experiência em regência de aulas, coordenação de ensino, monitoria e docência, orientação de alunos e famílias, atividades interdisciplinares e projetos pedagógicos alinhados à BNCC. Atuo com foco na qualidade dos processos de ensino e aprendizagem, no desenvolvimento humano e na diversidade — com formação em neuropsicopedagogia para compreender o lado comportamental e as necessidades de aprendizagem de cada pessoa.',
  areas: [
    {
      id: 'regencia',
      icon: '📖',
      title: 'Regência e docência',
      description:
        'Atuação em sala na rede municipal, com planejamento, mediação e acompanhamento da aprendizagem.',
    },
    {
      id: 'coordenacao',
      icon: '🏫',
      title: 'Coordenação pedagógica',
      description:
        'Experiência em direção e coordenação em escola infantil: projetos, materiais didáticos e práticas formalizadas na BNCC.',
    },
    {
      id: 'infantil',
      icon: '🌈',
      title: 'Educação Infantil e BNCC',
      description:
        'Formação continuada e prática em Educação Infantil, gestão escolar e implementação da Base Nacional Comum.',
    },
    {
      id: 'neuro',
      icon: '🧠',
      title: 'Neuropsicopedagogia e inclusão',
      description:
        'Pós-graduação em neuropsicopedagogia; certificações em educação especial, inclusiva e primeiros socorros (Lei Lucas).',
    },
  ],
  timeline: [
    {
      year: '2023',
      title: 'Orientadora social',
      institution: 'Centro Educacional Rebouças · Sumaré, SP',
      description:
        'Atividades socioeducativas com crianças e adolescentes em situação de risco social: mediação de conflitos, orientação e convivência.',
    },
    {
      year: '2016 — 2023',
      title: 'Professora I',
      institution: 'Prefeitura Municipal de Sumaré',
      description:
        'Regência de aulas e prática docente na rede pública municipal.',
    },
    {
      year: '2015 — 2023',
      title: 'Diretora / Coordenadora pedagógica',
      institution: 'Plena Maternidade · Sumaré, SP',
      description:
        'Elaboração de aulas, projetos e materiais didáticos; reestruturação de metodologias de ensino alinhadas à BNCC.',
    },
    {
      year: '2022',
      title: 'Pós-graduação em Neuropsicopedagogia',
      institution: 'Faculdade Metropolitana · Ribeirão Preto, SP',
      description: 'Especialização voltada ao desenvolvimento humano e às dificuldades de aprendizagem.',
    },
    {
      year: '2010 — 2014',
      title: 'Licenciatura plena em Pedagogia',
      institution: 'Anhanguera Educacional · Valinhos, SP',
      description: 'Formação docente para atuação em contextos educacionais diversos.',
    },
    {
      year: 'Certificações',
      title: 'Formação continuada (BNCC, inclusão, gestão)',
      institution: 'Avamec, CEFEMS, PROEB, Prefeitura de Sumaré',
      description:
        'Destaques: BNCC na Educação Infantil; BNCC e Gestão Escolar; V Simpósio de Educação Especial e Inclusiva; Primeiros Socorros (Lei Lucas nº 13.722/18).',
    },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/cristiane-soares-b29a641a3/',
    email: 'crissoantos@gmail.com',
  },
};
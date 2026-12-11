import { PedagogicalProject } from '@portifolocris/shared';

export const FALLBACK_PROJECTS: PedagogicalProject[] = [
  {
    id: '1',
    slug: 'jardim-das-letras',
    title: 'Jardim das Letras — Horta de palavras',
    category: 'alfabetizacao',
    ageRange: '6-7 anos',
    summary:
      'Projeto de letramento que conecta horta escolar e formação de palavras, estimulando oralidade e escrita autônoma.',
    bnccObjectives: [
      'EF15LP03 — Relacionar textos com ilustrações e outros recursos gráficos',
      'EF01LP05 — Escrever palavras com correspondências regulares',
    ],
    materials: ['Mudas e sementes', 'Caderno de campo', 'Letras móveis', 'Tinta lavável'],
    imageUrl:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80',
    ],
    fullNarrative:
      'As crianças plantaram hortaliças e criaram etiquetas com o nome de cada espécie. Em rodas de conversa, registramos hipóteses de escrita e revisamos em duplas. O jardim virou centro de investigação: medimos crescimento, contamos folhas e produzimos um cordel sobre a “feira da horta”.',
    outcomes: [
      'Aumento na autonomia na escrita de pequenos textos',
      'Vocabulário ampliado sobre natureza e responsabilidade coletiva',
      'Apresentação para as famílias com feira de livros handmade',
    ],
  },
  {
    id: '2',
    slug: 'atelie-sensorial',
    title: 'Ateliê Sensorial — Cores do nosso bairro',
    category: 'educacao-infantil',
    ageRange: '3-5 anos',
    summary:
      'Exploração de texturas, cores e formas a partir de caminhadas pelo entorno, com registro em ateliê de artes.',
    bnccObjectives: [
      'EI03EO01 — Criar com elementos da natureza e cultura local',
      'EI03TS01 — Explorar formas, cores e texturas em produções artísticas',
    ],
    materials: ['Tintas naturais', 'Papel kraft', 'Colagem', 'Espelhos', 'Caixas-surpresa'],
    imageUrl:
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80',
    ],
    fullNarrative:
      'Saídas ao bairro com mapas ilustrados, coleta de referências visuais e oficinas de pintura com pigmentos de beterraba e cúrcuma. As crianças montaram um mural coletivo “Nosso lugar tem cores”.',
    outcomes: [
      'Ampliação do vocabulário sensorial',
      'Fortalecimento do vínculo com o território',
      'Exposição visitada por outras turmas da escola',
    ],
  },
  {
    id: '3',
    slug: 'detetives-da-agua',
    title: 'Detetives da Água',
    category: 'ciencias',
    ageRange: '8-10 anos',
    summary:
      'Investigação sobre consumo consciente de água na escola, com experimentos e campanha de conscientização.',
    bnccObjectives: [
      'EF03CI08 — Discutir hábitos de consumo e preservação ambiental',
      'EF04CI07 — Registrar observações em tabelas e gráficos simples',
    ],
    materials: ['Provetas', 'Funis e filtros', 'Cartazes', 'Planilha de consumo'],
    imageUrl:
      'https://images.unsplash.com/photo-1534307671554-9a6d81f4d629?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80',
    ],
    fullNarrative:
      'Grupos mediram torneiras, filtraram água turbia e compararam resultados. Produziram podcasts curtos com dicas de economia hídrica para o podcast escolar.',
    outcomes: [
      'Redução estimada de 12% no consumo em um mês',
      'Gráficos apresentados em reunião de pais',
      'Interesse ampliado por clubes de ciências',
    ],
  },
  {
    id: '4',
    slug: 'teatro-de-sombras',
    title: 'Teatro de Sombras — Contos do nosso cotidiano',
    category: 'artes-ludicidade',
    ageRange: 'Multisseriada',
    summary:
      'Oficina de narrativa oral e artes visuais culminando em espetáculo de sombras com histórias escritas pelos alunos.',
    bnccObjectives: [
      'EF15AR24 — Reconhecer diferentes linguagens artísticas',
      'EF35LP27 — Reescrever textos com coerência e criatividade',
    ],
    materials: ['Painel translúcido', 'Lanternas', 'Recortes', 'Roteiros'],
    imageUrl:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80',
    ],
    fullNarrative:
      'Oficinas semanais misturando turmas para roteirização, construção de cenários e ensaio. As famílias assistiram à mostra cultural no pátio coberto.',
    outcomes: [
      'Melhoria na fluência leitora dos participantes',
      'Trabalho colaborativo entre anos/séries',
      'Registro audiovisual publicado no canal da escola',
    ],
  },
];
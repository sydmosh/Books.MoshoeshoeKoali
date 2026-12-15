export type EnglishPaper = {
  slug: string;
  code: string; // e.g. 0178/01
  paper: number;
  title: string;
  subtitle: string;
  session: string;
  year: number;
  pages: number;
  imageDir: string; // public path
  pdfPath: string;
};

export const ENGLISH_PAPERS: EnglishPaper[] = [
  {
    slug: 'paper-1',
    code: '0178/01',
    paper: 1,
    title: 'LGCSE English Language Paper 1',
    subtitle: 'ECoL 0178/01 — May/June 2026',
    session: 'May/June 2026',
    year: 2026,
    pages: 12,
    imageDir: '/english/0178-01',
    pdfPath: '/0178_01_M_J_2026.pdf',
  },
  {
    slug: 'paper-2',
    code: '0178/02',
    paper: 2,
    title: 'LGCSE English Language Paper 2',
    subtitle: 'ECoL 0178/02 — May/June 2026',
    session: 'May/June 2026',
    year: 2026,
    pages: 16,
    imageDir: '/english/0178-02',
    pdfPath: '/0178_02_M_J_2026.pdf',
  },
  {
    slug: 'paper-3',
    code: '0178/03',
    paper: 3,
    title: 'LGCSE English Language Paper 3',
    subtitle: 'ECoL 0178/03 — May/June 2026',
    session: 'May/June 2026',
    year: 2026,
    pages: 14,
    imageDir: '/english/0178-03',
    pdfPath: '/0178_03_M_J_2026.pdf',
  },
  {
    slug: 'paper-4',
    code: '0178/04',
    paper: 4,
    title: 'LGCSE English Language Paper 4',
    subtitle: 'ECoL 0178/04 — May/June 2026',
    session: 'May/June 2026',
    year: 2026,
    pages: 20,
    imageDir: '/english/0178-04',
    pdfPath: '/0178_04_M_J_2026.pdf',
  },
];

export function getEnglishPaper(slug: string) {
  return ENGLISH_PAPERS.find((p) => p.slug === slug);
}

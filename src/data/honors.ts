export interface Honor {
  year: number;
  award: string;
  source: string;
}

export const honors: Honor[] = [
  { year: 2024, award: 'Certificate', source: 'MediaTek Digital IC Design Program' },
  { year: 2024, award: 'Certificate', source: 'TSMC Advanced Circuit Design Curriculum' },
  {
    year: 2023,
    award: '3rd Place Award',
    source: 'TSMC Internship Final Competition (DTP/R&D, 70+ Competitors)',
  },
  {
    year: 2020,
    award: 'Honorable Mention Award',
    source: 'NCU EE Graduation Project Competition',
  },
  { year: 2017, award: 'Finalist & Team Leader', source: 'TSMC Udreamer Project' },
  { year: 2017, award: 'Distinction Award', source: 'American Mathematics Contest 12' },
  {
    year: 2016,
    award: 'Bronze Medal',
    source: 'The 43th National Olympic Mathematics Competition',
  },
];

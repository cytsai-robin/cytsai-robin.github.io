import type { ImageMetadata } from 'astro';
import academiaSinica from '../assets/images/logo-academia-sinica.png';
import mediatek from '../assets/images/logo-mediatek.png';
import ncu from '../assets/images/logo-ncu.png';
import ntu from '../assets/images/logo-ntu.png';
import qualcomm from '../assets/images/logo-qualcomm.png';
import tsmc from '../assets/images/logo-tsmc.png';

export interface BackgroundEntry {
  title: string;
  detail: string;
  period: string;
  logo: ImageMetadata;
  logoAlt: string;
}

export const education: BackgroundEntry[] = [
  {
    title: 'M.S. in Electrical Engineering',
    detail: 'National Taiwan University (NTU)',
    period: 'Sep. 2022 – Aug. 2024',
    logo: ntu,
    logoAlt: 'NTU logo',
  },
  {
    title: 'B.S. in Electrical Engineering',
    detail: 'National Central University (NCU)',
    period: 'Sep. 2017 – Jun. 2021',
    logo: ncu,
    logoAlt: 'NCU logo',
  },
];

export const experience: BackgroundEntry[] = [
  {
    title: 'Qualcomm',
    detail: 'CPU Physical Design Engineer, Custom CPU Silicon',
    period: 'Oct. 2026 – Present',
    logo: qualcomm,
    logoAlt: 'Qualcomm logo',
  },
  {
    title: 'MediaTek',
    detail: 'CPU Physical Design Engineer, CAI / High Performance Computing Dept.',
    period: 'Sep. 2024 – Sep. 2026',
    logo: mediatek,
    logoAlt: 'MediaTek logo',
  },
  {
    title: 'TSMC',
    detail: 'Digital Implementation Intern, DTP / Test Chip Physical Design Dept.',
    period: 'Jul. 2023 – Aug. 2023',
    logo: tsmc,
    logoAlt: 'TSMC logo',
  },
  {
    title: 'Academia Sinica',
    detail: 'Research Intern, Institute of Information Science',
    period: 'Jul. 2022 – Aug. 2022',
    logo: academiaSinica,
    logoAlt: 'Academia Sinica logo',
  },
];

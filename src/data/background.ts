import type { ImageMetadata } from 'astro';
import academiaSinica from '../assets/images/logo-academia-sinica.png';
import mediatek from '../assets/images/logo-mediatek.png';
import ncu from '../assets/images/logo-ncu.png';
import ntu from '../assets/images/logo-ntu.png';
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
    title: 'National Taiwan University (NTU)',
    detail: 'M.S. in Electrical Engineering',
    period: 'Jul. 2022 - Aug. 2024',
    logo: ntu,
    logoAlt: 'NTU logo',
  },
  {
    title: 'National Central University (NCU)',
    detail: 'B.S. in Electrical Engineering',
    period: 'Sep. 2017 - Jun. 2021',
    logo: ncu,
    logoAlt: 'NCU logo',
  },
];

export const experience: BackgroundEntry[] = [
  {
    title: 'MediaTek Inc.',
    detail: 'CAI / High Performance Computing',
    period: 'Sep. 2024 -',
    logo: mediatek,
    logoAlt: 'MediaTek logo',
  },
  {
    title: 'Taiwan Semiconductor Manufacturing Co.',
    detail: 'DTP / System and Chip Design Solutions Development',
    period: 'Jul. 2023 - Aug. 2023',
    logo: tsmc,
    logoAlt: 'TSMC logo',
  },
  {
    title: 'Dependable Distributed Systems and Networks Laboratory',
    detail: 'Supervisor: Sy-Yen Kuo',
    period: 'Jul. 2022 - Aug. 2024',
    logo: ntu,
    logoAlt: 'NTU logo',
  },
  {
    title: 'Academia Sinica',
    detail: 'IIS / Computational Finance and Data Analytics Laboratory',
    period: 'Jul. 2022 - Aug. 2022',
    logo: academiaSinica,
    logoAlt: 'Academia Sinica logo',
  },
  {
    title: 'Mixed-Signal Integrated Circuit (MSIC) Laboratory',
    detail: 'Supervisor: Kuo-Hsing Cheng',
    period: 'Jul. 2019 - Jun. 2020',
    logo: ncu,
    logoAlt: 'NCU logo',
  },
];

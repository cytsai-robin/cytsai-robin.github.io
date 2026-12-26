import type { SvgComponent } from 'astro/types';
import EmailIcon from '../assets/icons/envelope.svg';
import FacebookIcon from '../assets/icons/facebook.svg';
import LinkedInIcon from '../assets/icons/linkedin.svg';

export const site = {
  name: 'Chia-Yang Tsai',
  description:
    'Personal website of Chia-Yang Tsai (Robin): experience, education, skills and projects.',
  cv: '/CV_resume-cytsai.pdf',
};

export const profile = {
  nickname: 'Robin',
  chineseName: '蔡家洋',
  /** Shown below the name */
  topics: ['CPU physical design', 'Flow automation'],
  /** One string per paragraph; the first follows “Hi, I’m Robin (蔡家洋).” */
  intro: [
    'I’m a CPU physical design engineer at Qualcomm. Before that, I was on the high performance computing team at MediaTek, and I interned at TSMC and Academia Sinica.',
    'I received my master’s degree in electrical engineering from National Taiwan University, advised by Prof. Sy-Yen Kuo, and my bachelor’s degree from National Central University. My master’s research was in hardware security.',
  ],
};

export const navigation = [
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
];

export const contacts: { label: string; href: string; icon: SvgComponent; color: string }[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100002339972582',
    icon: FacebookIcon,
    color: '#0866ff',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chia-yang-tsai-b41bb21b6',
    icon: LinkedInIcon,
    color: '#0a66c2',
  },
  { label: 'Email', href: 'mailto:tjy88810@gmail.com', icon: EmailIcon, color: '#2a5a9c' },
];

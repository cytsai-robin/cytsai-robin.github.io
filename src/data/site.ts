import type { SvgComponent } from 'astro/types';
import EmailIcon from '../assets/icons/envelope.svg';
import FacebookIcon from '../assets/icons/facebook.svg';
import GitHubIcon from '../assets/icons/github.svg';
import LinkedInIcon from '../assets/icons/linkedin.svg';

export const site = {
  name: 'Chia-Yang Tsai',
  description:
    'Personal website of Chia-Yang Tsai (Robin): education, experience, projects and honors.',
  copyrightYear: 2024,
  cv: '/CV_resume-cytsai.pdf',
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Honors', href: '/honors/' },
  { label: 'CV', href: '/cv/' },
];

export const contacts: { label: string; href: string; icon: SvgComponent }[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100002339972582',
    icon: FacebookIcon,
  },
  { label: 'GitHub', href: 'https://github.com/cytsai-robin', icon: GitHubIcon },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chia-yang-tsai-b41bb21b6',
    icon: LinkedInIcon,
  },
  { label: 'Email', href: 'mailto:r11921a03@ntu.edu.tw', icon: EmailIcon },
];

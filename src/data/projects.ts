import type { ImageMetadata } from 'astro';
import gamebox from '../assets/images/logo-gamebox.svg';

export interface Project {
  title: string;
  context?: string;
  year: number | string;
  summary: string;
  link?: { label: string; href: string };
  logo?: ImageMetadata;
  logoAlt?: string;
}

export const projects: Project[] = [
  {
    title: 'Hardware Trojan Design Strategies Against Testability-Based Detection',
    context: "Master's Thesis, National Taiwan University",
    year: 2024,
    summary:
      'Analyzed blind spots in testability-based hardware Trojan detection and proposed a Trojan model that evades it, showing the need for stronger detection methods.',
    link: {
      label: 'View abstract',
      href: 'https://tdr.lib.ntu.edu.tw/jspui/handle/123456789/93585',
    },
  },
  {
    title: 'One-Step Auto Flow for Blockage Patch Generation',
    context: 'Internship, TSMC',
    year: 2023,
    summary:
      'Developed algorithms that automate blockage patch generation and speed up chip floorplanning in the APR flow.',
  },
  {
    title: 'Dual-channel Graph Transition Network for Recommendation System',
    context: 'Internship, Academia Sinica',
    year: 2022,
    summary:
      'Implemented a Dual-channel Graph Transition Network (DGTN) to improve the accuracy of recommendation systems.',
  },
  {
    title: 'A 1.8GHz ~ 3.0GHz Wide Range Phase-Locked Loop with 6-phase Output',
    context: 'Undergraduate Thesis, National Central University',
    year: 2020,
    summary:
      'Designed and optimized a high-frequency PLL for sync and broad divisor range, simulated using HSpice.',
  },
];

export const sideProjects: Project[] = [
  {
    title: 'GameBox',
    year: 'Since 2026',
    summary:
      'Free browser games for a quick break, alone or online with friends. I co-created the site, and we’re still refining it.',
    link: { label: 'Play now', href: 'https://gamebox-play.pages.dev/' },
    logo: gamebox,
    logoAlt: 'GameBox logo',
  },
];

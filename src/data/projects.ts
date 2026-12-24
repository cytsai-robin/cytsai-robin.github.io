import type { ImageMetadata } from 'astro';
import bomberman from '../assets/images/project-bomberman.png';
import cfma from '../assets/images/project-cfma.png';
import confidential from '../assets/images/project-confidential.png';
import hardwareTrojan from '../assets/images/project-hardware-trojan.png';
import pll from '../assets/images/project-pll.png';
import qrDecomposition from '../assets/images/project-qr-decomposition.png';

export interface Project {
  title: string;
  context: string;
  summary: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const projectGroups: { heading: string; projects: Project[] }[] = [
  {
    heading: 'Research Projects',
    projects: [
      {
        title: 'Vulnerabilities in Testability-Based Methods for Hardware Trojan Detection',
        context: "2024, Master's Thesis",
        summary:
          'Identified blind spots in traditional hardware Trojan detection methods, proposed improvements.',
        image: hardwareTrojan,
        imageAlt: 'Logic circuit annotated with testability values',
      },
      {
        title: 'CFMA Collision-Free Motion Algorithm',
        context: '2021, Electrical Engineering Project',
        summary: 'Researched an algorithm to ensure collision-free movement in automated systems.',
        image: cfma,
        imageAlt: 'Numbered start and goal points connected by motion paths',
      },
      {
        title: 'A 1.8GHz ~ 3.0GHz Wide Range Phase Locked Loop with 6-phase Output',
        context: '2020, Undergraduate Thesis',
        summary:
          'Designed and optimized a high-frequency PLL for sync and broad divisor range, simulated using HSpice.',
        image: pll,
        imageAlt: 'Phase locked loop block diagram',
      },
    ],
  },
  {
    heading: 'Internship Projects',
    projects: [
      {
        title: 'One-Step Auto Flow for Blockage Patch Generation',
        context: '2023, TSMC',
        summary:
          'Developed algorithms for automated blockage patch generation and accelerating chip floorplan in the APR flow, solving placement bottlenecks with customization for various tech nodes.',
        image: confidential,
        imageAlt: 'Confidential',
      },
      {
        title: 'Dual-channel Graph Transition Network for Recommendation System',
        context: '2022, Academia Sinica',
        summary:
          "Implemented a Dual-channel Graph Transition Network (DGTN) to enhance the accuracy of financial holding companies' recommendation systems.",
        image: confidential,
        imageAlt: 'Confidential',
      },
    ],
  },
  {
    heading: 'Course Projects',
    projects: [
      {
        title: '5G MIMO Demodulation: QR Decomposition',
        context: '2023, Computer-Aided VLSI System Design Course',
        summary:
          'QR Decomposition for 4-layer QPSK is implemented from RTL coding algorithm design. Synthesis, APR (gds.), using TSMC .13um processing technology.',
        image: qrDecomposition,
        imageAlt: 'QR engine testbench block diagram',
      },
      {
        title: 'Design and Implementation of a Bomberman Game on FPGA',
        context: '2019, Digital System Design and Implementation Course',
        summary: 'Implement a Bomberman game, including RTL design and synthesis, on an FPGA.',
        image: bomberman,
        imageAlt: 'Bomberman game grid with player movement',
      },
    ],
  },
];

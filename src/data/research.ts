export interface Publication {
  id: string;
  title: string;
  authors: string;
  conference: string;
  year: string;
  metrics: string;
  abstract: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  badge: string;
  description: string;
}

export const publicationsData: Publication[] = [
  {
    id: "oct-ddpm-2026",
    title: "Diffusion Models for Medical Image Synthesis",
    authors: "R. Sharma and M. Jaiswal",
    conference: "ICSTESD 2026",
    year: "2026",
    metrics: "FID: 13.20 | SSIM: 0.86",
    abstract:
      "Evaluated time-conditioned U-Net DDPMs with 100-step DDIM sampling on a 16,000-image Kermany OCT dataset against DCGAN, CycleGAN, and StyleGAN2 baselines across 4 retinal pathology classes.",
  },
];

export const achievementsData: Achievement[] = [
  {
    title: "3rd Place Winner",
    issuer: "Qualcomm Delhi National Hackathon (Quorum)",
    year: "2025",
    badge: "3RD NATIONAL",
    description:
      "Built a parallel Best-of-N multimodal AI orchestration system targeting on-device Snapdragon NPU inference.",
  },
  {
    title: "2nd Place Winner",
    issuer: "HACK GEEK ROOM Hackathon (Deep Research Agent)",
    year: "2025",
    badge: "2ND PLACE",
    description:
      "Engineered a hierarchical multi-agent deep research system with grounded verification.",
  },
  {
    title: "Top 10% Global Finalist (5,000 / 50,000+)",
    issuer: "EY Hackathon 6.0 Global FinTech Challenge",
    year: "2025",
    badge: "TOP 10%",
    description:
      "Ranked in the top 5,000 of 50,000+ participants globally in financial intelligence system design.",
  },
];

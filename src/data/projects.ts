export interface ProjectItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  repoUrl?: string;
  badgeText: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "robofleet-digital-twin",
    number: "01",
    eyebrow: "ROBOTICS · DIGITAL TWIN",
    title: "RoboFleet: Robotic Dark-Store OS",
    description:
      "Real-time 2D/3D digital twin and command centre for quick-commerce dark stores simulating live fleet movement and peak-hour surges across 1,500+ SKUs.",
    highlights: [
      "Gridlock-free multi-robot dispatching across 4 routing strategies",
      "Independent safety layer blocking unsafe robot trajectories",
      "Self-healing chaos testing across 10 fault modes & 105 automated tests",
    ],
    tags: ["Python", "FastAPI", "React", "Three.js"],
    metrics: [
      { label: "SKUs", value: "1,500+" },
      { label: "FAULT MODES", value: "10 Chaos" },
      { label: "TEST SUITE", value: "105 Passing" },
    ],
    badgeText: "ROBOFLEET • DIGITAL TWIN •",
  },
  {
    id: "schooltwin-agent-sim",
    number: "02",
    eyebrow: "AGENT-BASED SIMULATION · LLMS",
    title: "SchoolTwin: AI School Digital Twin",
    description:
      "Deterministic digital twin of a Delhi secondary school modeling 1,309 persistent student and staff agents across 69 campus zones over a 151-day academic term.",
    highlights: [
      "90-day what-if scenario simulations execute in under 20 seconds",
      "3-level agent state with bounded memory & 4-tier AI Principal (Ollama + rule fallback)",
      "Causal event propagation, checkpoint branching & double-entry ledger diffs",
    ],
    tags: ["Python", "Agent-Based Sim", "LLMs", "Ollama"],
    metrics: [
      { label: "AGENTS", value: "1,309" },
      { label: "ZONES", value: "69 Zones" },
      { label: "90-DAY RUN", value: "< 20 sec" },
    ],
    badgeText: "SCHOOLTWIN • AGENT SIMULATION •",
  },
  {
    id: "quorum-multimodal",
    number: "03",
    eyebrow: "QUALCOMM 3RD PLACE · EDGE AI",
    title: "Quorum: Multimodal AI Orchestrator",
    description:
      "Parallel multimodal orchestration pipeline built for on-device inference on Snapdragon NPUs, generating candidate outputs simultaneously and selecting the strongest verified response.",
    highlights: [
      "Parallel candidate generation with Best-of-N scoring & selection",
      "Verification stage filtering low-confidence outputs before final response",
      "Awarded 3rd Place at the Qualcomm Delhi National Hackathon",
    ],
    tags: ["Edge AI", "Parallel Inference", "Snapdragon NPU", "Best-of-N"],
    metrics: [
      { label: "AWARD", value: "Qualcomm 3rd Place" },
      { label: "SELECTION", value: "Best-of-N" },
      { label: "TARGET", value: "Snapdragon NPU" },
    ],
    badgeText: "QUORUM • SNAPDRAGON NPU •",
  },
  {
    id: "retinal-oct-diffusion",
    number: "04",
    eyebrow: "RESEARCH PAPER · ICSTESD 2026",
    title: "Retinal OCT Image Synthesis",
    description:
      "Time-conditioned U-Net DDPM generating synthetic retinal OCT scans across 4 clinical classes (CNV, DME, Drusen, Normal) for comparative evaluation against GAN baselines.",
    highlights: [
      "Trained for 40,000 steps on 16,000 balanced Kermany OCT scans",
      "100-step DDIM sampling with sinusoidal timestep & cosine noise schedule",
      "Benchmarked against DCGAN, CycleGAN, and StyleGAN2 via FID, SSIM & PSNR",
    ],
    tags: ["Python", "PyTorch", "DDPM / DDIM", "U-Net"],
    metrics: [
      { label: "FID SCORE", value: "13.20" },
      { label: "SSIM", value: "0.86" },
      { label: "DATASET", value: "16k OCT" },
    ],
    badgeText: "ICSTESD 2026 • OCT SYNTHESIS •",
  },
];

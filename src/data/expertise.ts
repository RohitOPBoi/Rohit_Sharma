export interface ServiceRow {
  index: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export interface StackBubble {
  name: string;
  category: string;
  accent: string;
  floatDuration: number;
  floatDelay: number;
}

export interface ExpertiseData {
  headingTop: string;
  headingBottom: string;
  introHighlight: string;
  introBody: string;
  stackBubbles: StackBubble[];
  rows: ServiceRow[];
}

export const expertiseData: ExpertiseData = {
  headingTop: "MY",
  headingBottom: "EXPERTISE",
  introHighlight: "Engineering agentic AI, digital twins, and intelligent vision systems",
  introBody:
    "Combining multi-agent orchestration, real-time simulation, computer vision, and reliable backend engineering in Python and PyTorch.",
  stackBubbles: [
    { name: "Python", category: "LANG", accent: "#3776AB", floatDuration: 4.8, floatDelay: 0 },
    { name: "PyTorch", category: "DL", accent: "#EE4C2C", floatDuration: 5.4, floatDelay: 0.4 },
    { name: "Multi-Agent AI", category: "AGENT", accent: "#C9B17C", floatDuration: 4.5, floatDelay: 0.8 },
    { name: "LLMs & RAG", category: "GEN", accent: "#DFD2AC", floatDuration: 5.7, floatDelay: 0.2 },
    { name: "FastAPI", category: "API", accent: "#10B981", floatDuration: 5.1, floatDelay: 0.6 },
    { name: "Three.js", category: "3D", accent: "#F1E8E0", floatDuration: 4.7, floatDelay: 1.0 },
    { name: "OpenCV", category: "CV", accent: "#38BDF8", floatDuration: 5.5, floatDelay: 0.5 },
    { name: "TensorFlow", category: "ML", accent: "#F59E0B", floatDuration: 4.9, floatDelay: 1.2 },
    { name: "React", category: "UI", accent: "#61DAFB", floatDuration: 5.3, floatDelay: 0.3 },
    { name: "Docker", category: "OPS", accent: "#2496ED", floatDuration: 4.6, floatDelay: 0.9 },
    { name: "C++", category: "SYS", accent: "#A78BFA", floatDuration: 5.6, floatDelay: 0.7 },
    { name: "Diffusion", category: "IMG", accent: "#C9B17C", floatDuration: 5.0, floatDelay: 1.1 },
  ],
  rows: [
    {
      index: "01",
      title: "Agentic AI & Multi-Agent Orchestration",
      description:
        "Designing multi-agent workflows with bounded cognitive memory, parallel Best-of-N candidate selection, verification layers, and human-approved safety controls.",
      tags: ["Multi-Agent Systems", "LLMs & RAG", "AI Orchestration"],
      link: "#projects",
    },
    {
      index: "02",
      title: "AI Digital Twins & Simulation",
      description:
        "Building deterministic 2D/3D digital twins for robotic warehouses and large-scale environments with gridlock-free dispatching, fault testing, and fast scenario branching.",
      tags: ["Agent-Based Sim", "Three.js", "Chaos Testing"],
      link: "#projects",
    },
    {
      index: "03",
      title: "Computer Vision & Image Forensics",
      description:
        "Developing deep learning vision pipelines for document forgery and manipulation detection (ResNet, MVSS-Net) alongside medical imaging synthesis and evaluation.",
      tags: ["PyTorch", "OpenCV", "ResNet / MVSS-Net"],
      link: "#projects",
    },
    {
      index: "04",
      title: "Production ML & Full-Stack Systems",
      description:
        "Shipping tested end-to-end systems with Python, FastAPI, React, Docker, and Linux—backed by strong foundations in C++, C, Java, and DSA.",
      tags: ["Python / C++", "FastAPI", "Docker & Linux"],
      link: "#projects",
    },
  ],
};

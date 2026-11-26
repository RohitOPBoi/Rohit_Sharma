export interface AboutExperience {
  role: string;
  org: string;
  period: string;
  note: string;
}

export interface AboutData {
  headlineParts: { text: string; highlight?: boolean }[];
  bio: string;
  experiences: AboutExperience[];
}

export const aboutData: AboutData = {
  headlineParts: [
    { text: "CURIOUS BUILDER. " },
    { text: "PRACTICAL", highlight: true },
    { text: " AI." },
  ],
  bio: "I'm Rohit Sharma — an AI & ML student at VIPS-TC (9.4 CGPA) who builds software that reasons, simulates real-world systems, and catches errors early. Calm under pressure, hands-on, and always shipping.",
  experiences: [
    {
      role: "Machine Learning Intern",
      org: "C-DAC, Noida · 2026",
      period: "2026",
      note: "Worked on DocForge to detect forged or tampered document images.",
    },
    {
      role: "Secretary (prev. Treasurer)",
      org: "AARVAK Technical Society · 2025 – Present",
      period: "2025 – Present",
      note: "Led budgets, sponsorships, and execution for campus hackathons.",
    },
    {
      role: "Technical Lead",
      org: "HackerRank Campus Crew · 2025 – 2026",
      period: "2025 – 2026",
      note: "Ran technical workshops and mentored student developers.",
    },
    {
      role: "B.Tech AI & ML",
      org: "VIPS-TC, New Delhi · 9.4 CGPA",
      period: "2024 – 2028",
      note: "Focused on machine learning, autonomous agents, and Python systems.",
    },
  ],
};

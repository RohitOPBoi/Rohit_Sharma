export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  headlineRole: string;
  tagline: string;
  email: string;
  socials: {
    name: string;
    label: string;
    url: string;
  }[];
}

export const profileData: ProfileData = {
  name: "Rohit Sharma",
  firstName: "Rohit",
  lastName: "Sharma",
  title: "Generative AI & Agentic AI Engineer | Multi-Agent Systems | Machine Learning",
  headlineRole: "AI & ML ENGINEER",
  tagline: "BUILDING AGENTIC AI, DIGITAL TWINS & COMPUTER VISION SYSTEMS",
  email: "rohitvani07@gmail.com",
  socials: [
    {
      name: "LinkedIn",
      label: "linkedin.com/in/rohitsharma-764866340",
      url: "https://linkedin.com/in/rohitsharma-764866340",
    },
    {
      name: "GitHub",
      label: "github.com/RohitOPBoi",
      url: "https://github.com/RohitOPBoi",
    },
  ],
};

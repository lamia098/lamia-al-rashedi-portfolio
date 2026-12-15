// All editable site content lives here. Edit the lists below to update the site.

export const profile = {
  nameAr: "لمياء الرشيدي",
  nameEn: "Lamia Al-Rashedi",
  initials: "LR",
  // Set to an image URL to replace the initials avatar.
  avatar: null as string | null,
  bio: "متخصصة في الذكاء الاصطناعي التوليدي (GenAI)، شغوفة ببناء حلول ذكية، ومهتمة بمجال الأمن السيبراني.",
  linkedin: "https://www.linkedin.com/in/lamia-alrashedi-160981381",
  // Placeholder: replace with the real address.
  email: "your.email@example.com",
};

export const typingPhrases = ["Generative AI", "ذكاء اصطناعي توليدي", "Cybersecurity Enthusiast"];

export const interestTags = [
  "LLMs",
  "Prompt Engineering",
  "AI Agents",
  "Machine Learning",
  "Ethical Hacking",
  "Data Privacy",
];

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** Image URL of the certificate. Leave out to show the "coming soon" frame. */
  image?: string;
};

// To add a certificate, add one more entry: { id, title, issuer, image }.
export const certificates: Certificate[] = [
  { id: "coming-soon", title: "شهادة قريباً", issuer: "ستُضاف هنا قريباً" },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
};

// Placeholder projects: replace titles, descriptions, tags and links.
export const projects: Project[] = [
  {
    id: "project-1",
    title: "عنوان المشروع الأول",
    description: "وصف مختصر للمشروع يوضّح فكرته والمشكلة التي يحلّها. يمكن تعديله لاحقاً.",
    tags: ["Generative AI", "LLMs"],
    link: "#",
  },
  {
    id: "project-2",
    title: "عنوان المشروع الثاني",
    description: "وصف مختصر للمشروع يوضّح فكرته والمشكلة التي يحلّها. يمكن تعديله لاحقاً.",
    tags: ["AI Agents", "Prompt Engineering"],
    link: "#",
  },
  {
    id: "project-3",
    title: "عنوان المشروع الثالث",
    description: "وصف مختصر للمشروع يوضّح فكرته والمشكلة التي يحلّها. يمكن تعديله لاحقاً.",
    tags: ["Cybersecurity", "Data Privacy"],
    link: "#",
  },
];

// All editable site content lives here. Edit the lists below to update the site.
// Text that differs per language is written as { en: "...", ar: "..." };
// a plain string is shown as-is in both languages.

export type Lang = "en" | "ar";
export type Localized = string | Record<Lang, string>;

export const DEFAULT_LANG: Lang = "en";

export function pick(value: Localized, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}

export const profile = {
  name: { en: "Lamia Al-Rashedi", ar: "لمياء الرشيدي" },
  nameEn: "Lamia Al-Rashedi",
  initials: "LR",
  // Set to an image URL to replace the initials avatar.
  avatar: null as string | null,
  bio: {
    en: "Generative AI specialist passionate about building intelligent solutions, with a strong interest in cybersecurity.",
    ar: "متخصصة في الذكاء الاصطناعي التوليدي (GenAI)، شغوفة ببناء حلول ذكية، ومهتمة بمجال الأمن السيبراني.",
  },
  linkedin: "https://www.linkedin.com/in/lamia-alrashedi-160981381",
  // Placeholder: replace with the real address.
  email: "your.email@example.com",
};

export const typingPhrases: Record<Lang, string[]> = {
  en: ["Generative AI Specialist", "AI Engineer", "Cybersecurity Enthusiast"],
  ar: ["متخصصة في الذكاء الاصطناعي التوليدي", "مهندسة ذكاء اصطناعي", "مهتمة بالأمن السيبراني"],
};

export const interests = [
  {
    id: "genai",
    title: { en: "Generative AI", ar: "الذكاء الاصطناعي التوليدي" },
    text: {
      en: "Building intelligent solutions with large language models and AI agents.",
      ar: "بناء حلول ذكية باستخدام النماذج اللغوية الكبيرة والوكلاء الأذكياء.",
    },
  },
  {
    id: "security",
    title: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    text: {
      en: "Protecting systems and data, and understanding how ethical hacking works.",
      ar: "اهتمام بحماية الأنظمة والبيانات وفهم أساليب الاختراق الأخلاقي.",
    },
  },
] as const;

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
  title: Localized;
  issuer: Localized;
  /** Image URL of the certificate. Leave out to show the "coming soon" frame. */
  image?: string;
};

// To add a certificate, add one more entry: { id, title, issuer, image }.
export const certificates: Certificate[] = [
  {
    id: "coming-soon",
    title: { en: "Certificate coming soon", ar: "شهادة قريباً" },
    issuer: { en: "Will be added here soon", ar: "ستُضاف هنا قريباً" },
  },
];

export type Project = {
  id: string;
  title: Localized;
  description: Localized;
  tags: string[];
  link: string;
};

const projectDescription = {
  en: "A short description of the project, its idea and the problem it solves. To be edited later.",
  ar: "وصف مختصر للمشروع يوضّح فكرته والمشكلة التي يحلّها. يمكن تعديله لاحقاً.",
};

// Placeholder projects: replace titles, descriptions, tags and links.
export const projects: Project[] = [
  {
    id: "project-1",
    title: { en: "Project One Title", ar: "عنوان المشروع الأول" },
    description: projectDescription,
    tags: ["Generative AI", "LLMs"],
    link: "#",
  },
  {
    id: "project-2",
    title: { en: "Project Two Title", ar: "عنوان المشروع الثاني" },
    description: projectDescription,
    tags: ["AI Agents", "Prompt Engineering"],
    link: "#",
  },
  {
    id: "project-3",
    title: { en: "Project Three Title", ar: "عنوان المشروع الثالث" },
    description: projectDescription,
    tags: ["Cybersecurity", "Data Privacy"],
    link: "#",
  },
];

// Fixed interface wording in both languages.
export const ui = {
  en: {
    nav: {
      about: "About",
      interests: "Interests",
      certificates: "Certificates",
      projects: "Projects",
      contact: "Contact",
    },
    navLabel: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Switch to Arabic",
    greeting: "Hello, I'm",
    certificatesButton: "My Certificates",
    pauseTyping: "Pause typing animation",
    playTyping: "Play typing animation",
    sections: {
      about: { title: "About Me", label: "Who I am" },
      interests: { title: "My Interests", label: "What I love" },
      certificates: { title: "My Certificates", label: "Achievements" },
      projects: { title: "My Projects", label: "Selected work" },
    },
    viewCertificate: "View certificate",
    comingSoon: "Certificate coming soon",
    close: "Close",
    viewProject: "View project",
    contactLabel: "Say hello",
    contactTitle: "Get in Touch",
    contactText: "I'd love to connect and exchange ideas about AI and cybersecurity.",
    linkedinButton: "Connect on LinkedIn",
  },
  ar: {
    nav: {
      about: "نبذة عني",
      interests: "اهتماماتي",
      certificates: "شهاداتي",
      projects: "مشاريعي",
      contact: "تواصل معي",
    },
    navLabel: "التنقل الرئيسي",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    switchLanguage: "Switch to English",
    greeting: "مرحباً، أنا",
    certificatesButton: "شهاداتي",
    pauseTyping: "إيقاف الكتابة المتحركة",
    playTyping: "تشغيل الكتابة المتحركة",
    sections: {
      about: { title: "نبذة عني", label: "About me" },
      interests: { title: "اهتماماتي", label: "Interests" },
      certificates: { title: "شهاداتي", label: "Certificates" },
      projects: { title: "مشاريعي", label: "Projects" },
    },
    viewCertificate: "عرض الشهادة",
    comingSoon: "Certificate coming soon",
    close: "إغلاق",
    viewProject: "عرض المشروع",
    contactLabel: "Contact",
    contactTitle: "تواصل معي",
    contactText: "يسعدني التواصل وتبادل الأفكار حول الذكاء الاصطناعي والأمن السيبراني.",
    linkedinButton: "تواصل عبر LinkedIn",
  },
};

import avatarAsset from "@/assets/avatar-l2.png.asset.json";
import cert01 from "@/assets/certificates/01-sdaia-ai-concepts-applications.jpg.asset.json";
import cert02 from "@/assets/certificates/02-sdaia-ai-fundamentals.jpg.asset.json";
import cert03 from "@/assets/certificates/03-ejpt-bootcamp-kau-cybersecurity-club.jpg.asset.json";
import cert04 from "@/assets/certificates/04-cybersecurity-training-majmaah-university.jpg.asset.json";
import cert05 from "@/assets/certificates/05-ibm-skillsbuild-eyouth.jpg.asset.json";
import cert06 from "@/assets/certificates/06-ksu-cursor-n8n-automation-workshop.jpg.asset.json";
import cert07 from "@/assets/certificates/07-ksu-beyond-ai-workshop.jpg.asset.json";
import cert08 from "@/assets/certificates/08-masar-nlp-saudi-dialect.jpg.asset.json";
import cert09 from "@/assets/certificates/09-masar-ai-smart-assistant.jpg.asset.json";
import cert10 from "@/assets/certificates/10-doroob-data-science-ai.jpg.asset.json";
import cert11 from "@/assets/certificates/11-seu-ai-in-education.jpg.asset.json";
import cert12 from "@/assets/certificates/12-rowad-ai-afaq-initiative.jpg.asset.json";
import cert13 from "@/assets/certificates/13-ksu-ai-career-path-workshop.jpg.asset.json";
import cert14 from "@/assets/certificates/14-lrnrs-project-management-ai.jpg.asset.json";
import cert15 from "@/assets/certificates/15-drag-iot-to-orbit.jpg.asset.json";
import cert16 from "@/assets/certificates/16-full-stack-web-bootcamp.jpg.asset.json";
import cert17 from "@/assets/certificates/17-git-github-workshop.jpg.asset.json";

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
  handle: "@lamia.alrashedi",
  shortHandle: "@lamia",
  // Avatar image; set to null to show the initials circle instead.
  avatar: avatarAsset.url as string | null,
  bio: {
    en: "I'm a Generative AI student who is genuinely passionate about building intelligent things that make a real difference. Through my university projects I've turned ideas into working AI solutions — from LLM-powered assistants to automation workflows — and every project made me hungrier to learn more. My hands-on training in the Cybersecurity Department at Majmaah University showed me how AI and security meet in the real world, and I'm driven to grow at exactly that intersection.",
    ar: "طالبة ذكاء اصطناعي توليدي، شغوفة ببناء حلول ذكية تصنع فرقًا حقيقيًا. حوّلت أفكاري في مشاريعي الجامعية إلى حلول ذكاء اصطناعي عملية، من مساعدات ذكية تعتمد على النماذج اللغوية إلى أتمتة سير العمل، وكل مشروع زادني شغفًا للتعلّم أكثر. وتدريبي العملي في إدارة الأمن السيبراني بجامعة المجمعة عرّفني كيف يلتقي الذكاء الاصطناعي بالأمن في الواقع، وطموحي أن أتميّز في هذا المجال.",
  },
  // Short line typed out in the "Analyzing skills" card.
  skillsLine: {
    en: "Passionate • University AI projects • Hands-on cybersecurity training",
    ar: "شغف • مشاريع جامعية في الذكاء الاصطناعي • تدريب عملي في الأمن السيبراني",
  },
  linkedin: "https://www.linkedin.com/in/lamia-alrashedi-160981381",
  // Placeholder: replace with the real address.
  email: "your.email@example.com",
};

// Small chips shown in the hero.
export const heroStats: Localized[] = [
  { en: "17+ Certificates", ar: "+17 شهادة" },
  { en: "University AI Projects", ar: "مشاريع جامعية" },
  { en: "Cybersecurity Training", ar: "تدريب في الأمن السيبراني" },
];

export const typingPhrases: Record<Lang, string[]> = {
  en: ["Generative AI Specialist", "AI Engineer", "Cybersecurity Enthusiast"],
  ar: ["متخصصة في الذكاء الاصطناعي التوليدي", "مهندسة ذكاء اصطناعي", "مهتمة بالأمن السيبراني"],
};

export type Experience = {
  id: string;
  role: Localized;
  organization: Localized;
  dates: Localized;
  bullets: Record<Lang, string[]>;
  tags: string[];
};

// To add a job or training: add one more entry here; the newest goes first.
export const experience: Experience[] = [
  {
    id: "majmaah-cybersecurity-trainee",
    role: { en: "Cybersecurity Trainee", ar: "متدربة أمن سيبراني" },
    organization: {
      en: "Cybersecurity Department, Majmaah University",
      ar: "إدارة الأمن السيبراني، جامعة المجمعة",
    },
    dates: { en: "Jun – Aug 2026", ar: "يونيو – أغسطس 2026" },
    bullets: {
      en: [
        "Monitored email security and threats using Microsoft Defender and the Microsoft 365 Security portal.",
        "Investigated and verified user accounts and activity in Microsoft Entra ID with Global Reader privileges.",
        "Reviewed user risk scores and security policies to support the security team.",
      ],
      ar: [
        "مراقبة أمن البريد الإلكتروني والتهديدات باستخدام Microsoft Defender وبوابة Microsoft 365 Security.",
        "التحقق من حسابات المستخدمين ونشاطهم عبر Microsoft Entra ID بصلاحية Global Reader.",
        "مراجعة مؤشرات المخاطر وسياسات الأمان لدعم فريق الأمن السيبراني.",
      ],
    },
    tags: ["Microsoft Defender", "Microsoft 365", "Entra ID", "Email Security"],
  },
];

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

// Shown as a list; the ones marked `more` appear after pressing "More…".
export const interestList: { id: string; title: Localized; more?: true }[] = [
  { id: "genai", title: { en: "Generative AI", ar: "الذكاء الاصطناعي التوليدي" } },
  { id: "security", title: { en: "Cybersecurity", ar: "الأمن السيبراني" } },
  { id: "agents", title: { en: "LLMs & AI Agents", ar: "النماذج اللغوية والوكلاء الأذكياء" } },
  { id: "prompt", title: { en: "Prompt Engineering", ar: "هندسة الأوامر" }, more: true },
  { id: "ml", title: { en: "Machine Learning", ar: "تعلم الآلة" }, more: true },
  { id: "hacking", title: { en: "Ethical Hacking", ar: "الاختراق الأخلاقي" }, more: true },
  { id: "privacy", title: { en: "Data Privacy", ar: "خصوصية البيانات" }, more: true },
];

// How many certificates the short list shows before "View all".
export const TOP_CERTIFICATES = 4;

export type Certificate = {
  id: string;
  title: Localized;
  issuer: Localized;
  /** Image URL of the certificate. Leave out to show the "coming soon" frame. */
  image?: string;
};

// To add a certificate: upload the image, then add one more entry { id, title, issuer, image }.
// An entry without an image shows the "coming soon" frame.
export const certificates: Certificate[] = [
  {
    id: "01-sdaia-ai-concepts-applications",
    title: { en: "AI Concepts and Advanced Applications", ar: "مفاهيم الذكاء الاصطناعي وتطبيقاته المتقدمة" },
    issuer: { en: "Saudi Data & AI Authority (SDAIA)", ar: "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)" },
    image: cert01.url,
  },
  {
    id: "02-sdaia-ai-fundamentals",
    title: { en: "Fundamentals of Artificial Intelligence", ar: "مبادئ الذكاء الاصطناعي" },
    issuer: { en: "Saudi Data & AI Authority (SDAIA)", ar: "الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)" },
    image: cert02.url,
  },
  {
    id: "03-ejpt-bootcamp-kau-cybersecurity-club",
    title: { en: "eJPT Bootcamp", ar: "معسكر eJPT" },
    issuer: { en: "Cybersecurity Club, King Abdulaziz University", ar: "نادي الأمن السيبراني، جامعة الملك عبدالعزيز" },
    image: cert03.url,
  },
  {
    id: "04-cybersecurity-training-majmaah-university",
    title: { en: "Cybersecurity Training", ar: "تدريب في الأمن السيبراني" },
    issuer: { en: "Cyber Security Department, Majmaah University", ar: "إدارة الأمن السيبراني، جامعة المجمعة" },
    image: cert04.url,
  },
  {
    id: "05-ibm-skillsbuild-eyouth",
    title: { en: "IBM SkillsBuild Program", ar: "برنامج IBM SkillsBuild" },
    issuer: { en: "IBM SkillsBuild & eYouth", ar: "IBM SkillsBuild و eYouth" },
    image: cert05.url,
  },
  {
    id: "06-ksu-cursor-n8n-automation-workshop",
    title: { en: "Smart Automation of Work and Tasks with Cursor & N8N", ar: "الأتمتة الذكية للأعمال والمهام باستخدام Cursor و N8N" },
    issuer: { en: "AI Center of Advanced Studies (Thakaa), King Saud University", ar: "مركز الدراسات المتقدمة في الذكاء الاصطناعي (ذكاء)، جامعة الملك سعود" },
    image: cert06.url,
  },
  {
    id: "07-ksu-beyond-ai-workshop",
    title: { en: "Effective Use of AI in Academic and Professional Settings", ar: "الاستخدام الفعّال للذكاء الاصطناعي في البيئات الأكاديمية والمهنية" },
    issuer: { en: "Beyond AI Initiative, King Saud University", ar: "مبادرة Beyond AI، جامعة الملك سعود" },
    image: cert07.url,
  },
  {
    id: "08-masar-nlp-saudi-dialect",
    title: { en: "Introduction to NLP for the Saudi Dialect and Its Applications", ar: "مدخل إلى معالجة اللغة الطبيعية للهجة السعودية (NLP) وتطبيقاتها" },
    issuer: { en: "Masar Volunteer Initiative", ar: "مبادرة مسار التطوعية" },
    image: cert08.url,
  },
  {
    id: "09-masar-ai-smart-assistant",
    title: { en: "Building a Smart Assistant with AI", ar: "بناء مساعد ذكي باستخدام الذكاء الاصطناعي" },
    issuer: { en: "Masar Volunteer Initiative", ar: "مبادرة مسار التطوعية" },
    image: cert09.url,
  },
  {
    id: "10-doroob-data-science-ai",
    title: { en: "The Importance of Data Science and Artificial Intelligence", ar: "أهمية علوم البيانات والذكاء الاصطناعي" },
    issuer: { en: "Doroob & Monsha'at Academy", ar: "دروب وأكاديمية منشآت" },
    image: cert10.url,
  },
  {
    id: "11-seu-ai-in-education",
    title: { en: "AI in Education", ar: "الذكاء الاصطناعي في التعليم" },
    issuer: { en: "Research & Studies Institute, Saudi Electronic University", ar: "معهد البحوث والدراسات، الجامعة السعودية الإلكترونية" },
    image: cert11.url,
  },
  {
    id: "12-rowad-ai-afaq-initiative",
    title: { en: "Afaq AI Initiative — Second Cohort", ar: "مبادرة آفاق للذكاء الاصطناعي — الدفعة الثانية" },
    issuer: { en: "AI Pioneers Team, with eYouth & IBM SkillsBuild", ar: "فريق رواد الذكاء الاصطناعي، بالتعاون مع eYouth و IBM SkillsBuild" },
    image: cert12.url,
  },
  {
    id: "13-ksu-ai-career-path-workshop",
    title: { en: "AI and a Smart Career Path", ar: "ذكاء اصطناعي ومسار مهني ذكي" },
    issuer: { en: "College of Education, King Saud University", ar: "كلية التربية، جامعة الملك سعود" },
    image: cert13.url,
  },
  {
    id: "14-lrnrs-project-management-ai",
    title: { en: "Modern Project Management & AI Application", ar: "إدارة المشاريع الحديثة وتطبيقات الذكاء الاصطناعي" },
    issuer: { en: "Lrnrs Academy", ar: "أكاديمية Lrnrs" },
    image: cert14.url,
  },
  {
    id: "15-drag-iot-to-orbit",
    title: { en: "From IoT to Orbit: Connected Systems Across Air, Sea & Space", ar: "من إنترنت الأشياء إلى المدار: أنظمة متصلة جواً وبحراً وفضاءً" },
    issuer: { en: "DRAG (Drone and Robotics Aziz Group), King Abdulaziz University", ar: "مجموعة دراق، جامعة الملك عبدالعزيز" },
    image: cert15.url,
  },
  {
    id: "16-full-stack-web-bootcamp",
    title: { en: "Full-Stack Web Development Bootcamp", ar: "معسكر تطوير الويب المتكامل" },
    issuer: { en: "Programming Club, Faculty of Computing and Information Technology", ar: "نادي البرمجة، كلية الحاسبات وتقنية المعلومات" },
    image: cert16.url,
  },
  {
    id: "17-git-github-workshop",
    title: { en: "Git & GitHub Fundamentals", ar: "أساسيات Git و GitHub" },
    issuer: { en: "Programming Club, Faculty of Computing and Information Technology", ar: "نادي البرمجة، كلية الحاسبات وتقنية المعلومات" },
    image: cert17.url,
  },
];

/** Certificates whose title or issuer (in either language) contains the search text. */
export function filterCertificates(list: Certificate[], query: string): Certificate[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return list;
  const texts = (value: Localized) => (typeof value === "string" ? [value] : [value.en, value.ar]);
  return list.filter((certificate) =>
    [...texts(certificate.title), ...texts(certificate.issuer)].some((text) =>
      text.toLowerCase().includes(needle),
    ),
  );
}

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
      experience: "Experience",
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
      experience: { title: "Experience", label: "Where I've worked" },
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
    readMore: "Read more…",
    heroSubtitle: "Generative AI — Cybersecurity",
    viewCertificates: "View certificates",
    glow: "Glow",
    glowToggle: "Animated background glow",
    online: "Online…",
    openLinkedin: "Open LinkedIn profile",
    interestsLabel: "Interests",
    more: "More…",
    less: "Less",
    newMessage: "New message from @lamia",
    like: "Like",
    analyzing: "Analyzing skills…",
    waveToggle: "Waveform animation",
    pageProgress: "Page progress",
    today: "Today",
    details: "Details",
    hideDetails: "Hide details",
    certificatesLabel: "Certificates",
    viewAll: "View all",
    hideAll: "Hide gallery",
    allCertificates: "All certificates",
    searchPlaceholder: "Search certificates",
    clearSearch: "Clear search",
    noResults: "No certificates match your search.",
    projectsLabel: "Projects",
    contactShort: "Contact",
    edition: "@lamia.alrashedi edition",
    footerCenter: "Generative AI • Cybersecurity",
  },
  ar: {
    nav: {
      about: "نبذة عني",
      experience: "الخبرات",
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
      experience: { title: "الخبرات", label: "Experience" },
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
    readMore: "اقرأ المزيد…",
    heroSubtitle: "الذكاء الاصطناعي التوليدي — الأمن السيبراني",
    viewCertificates: "عرض الشهادات",
    glow: "التوهج",
    glowToggle: "توهج الخلفية المتحرك",
    online: "متصلة الآن…",
    openLinkedin: "فتح ملف LinkedIn",
    interestsLabel: "الاهتمامات",
    more: "المزيد…",
    less: "أقل",
    newMessage: "رسالة جديدة من لمياء",
    like: "إعجاب",
    analyzing: "تحليل المهارات…",
    waveToggle: "حركة الموجة",
    pageProgress: "تقدّم الصفحة",
    today: "اليوم",
    details: "التفاصيل",
    hideDetails: "إخفاء التفاصيل",
    certificatesLabel: "الشهادات",
    viewAll: "عرض الكل",
    hideAll: "إخفاء المعرض",
    allCertificates: "كل الشهادات",
    searchPlaceholder: "ابحث في الشهادات",
    clearSearch: "مسح البحث",
    noResults: "لا توجد شهادات مطابقة لبحثك.",
    projectsLabel: "المشاريع",
    contactShort: "تواصل",
    edition: "إصدار لمياء الرشيدي",
    footerCenter: "الذكاء الاصطناعي التوليدي • الأمن السيبراني",
  },
};

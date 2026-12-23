// Edit this file to update the site. Leave `email` or `whatsapp` empty to hide that button.
export const profile = {
  name: "Bizen",
  fullName: "Bijen Shrestha",
  location: "Kathmandu, Nepal",
  github: "https://github.com/bzn52",
  githubHandle: "bzn52",
  site: "bijen-shrestha.com.np",
  email: "",
  whatsapp: "9779861885157",
  whatsappDisplay: "+977 9861885157",
};

export const projects = [
  {
    id: "01",
    title: "NDR Farrier",
    kind: "E-commerce | Client project",
    desc: "Full-featured online store for an equestrian brand, with JWT-based authentication, WhatsApp integration and a custom admin CMS for managing content.",
    points: [
      "Security hardening: CSRF protection and DOM-XSS remediation",
      "Hero carousel, brand shop page and password-reset functionality",
    ],
    tags: ["PHP", "PDO", "MySQL", "JWT", "JavaScript"],
    href: "https://ndrfarrier.store",
    hrefLabel: "ndrfarrier.store",
  },
  {
    id: "02",
    title: "chino with love",
    kind: "Brand website",
    desc: "Brand website for a handmade crochet and beaded bracelet business, with email delivery configured through Brevo.",
    points: ["Hosted on Vercel"],
    tags: ["React", "Vite", "Vercel", "Brevo"],
    href: "https://chinowithlove.vercel.app",
    hrefLabel: "chinowithlove.vercel.app",
  },
  {
    id: "03",
    title: "Ruchi Nail Studio",
    kind: "Business website",
    desc: "Business website for a nail studio, designed to showcase its services and make it easy for clients to get in touch.",
    points: ["Responsive single-page design"],
    tags: ["React", "Vite"],
    href: "https://ruchinailstudio.com",
    hrefLabel: "ruchinailstudio.com",
  },
];

export const skillGroups = [
  {
    label: "Backend",
    items: ["PHP", "PDO", "MySQL", "SQL", "Supabase", "JWT auth"],
  },
  {
    label: "Frontend",
    items: ["React", "Vite", "JavaScript", "HTML & CSS", "Responsive UI"],
  },
  { label: "Tools", items: ["Figma", "Git & GitHub", "Vercel"] },
];

export const facts = [
  ["Based in", "Kathmandu, Nepal"],
  ["Focus", "Websites & web applications"],
  ["Role", "Freelance web developer"],
  ["GitHub", "@bzn52"],
];

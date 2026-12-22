// Edit this file to update the site. Leave `email` or `whatsapp` empty to hide that button.
export const profile = {
  name: "Zen",
  fullName: "Bijen Shrestha",
  location: "Kathmandu, Nepal",
  github: "https://github.com/bzn52",
  githubHandle: "bzn52",
  site: "bijen-shrestha.com.np",
  email: "meowxzen@gmail.com",
  whatsapp: "9779861885157",
  whatsappDisplay: "+977 9861885157",
};

export const projects = [
  {
    id: "01",
    title: "NDR Farrier",
    kind: "E-commerce · Client work",
    desc: "Online store for an equestrian brand, with JWT authentication, WhatsApp integration and a custom admin CMS.",
    points: [
      "Security pass: CSRF protection and a DOM-XSS fix",
      "Hero carousel, brand shop page, password-reset tooling",
    ],
    tags: ["PHP", "PDO", "MySQL", "JWT", "JavaScript"],
    href: "https://ndrfarrier.store",
    hrefLabel: "ndrfarrier.store",
  },
  {
    id: "02",
    title: "chino with love",
    kind: "Website · Small business",
    desc: "Website for a handmade brand selling crochet pieces and hand-beaded bracelets, with email set up through Brevo.",
    points: ["Deployed on Vercel"],
    tags: ["React", "Vite", "Vercel", "Brevo"],
    href: "https://chinowithlove.vercel.app",
    hrefLabel: "chinowithlove.vercel.app",
  },
  {
    id: "03",
    title: "Ruchi Nail Studio",
    kind: "Website · Small business",
    desc: "Website for a nail studio, built to showcase the work and make it easy for clients to get in touch.",
    points: ["Fast, responsive single-page experience"],
    tags: ["React", "Vite"],
    href: "https://ruchinailstudio.com",
    hrefLabel: "ruchinailstudio.com",
  },
];

export const skillGroups = [
  { label: "Backend", items: ["Supabase", "PHP", "MySQL", "PDO", "JWT auth"] },
  {
    label: "Frontend",
    items: ["React", "Vite", "JavaScript", "HTML & CSS", "Responsive UI"],
  },
  { label: "Design & tools", items: ["Figma", "Git & GitHub", "Vercel"] },
];

export const facts = [
  ["Based in", "Kathmandu, Nepal"],
  ["Focus", "Websites & web apps"],
  ["Role", "Freelance web developer"],
  ["GitHub", "@bzn52"],
];

import storeDashboardShot from "@/assets/Store_Managment_System_Dashboard.png?w=960&format=webp&quality=78";
import kabulRentalShot from "@/assets/kabul-car-rental.jpg?w=960&format=webp&quality=78";
import geoWebsiteShot from "@/assets/geo-website.webp?w=960&format=webp&quality=78";
import artGallery from "@/assets/ArtGallery_php.jpg?w=960&format=webp&quality=78";


export const profile = {
  name: "Sohrab Malikzada",
  firstName: "Sohrab",
  lastName: "Malikzada",
  title: "Full-Stack Web Developer",
  availability: "Available for opportunities",
  intro: "I'm a developer focused on building fast, modern, and clean web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.\n\n\n\n",
  stats: [
    { value: "3", label: "Experience Roles" },
    { value: "4", label: "Featured Projects" },
    { value: "+1", label: "Years Experience" },
  ],
};

export const about = {
  paragraphs: [
    profile.intro,
    "Focused on building fast, modern, and clean web applications using React.js, Next.js, Node.js, Express.js, and MongoDB. Experienced in developing application features and using Git and GitHub for version control and team collaboration.",
  ],
  highlights: [
    { title: "Modern Web Applications", description: "Building fast, modern, and clean web applications." },
    { title: "Full-Stack Development", description: "React.js, Next.js, Node.js, Express.js, and MongoDB." },
    { title: "Application Features", description: "Hands-on, real-world experience developing web application features." },
    { title: "Team Collaboration", description: "Git and GitHub for version control and collaborative software projects." },
  ],
};

/* ---------------- Skills (no percentages) ----------------
 * `icon` is a simple-icons slug key (without the "si" prefix, camelCase),
 * or null to fall back to a generic icon.
 */
export type Tech = { name: string; icon: string | null };

export const coreStack: Tech[] = [
  { name: "React.js", icon: "React" },
  { name: "Node.js", icon: "Nodedotjs" },
  { name: "Express.js", icon: "Express" },
  { name: "MongoDB", icon: "Mongodb" },
];

export const coreSkills: Array<{ group: string; items: Tech[] }> = [
  { group: "Frontend", items: [
    { name: "HTML", icon: "Html5" },
    { name: "CSS", icon: "Css" },
    { name: "JavaScript", icon: "Javascript" },
    { name: "TypeScript", icon: "Typescript" },
    { name: "React.js", icon: "React" },
    { name: "Next.js", icon: "Nextdotjs" },
    { name: "Tailwind CSS", icon: "Tailwindcss" },
  ] },
  { group: "Backend", items: [
    { name: "Node.js", icon: "Nodedotjs" },
    { name: "Express.js", icon: "Express" },
    { name: "REST APIs", icon: null },
  ] },
  { group: "Database", items: [{ name: "MongoDB", icon: "Mongodb" }] },
];

export const additionalSkills: Tech[] = [
  { name: "Git", icon: "Git" },
  { name: "GitHub", icon: "Github" },
  { name: "VS Code", icon: null },
];

// Project repositories are included only when supplied.
export const projects = [
  {
    id: 4,
    title: "Girls Education Organization (GEO) – Website Development",
    summary: "BTB Team collaboration · Frontend foundation & homepage",
    description: "Collaborated with the BTB Team to develop the Girls Education Organization (GEO) website, establishing the React frontend foundation and designing and developing the homepage.",
    image: geoWebsiteShot,
    tech: ["React.js", "JavaScript", "Vite", "Tailwind CSS v4", "Zustand", "JSON Server", "Lucide React"],
    features: [
      "Set up the React project structure, development environment, Tailwind CSS v4, and required dependencies.",
      "Implemented English and Persian/Dari language support with Zustand and RTL/LTR direction handling.",
      "Integrated JSON Server with a db.json mock database for frontend development.",
      "Built the homepage navigation, hero, introduction, language switcher, registration, and course exploration sections.",
    ],
    showFeatures: true,
    github: "https://github.com/BTB-Team",
    githubLabel: "Code",
    demo: "",
    featured: true,
  },
  {
    id: 3,
    title: "Kabul Car Rental Website",
    summary: "Team-based car rental platform · Frontend contribution",
    description: "Kabul Rental Car is a team-based web development project focused on providing an online platform for car rental services. I contributed to the frontend development using React.js, working on assigned tasks and developing reusable UI components.",
    image: kabulRentalShot,
    tech: ["React.js", "JavaScript", "Vite", "Tailwind CSS v4", "Zustand", "JSON Server", "Lucide React"],
    features: [
      "Car Card Component: Displaying car information in a structured and reusable format.",
      "Service Card Component: Presenting available rental services through reusable UI components.",
    ],
    outcome: "This experience helped me strengthen my skills in React.js, component-based development, and collaborative software development.",
    github: "https://github.com/BTB-Team",
    demo: "https://kabulrentalcar.com/",
    featured: true,
  },
  {
    id: 1,
    title: "Store Management Dashboard",
    summary: "Full store operations dashboard with analytics",
    description:
      "A complete store management system covering inventory, sales, purchases, returns, customers, employees, payroll and debts — with a live analytics dashboard, filterable data tables and printable reports.",
    image: storeDashboardShot,
    tech: ["React", "JavaScript", "Tailwind CSS", "Recharts", "Vite"],
    features: [
      "Inventory & sales tracking",
      "Employee & payroll management",
      "Analytics dashboard and reports",
    ],
    github: "https://github.com/Sohrab-Malikzada/Store-Managment_Dashborad",
    demo: "https://template-indol-iota.vercel.app/",
    featured: true,
  },
  {
    id: 2,
    title: "Art Gallery",
    summary: "Full Art Gallery operations managment with APIs",
    description:
      "A complete Art Gallery Managment covering Add Painting, Remove Painting, Edit Painting, View Painting and Order Painting",
    image: artGallery,
    tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Painting",
      "Art Gallery",
    ],
    github: "https://github.com/Sohrab-Malikzada/Art-Gallery",
    demo: "http://sohrabartgallery.lovestoblog.com/",
    featured: true,
  },
];

export const experience = [
  { id: 3, role: "Frontend Developer (Volunteer)", company: "NavKids Africa Organization", type: "Volunteer", period: "November 2026 — Present", location: "Kenya | Remote" },
  { id: 2, role: "Web Developer Intern", company: "BTB Company", type: "Internship", period: "September 2026 — Present", location: "Kabul, Afghanistan | Remote" },
  { id: 1, role: "Software Engineering Intern", company: "Top In Town Technology", type: "Internship", period: "July 2025 — October 2025", location: "Kabul, Afghanistan | On-site" },
];

export const education = {
  school: "Rana University",
  degree: "Bachelor of Computer Science — Software Engineering",
  status: "Current",
  period: "May 2025 — Present",
  location: "Kabul, Afghanistan",
};

export const vercelUrl = "https://vercel.com/sohrabmalikzada2003-8136s-projects";
export const websiteUrl = "https://sohrabmalikzada.vercel.app";
export const githubUrl = "https://github.com/Sohrab-Malikzada";
export const linkedinUrl = "https://linkedin.com/in/sohrab-malikzada";

export const contact = {
  headline: "Get In Touch",
  intro:
    "Open to internships, junior roles, and collaboration on interesting projects.",
  blurb:
    "Whether you have a project in mind, want to collaborate, or are looking for a Full-Stack Web Developer — I'd love to hear from you.",
  email: "sohrabmalikzada2003@gmail.com",
  phone: "+93 783 473 212",
  location: "Kabul, Afghanistan",
  channels: [
    {
      label: "Email",
      value: "sohrabmalikzada2003@gmail.com",
      href: "mailto:sohrabmalikzada2003@gmail.com",
      icon: "mail" as const,
    },
    {
      label: "Phone",
      value: "+93 783 473 212",
      href: "tel:+93783473212",
      icon: "phone" as const,
    },
    {
      label: "GitHub",
      value: "github.com/Sohrab-Malikzada",
      href: githubUrl,
      icon: "github" as const,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sohrab-malikzada",
      href: linkedinUrl,
      icon: "linkedin" as const,
    },
    {
      label: "Website",
      value: "sohrabmalikzada.vercel.app",
      href: websiteUrl,
      icon: "vercel" as const,
    },
    {
      label: "Vercel",
      value: "Vercel projects",
      href: vercelUrl,
      icon: "vercel" as const,
    },
    {
      label: "Location",
      value: "Kabul, Afghanistan",
      href: "",
      icon: "location" as const,
    },
  ],
};

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

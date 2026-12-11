import storeDashboardShot from "@/assets/Store_Managment_System_Dashboard.png";
import internshipCert from "@/assets/TTT_Internship.jpg";
import artGallery from "@/assets/ArtGallery_php.jpg";


export const profile = {
  name: "Sohrab Malikzada",
  firstName: "Sohrab",
  lastName: "Malikzada",
  title: "Full-Stack Developer",
  roles: [
    "Full-Stack Developer",
    "MERN Stack Developer",
  ],
  availability: "Available for opportunities",
  intro:
    "Software Engineering student specialised in the MERN stack Development — React.js, Node.js, Express.js and MongoDB. I build responsive interfaces, clean REST APIs and database-driven dashboards, with hands-on industry experience from a three-month software engineering internship.",
  stats: [
    { value: "3", label: "Months Internship" },
    { value: "7", label: "Certifications" },
    { value: "3", label: "Languages Spoken" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a Software Engineering student at Rana University in Kabul, Afghanistan, focused on full-stack web development with the MERN stack. I gained hands-on industry experience through a three-month software engineering internship at Top In Town Technology, and I keep learning by building real projects.",
    "My day-to-day toolkit is React.js, TypeScript, JavaScript and Tailwind CSS on the front end, with Node.js, Express.js, Mongoose and MongoDB on the back end. I enjoy responsive interfaces, clean REST APIs and database integration — and I'm currently expanding my knowledge of Next.js and React Native.",
  ],
  highlights: [
    {
      title: "Responsive Web Design",
      description:
        "Interfaces that work well on every screen size, with usability and user experience as the starting point.",
    },
    {
      title: "API & Database Integration",
      description:
        "REST APIs with Node.js and Express, connected to MongoDB through Mongoose for real, persistent data.",
    },
    {
      title: "Problem Solving",
      description:
        "Debugging complex UI and logic issues patiently until the root cause — not just the symptom — is fixed.",
    },
    {
      title: "Version Control & Teamwork",
      description:
        "Git and GitHub workflows, code reviews and agile collaboration practiced during my internship.",
    },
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
  {
    group: "Frontend",
    items: [
      { name: "HTML5", icon: "Html5" },
      { name: "CSS3", icon: "Css" },
      { name: "Tailwind CSS", icon: "Tailwindcss" },
      { name: "JavaScript", icon: "Javascript" },
      { name: "React.js", icon: "React" },
      { name: "TypeScript", icon: "Typescript" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", icon: "Nodedotjs" },
      { name: "Express.js", icon: "Express" },
      { name: "MongoDB", icon: "Mongodb" },
      { name: "Mongoose", icon: "Mongoose" },
      { name: "REST APIs", icon: null },
    ],
  },
];

export const additionalSkills: Tech[] = [
  { name: "Bootstrap", icon: "Bootstrap" },
  { name: "jQuery", icon: "Jquery" },
  { name: "Python", icon: "Python" },
  { name: "PHP", icon: "Php" },
  { name: "MySQL", icon: "Mysql" },
  { name: "Laravel", icon: "Laravel" },
  { name: "Oracle SQL", icon: null },
  { name: "Firebase", icon: "Firebase" },
  { name: "Supabase", icon: "Supabase" },
  { name: "Flutter", icon: "Flutter" },
  { name: "Git & GitHub", icon: "Github" },
  { name: "WordPress", icon: "Wordpress" },
  { name: "Figma", icon: "Figma" },
];

export const learningSkills: Tech[] = [
  { name: "Next.js", icon: "Nextdotjs" },
  { name: "React Native", icon: "React" },
];

// NOTE: each project has its OWN GitHub + live demo URL.
export const projects = [
  {
    id: 1,
    title: "Store Management Dashboard",
    summary: "Full store operations dashboard with analytics",
    description:
      "A complete store management system covering inventory, sales, purchases, returns, customers, employees, payroll and debts — with a live analytics dashboard, filterable data tables and printable reports.",
    image: storeDashboardShot,
    tech: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Vite"],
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
  {
    id: 1,
    role: "Software Engineering Intern",
    company: "Top In Town Technology",
    type: "Internship",
    period: "Jul 5, 2025 — Oct 5, 2025",
    location: "Kabul, Afghanistan",
    points: [
      "Developed and optimized front-end interfaces using React.js, TypeScript, JavaScript (ES6) and Tailwind CSS",
      "Built responsive and interactive user interfaces with a focus on usability and user experience",
      "Participated in code reviews and Agile development processes",
      "Used Git and GitHub for version control and team collaboration",
    ],
    impact:
      "Contributed to the delivery of client web projects and improved the performance of shared UI components",
    tech: ["React.js", "TypeScript", "JavaScript (ES6)", "Tailwind CSS", "Git", "GitHub"],
    certificateImage: internshipCert,
    certificateId: "TTT-003463",
  },
];

export const education = {
  school: "Rana University",
  degree: "Bachelor of Computer Science — Software Engineering",
  status: "Current",
  period: "May 2025 — Present",
  location: "Kabul, Afghanistan",
  description:
    "Studying Computer Science with a field focus on Software Engineering, while applying what I learn to real web development projects and my internship work.",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Software Engineering Principles",
    "Object-Oriented Programming",
    "Web Development Technologies",
    "Computer Networks",
    "Operating Systems",
    "Software Architecture",
  ],
};

export const languages = [
  { name: "Dari", level: "Native" },
  { name: "Pashto", level: "Beginner" },
  { name: "English", level: "Intermediate" },
];

export const vercelUrl = "https://vercel.com/sohrabmalikzada2003-8136s-projects";
export const githubUrl = "https://github.com/Sohrab-Malikzada";
export const linkedinUrl = "https://linkedin.com/in/sohrab-malikzada";

export const contact = {
  headline: "Get In Touch",
  intro:
    "Open to internships, junior roles, and collaboration on interesting projects.",
  blurb:
    "Whether you have a project in mind, want to collaborate, or are looking for a motivated MERN stack developer — I'd love to hear from you. I respond within 24 hours.",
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
      label: "Vercel",
      value: "sohrabmalikzada.vercel.app",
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

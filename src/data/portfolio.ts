import profilePhoto from '@/assets/manikanta-portfolio-preview.jpeg.asset.json';

export type Project = {
  id: number;
  title: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  live: string;
  github?: string;
};

// All portfolio content, moved verbatim from the previous components. Edit text here.


export const projects: Project[] = [
  {
    id: 0,
    title: 'BRSRNext — ESG & BRSR Compliance Platform',
    year: '2026',
    description:
      'An enterprise platform for SEBI BRSR and ESG reporting. It takes a company from data collection to evidence, audit and filing on one governed data core. Seven connected modules cover the Question Bank, Data Collection, Evidence, Audit, Reporting and Analytics, with BRSR, XBRL and PDF output. It is built multi-tenant, with four-layer tenant isolation, role-based access and audit trails behind every figure.',
    tags: ['React', 'Supabase', 'PostgreSQL', 'BRSR', 'XBRL', 'Multi-tenant', 'AI Product Building'],
    image: '/projects/brsrnextgen.jpg',
    live: 'https://brsrnextgen.com',
  },
  {
    id: 1,
    title: 'RevifyEarth — ESG Reporting & Sustainability Communication',
    year: '2026',
    description:
      'The website for Revify Private Limited\u2019s sustainability communication practice. It presents sustainability reports, report webpages and full ESG branding programs as one connected story, with solution, service and resource pages and a built-in AI assistant. The design is editorial and image-led, so complex ESG content is easy to read.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX', 'AI Assistant', 'Figma'],
    image: '/projects/revifyearth.jpg',
    live: 'https://revifyearth.com',
  },
  {
    id: 2,
    title: 'Sagility — ESG Report FY2024–25',
    year: '2025',
    description:
      'An interactive web edition of Sagility\u2019s FY2024–25 sustainability report, built as a responsive site instead of a static PDF. It has dedicated Environment, Social and Governance sections, the company\u2019s approach and key figures, a downloadable report and an ESG AI Copilot that answers questions about the report.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'LLMs', 'RAG', 'Netlify'],
    image: '/projects/sagility-esg.jpg',
    live: 'https://sagility-esg.netlify.app/',
  },
  {
    id: 3,
    title: 'QHeartNet — Quantum CNN for Heart Failure',
    year: '2026',
    description:
      'A final-year research platform that predicts heart-failure survival from eleven routine admission measurements. Cuckoo Search picks which clinical features become qubits, a compact hybrid quantum CNN learns from them, and every result is compared against classical models under the same leakage-free, stratified 5-fold cross-validation on the 299-patient UCI dataset. Users get a private history of their runs.',
    tags: ['Python', 'Quantum ML', 'CNN', 'Cuckoo Search', 'Supabase', 'React'],
    image: '/projects/qheartnet.jpg',
    live: 'https://qheartnet.vercel.app/',
  },
  {
    id: 4,
    title: 'ContextGuard — Context-Aware Access Control',
    year: '2026',
    description:
      'An academic demo of secure file sharing that keeps checking access. Each request is weighed on who is asking, from where, on which device and how they have behaved. The system then allows it, asks for a code, or blocks it, and records why. Files are encrypted with AES-256-GCM using per-file keys, passwords are hashed with Argon2, and it supports authenticator codes, role and attribute checks and an append-only audit log.',
    tags: ['React', 'Python', 'Supabase', 'AES-256-GCM', 'Argon2', 'RBAC / ABAC', 'Security'],
    image: '/projects/contextguard.jpg',
    live: 'https://contextguard-abc.vercel.app/',
  },
  {
    id: 5,
    title: '🤖 ManiAssist — AI Assistant Platform',
    year: '2026',
    description:
      'An AI-powered assistant for real-time interaction, task automation, and intelligent query handling.',
    tags: ['React', 'AI', 'automation', 'assistant', 'Supabase', 'UX'],
    image:
      'https://plus.unsplash.com/premium_photo-1725907643560-8d2dc0124337?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QW4lMjBBSS1wb3dlcmVkJTIwYXNzaXN0YW50JTIwZm9yJTIwcmVhbC10aW1lJTIwaW50ZXJhY3Rpb24lMkMlMjB0YXNrJTIwYXV0b21hdGlvbiUyQyUyMGFuZCUyMGludGVsbGlnZW50JTIwcXVlcnklMjBoYW5kbGluZy4lMjBvbiUyMHRoaXMlMjBhcHAlMjBkZXNpZ24lMjBhJTIwb25lJTIwb3V0bGV0fGVufDB8fDB8fHww',
    live: 'https://maniassist.netlify.app',
  },
  {
    id: 6,
    title: 'Teaday — Learn • Tune • Deploy',
    year: '2025',
    description:
      'A web-based learning platform for learners of all levels, with personalised learning paths, interactive lessons, real-time progress tracking and secure payment integration. Built with modern full-stack technologies for a smooth UI/UX for both students and instructors.',
    tags: ['React', 'Node.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Stripe', 'Vercel / Netlify'],
    image:
      'https://images.unsplash.com/photo-1758876016923-c4e2f72983bd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI3fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500',
    github: 'https://github.com/ManikantaYanika/learn-tune-deploy',
    live: 'https://learn-tune-deploy.lovable.app',
  },
];

export const skills = [
  'React',
  'TypeScript',
  'Java ',
  'Python',
  'supabase',
  'PostgreSQL',
  'AWS',
  'Docker',
  'Tailwind CSS',
  'Figma',
  'Git',
  'REST APIs',
  'OpenAI API',
  'LLMs',
  'RAG',
  'AI Agents',
  'Lang Chain',
  'n8n',
  'LangGraph',
  'Prompt Engineering',
  'Gradio',
  'Streamlit',
  'Ai assisted Development',
  'Product Building',
  

];

export const experiences = [
  {
    title: 'Product Developer',
    company: 'REVIFY PRIVATE LIMITED · Self-employed.',
    period: 'Jan 2025 - Present | Bengaluru, Karnataka, India (Remote)',
    description:
      'Part of the founding team developing innovative digital products for clients and internal ventures..',
    achievements: [
      'Designed and built scalable front-end components using React and TypeScript',
      'Collaborated with 7+ core team members to develop full-cycle product prototypes',
      'Integrated REST APIs and optimized application performance for responsiveness',
      'Contributed to strategic planning and UI/UX improvements to enhance product usability',
    ],
  },
  {
    title: 'AWS Intern',
    company: 'Codeworks EduTech Services Pvt Ltd · Internship.',
    period: 'Jan 2024 – Apr 2024 | Hyderabad, Telangana, India (Hybrid)',
    description:
      'Gained hands-on experience in AWS cloud technologies while supporting client infrastructure projects..',
    achievements: [
      'Worked with AWS services such as EC2, S3, and Lambda for deployment and automation',
      'Developed Python-based automation scripts for cloud resource management',
      'Configured CI/CD pipelines to streamline deployments and reduce downtime',
      'Documented and presented cloud architecture solutions to senior engineers',
    ],
  },
  {
    title: 'Java Full Stack Intern',
    company: 'JSpiders Training and Development Center · Internship',
    period: 'June 2024 – Dec 2024 | Bengaluru, Karnataka, India (On-site)',
    description:
      'Completed comprehensive Java Full Stack Development training and hands-on projects..',
    achievements: [
      'Gained expertise in Core Java, JDBC, Servlets, JSP, and Hibernate',
      'Built end-to-end full stack web applications using Java, MySQL, and React.js',
      'Worked on CRUD-based project modules focusing on backend integration',
      'Strengthened debugging, database handling, and deployment skills',
    ],
  },
  {
    title: 'Front-End Developer Intern',
    company: 'AK Technologies Pvt Ltd · Internship.',
    period: 'Sep 2023 – Dec 2023 | Hyderabad, Telangana, India',
    description:
      'Focused on building interactive and optimized web interfaces for client-based applications.',
    achievements: [
      'Developed responsive UI components using HTML, CSS, JavaScript, and React.js',
      'Enhanced site speed and performance through efficient component design',
      'Integrated APIs and ensured seamless communication between front-end and back-end',
      'Worked closely with designers and developers in an Agile environment',
    ],
  },
];

export const testimonials = [
  {
    name: 'Rahul Mehta',
    role: 'Product Manager',
    content:
      'Exceptional experience! The project was delivered with precision, creativity, and clear communication throughout.',
  },
  {
    name: 'Kailash K',
    role: 'Revify, Manager',
    content:
      'Very professional and reliable. The final product perfectly matched our vision — highly recommend working with them!',
  },
];

export const stats = [
  { label: 'Year Experience', value: 1, suffix: '+' },
  { label: 'Projects Completed', value: 10, suffix: '+' },
  { label: 'Happy Clients', value: 10, suffix: '+' },
];

export const profile = {
  name: 'MANIKANTA YANIKA',
  displayName: 'Manikanta Yanika',
  role: 'AI Product Builder & LLM Systems Developer',
  tagline: 'Building and scaling AI-powered products using LLMs, RAG, and AI agents — integrating modern AI tools, workflow automation (n8n), and vibe coding to rapidly ship real-world solutions.',
  photo: profilePhoto.url,
  email: 'yanikamanikanta24@gmail.com',
};

export const about = {
  headline: "I'm an Ai Product Builder focused on creating real-world applications, using LLMs, RAG, and agent-based systems.",
  paragraphs: [
    'I build end-to-end products — from idea and architecture to deployment — combining modern AI tools, automation workflows (n8n), and scalable full-stack systems. My work focuses on solving practical problems through intelligent systems, rapid prototyping, and clean, production-ready solutions.',
    "Throughout my journey, I've collaborated with startups and tech teams to deliver 10+ projects and support 10+ happy clients, focusing on performance, design precision, and innovation. My approach blends technology with thoughtful design — ensuring every product is efficient, engaging, and future-ready.",
  ],
};

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manikanta-yanika' },
  { label: 'GitHub', href: 'https://github.com/ManikantaYanika' },
  { label: 'Instagram', href: 'https://instagram.com/work_with_mani_' },
];

const aiIds = [3, 5];
export const categoryOf = (p: Project) => (aiIds.includes(p.id) ? 'AI' : 'Web');

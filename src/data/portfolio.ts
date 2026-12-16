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
    title: 'brsrnext — AI Product Platform',
    year: '2026',
    description:
      'An AI-powered platform designed to build and automate real-world workflows using LLMs, RAG, and agent-based systemss, Built end-to-end using React, Supabase, and LLM systems,Implemented RAG pipelines, LangChain, LangGraph, and autonomous agents,Enables intelligent automation and scalable product workflows,Designed for rapid product development from idea to deployment,',
    tags: ['React','python','supabase','Agents','LLm','RAG','vibe coding'],
    image:'https://media.istockphoto.com/id/1410400348/photo/the-hand-holds-a-neon-icon-on-the-theme-of-eco-eco-friendly-concept-3d-render.jpg?s=2048x2048&w=is&k=20&c=sxZiLsSZ7bXZXU93xEWcYI4hzZFCvhJW5CvvGU9IpHo=',
    live : 'https://brsrnext.com',

  },
  {
    id :1,
    title : '⚡ Consysto — AI Workflow & Habit System',
    year: '2026',
    description:
      'A productivity-focused AI platform for habit tracking, daily check-ins, and workflow automation.',
    tags : ['Supabase','LLMS','react','python','vibe coding'],
    image:
      'https://plus.unsplash.com/premium_photo-1684356819140-e82e7446b600?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fCVFMiU5QSVBMSUyMENvbnN5c3RvJTIwJUUyJTgwJTk0JTIwQUklMjBXb3JrZmxvdyUyMCUyNiUyMEhhYml0JTIwU3lzdGVtJTIwYmFzZWQlMjBvbiUyMHRoaXMlMjBhcHAlMjBkZXNpZ24lMjBhJTIwb25lJTIwb3V0bGV0fGVufDB8fDB8fHww',
    live : 'https://consysto.netlify.app',

  },
  {
    id:2,
    title : '🤖 ManiAssist — AI Assistant Platform',
    year: '2026',
    description:
      'An AI-powered assistant for real-time interaction, task automation, and intelligent query handling.',
    tags: ['React', 'AI', 'automation', 'assistant', 'Supabase', 'UX'],
    image :
      'https://plus.unsplash.com/premium_photo-1725907643560-8d2dc0124337?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QW4lMjBBSS1wb3dlcmVkJTIwYXNzaXN0YW50JTIwZm9yJTIwcmVhbC10aW1lJTIwaW50ZXJhY3Rpb24lMkMlMjB0YXNrJTIwYXV0b21hdGlvbiUyQyUyMGFuZCUyMGludGVsbGlnZW50JTIwcXVlcnklMjBoYW5kbGluZy4lMjBvbiUyMHRoaXMlMjBhcHAlMjBkZXNpZ24lMjBhJTIwb25lJTIwb3V0bGV0fGVufDB8fDB8fHww',
    live: 'https://maniassist.netlify.app',

  },
  {
    id: 3,
    title: 'Ecommerce Development & Web Solutions',
    year: '2025',
    description:
      'Specializing in building efficient and scalable eCommerce platforms. Focused on delivering seamless online shopping experiences with modern, user-friendly designs..',
    tags: ['React', 'Node.js', 'Supabase', 'Tailwand CSS', 'PostgreSQL', 'Stripe'],
    image:
      'https://media.istockphoto.com/id/2219589773/photo/a-tanker-truck-drives-along-a-highway-outside-the-city.jpg?s=2048x2048&w=is&k=20&c=TNiJLRKl_7GTzzffUkJGzoYilEpONl4hMCcCEA0Yuy0=',
    github: 'https://github.com/ManikantaYanika/aqua-tank-connect',
    live: 'https://aqua-tank-connect.lovable.app/',
  },
  {
    id: 4,
    title: 'SmartCommerce — Modern Web Store Solution',
    year: '2025',
    description:
      'A cloud-based e-commerce solution enabling businesses to launch and scale online stores effortlessly with real-time analytics, modern UI, and integrated payment systems.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
    image:
      'https://images.unsplash.com/photo-1644416250692-2596ef185bc5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332',
    github: 'https://github.com/KailashNathh/Teaday-Websitr',
    live: 'https://glistening-tanuki-03ed3d.netlify.app',
  },
  {
    id: 5,
    title: '“Teaday”',
    year: '2025',
    description:
      '"Designed to empower learners of all levels, Learn • Tune • Deploy is a web-based learning platform that offers personalised learning paths, interactive lessons, real-time progress tracking, and secure payment integration. Built with modern full-stack technologies to scale effortlessly and deliver a smooth UI/UX for both students and instructors.".',
    tags: [
      'React',
      'Node.js',
      'supabase',
      'PostgresSQl',
      'Tailwand CSs',
      'Stripe (for payments)',
      'Vercel/Netlify (for deployment)',
    ],
    image:
      'https://images.unsplash.com/photo-1758876016923-c4e2f72983bd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI3fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500',
    github: 'https://github.com/ManikantaYanika/learn-tune-deploy',
    live: 'https://learn-tune-deploy.lovable.app',
  },
  {
    id: 6,
    title: 'Mobile Adventure Game UI (On-the-Go)',
    year: '2024',
    description:
      'Dive into a neon-soaked cityscape where you become the BeastRunner. Equipped with glowing gadgets, you streak through towering skyscrapers, dodge laser fences and outsmart security drones. Your mission? Recover the stolen energy cores and ignite the city’s pulse again. With slick animations, reactive HUD, and immersive sound design, every run feels electric',
    tags: [
      'React',
      'Node.js',
      'supabase',
      'PostgresSQl',
      'Tailwand CSs',
      'Stripe (for payments)',
      'Maps',
      'Vercel/lovable (for deployment)',
    ],
    image:
      'https://media.istockphoto.com/id/1142340485/photo/automatic-electric-car-traffic-jam-in-china.jpg?s=1024x1024&w=is&k=20&c=HlcYtydj29_QgrdICywn8TxXgRo3n1anvykGkFeMulY=',
    live: 'https://beastdrive-glow-ui-kit.lovable.app',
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
  photo: '/hero-profile.jpg',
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

const aiIds = [0, 1, 2];
export const categoryOf = (p: Project) => (aiIds.includes(p.id) ? 'AI' : 'Web');

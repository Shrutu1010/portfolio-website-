import { Github, Linkedin, Mail, Code, Layout, Database, Server, Brush, Lightbulb, Briefcase, GraduationCap, Phone, MapPin } from 'lucide-react';

export const navLinks = [
  { id: 'home', title: 'Home', path: '/' },
  { id: 'about', title: 'About', path: '/about' },
  { id: 'projects', title: 'Projects', path: '/projects' },
  { id: 'contact', title: 'Contact', path: '/contact' },
];

export const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/Shrutu1010/' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/shruti-shingare-785451279' },
  { name: 'Email', icon: Mail, url: 'shingareshruti12@gmail.com' },
];

export const skills = [
  { name: 'Frontend Development', icon: Code, description: 'React, Next.js, Vue.js, Svelte, HTML, CSS, JavaScript, TypeScript' },
  { name: 'Backend Development', icon: Server, description: 'Node.js, Express.js, Python, Django, Flask, Go, Rust' },
  { name: 'Database Management', icon: Database, description: 'PostgreSQL, MongoDB, MySQL, Redis, Supabase' },
  { name: 'UI/UX Design', icon: Brush, description: 'Figma, Adobe XD, Sketch, Prototyping, User Research' },
  { name: 'Cloud & DevOps', icon: Lightbulb, description: 'AWS, Docker, Kubernetes, CI/CD, Vercel, Netlify' },
  { name: 'Mobile Development', icon: Layout, description: 'React Native, Flutter, Swift, Kotlin' },
];

export const experiences = [
  {
    title: 'Senior Software Engineer',
    company_name: 'Tech Innovators Inc.',
    icon: Briefcase,
    iconBg: '#38bdf8',
    date: 'Jan 2022 - Present',
    points: [
      'Led development of scalable web applications using React and Node.js, improving performance by 30%.',
      'Mentored junior developers and conducted code reviews, fostering a collaborative environment.',
      'Implemented CI/CD pipelines, reducing deployment time by 50%.',
      'Collaborated with cross-functional teams to define, design, and ship new features.',
    ],
  },
  {
    title: 'Software Developer',
    company_name: 'Creative Solutions Co.',
    icon: Briefcase,
    iconBg: '#9E7FFF',
    date: 'Mar 2019 - Dec 2021',
    points: [
      'Developed and maintained RESTful APIs for various client projects.',
      'Contributed to frontend development using Vue.js, enhancing user interfaces.',
      'Participated in agile methodologies, including daily stand-ups and sprint planning.',
      'Wrote comprehensive unit and integration tests to ensure code quality.',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Science in Computer Science',
    institution: 'University of Tech',
    icon: GraduationCap,
    iconBg: '#f472b6',
    date: 'Sep 2017 - May 2019',
    points: [
      'Specialized in Distributed Systems and Machine Learning.',
      'Thesis: "Optimizing Real-time Data Processing with Apache Kafka".',
      'GPA: 3.9/4.0',
    ],
  },
  {
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'State University',
    icon: GraduationCap,
    iconBg: '#38bdf8',
    date: 'Sep 2013 - May 2017',
    points: [
      'Focused on Web Development and Data Structures.',
      'Capstone Project: "E-commerce Platform with Microservices Architecture".',
      'Dean\'s List all semesters.',
    ],
  },
];

export const projects = [
  {
    name: 'AI-Powered Content Generator',
    description: 'A full-stack application leveraging OpenAI API to generate creative content, from blog posts to marketing copy, with user authentication and payment integration.',
    tags: [
      { name: 'React', color: 'text-blue-400' },
      { name: 'Node.js', color: 'text-green-400' },
      { name: 'OpenAI API', color: 'text-purple-400' },
      { name: 'Stripe', color: 'text-indigo-400' },
    ],
    image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    source_code_link: 'https://github.com/your-username/ai-content-generator',
    live_demo_link: 'https://ai-content-generator.vercel.app/',
  },
  {
    name: 'E-commerce Platform Redesign',
    description: 'Revamped an existing e-commerce platform with a modern UI/UX, improved product filtering, and optimized checkout flow, resulting in a 20% increase in conversion rates.',
    tags: [
      { name: 'Next.js', color: 'text-gray-400' },
      { name: 'Tailwind CSS', color: 'text-teal-400' },
      { name: 'GraphQL', color: 'text-pink-400' },
      { name: 'PostgreSQL', color: 'text-blue-600' },
    ],
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    source_code_link: 'https://github.com/your-username/ecommerce-redesign',
    live_demo_link: 'https://ecommerce-redesign.vercel.app/',
  },
  {
    name: 'Real-time Chat Application',
    description: 'A real-time chat application with user authentication, private messaging, and group chats, built with WebSockets for instant communication.',
    tags: [
      { name: 'Vue.js', color: 'text-green-500' },
      { name: 'Socket.IO', color: 'text-yellow-400' },
      { name: 'Express.js', color: 'text-gray-500' },
      { name: 'MongoDB', color: 'text-green-600' },
    ],
    image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    source_code_link: 'https://github.com/your-username/realtime-chat-app',
    live_demo_link: 'https://chat-app.vercel.app/',
  },
  {
    name: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets, featuring dynamic charts, filters, and export options, built for a financial analytics firm.',
    tags: [
      { name: 'D3.js', color: 'text-orange-400' },
      { name: 'React', color: 'text-blue-400' },
      { name: 'Python', color: 'text-yellow-500' },
      { name: 'Flask', color: 'text-gray-400' },
    ],
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    source_code_link: 'https://github.com/your-username/data-dashboard',
    live_demo_link: 'https://data-dashboard.vercel.app/',
  },
];

export const contactInfo = {
  email: 'your.email@example.com',
  phone: '+1 (123) 456-7890',
  address: '123 Dev Street, Tech City, TC 98765',
};

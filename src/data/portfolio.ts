import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  AppWindow,
  Atom,
  BrainCircuit,
  Code2,
  Database,
  Layers3,
  Smartphone,
} from 'lucide-react'

export type ProjectCategory = 'Web Development' | 'AI / Machine Learning' | 'Mobile Development' | 'Operating Systems' | 'Other'

export interface Project {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  details: string[]
  technologies: string[]
  category: ProjectCategory
  icon: LucideIcon
  visual: string
  context: string
  liveUrl?: string
  repositoryUrl?: string
  showAllTechnologies?: boolean
  featured?: boolean
}

export const profile = {
  name: 'Tahir Arshad',
  role: 'Full-Stack Developer',
  githubUrl: 'https://github.com/Tahirarshad',
  linkedInUrl: 'https://www.linkedin.com/in/tahir-arshad-5074832b7/',
  location: 'Islamabad–Rawalpindi, Pakistan',
  email: 'tahirarshad898@gmail.com',
  phone: '+92-333-1582698',
  summary:
    'I build thoughtful web applications, practical digital products and data-driven solutions. My work spans full-stack development, mobile apps, quality workflows and applied machine learning.',
  introduction:
    'Computer Science student at Bahria University Islamabad with hands-on experience building responsive interfaces, integrating backend services and developing end-to-end academic and industry projects.',
}

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const projects: Project[] = [
  {
    id: 'allen-sportswear',
    number: '01',
    title: 'Allen Sportswear',
    subtitle: 'E-commerce marketplace · 3D uniform builder',
    description:
      'A sportswear e-commerce platform with a custom 3D jersey configurator, shopping flows and management features.',
    details: [
      'Developed a full-stack sportswear e-commerce experience with product discovery and customer account features.',
      'Implemented authentication, shopping cart, wishlist, profile and order tracking workflows.',
      'Built an interactive 3D uniform customization experience using React Three Fiber and Three.js.',
      'Contributed responsive interfaces and administrative product and inventory management features.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Firebase', 'Three.js'],
    category: 'Web Development',
    icon: AppWindow,
    visual: 'jersey',
    context: 'Deployed Final Year Project',
    liveUrl: 'https://allen-sportswear.vercel.app/',
    featured: true,
  },
  {
    id: 'accreditation-dashboard',
    number: '02',
    title: 'BU Accreditation Dashboard',
    subtitle: 'Quality assurance · Role-based portal',
    description:
      'A university portal for managing accreditation processes, programme evidence, compliance and quality assurance activities.',
    details: [
      'Built a role-based workflow for administrators, programme coordinators, faculty members and reviewers.',
      'Implemented management of accreditation bodies, programmes, process stages, deliverables and compliance requirements.',
      'Added QA plans, checklists, defect tracking, project activity records and supporting evidence workflows.',
      'Integrated a backend API and Supabase/PostgreSQL data storage with authentication.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL'],
    category: 'Web Development',
    icon: Activity,
    visual: 'dashboard',
    context: 'Academic project',
    featured: true,
  },
  {
    id: 'solar-prediction',
    number: '03',
    title: 'Hybrid CNN-LSTM Solar Prediction',
    subtitle: 'Deep learning · Fuzzy logic',
    description:
      'A solar irradiance forecasting project combining a CNN-LSTM model with a fuzzy inference system for Islamabad and Rawalpindi.',
    details: [
      'Worked with five years of hourly NASA POWER weather data covering 2021–2025.',
      'Prepared meteorological features and time-series inputs for next-hour solar irradiance prediction.',
      'Implemented CNN-LSTM modelling, a fuzzy inference system and a hybrid evaluation workflow.',
      'Evaluated model performance and generated prediction visualizations and project reports.',
    ],
    technologies: ['Python', 'TensorFlow / Keras', 'CNN-LSTM', 'Fuzzy Logic', 'Pandas', 'scikit-learn'],
    category: 'AI / Machine Learning',
    icon: BrainCircuit,
    visual: 'solar',
    context: 'Academic project',
    featured: true,
  },
  {
    id: 'doctor-appointment',
    number: '04',
    title: 'Doctor Appointment App',
    subtitle: 'Cross-platform mobile application',
    description:
      'A Flutter mobile application designed to help users discover doctors and manage appointment bookings.',
    details: [
      'Developed a cross-platform mobile application using Flutter and Dart.',
      'Implemented user authentication, doctor listings, appointment booking and appointment management.',
      'Designed a responsive mobile interface and integrated Firebase services.',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase'],
    category: 'Mobile Development',
    icon: Smartphone,
    visual: 'mobile',
    context: 'Academic project',
  },
  {
    id: 'bankers-algorithm',
    number: '05',
    title: "Banker's Algorithm – Operating Systems Lab Project",
    subtitle: 'Python · Operating Systems · Deadlock avoidance',
    description:
      "A Python-based implementation of the Banker's Algorithm, an Operating Systems deadlock-avoidance technique. The project provides resource allocation management, safety checking and safe-sequence detection, with a graphical interface and supporting academic documentation.",
    details: [
      "Implements the Banker's safety algorithm and resource-request checks, granting a request only when its tentative state remains safe.",
      'Supports configurable process and resource counts, editable allocation and maximum-claim matrices, and validated system states.',
      'Calculates the Need matrix and Available resources from the current allocation and total resources.',
      'Detects safe and unsafe states, generates a safe sequence, and exposes the safety trace step by step.',
      'Includes built-in teaching scenarios and unittest coverage for calculations, safety, requests, rollback, and invalid input.',
      'Includes an academic report, algorithm explanation, test-case documentation, and viva questions.',
    ],
    technologies: ['Python', 'Operating Systems', "Banker's Algorithm", 'Deadlock Avoidance', 'GUI Development', 'Tkinter/ttk', 'unittest'],
    category: 'Operating Systems',
    icon: Layers3,
    visual: 'bankers',
    context: 'Academic Project – Source Code Available',
    repositoryUrl: 'https://github.com/Tahirarshad/Bankers-Algorithm-OS-Lab',
    showAllTechnologies: true,
  },
  {
    id: 'customer-support-system',
    number: '06',
    title: 'Customer Support System',
    subtitle: 'FAQ chatbot · Real-time support',
    description:
      'A customer support application combining frequently asked questions with real-time communication features.',
    details: [
      'Developed an FAQ chatbot to help users find answers to common questions.',
      'Implemented real-time customer support functionality using Socket.IO.',
    ],
    technologies: ['JavaScript', 'Node.js', 'Socket.IO'],
    category: 'Web Development',
    icon: Code2,
    visual: 'support',
    context: 'Academic project',
  },
  {
    id: 'mobile-banking',
    number: '07',
    title: 'Mobile Banking Application',
    subtitle: 'Console application · Account management',
    description: 'A console-based banking application for deposits, withdrawals and account management.',
    details: ['Implemented deposit, withdrawal and account-management operations using C++.'],
    technologies: ['C++', 'OOP'],
    category: 'Other',
    icon: Database,
    visual: 'code',
    context: 'Academic project',
  },
  {
    id: 'library-management',
    number: '08',
    title: 'Library Management System',
    subtitle: 'Academic systems project',
    description: 'A system for managing library book issue and return activity and related records.',
    details: ['Implemented book issue/return and record-management functionality.'],
    technologies: [],
    category: 'Other',
    icon: Database,
    visual: 'code',
    context: 'Academic project',
  },
  {
    id: 'huffman-file-compressor',
    number: '09',
    title: 'Huffman File Compressor',
    subtitle: 'Algorithms · Lossless compression',
    description: 'A file-compression project using Huffman encoding for lossless compression.',
    details: ['Implemented lossless compression using Huffman encoding.'],
    technologies: ['Huffman Encoding', 'Algorithms'],
    category: 'Other',
    icon: Code2,
    visual: 'code',
    context: 'Academic project',
  },
  {
    id: 'semester-project-management',
    number: '10',
    title: 'Semester Project Management System',
    subtitle: 'Relational database · Academic systems',
    description: 'A relational database system for managing projects, students and supervisors.',
    details: ['Designed a relational database for projects, students and supervisors using SQL and Oracle Database.'],
    technologies: ['SQL', 'Oracle Database'],
    category: 'Other',
    icon: Database,
    visual: 'code',
    context: 'Academic project',
  },
  {
    id: '3d-jersey-configurator',
    number: '11',
    title: '3D Jersey Configurator',
    subtitle: 'Interactive product customization',
    description:
      'An interactive 3D customization tool that allows users to personalize sports jerseys.',
    details: [
      'Built an interactive 3D jersey customization experience.',
      'Used React Three Fiber and Three.js to render and control the 3D product experience.',
    ],
    technologies: ['React Three Fiber', 'Three.js', 'React'],
    category: 'Web Development',
    icon: Atom,
    visual: 'jersey',
    context: 'Academic project',
  },
]

export const experience = [
  {
    role: 'Frontend Developer',
    company: 'CODESTAN',
    period: '2025 – Present',
    type: 'Industrial Final Year Project',
    bullets: [
      'Contributed to a full-stack sportswear e-commerce platform and its customer-facing shopping experience.',
      'Built responsive interfaces and features for authentication, cart, wishlist and order tracking.',
      'Worked on an admin dashboard and a custom 3D sports uniform builder using React Three Fiber.',
    ],
  },
  {
    role: 'Customer Service Representative (CSR) & Self Verifier',
    company: 'Strive BPO',
    period: '6 months',
    type: 'Medicare & ACA campaigns',
    bullets: [
      'Handled customer-facing communication in Medicare and Affordable Care Act (ACA) campaign workflows.',
      'Performed CSR and Self Verifier responsibilities, supporting customer assistance and verification processes.',
      'Built communication, active listening and accurate information-handling skills in a call-centre environment.',
    ],
  },
]

export const skillGroups = [
  {
    title: 'Frontend development',
    description: 'Building responsive, accessible and interactive user interfaces.',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'React Router', 'Framer Motion', 'Three.js'],
  },
  {
    title: 'Backend & databases',
    description: 'Connecting interfaces to APIs, authentication and data services.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Supabase', 'PostgreSQL', 'Firebase', 'SQL'],
  },
  {
    title: 'Mobile & intelligent systems',
    description: 'Cross-platform applications and applied machine-learning workflows.',
    skills: ['Flutter', 'Dart', 'Python', 'TensorFlow / Keras', 'CNN-LSTM', 'Fuzzy Logic', 'Pandas', 'scikit-learn'],
  },
  {
    title: 'Tools & practices',
    description: 'Tools and development practices used across projects.',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm', 'OOP', 'Authentication', 'Responsive UI', 'QA workflows'],
  },
]

export const education = [
  { institution: 'Bahria University Islamabad', qualification: 'Bachelor of Science in Computer Science', period: '2022 – Present' },
  { institution: 'FG Liaquat Ali Degree College', qualification: 'HSSC · Computer Science · FBISE · Grade A1', period: '2020 – 2022' },
  { institution: 'Penguin International School', qualification: 'SSC · Computer Science · FBISE · Grade A1', period: '2018 – 2020' },
]

export const training = [
  { title: 'Full Stack Web Development', provider: 'PNY Institute, Rawalpindi' },
  { title: 'Cyber Security Training', provider: 'Online' },
  { title: 'Cyber Security Webinar', provider: 'Secure Purple' },
]

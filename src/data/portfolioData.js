import {
  Activity,
  Box,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: 'Vikas Gowda JV',
  brandPrefix: 'vikas',
  brandSuffix: '.sh',
  initials: 'VG',
  title: 'Aspiring DevOps Engineer | Cloud Enthusiast',
  subtitle:
    'Building my knowledge in Linux, AWS, Automation and Cloud Infrastructure.',
  email: 'vikasgowdajv@gmail.com',
  phone: '+91 9480024122',
  phoneRaw: '9480024122',
  location: 'Bengaluru, Karnataka, India',
  linkedin: 'https://www.linkedin.com/in/vikas-gowda-jv-b6265a349',
  github: 'https://github.com/VikasGowdajv',
  languages: ['English', 'Hindi', 'Kannada'],
  focus: 'DevOps, Cloud, Linux Administration',
  profileImage: './1BI24MC162.jpg.jpeg',
  about:
    'I am an MCA graduate with a strong foundation in Linux, cloud computing, networking, and DevOps fundamentals. I have hands-on experience working with Ubuntu Linux and AWS EC2, along with knowledge of Git, GitHub, Python, and Shell scripting. I am interested in cloud infrastructure, automation, and deployment processes. I am passionate about learning new technologies and building practical solutions in the DevOps and Cloud domain.',
  resumeAbout:
    'MCA graduate with a strong foundation in Linux, cloud computing, networking, and DevOps fundamentals. Hands-on experience with Ubuntu Linux and AWS EC2, along with knowledge of Git, GitHub, Python, and Shell scripting basics. Interested in cloud infrastructure, automation, and deployment processes, with a strong willingness to learn and contribute to DevOps projects.',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const TERMINAL_TABS = [
  {
    id: 'whoami',
    label: 'whoami',
    command: 'whoami',
    output: [
      'vikas-gowda-jv',
      'Role    : Aspiring DevOps & Cloud Engineer',
      'Location: Bengaluru, Karnataka, India',
      'Degree  : MCA (2024 – 2026)',
    ],
  },
  {
    id: 'skills',
    label: 'cat skills.yml',
    command: 'cat skills.yml',
    output: [
      'cloud: [AWS EC2, EBS, VPC, S3, IAM, RDS]',
      'os: [Linux (Ubuntu), Windows]',
      'containers: [Docker (Basics), Kubernetes (Basics)]',
      'networking: [TCP/IP, DNS, SSH, IP Addressing]',
      'scripting: [Python Basics, Bash/Shell Basics]',
    ],
  },
  {
    id: 'uptime',
    label: 'uptime',
    command: 'uptime',
    output: [
      '20:44:12 up 14 days,  6:18,  1 user,  load average: 0.08, 0.12, 0.10',
      'Host: ubuntu-ec2 (ap-south-1) — Learning Lab Active',
    ],
  },
  {
    id: 'git',
    label: 'git status',
    command: 'git status',
    output: [
      'On branch main',
      'Your branch is up to date with "origin/main".',
      'nothing to commit, learning tree clean',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Operating Systems',
    icon: Monitor,
    accent: 'text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-500/40',
    skills: ['Linux (Ubuntu)', 'Windows'],
  },
  {
    title: 'Cloud Computing',
    icon: Cloud,
    accent: 'text-purple-600 dark:text-purple-400',
    border: 'hover:border-purple-500/40',
    skills: [
      'AWS Fundamentals',
      'Amazon EC2',
      'EBS',
      'VPC Fundamentals',
      'S3',
      'IAM',
      'RDS',
    ],
  },
  {
    title: 'Version Control',
    icon: GitBranch,
    accent: 'text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-500/40',
    skills: ['Git', 'GitHub'],
  },
  {
    title: 'Containerization & Orchestration',
    icon: Box,
    accent: 'text-purple-600 dark:text-purple-400',
    border: 'hover:border-purple-500/40',
    skills: ['Docker (Basics)', 'Kubernetes (Basics)'],
  },
  {
    title: 'Networking',
    icon: Network,
    accent: 'text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-500/40',
    skills: ['TCP/IP', 'DNS', 'IP Addressing', 'SSH', 'LAN/WAN'],
  },
  {
    title: 'Scripting',
    icon: Code2,
    accent: 'text-purple-600 dark:text-purple-400',
    border: 'hover:border-purple-500/40',
    skills: ['Python Basics', 'Bash/Shell Scripting Fundamentals'],
  },
  {
    title: 'Linux Administration',
    icon: Server,
    accent: 'text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-500/40',
    skills: [
      'User and Group Management',
      'File Permissions',
      'Process Management',
      'Disk Monitoring',
      'Memory Monitoring',
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    accent: 'text-purple-600 dark:text-purple-400',
    border: 'hover:border-purple-500/40',
    skills: ['MySQL', 'SQL Basics'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    accent: 'text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-500/40',
    skills: ['VS Code'],
  },
];

export const EXPERIENCE_DATA = [
  {
    role: 'Cybersecurity Intern',
    company: 'Vevion Technology Service Pvt Ltd',
    duration: 'February 2026 – May 2026',
    responsibilities: [
      'Developed and tested secure web applications with authentication, Role-Based Access Control (RBAC), and session management.',
      'Identified, analyzed, and resolved application issues through debugging and troubleshooting.',
      'Applied OWASP security practices.',
      'Collaborated with team members to resolve technical issues.',
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: 'Secure vs Vulnerable Web Application',
    icon: ShieldCheck,
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'Developed a secure and vulnerable college portal to understand web application security and demonstrate common security vulnerabilities.',
    features: [
      'Authentication and session management.',
      'Role-based access control.',
      'Demonstration of common web vulnerabilities.',
      'Secure coding practices.',
      'Application testing and debugging.',
    ],
  },
  {
    id: 2,
    title: 'Heart Attack Risk Prediction Using Retinal Images',
    icon: Activity,
    tech: ['Python', 'Machine Learning', 'Image Processing'],
    description:
      'Built a machine learning model using retinal images and image processing techniques to predict heart attack risk.',
    features: [
      'Image preprocessing.',
      'Feature extraction.',
      'Machine learning-based prediction.',
      'Model testing and performance optimization.',
    ],
  },
];

export const RESUME_LAB_PROJECTS = [
  {
    title: 'Secure vs Vulnerable Web Application (PHP, MySQL)',
    bullets: [
      'Developed a secure and vulnerable college portal using PHP, MySQL, HTML, CSS, and JavaScript.',
      'Implemented authentication, session management, and basic web security practices.',
      'Tested application modules and demonstrated common web vulnerabilities and secure coding techniques.',
    ],
  },
  {
    title: 'Heart Attack Risk Prediction using Retinal Images (Python)',
    bullets: [
      'Built a machine learning model using Python and image processing techniques.',
      'Performed data preprocessing and feature extraction for prediction accuracy.',
      'Optimized model performance through testing and analysis.',
    ],
  },
  {
    title: 'AWS Cloud and Linux Administration Lab | AWS EC2, Linux (Ubuntu)',
    bullets: [
      'Deployed and managed an Ubuntu Linux environment on an Amazon EC2 instance.',
      'Practiced Linux administration, including file management, user management, permissions, and system monitoring.',
      'Explored AWS infrastructure concepts, including EC2, EBS, S3, IAM, RDS and VPC.',
      'Performed basic server and network troubleshooting using Linux commands.',
    ],
  },
];

export const EDUCATION_DATA = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Bangalore Institute of Technology, Bengaluru',
    period: '2024 – 2026',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Vidyavahini First Grade College, Tumkur',
    period: '2021 – 2024',
  },
];

export const CERTIFICATIONS_DATA = [
  {
    category: 'Networking Certification',
    title: 'Cisco – Networking Fundamentals',
    description:
      'Issued by Cisco covering core networking concepts and fundamentals.',
  },
];

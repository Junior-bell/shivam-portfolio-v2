export const personalInfo = {
  name: "Shivam Wagh",
  role: "Java Full Stack Developer",
  location: "Pune, India",
  email: "waghshivam322@gmail.com",
  phone: "+91 7548559595",
  linkedin: "https://linkedin.com/in/shivam-w-1969ab2ab",
  github: "https://github.com/Junior-bell",
  resume: "/ShivamResume.pdf",
  about: [
    "I am a Java Full Stack Developer passionate about building scalable backend systems and modern responsive web applications using Java, Spring Boot, React, Oracle Database, REST APIs, and modern frontend technologies.",
    "I enjoy solving real-world problems with clean architecture and intuitive user experiences. I continuously improve my skills through projects, DSA, and learning new technologies.",
  ],
  stats: [
    { label: "Experience", value: "3+ Years" },
    { label: "Projects", value: "10+" },
    { label: "Technologies", value: "15+" },
    { label: "Certifications", value: "5+" },
  ],
}

export const skills = {
  Frontend: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  Backend: ["Java", "Spring Boot", "Hibernate", "JPA", "REST APIs"],
  Database: ["Oracle Database", "MySQL"],
  Tools: ["Git", "GitHub", "Linux", "Maven", "Postman", "VS Code"],
}

export const projects = [
  {
    id: 1,
    title: "Food Delivery App",
    status: "BETA",
    description:
      "Real-time food ordering platform with live tracking, socket-based updates, and a full restaurant management dashboard.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/Junior-bell/food-delivery-app",
    live: "https://shivam-food-delivery-vercel.app/",
    features: [
      "Real-time order tracking",
      "Restaurant management dashboard",
      "Socket-based live updates",
      "User authentication",
    ],
  },
  {
    id: 2,
    title: "Task Management System",
    status: "DEV",
    description:
      "Project management tool with user authentication, role-based access, and real-time task synchronization across teams.",
    techStack: ["Java", "Spring Boot", "Angular", "MongoDB", "Docker"],
    github: "https://github.com",
    live: "https://example.com",
    features: [
      "Role-based access control",
      "Real-time task sync",
      "Team collaboration",
      "Docker containerized",
    ],
  },
  {
    id: 3,
    title: "Weather Application",
    status: "LIVE",
    description:
      "Responsive weather dashboard with real-time data from OpenWeather API, location detection, and 7-day forecasts.",
    techStack: ["JavaScript", "React", "Node.js", "OpenWeather API"],
    github: "https://github.com/Junior-bell/Weather-App",
    live: "https://shivam-weather.vercel.app/",
    features: [
      "Real-time weather data",
      "Location detection",
      "7-day forecast",
      "Responsive design",
    ],
  },
  {
    id: 4,
    title: "Fitness Tracker",
    status: "DEV",
    description:
      "Mobile-first workout and nutrition tracker with progress charts, goal setting, and Firebase authentication.",
    techStack: ["Java", "Android", "Firebase", "Material Design"],
    github: "https://github.com",
    live: "https://example.com",
    features: [
      "Workout tracking",
      "Nutrition logging",
      "Progress charts",
      "Firebase auth",
    ],
  },
]

export const experience = [
  {
    id: 1,
    role: "Full Stack Java Developer",
    organization: "Self-Directed / Freelance",
    period: "2024 -- Present",
    description: [
      "Built full-stack CRUD apps using Spring Boot, Maven, Oracle DB, and React",
      "Designed RESTful APIs with JPA/Hibernate",
      "Git & GitHub workflows for version control",
      "Deployed applications on Vercel and GitHub Pages",
      "Daily DSA practice and system design learning",
    ],
  },
  {
    id: 2,
    role: "Production Associate",
    organization: "Vishay Components Pvt. Ltd. -- Pune",
    period: "2019 -- 2021",
    description: [
      "Operated precision machinery for electronic component manufacturing",
      "Maintained ISO-compliant documentation",
      "Collaborated with QA teams for quality assurance",
      "Upskilled in Java, Spring Boot, Git, and SQL alongside full-time work",
    ],
  },
]

export const education = [
  {
    id: 1,
    degree: "Bachelor of Engineering (BE)",
    field: "Electronics & Telecommunication",
    institution: "Dr. Babasaheb Ambedkar Marathwada University",
    year: "2023",
  },
  {
    id: 2,
    degree: "Diploma of Engineering (DE)",
    field: "Electronics & Telecommunication",
    institution: "Government Polytechnic Sambhajinagar",
    year: "2018",
  },
]

export const certifications = [
  {
    id: 1,
    title: "Java Full Stack Development",
    issuer: "Self-Paced Certification Program",
    year: "2024",
    description: "Comprehensive training in Java, Spring Boot, Hibernate, React, and REST API development.",
  },
]

export const achievements = [
  {
    id: 1,
    title: "Full Stack Development",
    description: "Completed comprehensive full stack development training with hands-on projects",
  },
  {
    id: 2,
    title: "DSA Practice",
    description: "Active daily practice of Data Structures and Algorithms",
  },
  {
    id: 3,
    title: "Open Source",
    description: "Active contributor on GitHub with multiple projects",
  },
]

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

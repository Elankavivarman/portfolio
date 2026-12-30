export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const personalInfo = {
  name: "Elankavivarman AE",
  callsign: "ELANKAVI // DEV_01",
  role: "Full Stack Developer",
  headline: "BUILDING FULL-STACK WEB APPLICATIONS",
  subheadline:
    "B.Tech IT graduate (2026) with 12 weeks of internship experience delivering MERN stack applications, RESTful APIs, JWT authentication, and responsive interfaces.",
  status: "ONLINE // OPEN TO WORK",
  location: "Bengaluru, Karnataka",
  coordinates: "12.9716° N, 77.5946° E",
  phone: "+91 8015832321",
  bio: "Information Technology graduate (B.Tech, 2026) with 12 weeks of Full Stack Web Developer internship experience. Skilled in building MERN stack applications with RESTful APIs, JWT authentication, and responsive interfaces. Seeking an entry-level Full Stack Developer role to deliver reliable, user-focused software.",
  email: "elankavivarman@gmail.com",
  github: "https://github.com/Elankavivarman",
  linkedin: "https://linkedin.com/in/elankavivarman",
  linkedinLabel: "Elankavi Varman AE",
  availabilityNote:
    "Open to entry-level Full Stack Developer roles, software engineering opportunities, and collaborative web projects.",
};

export const navLinks = [
  { id: "home", label: "01 // HOME", href: "#home" },
  { id: "about", label: "02 // ABOUT", href: "#about" },
  { id: "projects", label: "03 // PROJECTS", href: "#projects" },
  { id: "journey", label: "04 // JOURNEY", href: "#journey" },
  { id: "contact", label: "05 // CONTACT", href: "#contact" },
];

export const metrics = [
  { label: "INTERNSHIP", value: "12 WEEKS" },
  { label: "REST_APIS_BUILT", value: "20+ ENDPOINTS" },
  { label: "CORE_STACK", value: "MERN / JAVA / SQL" },
  { label: "EDUCATION", value: "B.TECH IT · 2026" },
];

export const dossierDetails = [
  { label: "FULL_NAME", value: "Elankavivarman AE" },
  { label: "ROLE", value: "Full Stack Developer" },
  { label: "DEGREE", value: "B.Tech IT (2022–2026) · CGPA 7.4" },
  { label: "INSTITUTION", value: "Adithya Institute of Technology, Coimbatore" },
  { label: "EXPERIENCE", value: "12-Week Intern · Adventure Technology" },
  { label: "BASE_LOCATION", value: "Bengaluru, Karnataka" },
];

export const languagesSpoken = [
  { name: "Tamil", level: "Native" },
  { name: "English", level: "Upper Intermediate" },
];

export const softSkills = ["Problem Solving", "Quick Learning", "Adaptability"];

export const skillCategories = [
  {
    category: "LANGUAGES",
    skills: ["Python", "Java", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "FRAMEWORKS_&_LIBRARIES",
    skills: ["React.js", "Node.js", "Express.js", "Multer", "Vite"],
  },
  {
    category: "DATABASES_&_TOOLS",
    skills: ["MongoDB", "MySQL", "Git & GitHub", "Postman", "VS Code", "HackerRank"],
  },
  {
    category: "CORE_CONCEPTS",
    skills: [
      "RESTful APIs",
      "JWT Authentication",
      "Role-Based Access",
      "Responsive Web Design",
    ],
  },
];

export const projects = [
  {
    id: "project-1",
    index: "PRJ_01",
    title: "FundForge",
    subtitle: "Crowdfunding Platform",
    role: "Full Stack Developer",
    period: "2025",
    blueprint: "fundforge",
    description:
      "Full-stack crowdfunding platform with dedicated role-based dashboards for Supporters, Trusts, and Admins — covering verified trust onboarding, real-time donation tracking, and proof-backed withdrawals.",
    highlights: [
      "Built a full-stack platform with dedicated, role-based dashboards for Supporters, Trusts, and Admins.",
      "Implemented JWT authentication, secure signup, and an admin approval workflow for trust onboarding.",
      "Developed a donation system for verified trusts with real-time balance tracking and monthly analytics.",
      "Designed fund request and withdrawal modules with Multer uploads, status tracking, and admin review.",
      "Created an admin panel for platform statistics, trust verification, and financial transaction oversight.",
      "Integrated 20+ RESTful API endpoints with proof-document storage and CORS-secured communication.",
    ],
    stats: [
      { label: "DASHBOARDS", value: "3 ROLES" },
      { label: "API_SURFACE", value: "20+ REST" },
      { label: "AUTH_MODEL", value: "JWT + RBAC" },
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Multer", "Vite"],
    githubUrl: "https://github.com/Elankavivarman",
    liveUrl: null,
    image: "project-1",
  },
  {
    id: "project-2",
    index: "PRJ_02",
    title: "Team Collab",
    subtitle: "Team Collaboration Platform",
    role: "MERN Stack Developer",
    period: "MERN Stack",
    blueprint: "teamcollab",
    description:
      "Collaborative web application featuring file sharing, task assignment, and real-time status updates through responsive workflow dashboards backed by RESTful APIs and MongoDB.",
    highlights: [
      "Developed a team collaboration application featuring file sharing, task assignment, and real-time status updates.",
      "Designed responsive, intuitive dashboards to streamline team workflow management.",
      "Built RESTful APIs and integrated MongoDB for secure data storage and management.",
      "Collaborated with team members using Git and GitHub for version control and project coordination.",
    ],
    stats: [
      { label: "WORKFLOW", value: "TASKS + FILES" },
      { label: "UPDATES", value: "REAL-TIME" },
      { label: "STACK", value: "MERN" },
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "Git & GitHub"],
    githubUrl: "https://github.com/Elankavivarman",
    liveUrl: null,
    image: "project-2",
  },
];

export const journeyFilters = ["ALL", "TRAINING", "EXPERIENCE", "EDUCATION"];

export const journeyTimeline = [
  {
    category: "TRAINING",
    period: "SEP 2026 – MAR 2027",
    duration: "6 Months",
    title: "Full Stack Development Training",
    organization: "TAP Academy, Bengaluru",
    organizationUrl: "https://thetapacademy.com/",
    description:
      "Currently pursuing a six-month intensive placement training program covering Java, SQL, HTML, CSS, and JavaScript.",
    highlights: [
      "Developing Java programming skills, including object-oriented programming concepts and problem-solving.",
      "Learning SQL to work with relational databases, write queries, and perform data operations.",
      "Building front-end development skills with HTML, CSS, and JavaScript to create responsive web interfaces.",
    ],
    tags: ["Java", "SQL", "HTML", "CSS", "JavaScript", "Placement Training"],
  },
  {
    category: "EXPERIENCE",
    period: "12 WEEKS",
    duration: "Internship",
    title: "Full Stack Web Developer Intern",
    organization: "Adventure Technology",
    organizationUrl: null,
    description:
      "Hands-on full-stack internship contributing to responsive front-end interfaces, REST API integration, database features, and team version control.",
    highlights: [
      "Developed responsive web applications using HTML, CSS, JavaScript, and React.js.",
      "Supported back-end development and REST API integration using Node.js and Express.js.",
      "Utilized MongoDB and MySQL databases to enable dynamic web application features.",
      "Managed source code and project tasks using Git and GitHub.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Git & GitHub"],
  },
  {
    category: "EDUCATION",
    period: "2022 – 2026",
    duration: "CGPA: 7.4",
    title: "B.Tech in Information Technology",
    organization: "Adithya Institute of Technology, Coimbatore, Tamil Nadu",
    organizationUrl: null,
    description:
      "Undergraduate degree in Information Technology with focus on software development, web technologies, databases, and engineering fundamentals.",
    highlights: [],
    tags: ["B.Tech IT", "CGPA: 7.4", "Coimbatore"],
  },
  {
    category: "EDUCATION",
    period: "HIGHER SECONDARY",
    duration: null,
    title: "Higher Secondary Education",
    organization: "Jayam Vidhyalaya Matriculation School, Dharmapuri",
    organizationUrl: null,
    description:
      "Completed higher secondary schooling in Dharmapuri, Tamil Nadu.",
    highlights: [],
    tags: ["Higher Secondary", "Dharmapuri"],
  },
];

export const contactData = {
  title: "INITIATE_COMMUNICATION",
  subtitle: "Let's build reliable, user-focused software together.",
  statusNote: "COMM_CHANNEL: ACTIVE // OPEN TO OPPORTUNITIES",
  // Zero-config direct email endpoint (sends straight to personalInfo.email via FormSubmit AJAX).
  // After the very first submission, click the one-time "Activate Form" link sent to your inbox.
  formSubmitEndpoint: "https://formsubmit.co/ajax/elankavivarman@gmail.com",
  // Optional: fill these if you prefer EmailJS instead of FormSubmit.
  serviceId: "service_portfolio",
  templateId: "template_contact",
  publicKey: "user_public_key",
};

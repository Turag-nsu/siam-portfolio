// Personal Information
export const personalInfo = {
  name: "Neazmul Mowla",
  title: "Research Assistant, Computer Science Graduate",
  affiliation: "Department of Electrical and Computer Engineering, North South University",
  location: "Dhaka, Bangladesh",
  email: "neazmul.mowla@northsouth.edu",
  phone: "+880 1627692428",
  orcidId: "0009-0006-3212-0658",
  linkedin: "https://www.linkedin.com/in/neazmul-mowla/",
  portfolioLab: "https://sites.google.com/northsouth.edu/mahzabeenlab/home?authuser=0",
  bio: "Passionate researcher specializing in Machine Learning, Deep Learning for Medical Applications, and Human-Computer Interaction. Currently pursuing cutting-edge research in healthcare technology and AI applications.",
  profileImage: "/images/profile.jpg",
  resumeUrl: "/documents/neazmul-mowla-resume.pdf"
};

// Education
export const education = {
  degree: "BSc in Computer Science & Engineering",
  university: "North South University",
  period: "2020–2024",
  details: "Focused on Machine Learning, Computer Vision, and Software Engineering"
};

// Research Experience
export const researchExperience = {
  position: "Research Assistant",
  lab: "Mahzabeen Lab",
  supervisor: "Dr. Fariah Mahzabeen",
  focusAreas: [
    "Machine Learning & Deep Learning for Medical Applications",
    "Human-Computer Interaction",
    "Data Collection & Analysis",
    "Literature Review & Research Writing",
    "Project Management"
  ]
};

// Ongoing Research Projects
export const ongoingResearch = [
  {
    id: "1",
    title: "Accessibility of Wearable Technology for Elderly People",
    status: "Under Review",
    journal: "JMIR Aging",
    description: "Investigating the accessibility challenges and solutions for wearable technology adoption among elderly populations."
  },
  {
    id: "2",
    title: "Heat-Related Illness Risk Classification using ML & XAI",
    status: "Under Review",
    journal: "Complex Intelligent Systems",
    description: "Developing machine learning models with explainable AI for predicting heat-related illness risks."
  },
  {
    id: "3",
    title: "Mental Health Risk Assessment using ML",
    status: "In Progress",
    journal: "TBD",
    description: "Creating predictive models for early detection of mental health risks using machine learning techniques."
  },
  {
    id: "4",
    title: "Reinforcement Learning for UAV Pathfinding with IoT",
    status: "In Progress",
    journal: "TBD",
    description: "Implementing reinforcement learning algorithms for optimized UAV navigation in IoT-enabled environments."
  },
  {
    id: "5",
    title: "Review of UAVs + ML for Smart Agriculture",
    status: "In Progress",
    journal: "TBD",
    description: "Comprehensive review of UAV applications and machine learning integration in smart agriculture systems."
  }
];

// Publications
export const publications = [
  {
    id: "1",
    year: "2025",
    title: "A Lightweight Deep Learning Model for Retinopathy of Prematurity Classification in eHealth Applications",
    venue: "21st International Conference on Wireless Communications and Mobile Computing",
    status: "Accepted",
    doi: "",
    type: "Conference"
  },
  {
    id: "2",
    year: "2024",
    title: "Classification Precision in Endodontic Imaging using Enhanced VGG-19 and FPN",
    venue: "IEEE TENCON 2024",
    status: "Published",
    doi: "10.1109/TENCON61640.2024.10902874",
    type: "Conference"
  },
  {
    id: "3",
    year: "2023",
    title: "Internet of Things and Wireless Sensor Networks for Smart Agriculture Applications: A Survey",
    venue: "IEEE Access, Vol. 11, pp. 145813–145852",
    status: "Published",
    doi: "10.1109/access.2023.3346299",
    type: "Journal"
  }
];

// Industrial Experience
export const industrialExperience = [
  {
    id: "1",
    company: "Grameenphone Ltd.",
    division: "Governance Department, IT Division",
    period: "2023",
    responsibilities: [
      "Quality Assurance for digital products",
      "Testing configurations (minute/data packs)",
      "Documentation for audits",
      "Compliance checks"
    ]
  }
];

// Technical Skills
export const technicalSkills = {
  languages: ["C", "Python", "JavaScript", "TypeScript"],
  libraries: ["PyTorch", "TensorFlow", "Keras", "Pandas", "NumPy", "React", "Next.js"],
  tools: ["Overleaf", "MS Office", "GraphPad", "SPSS", "Git", "Docker"],
  domains: ["Machine Learning", "Deep Learning", "Computer Vision", "Web Development", "Data Analysis"]
};

// Research Interests
export const researchInterests = [
  "Machine Learning & Deep Learning (especially CNNs for medical imaging)",
  "Large Language Models (LLMs)",
  "Human-Computer Interaction (HCI)",
  "Internet of Things (IoT) for Agriculture & Medicine",
  "Computer Vision",
  "Explainable AI (XAI)"
];

// Referee
export const referee = {
  name: "Dr. Fariah Mahzabeen",
  title: "Assistant Professor, ECE",
  institution: "North South University",
  credentials: "Ph.D., Postdoc – Stanford University",
  email: "fariah.mahzabeen01@northsouth.edu"
};

// Social Links
export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/neazmul-mowla/",
    icon: "linkedin"
  },
  {
    name: "ORCID",
    url: "https://orcid.org/0009-0006-3212-0658",
    icon: "orcid"
  },
  {
    name: "Research Lab",
    url: "https://sites.google.com/northsouth.edu/mahzabeenlab/home?authuser=0",
    icon: "lab"
  },
  {
    name: "Email",
    url: "mailto:neazmul.mowla@northsouth.edu",
    icon: "mail"
  }
];

// Default blog posts (can be managed through admin panel)
export const defaultBlogs = [
  {
    id: "1",
    title: "Deep Learning in Medical Imaging: A Personal Journey",
    excerpt: "Exploring how deep learning is revolutionizing medical diagnosis and my research contributions to this field.",
    content: `# Deep Learning in Medical Imaging: A Personal Journey

Medical imaging has always fascinated me, especially how artificial intelligence can help doctors make better decisions...

## The Challenge

Medical imaging presents unique challenges...

## Our Approach

In our recent work on retinopathy classification...

## Results and Impact

The results were promising...`,
    author: "Neazmul Mowla",
    publishedAt: "2024-12-15",
    tags: ["Machine Learning", "Medical Imaging", "Deep Learning"],
    image: "/images/blog/medical-ai.jpg",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "The Future of Human-Computer Interaction",
    excerpt: "Discussing emerging trends in HCI and how they're shaping the future of technology interaction.",
    content: `# The Future of Human-Computer Interaction

Human-Computer Interaction is evolving rapidly...`,
    author: "Neazmul Mowla",
    publishedAt: "2024-12-10",
    tags: ["HCI", "Future Tech", "Research"],
    image: "/images/blog/hci-future.jpg",
    readTime: "7 min read"
  }
];

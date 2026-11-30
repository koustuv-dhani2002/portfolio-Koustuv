export const profile = {
  name: "Koustuv",
  fullName: "Koustuv Dhani",
  firstName: "Koustuv",
  lastName: "Dhani",
  wordmark: "KOUSTUV",
  email: "koustuvdhani@gmail.com",
  location: "Electronics City, Bengaluru, KA",
  linkedin: "https://www.linkedin.com/in/koustuv-dhani-838151225/",
  github: "https://github.com/koustuv-dhani2002",
  githubUsername: "koustuv-dhani2002",
  medium: "https://medium.com/@koustuvdhani",
  sourceCode: "https://github.com/koustuv-dhani2002/portfolio-Koustuv",
  resume: "/resume.pdf",
  statement: {
    line1: "Liferay Backend Developer & Solutions Specialist.",
    line2: "Engineering enterprise architectures for scale.",
  },
  bio: "Liferay Backend Developer with 3+ years of full-time experience at Liferay India (Global Services Team). Skilled in Liferay DXP 7.4, Java, OSGi, portal migrations, and high-performance cloud solutions.",
  editorialAbout: [
    "Part backend architect.",
    "Part performance detective.",
    "Always engineering for scale.",
  ],
  aboutParagraphs: [
    "As a Liferay Backend Developer at Liferay India Pvt. Ltd. (Global Services Team), I specialize in enterprise portal architectures, OSGi module development, and large-scale migrations to Liferay DXP 7.4. I focus on high-availability deployments, VAPT/SAST security hardening, and performance diagnostics.",
    "From diagnosing complex memory leaks via heap dump analysis to engineering Spring Boot microservices and modular Client Extensions, I build reliable, production-grade solutions for global enterprise clients.",
  ],
  interests: [
    "Liferay DXP 7.4",
    "Java & Spring Boot",
    "OSGi Architecture",
    "Portal Migrations",
    "Client Extensions & Objects",
    "Elasticsearch & SSO",
    "VAPT & SAST Security",
    "Heap Dump & Log Analysis",
    "Cloud PaaS/SaaS",
    "Microservices & Docker",
  ],
};

export type Experience = {
  role: string;
  company: string;
  dates: string;
  description: string;
  current: boolean;
};

// Manually reviewed public LinkedIn profile; not an automatic sync.
export const linkedinSnapshot = {
  source: profile.linkedin,
  checkedAt: "2026-11-22",
  note: "Verified professional experience from Koustuv Dhani's resume and LinkedIn profile.",
};

export const chapters = [
  {
    company: "Liferay India Pvt. Ltd.",
    focus: "Enterprise Portal & Backend Engineering",
    period: "2023 — Present",
  },
];

export const experience: Experience[] = [
  {
    role: "Associate Product Support Engineer",
    company: "Liferay India Pvt. Ltd.",
    dates: "Apr 2024 – Present",
    description:
      "Resolved 100+ customer issues/quarter across Liferay DXP, performance bottlenecks, and PaaS/SaaS deployments. Diagnosed memory leaks and performance degradations via heap dumps and log analysis. Guided enterprise clients to adopt OOTB features in 40%+ of escalations and provided OSGi hotfixes.",
    current: true,
  },
  {
    role: "Associate Consultant",
    company: "Liferay India Pvt. Ltd.",
    dates: "Aug 2023 – Apr 2024",
    description:
      "Developed 10+ Liferay Custom MVC Portlet Modules. Led end-to-end enterprise portal migration from DXP 7.1 to 7.4, auditing all modules, upgrading themes, and replacing legacy hooks with OOTB solutions. Executed VAPT/SAST remediation, patched Spring Framework CVEs, reduced ticket turnaround via Glowroot monitoring, and shipped Client Extensions.",
    current: false,
  },
  {
    role: "Backend Intern",
    company: "Liferay India Pvt. Ltd.",
    dates: "Jan 2023 – Jul 2023",
    description:
      "Fixed defects in OOTB and custom OSGi modules, developed portlets, created developer workflow documentation, and collaborated with cross-functional squads across 3 active enterprise projects.",
    current: false,
  },
];

export const education = [
  {
    institution: "ITER, Bhubaneswar",
    qualification: "B.Tech, Computer Science & Engineering",
    dates: "2019 – 2023",
    status: "completed",
    expectedCompletion: "2023-06",
    activities: ["CGPA: 8.09 / 10"],
    description:
      "Specialized in Computer Science, Distributed Systems, and Enterprise Application Development.",
  },
  {
    institution: "Jupiter Science Higher Secondary School, Bhubaneswar",
    qualification: "HSC, Science",
    dates: "2017 – 2019",
    status: "past",
    activities: ["Score: 69%"],
    description:
      "Higher Secondary Certificate focusing on Science and Mathematics.",
  },
] as const;

export const certifications = [
  "Building Enterprise Websites with Liferay",
  "Liferay DXP 7.4 – Mastering Workspace & Tooling",
  "Liferay DXP 7.4 – Mastering Backend Client Extensions",
  "Docker for the Absolute Beginner",
] as const;

export const technicalSkills = [
  {
    category: "Languages",
    items: "Java, JSP, Servlets, Spring Boot, React.js, JavaScript, HTML5, CSS3, REST APIs",
  },
  {
    category: "Liferay Stack",
    items:
      "Liferay DXP 7.4/7.2/7.1, Commerce, Cloud PaaS/SaaS, Service Builder, Client Extensions, Liferay Objects, Fragments, MVC Portlets, Theme Builder, Liferay APIs, OOTB Features",
  },
  {
    category: "Dev Tools",
    items:
      "Git, Docker, Gradle, Blade CLI, IntelliJ IDEA, Eclipse, VS Code, Glowroot, Heap Dump Analysis, Log Analysis",
  },
  {
    category: "Integration & Infra",
    items:
      "Elasticsearch, SSO, LDAP, IAM, Clustering, SSL/TLS, JSONWS, Microservices, CI/CD, DevOps Collaboration",
  },
] as const;

export const featuredProjects = [
  {
    repo: "enterprise-client-portal",
    title: "Enterprise Portal Architecture & Integration",
    category: "LIFERAY DXP / SPRING BOOT / ELASTICSEARCH",
    art: "system",
    description:
      "Engineered customer-facing modules, VAPT audit remediation, SSO/LDAP integration, and Spring-based microservices as Client Extensions with zero-downtime deployments.",
  },
  {
    repo: "enterprise-portal-upgrade",
    title: "Large-Scale Portal Modernization (DXP 7.1 → 7.4)",
    category: "OSGi / UPGRADE PLANNER / ARCHITECTURE",
    art: "vision",
    description:
      "Audited, refactored, and migrated 10+ custom OSGi modules to Liferay DXP 7.4 U92, modernizing portal themes and replacing legacy customizations with OOTB capabilities.",
  },
  {
    repo: "client-extensions-objects",
    title: "Client Extension & Object-Based Architecture",
    category: "REACT.JS / LIFERAY OBJECT API / FRONTEND & BACKEND",
    art: "sound",
    description:
      "Architected React-based dynamic workflow forms and settings panels using Client Extensions and Liferay Objects for scalable, high-performance data handling.",
  },
] as const;

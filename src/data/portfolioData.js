// ============================================================
// portfolioData.js — Induja Putta's Portfolio Data
// This one file controls ALL the text and links on the website.
// ============================================================

import restaurantExecImg from "../assets/projects/restaurant-dashboard/executive-overview.jpg";
import restaurantProfitImg from "../assets/projects/restaurant-dashboard/profitability-investigation.jpg";
import restaurantMenuImg from "../assets/projects/restaurant-dashboard/menu-operations.jpg";
import restaurantInsightsImg from "../assets/projects/restaurant-dashboard/insights-recommendations.jpg";
import hrOverviewImg from "../assets/projects/hr-dashboard/hr-workforce-overview.png";
import hrSalaryImg from "../assets/projects/hr-dashboard/salary-experience.png";
import hrDeptImg from "../assets/projects/hr-dashboard/department-experience.png";
import hrInsightsImg from "../assets/projects/hr-dashboard/insights-recommendations.jpg";

export const personalInfo = {
  name: "Induja Putta",
  firstName: "Induja Putta",
  brandName: "Induja Putta", // shown in the preloader, navbar and footer
  title: "Data Analyst",
  location: "Hyderabad",
  phone: "9182151808",
  emails: {
    primary: "indujaputtaputta@gmail.com",
    secondary: "",
  },
  summary:
    "Computer Science – Data Science graduate with hands-on training in Data Analytics, including Python, SQL, Excel, Statistics, and Power BI. Interested in exploring datasets, identifying patterns, and transforming data into meaningful insights to support data-driven decision-making.",
  resumeUrl: "https://drive.google.com/file/d/1teS7cWUAEXdkO-nf6pZh9S_5uq449Rnm/view?usp=sharing",
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/IndujaPutta",
  linkedin: "https://www.linkedin.com/in/indujaputta",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Induja Putta",
  titleHighlight: "Data Analyst",
  subtitle:
    "Data Science Graduate skilled in Python, SQL, Excel, Power BI, Tableau, and Statistics with the ability to analyze data and generate meaningful insights.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:indujaputtaputta@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: {
    text: "Download Resume",
    href: "https://drive.google.com/file/d/1teS7cWUAEXdkO-nf6pZh9S_5uq449Rnm/view?usp=sharing",
  },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is allowed here (it is rendered with dangerouslySetInnerHTML) — keep it YOUR OWN trusted text.
  bio: `Hi, my name is <span class="text-black text-xl font-black ml-1 tracking-wide uppercase">Induja Putta</span>, a Computer Science graduate specializing in Data Science based in Hyderabad. I have hands-on training in Data Analytics through the placement training program at TAP Academy, working with Python, SQL, Excel, Statistics, Pandas, NumPy, Matplotlib, Seaborn, and Power BI. I enjoy exploring datasets, identifying patterns, and extracting meaningful insights to solve real-world problems as a Data Analyst.`,
  techStack: ["Python", "SQL", "Power BI", "Excel"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn raw data into actionable insights",
  description:
    "A structured analytical workflow from exploring datasets to delivering clear visual findings.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Explore datasets, define analytical questions, and identify patterns or data quality gaps.",
    },
    {
      number: "02",
      title: "Design",
      text: "Structure cleaning pipelines, SQL queries, statistical checks, and clear visualization layouts.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Analyze and model data using Python, Pandas, NumPy, SQL, Excel, and machine learning.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Present interactive Power BI dashboards and visual reports to support data-driven decisions.",
    },
  ],
  endText: "Ready to deliver insights!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming",
      skills: [{ name: "Python" }],
    },
    {
      title: "Data Analytics & Libraries",
      skills: [
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Matplotlib" },
        { name: "Seaborn" },
        { name: "Statistics" },
      ],
    },
    {
      title: "Databases",
      skills: [{ name: "SQL" }, { name: "MySQL" }],
    },
    {
      title: "Tools",
      skills: [
        { name: "Excel" },
        { name: "Power BI" },
        { name: "Tableau" },
        { name: "Jupyter Notebook" },
        { name: "Anaconda" },
        { name: "Google Colab" },
        { name: "GitHub" },
      ],
    },
  ],
};

export const leadershipList = [];

export const internshipsList = [
  {
    organization: "TAP Academy, Bengaluru",
    role: "Data Analytics Intern",
    duration: "4 Months (July 2026 – October 2026)",
    skills: ["Python", "SQL", "Statistics", "Data Analysis", "Data Visualization"],
    tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "MySQL", "Power BI", "Tableau"],
  },
];

export const softSkillsList = [
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Breaking down datasets and analytical challenges into clear, structured steps.",
  },
  {
    name: "Communication",
    icon: "💬",
    desc: "Translating complex data findings and patterns into clear, actionable insights.",
  },
  {
    name: "Adaptability",
    icon: "🔄",
    desc: "Quickly learning new analytics tools, libraries, and project workflows.",
  },
  {
    name: "Time Management",
    icon: "⏱️",
    desc: "Organizing tasks and prioritizing deliverables to meet project timelines.",
  },
];

export const projects = [
  {
    id: "restaurant-analytics-dashboard",
    number: "01",
    badge: "📊 Restaurant Dashboard",
    title: "Restaurant Analytics Dashboard – Power BI",
    description:
      "Analyzed 1,490 restaurant orders across 18 months (Jan 2025 – Jun 2026) in Power BI, tracking ₹4,63,786 net revenue, ₹3,72,782 variable cost, ₹91,005 contribution profit, 20% contribution margin, and ₹360.69 average order value across Dine-in, Direct, Swiggy, and Zomato channels, along with item-level profitability, delivery times, ratings (4.08 avg), and order status distribution.",
    techTags: [
      "Power BI",
      "Power Query",
      "DAX",
      "Excel",
      "Data Cleaning",
      "Data Modeling",
      "Data Visualization",
    ],
    screenshots: [
      { src: restaurantExecImg, label: "01 - Executive Overview" },
      { src: restaurantProfitImg, label: "02 - Profitability Investigation" },
      { src: restaurantMenuImg, label: "03 - Menu & Operations" },
      { src: restaurantInsightsImg, label: "04 - Insights & Recommendations" },
    ],
    links: { github: "", demo: "" },
    isFlagship: true,
  },
  {
    id: "hr-workforce-salary-analytics",
    number: "02",
    badge: "📊 HR Analytics Dashboard",
    title: "HR Workforce & Salary Analytics",
    description:
      "Cleaned and analyzed 200 employee records (198 with salary data after duplicate removal) across 4 departments (Sales, Tech, HR, Marketing) and 4 cities using Python, Pandas, SQL, and Power BI. Computed average salary (₹95.83K), median salary (₹68.84K), outlier-adjusted average salary (₹69.92K excluding a ₹52L outlier), average experience (7.80 years), and average rating (2.46).",
    techTags: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Excel",
      "Power Query",
      "Power BI",
      "SQL",
    ],
    screenshots: [
      { src: hrOverviewImg, label: "01 - HR Workforce Overview" },
      { src: hrSalaryImg, label: "02 - Salary & Experience" },
      { src: hrDeptImg, label: "03 - Department & Experience" },
      { src: hrInsightsImg, label: "04 - Insights & Recommendations" },
    ],
    links: { github: "", demo: "" },
    isFlagship: false,
  },
];

// Used only by the optional Certificates component (bonus step)
export const certificates = {
  featured: [],
  viewAllUrl: "https://www.linkedin.com/in/indujaputta",
};

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  institution: "Sreenidhi Institute of Science and Technology",
  cgpa: "2023 - 2026",
  graduation: "2026",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Data Analyst",
    "Python · SQL · Power BI · Excel",
    "Turning data into meaningful insights",
  ],
  credential: "Bachelor of Technology (B.Tech) · 2023 - 2026",
  copyright: `© ${new Date().getFullYear()} Induja Putta | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

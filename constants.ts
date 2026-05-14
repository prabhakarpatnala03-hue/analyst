import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Prabhakar Patnala",
  title: "Data Analyst & Business Intelligence Specialist",
  heroHeadline: "Turning Data into Decisions",
  availabilityStatus: "Open for Data Analyst Roles",
  aboutHeadline: "Transforming raw data into measurable business clarity.",
  adminPanelTitle: "Analytics Console",
  adminPanelSubtitle: "Portfolio Data Controls",
  adminPanels: [],
  recoveryEmail: "patnalaprabhakar827@gmail.com",
  about: "I turn messy datasets into clear dashboards, practical insights, and decision-ready reports. My work focuses on SQL analysis, business intelligence, Python workflows, and KPI storytelling that helps teams understand what changed, why it changed, and what to do next.",
  profileImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1200",
  resumeUrl: "#",
  yearsExperience: "4+",
  yearsExperienceLabel: "Analytics Years",
  email: "patnalaprabhakar827@gmail.com",
  phone: "+1 (212) 555-0198",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    behance: "#",
    dribbble: "#"
  },
  contactCategories: [
    { id: "github", label: "GitHub", value: "https://github.com" },
    { id: "linkedin", label: "LinkedIn", value: "https://linkedin.com" },
    { id: "tableau", label: "Tableau", value: "#" },
    { id: "kaggle", label: "Kaggle", value: "#" }
  ],
  projectCategories: [
    { name: "Dashboard Projects", filterTag: "Dashboard" },
    { name: "Analytics Projects", filterTag: "Analytics" },
    { name: "Automation Projects", filterTag: "Automation" }
  ],
  certifications: [
    {
      id: "cert1",
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google / Coursera",
      date: "2023",
      credentialUrl: "#",
      badgeUrl: "/assets/cert-google.svg"
    },
    {
      id: "cert2",
      title: "Microsoft Power BI Data Analyst",
      issuer: "Microsoft",
      date: "2022",
      credentialUrl: "#",
      badgeUrl: "/assets/cert-powerbi.svg"
    },
    {
      id: "cert3",
      title: "Tableau Desktop Specialist",
      issuer: "Tableau",
      date: "2021",
      credentialUrl: "#",
      badgeUrl: "/assets/cert-tableau.svg"
    }
  ],
  sectionVisibility: {
    about: true,
    projects: true,
    experience: true,
    skills: true,
    certifications: true,
    contact: true
  },
  skills: [
    { category: "Analytics Stack", items: ["SQL", "Python", "Excel", "Pandas", "Statistics"] },
    { category: "Business Intelligence", items: ["Power BI", "Tableau", "Looker Studio", "KPI Design", "Dashboarding"] },
    { category: "Data Operations", items: ["Data Cleaning", "ETL", "Reporting Automation", "Data Validation", "A/B Testing"] },
    { category: "Business Analysis", items: ["Stakeholder Reporting", "Cohort Analysis", "Forecasting", "Root Cause Analysis", "Presentation"] }
  ],
  experience: [
    {
      company: "InsightWorks Analytics",
      role: "Data Analyst",
      period: "2022 - Present",
      description: [
        "Built executive dashboards for revenue, retention, and operational KPIs.",
        "Automated recurring reports with SQL and Python, reducing manual reporting time by 60%."
      ]
    },
    {
      company: "MarketPulse Solutions",
      role: "Business Intelligence Analyst",
      period: "2020 - 2022",
      description: [
        "Analyzed customer behavior, funnel performance, and campaign attribution for growth teams.",
        "Created self-serve reporting models that improved weekly decision speed across sales and marketing."
      ]
    }
  ],
  projects: [
    {
      id: "p1",
      title: "Sales Performance Dashboard",
      description: "A Power BI dashboard tracking revenue, quota attainment, regional performance, and sales pipeline health.",
      longDescription: "Designed a decision-focused sales dashboard with SQL-modeled revenue data, segment filters, conversion metrics, and weekly executive summary views. The project highlights quota gaps, top-performing regions, and stalled pipeline stages.",
      tags: ["Dashboard", "Power BI", "SQL"],
      imageUrls: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"],
      links: { demo: "#", github: "#" },
      role: "Data Analyst",
      timeline: "2024"
    },
    {
      id: "p2",
      title: "Customer Churn Analysis",
      description: "A Python analysis identifying churn drivers, retention risks, and customer segments that need intervention.",
      longDescription: "Cleaned subscription data, engineered customer tenure and engagement features, and compared churn behavior across cohorts. The final report translated model outputs into retention actions for customer success and product teams.",
      tags: ["Analytics", "Python", "Churn"],
      imageUrls: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"],
      links: { demo: "#", github: "#" },
      role: "Data Analyst",
      timeline: "2023"
    },
    {
      id: "p3",
      title: "Marketing Attribution Model",
      description: "A campaign reporting model that compares spend, conversions, CAC, and channel contribution.",
      longDescription: "Joined campaign, CRM, and web analytics exports to build a channel-level attribution view. The analysis surfaced inefficient spend patterns and improved budget allocation for paid search, social, and email campaigns.",
      tags: ["Analytics", "Marketing", "SQL"],
      imageUrls: ["https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200"],
      links: { demo: "#", github: "#" },
      role: "Business Intelligence Analyst",
      timeline: "2023"
    },
    {
      id: "p4",
      title: "Operations KPI Automation",
      description: "An automated reporting workflow for daily operations metrics, anomaly checks, and SLA tracking.",
      longDescription: "Built a repeatable workflow that validates source data, calculates daily operations metrics, and prepares stakeholder-ready summaries. The system reduced spreadsheet handoffs and made SLA risks visible earlier in the day.",
      tags: ["Automation", "Python", "Reporting"],
      imageUrls: ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"],
      links: { demo: "#", github: "#" },
      role: "Data Analyst",
      timeline: "2022"
    }
  ]
};

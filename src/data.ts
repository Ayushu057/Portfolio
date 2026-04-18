import { ResumeData } from './types';

export const resumeData: ResumeData = {
  basics: {
    name: "Ayush Upadhyay",
    title: "Data Analyst | Python, SQL, Power BI & Business Intelligence",
    summary: "Data Analyst with hands-on experience in Healthcare Analytics, Retail & Marketing Analytics, and Financial Analytics. Skilled in Python, SQL, Power BI, and MS Excel for data cleaning, transformation, dashboard development, and KPI reporting. Experienced in analyzing large datasets, building interactive dashboards, and generating actionable business insights.",
    location: "Greater Noida, Uttar Pradesh",
    email: "ayushup345@gmail.com",
    phone: "7017561569",
    links: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/ayush-upadhyay-a7411028b/" },
      { name: "GitHub", url: "https://github.com/Ayushu057" }
    ]
  },
  experience: [
    {
      company: "Independent Analytics Projects",
      role: "Data Analyst",
      dates: "January 2025 - Present",
      location: "Greater Noida",
      bullets: [
        "Designed and developed interactive Power BI dashboards for KPI monitoring and performance tracking.",
        "Processed and cleaned large datasets (500K+ records) using Python (Pandas, NumPy).",
        "Applied SQL for data extraction, transformation, and business reporting.",
        "Conducted trend analysis and forecasting to support data-driven strategic decisions.",
        "Implemented ETL workflows to improve reporting accuracy and efficiency.",
        "Delivered actionable insights across healthcare operations, retail sales performance, and financial revenue analysis."
      ]
    }
  ],
  projects: [
    {
      title: "Sales Insights - Brick and Mortar Business",
      duration: "Jan 2026 – Feb 2026",
      description: [
        "Developed a data-driven Power BI dashboard to analyze sales trends across multiple store locations, optimizing business decisions.",
        "Implemented SQL-based data transformation techniques, enabling real-time sales insights and inventory management.",
        "Identified KPIs and automated reporting processes, improving data accuracy by 20%.",
        "Recommended pricing strategies based on sales patterns, contributing to a 7% projected revenue increase."
      ],
      technologies: ["Power BI", "SQL", "Data Analysis", "Data Visualization", "KPI Analysis", "ETL"],
      link: "https://github.com/Ayushu057/sales-insights-brick-and-mortar-business"
    },
    {
      title: "Revenue Insights in the Hotel Industry - Atliq Grands Analysis",
      duration: "Feb 2026 – Apr 2026",
      description: [
        "Designed a revenue analytics dashboard in Power BI, leveraging SQL and Python for processing.",
        "Analyzed historical data to detect patterns, leading to a 20% improvement in forecasting accuracy.",
        "Processed large datasets (500K+ records) using Python (Pandas, NumPy), ensuring high data integrity.",
        "Identified revenue leakage points and inefficiencies, resulting in an estimated 15% cost reduction."
      ],
      technologies: ["Python", "SQL", "Power BI", "Data Analytics", "Forecasting", "Business Intelligence", "Revenue Optimization"],
      link: "https://github.com/Ayushu057/hotel-revenue-insights"
    }
  ],
  skills: [
    { 
      category: "Data Analysis & Programming", 
      items: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SQL", "Data Analysis", "Data Cleaning", "Data Transformation", "Exploratory Data Analysis (EDA)"] 
    },
    { 
      category: "BI & Visualization", 
      items: ["Power BI", "Excel", "Data Visualization", "Dashboard Development", "KPI Analysis", "DAX", "Data Modeling", "Business Intelligence"] 
    },
    { 
      category: "Tools & Core Skills", 
      items: ["Git", "GitHub", "Jupyter Notebook", "Problem Solving", "Analytical Thinking", "Statistical Analysis", "Machine Learning (Basic)", "Regression", "Classification", "Model Evaluation"] 
    }
  ],
  education: [
    {
      institution: "Noida Institute of Engineering and Technology [NIET]",
      degree: "Bachelor of Technology [B. Tech] in CSE-AIML",
      dates: "Aug 2022 - Aug 2026",
      gpa: "7.71"
    }
  ],
  certifications: [
    "Natural Language Processing Using Python – Infosys Springboard",
    "Deep Learning For Developers – Infosys Springboard",
    "AWS Cloud Practitioner / Azure Fundamentals",
    "Python Programming – Coursera"
  ],
  achievements: [
    { item: "Processed 500K+ records using Python for data cleaning", context: "Independent Projects" },
    { item: "Achieved 20% improvement in forecasting accuracy and 15% cost reduction", context: "Hotel Revenue Analysis" },
    { item: "Optimized reporting accuracy by 20% via automated SQL workflows", context: "Sales Insights" }
  ],
  extra: [
    "Skilled in KPI reporting and actionable business insights generation.",
    "Strong understanding of data-driven decision making and ETL processes."
  ]
};


export type Experience = {
  role: string;
  company: string;
  period: string;
  label?: string;
  description: string;
  responsibilities: string[];
  skills: string[];
};

export const experiences: Experience[] = [
  {
    role: "Junior Data Engineer",
    company: "Blu Label Unlimited",
    period: "2026 – Present",
    label: "Current role",
    description:
      "Working with data engineering technologies and workflows, gaining practical experience in data ingestion, transformation, SQL, and cloud data platforms.",
    responsibilities: [
      "Working with Matillion to understand and support data ingestion and transformation workflows.",
      "Exploring Snowflake databases, schemas, tables, and views to query and understand business data.",
      "Working with SQL to investigate datasets, perform joins, and explore enriched customer records.",
      "Gaining exposure to customer vetting workflows that use customer identifiers and mobile numbers to enrich records.",
      "Investigating Python-based connectivity and data transfer options between Exasol and Snowflake.",
    ],
    skills: [
      "SQL",
      "Python",
      "Snowflake",
      "Matillion",
      "Data Engineering",
      "Data Ingestion",
      "Data Transformation",
    ],
  },
  {
    role: "Computer Science Student Assistant",
    company: "University of Johannesburg",
    period: "February – October 2023 · February – October 2024",
    label: "Two contracts",
    description:
      "Supported students and academic staff with programming practicals, database concepts, debugging, and assessment activities.",
    responsibilities: [
      "Provided individual and group assistance to students with programming and database concepts.",
      "Helped students investigate programming errors and work through debugging techniques.",
      "Marked programming practicals and assignments, providing written feedback against established assessment criteria.",
      "Assisted academic staff with student queries and assessment-related activities.",
      "Participated in invigilation and grading activities.",
    ],
    skills: [
      "Programming",
      "Debugging",
      "Database Concepts",
      "Problem Solving",
      "Technical Communication",
      "Assessment",
    ],
  },
];

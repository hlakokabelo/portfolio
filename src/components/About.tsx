
export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About</h2>
      <p className="section-subtitle">
        A bit about my background, experience, and technical interests.
      </p>

      <div className="grid gap-12 md:grid-cols-3">
        <div className="space-y-5 leading-relaxed text-slate-300 md:col-span-2">
          <p>
            I'm a Junior Data Engineer at Blu Label Unlimited, based in
            Boksburg, South Africa. My work and learning focus on data
            engineering, data pipelines, SQL, Python, and cloud technologies.
            I'm gaining experience with tools such as Matillion and Snowflake,
            while building on my background in software development.
          </p>

          <p>
            My software development background includes building and deploying
            projects such as a Reddit-like social platform, a full-stack URL
            shortener, a REST API for movie data, and a job-search utility.
            I've worked with React, TypeScript, Node.js, Express, databases,
            authentication, APIs, and application deployment.
          </p>

          <p>
            I'm also interested in cloud computing and artificial intelligence.
            I hold Microsoft certifications in Azure Developer Associate
            (AZ-204), Azure Fundamentals (AZ-900), Azure AI Apps and Agents
            Developer Associate (AI-103), and Azure AI Fundamentals (AI-901).
            I've also completed Snowflake's Hands-On Essentials: Data
            Warehousing Workshop.
          </p>

          <p>
            Previously, I worked two contracts as a Computer Science Student
            Assistant at the University of Johannesburg, helping students
            with programming and database concepts, debugging code, and
            assessing practical assignments. This experience strengthened
            my technical problem-solving and communication skills.
          </p>

          <p>
            I'm interested in the intersection of software engineering,
            data engineering, cloud computing, and AI. I enjoy understanding
            how systems work, solving technical problems, and building
            solutions that turn ideas and data into something useful.
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-5">
            <p className="mb-2 font-mono text-xs text-accent">Currently</p>
            <p className="text-sm text-slate-300">
              Junior Data Engineer at Blu Label Unlimited, gaining
              practical experience with data pipelines, Matillion,
              Snowflake, SQL, and Python.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-5">
            <p className="mb-2 font-mono text-xs text-accent">Focus</p>
            <p className="text-sm text-slate-300">
              Data Engineering, SQL, Python, Snowflake, Matillion,
              Microsoft Azure, software development, and AI.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-5">
            <p className="mb-2 font-mono text-xs text-accent">Location</p>
            <p className="text-sm text-slate-300">
              Boksburg, Gauteng · South Africa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

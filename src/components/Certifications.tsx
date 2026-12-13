import { certifications } from "../data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications & Credentials</h2>

      <p className="section-subtitle">
        Microsoft Azure and AI certifications, alongside hands-on
        credentials in Snowflake, GitHub, and SQL.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((c) => (
          <article
            key={c.name}
            className="rounded-lg border border-slate-800 bg-slate-900/30 p-6"
          >
            <h3 className="mb-1 text-base font-semibold text-white">
              {c.name}
            </h3>

            <p className="mb-1 text-sm text-slate-400">{c.issuer}</p>

            <p className="mb-4 font-mono text-xs text-slate-500">
              {c.date}
            </p>

            {c.credentialId && (
              <p className="mb-2 break-all font-mono text-xs text-slate-600">
                ID: {c.credentialId}
              </p>
            )}

            {c.verifyUrl && (
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm link"
              >
                View credential ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

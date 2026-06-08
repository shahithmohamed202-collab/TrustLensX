export default function ProjectLinks() {

  const githubLink =
    import.meta.env.VITE_GITHUB_LINK ||
    "https://github.com/shahith-mohamed/LifeMapAI";

  const linkedinLink =
    import.meta.env.VITE_LINKEDIN_LINK ||
    "https://www.linkedin.com/in/shahith-mohamed-45b922368";

  return (
    <section className="glass-card project-links-card">

      <h2>🔗 Connect</h2>

      <div className="button-row">

        <a
          className="travel-btn project-link-btn"
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          ⭐ View Source Code
        </a>

        <a
          className="travel-btn project-link-btn"
          href={linkedinLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          💼 LinkedIn
        </a>

      </div>

    </section>
  );
}
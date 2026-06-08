export default function DeveloperCard() {
  const githubLink =
    import.meta.env.VITE_GITHUB_LINK ||
    "https://github.com/shahith-mohamed/LifeMapAI";

  const linkedinLink =
    import.meta.env.VITE_LINKEDIN_LINK ||
    "https://www.linkedin.com/in/shahith-mohamed-45b922368";

  return (
    <section id="profile" className="glass-card">

      <h2>👨‍💻 Developer</h2>

      <h3>Shahith Mohamed</h3>

      <p>
        Full Stack Developer passionate about
        AI, Travel Technology and Modern Web Apps.
      </p>

      <p>
        Built with React, Vite, Framer Motion,
        OpenWeather API and Google Maps.
      </p>

      <div className="profile-links">
        <a
          className="travel-btn project-link-btn"
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          className="travel-btn project-link-btn"
          href={linkedinLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>

    </section>
  );
}
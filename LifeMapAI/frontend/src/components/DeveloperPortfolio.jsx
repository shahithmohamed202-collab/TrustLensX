export default function DeveloperPortfolio() {
  return (
    <section className="glass-section" id="developer">

      <h2 className="section-title">
        👨‍💻 Developer Portfolio
      </h2>

      <div className="glass-card">

        {/* PROFILE IMAGE + NAME SECTION */}
        <div style={{ textAlign: "center" }}>

          <img
            src="/shahith.jpg"
            alt="Shahith Mohamed"
            style={{
              width: "140px",
              height: "140px",
              borderRadius: "50%",
              objectFit: "cover",
              marginBottom: "15px",
              border: "3px solid #00e5ff",
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
            }}
          />

          <h2 style={{ marginBottom: "8px" }}>
            Shahith Mohamed K
          </h2>

          <h3 style={{ marginTop: "0", fontWeight: "400" }}>
            Full Stack Developer | AI Engineer | Travel Tech Innovator | Hackathon Enthusiast
          </h3>

        </div>

        <p style={{ marginTop: "20px" }}>
          Passionate Full Stack Developer specializing in AI-powered applications,
          intelligent dashboards, travel technology platforms, modern UI/UX design,
          and scalable web solutions.
        </p>

        <br />

        {/* CONTACT DETAILS */}
        <div style={{ textAlign: "left", lineHeight: "2" }}>

          <p>
            📧 Email:{" "}
            <a href="mailto:shahithmohamed202@gmail.com">
              shahithmohamed202@gmail.com
            </a>
          </p>

          <p>
            💼 LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/shahith-mohamed-45b922368"
              target="_blank"
              rel="noreferrer"
            >
              View Profile
            </a>
          </p>

          <p>
            🚀 GitHub:{" "}
            <a
              href="https://github.com/shahithmohamed202-collab"
              target="_blank"
              rel="noreferrer"
            >
              github.com/shahithmohamed202-collab
            </a>
          </p>

        </div>

        <br />

        {/* SOCIAL LINKS */}
        <div className="portfolio-links">

          <a
            href="https://github.com/shahithmohamed202-collab"
            target="_blank"
            rel="noreferrer"
          >
            🚀 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/shahith-mohamed-45b922368"
            target="_blank"
            rel="noreferrer"
          >
            💼 LinkedIn
          </a>

          <a href="mailto:shahithmohamed202@gmail.com">
            📧 Email
          </a>

        </div>

      </div>

      {/* SKILLS GRID */}
      <div className="dna-grid">

        <div className="glass-card">⚛ React.js</div>
        <div className="glass-card">🚀 Node.js</div>
        <div className="glass-card">🤖 Artificial Intelligence</div>
        <div className="glass-card">🔥 Firebase</div>
        <div className="glass-card">🗺 OpenStreetMap</div>
        <div className="glass-card">💻 Full Stack Development</div>
        <div className="glass-card">🐍 Python</div>
        <div className="glass-card">☕ Java</div>
        <div className="glass-card">🗄 SQL</div>
        <div className="glass-card">🎨 UI/UX Design</div>
        <div className="glass-card">📱 Responsive Design</div>
        <div className="glass-card">☁ Cloud Technologies</div>

      </div>

      {/* FEATURED PROJECT */}
      <div className="glass-card">

        <h2>🏆 Featured Project</h2>

        <h3>🌍 LifeMap AI</h3>

        <p>
          An AI-Powered Travel Intelligence Platform featuring Smart Navigation,
          AI Assistant, Travel Analytics Dashboard, Booking System, Memories Management,
          Travel XP System, Leaderboards, Gamification, Nearby Services, and Real-Time Travel Insights.
        </p>

        <br />

        <h4>🚀 Built With:</h4>

        <p>
          React • Vite • JavaScript • AI Integration • OpenStreetMap • Firebase • Responsive UI/UX
        </p>

      </div>

    </section>
  );
}
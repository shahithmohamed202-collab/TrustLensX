import { motion } from "framer-motion";
import {
  Shield,
  Globe,
  Cpu,
  CheckCircle,
  Scan,
  FileText,
  Activity,
  Briefcase,
  AlertTriangle,
  Eye,
  Radar,
} from "lucide-react";

import {
  StatCard,
  GlassCard,
  CyberButton,
} from "../components/ui/index.jsx";

import ThreatRadar from "../components/dashboard/ThreatRadar.jsx";
import RecentScans from "../components/dashboard/RecentScans.jsx";
import LiveThreatFeed from "../components/dashboard/LiveThreatFeed.jsx";
import AIThreatPrediction from '../components/dashboard/AIThreatPrediction';
import HackerTerminal from '../components/dashboard/HackerTerminal';
import AttackMap from '../components/dashboard/AttackMap';
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function Dashboard({ onNavigate }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* HERO SECTION */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.5 }}
        style={{
          marginBottom: "32px",
          padding: "48px",
          borderRadius: "24px",
          background: "rgba(17,24,39,0.55)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(0,245,255,0.15)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,245,255,0.25), transparent 70%)",
          }}
        />

        <div
          style={{
            color: "#00F5FF",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            fontSize: "12px",
            marginBottom: "16px",
          }}
        >
          Next Generation AI Cybersecurity Platform
        </div>

        <h1
          style={{
            fontSize: "clamp(42px,5vw,70px)",
            color: "#fff",
            fontWeight: 900,
            marginBottom: "18px",
          }}
        >
          TrustLens X
        </h1>

        <p
          style={{
            maxWidth: "700px",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.8,
            marginBottom: "24px",
          }}
        >
          Protect users from phishing attacks, fake job scams, deepfakes,
          fraudulent websites, identity manipulation, and online threats
          using advanced AI-powered trust intelligence.
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <CyberButton
            variant="solid"
            icon={Scan}
            size="lg"
            onClick={() => onNavigate("url-detector")}
          >
            Scan Website
          </CyberButton>

          <CyberButton
            variant="purple"
            icon={FileText}
            size="lg"
            onClick={() => onNavigate("trust-passport")}
          >
            Generate Trust Passport
          </CyberButton>
        </div>
      </motion.div>

      {/* STATS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {[
          {
            label: "Trust Score",
            value: "94",
            suffix: "%",
            icon: Shield,
            accent: "#00F5FF",
            trend: 4.5,
          },
          {
            label: "Threats Blocked",
            value: "1842",
            icon: AlertTriangle,
            accent: "#EF4444",
            trend: 8.1,
          },
          {
            label: "AI Accuracy",
            value: "99.4",
            suffix: "%",
            icon: Cpu,
            accent: "#10B981",
            trend: 1.2,
          },
          {
            label: "Scans Processed",
            value: "52K+",
            icon: Activity,
            accent: "#7C3AED",
            trend: 12.1,
          },
          {
            label: "Deepfake Alerts",
            value: "328",
            icon: Eye,
            accent: "#EC4899",
            trend: 6.2,
          },
          {
            label: "Fake Jobs Flagged",
            value: "471",
            icon: Briefcase,
            accent: "#F59E0B",
            trend: 5.3,
          },
        ].map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* MAIN GRID */}
<div
  className="dashboard-main-grid"
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 350px",
    gap: "20px",
    marginBottom: "24px",
  }}
>
  {/* LEFT SIDE */}
  <div>
    <GlassCard>
      <h3
        style={{
          color: "#fff",
          marginBottom: "20px",
        }}
      >
        Recent Security Scans
      </h3>

      <RecentScans />
    </GlassCard>

    {/* LIVE THREAT FEED */}
    <div style={{ marginTop: "20px" }}>
      <GlassCard>
        <h3
          style={{
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          Live Threat Feed
        </h3>

        <LiveThreatFeed />
      </GlassCard>
    </div>

    {/* GLOBAL ATTACK MAP */}
    <div style={{ marginTop: "20px" }}>
      <GlassCard glow="#EF4444">
        <h3
          style={{
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          🌍 Global Cyber Attack Map
        </h3>

        <AttackMap />
      </GlassCard>
    </div>

    {/* HACKER TERMINAL */}
    <div style={{ marginTop: "20px" }}>
      <GlassCard glow="#10B981">
        <h3
          style={{
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          💻 Live Hacker Terminal
        </h3>

        <HackerTerminal />
      </GlassCard>
    </div>
  </div>

  {/* RIGHT SIDE */}
  <div>
    <GlassCard glow="#00F5FF">
      <h3
        style={{
          color: "#fff",
          marginBottom: "20px",
        }}
      >
        AI Threat Radar
      </h3>

      <ThreatRadar />
    </GlassCard>

    <div style={{ marginTop: "20px" }}>
      <GlassCard glow="#7C3AED">
        <h3
          style={{
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          🤖 AI Threat Prediction Engine
        </h3>

        <AIThreatPrediction />
      </GlassCard>
    </div>
  </div>
</div>
      {/* QUICK ACTIONS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "16px",
        }}
      >
        {[
          {
            title: "URL Detector",
            icon: Globe,
            color: "#00F5FF",
            page: "url-detector",
          },
          {
            title: "Deepfake Detector",
            icon: Eye,
            color: "#EC4899",
            page: "deepfake",
          },
          {
            title: "Fake Job Detector",
            icon: Briefcase,
            color: "#F59E0B",
            page: "job-detector",
          },
          {
            title: "AI Assistant",
            icon: Cpu,
            color: "#10B981",
            page: "ai-assistant",
          },
          {
            title: "Threat Radar",
            icon: Radar,
            color: "#EF4444",
            page: "dashboard",
          },
          {
            title: "Trust Passport",
            icon: Shield,
            color: "#7C3AED",
            page: "trust-passport",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              whileHover={{ y: -5 }}
              onClick={() => onNavigate(item.page)}
              style={{
                cursor: "pointer",
              }}
            >
              <GlassCard>
                <Icon
                  size={28}
                  color={item.color}
                  style={{ marginBottom: "12px" }}
                />

                <div
                  style={{
                    color: "#fff",
                    fontWeight: 700,
                    marginBottom: "8px",
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "13px",
                  }}
                >
                  Open Module
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <style>{`
  @media (max-width: 1200px) {
    .dashboard-main-grid {
      grid-template-columns: 1fr !important;
    }
  }

  @media (max-width: 900px) {
    .dashboard-main-grid {
      grid-template-columns: 1fr !important;
    }
  }
`}</style>
    </motion.div>
  );
}
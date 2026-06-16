import { motion } from "framer-motion";
import {
  ShieldAlert,
  Globe,
  Eye,
  Briefcase,
  CheckCircle,
} from "lucide-react";

const events = [
  {
    icon: Globe,
    title: "Malicious URL Blocked",
    time: "12 sec ago",
    color: "#EF4444",
  },
  {
    icon: Eye,
    title: "Deepfake Image Detected",
    time: "48 sec ago",
    color: "#EC4899",
  },
  {
    icon: Briefcase,
    title: "Fake Job Listing Flagged",
    time: "2 min ago",
    color: "#F59E0B",
  },
  {
    icon: ShieldAlert,
    title: "Credential Theft Attempt",
    time: "5 min ago",
    color: "#00F5FF",
  },
  {
    icon: CheckCircle,
    title: "Trust Passport Generated",
    time: "7 min ago",
    color: "#10B981",
  },
];

export default function LiveThreatFeed() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {events.map((event, index) => {
        const Icon = event.icon;

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${event.color}30`,
              borderRadius: "14px",
              padding: "14px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                background: `${event.color}20`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Icon size={18} color={event.color} />
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: "13px",
                }}
              >
                {event.title}
              </div>

              <div
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "11px",
                }}
              >
                {event.time}
              </div>
            </div>

            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: event.color,
                boxShadow: `0 0 10px ${event.color}`,
              }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
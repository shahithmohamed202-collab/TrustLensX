import { useEffect, useState } from "react";

const LOGS = [
  "[OK] Initializing AI Threat Engine...",
  "[OK] Connecting Threat Database...",
  "[OK] Monitoring Phishing Networks...",
  "[INFO] Scanning Dark Web Sources...",
  "[INFO] Tracking Scam Campaigns...",
  "[ALERT] Suspicious Domain Cluster Detected...",
  "[OK] Deepfake Detection Online...",
  "[INFO] Monitoring Job Fraud Activity...",
  "[ALERT] High-Risk URL Pattern Found...",
];

export default function HackerTerminal() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setLogs((prev) => [...prev.slice(-7), LOGS[index]]);

      index++;

      if (index >= LOGS.length) {
        index = 0;
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3
        style={{
          color: "#00F5FF",
          marginBottom: "15px",
        }}
      >
        Security Terminal
      </h3>

      <div
        style={{
          background: "#000",
          borderRadius: "12px",
          padding: "16px",
          minHeight: "250px",
          fontFamily: "monospace",
          color: "#00FF88",
          overflow: "hidden",
        }}
      >
        {logs.map((log, index) => (
          <div
            key={index}
            style={{
              marginBottom: "8px",
            }}
          >
            {">"} {log}
          </div>
        ))}
      </div>
    </div>
  );
}
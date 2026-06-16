import { motion } from "framer-motion";

export default function AIThreatPrediction() {
  const predictions = [
    {
      label: "Phishing Risk",
      value: 92,
      color: "#EF4444",
    },
    {
      label: "Deepfake Risk",
      value: 81,
      color: "#EC4899",
    },
    {
      label: "Job Scam Risk",
      value: 76,
      color: "#F59E0B",
    },
  ];

  return (
    <div>
      <h3
        style={{
          color: "#fff",
          marginBottom: "20px",
        }}
      >
        AI Threat Prediction
      </h3>

      {predictions.map((item) => (
        <div
          key={item.label}
          style={{
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "6px",
              color: "#fff",
            }}
          >
            <span>{item.label}</span>
            <span>{item.value}%</span>
          </div>

          <div
            style={{
              width: "100%",
              height: "8px",
              background: "rgba(255,255,255,0.08)",
              borderRadius: "999px",
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${item.value}%` }}
              transition={{ duration: 1.5 }}
              style={{
                height: "100%",
                borderRadius: "999px",
                background: item.color,
                boxShadow: `0 0 12px ${item.color}`,
              }}
            />
          </div>
        </div>
      ))}

      <div
        style={{
          marginTop: "20px",
          color: "#00F5FF",
          fontWeight: 700,
        }}
      >
        Predicted Threat Growth (24h): +17%
      </div>
    </div>
  );
}
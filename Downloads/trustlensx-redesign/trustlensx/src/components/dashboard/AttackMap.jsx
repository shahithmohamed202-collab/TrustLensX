import { motion } from "framer-motion";

const attacks = [
  { country: "India", attacks: 345 },
  { country: "USA", attacks: 289 },
  { country: "China", attacks: 401 },
  { country: "Russia", attacks: 238 },
  { country: "Germany", attacks: 145 },
];

export default function AttackMap() {
  return (
    <div>
      <h3
        style={{
          color: "#fff",
          marginBottom: "20px",
        }}
      >
        Global Threat Activity
      </h3>

      {attacks.map((item) => (
        <div
          key={item.country}
          style={{
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#fff",
              marginBottom: "5px",
            }}
          >
            <span>{item.country}</span>
            <span>{item.attacks}</span>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${item.attacks / 4}%`,
            }}
            transition={{
              duration: 1.5,
            }}
            style={{
              height: "10px",
              background: "#EF4444",
              borderRadius: "999px",
              boxShadow: "0 0 12px #EF4444",
            }}
          />
        </div>
      ))}
    </div>
  );
}
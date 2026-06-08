import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createAccount } from "../data/authData";

const getPasswordStrength = (value) => {
  if (!value) return { label: "Empty", score: 0 };
  const score = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].reduce(
    (acc, regex) => acc + (regex.test(value) ? 1 : 0),
    0,
  );
  if (score <= 1) return { label: "Weak", score: 20 };
  if (score === 2) return { label: "Fair", score: 50 };
  if (score === 3) return { label: "Strong", score: 80 };
  return { label: "Secure", score: 100 };
};

const buildAvatarInitials = (text) => {
  const parts = (text || "Traveler").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "LM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

export default function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const handleSignup = (event) => {
    event.preventDefault();
    const account = createAccount({ name, email, password });
    if (account) {
      navigate("/dashboard");
      return;
    }
    setMessage("Unable to create account. Use a different email or stronger password.");
  };

  const avatarText = name || email || "Traveler";

  return (
    <div className="auth-page auth-signup">
      <div className="auth-panel glass-card">
        <div className="auth-brand">LifeMap AI Pro</div>
        <div className="auth-avatar">
          <span>{buildAvatarInitials(avatarText)}</span>
        </div>
        <h2>Create your travel profile</h2>
        <p>Fast onboarding for explorers who want premium travel analytics.</p>

        <form className="auth-form" onSubmit={handleSignup}>
          <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Create password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <div className="password-strength">
            <span>{strength.label}</span>
            <div className="strength-bar" style={{ width: `${strength.score}%` }} />
          </div>

          <button className="primary-btn" type="submit">Sign Up</button>
        </form>

        {message ? <p className="form-message">{message}</p> : null}
        <p className="switch-copy">
          Already registered? <Link to="/login">Login instead</Link>
        </p>
      </div>
    </div>
  );
}

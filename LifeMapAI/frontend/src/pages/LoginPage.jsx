import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAccount, loginWithPhoneNumber } from "../data/authData";
import { signInWithGoogle } from "../services/firebaseService";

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

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");
  const [usePhone, setUsePhone] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const handleEmailLogin = (event) => {
    event.preventDefault();
    const account = loginAccount(email, password);
    if (account) {
      if (remember) {
        localStorage.setItem("lifeMapRememberMe", "true");
      }
      return navigate("/dashboard");
    }
    setMessage("Invalid credentials. Try email/password or register first.");
  };

  const handleGoogle = async () => {
    try {
      const result = await signInWithGoogle();
      if (result?.user?.email) {
        setMessage("Google login successful. Please complete the dashboard setup.");
      }
      navigate("/dashboard");
    } catch (error) {
      setMessage("Google Sign-In is not configured yet or failed. Please use email login.");
    }
  };

  const handlePhoneLogin = () => {
    if (!phone.trim()) {
      setMessage("Please enter a valid mobile number.");
      return;
    }
    loginWithPhoneNumber(phone.trim());
    const otpCode = "123456";
    localStorage.setItem("lifeMapOTPCode", otpCode);
    localStorage.setItem("lifeMapOTPPhone", phone.trim());
    setMessage("OTP sent to your phone. Use code 123456 for the demo flow.");
    navigate("/otp");
  };

  const avatarText = usePhone ? phone || "Traveler" : email || "Traveler";

  return (
    <div className="auth-page auth-login">
      <div className="auth-panel glass-card">
        <div className="auth-brand">LifeMap AI Pro</div>
        <div className="auth-avatar">
          <span>{buildAvatarInitials(avatarText)}</span>
        </div>
        <h2>Welcome back</h2>
        <p>Secure access to your travel intelligence dashboard.</p>

        <div className="auth-toggle">
          <button type="button" className={usePhone ? "tab-btn" : "tab-btn active"} onClick={() => setUsePhone(false)}>
            Email
          </button>
          <button type="button" className={usePhone ? "tab-btn active" : "tab-btn"} onClick={() => setUsePhone(true)}>
            Mobile
          </button>
        </div>

        {!usePhone ? (
          <form className="auth-form" onSubmit={handleEmailLogin}>
            <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <div className="password-strength">
              <span>{strength.label}</span>
              <div className="strength-bar" style={{ width: `${strength.score}%` }} />
            </div>

            <div className="form-row">
              <label>
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Remember me
              </label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button className="primary-btn" type="submit">Login</button>
          </form>
        ) : (
          <div className="auth-form">
            <input type="tel" placeholder="Mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <button className="primary-btn" type="button" onClick={handlePhoneLogin}>Get OTP</button>
            <p className="micro-copy">OTP verification is architecture-ready for Twilio.</p>
          </div>
        )}

        <div className="divider">or</div>

        <button className="secondary-btn social-btn" type="button" onClick={handleGoogle}>
          Continue with Google
        </button>

        {message ? <p className="form-message">{message}</p> : null}

        <p className="switch-copy">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

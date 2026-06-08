import { useState } from "react";
import { Link } from "react-router-dom";
import { resetPassword } from "../data/authData";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = (event) => {
    event.preventDefault();
    const success = resetPassword(email);
    if (success) {
      setMessage("Password reset instructions sent to your inbox.");
      return;
    }
    setMessage("No account found for that email. Try another address.");
  };

  return (
    <div className="auth-page auth-forgot">
      <div className="auth-panel glass-card">
        <div className="auth-brand">LifeMap AI Pro</div>
        <h2>Forgot password?</h2>
        <p>Enter your email to receive password reset guidance.</p>

        <form className="auth-form" onSubmit={handleReset}>
          <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="primary-btn" type="submit">Send reset link</button>
        </form>

        {message ? <p className="form-message">{message}</p> : null}
        <p className="switch-copy">
          Remembered? <Link to="/login">Back to login</Link>
        </p>
      </div>
    </div>
  );
}

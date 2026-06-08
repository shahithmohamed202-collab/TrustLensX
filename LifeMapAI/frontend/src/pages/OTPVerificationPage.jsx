import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentAccount } from "../data/authData";

export default function OTPVerificationPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const handleVerify = (event) => {
    event.preventDefault();
    const expected = localStorage.getItem("lifeMapOTPCode") || "123456";
    if (code.trim() === expected) {
      setMessage("OTP verified successfully.");
      setTimeout(() => navigate("/dashboard"), 400);
      return;
    }
    setMessage("Invalid OTP. Please check the code and try again.");
  };

  return (
    <div className="auth-page auth-otp">
      <div className="auth-panel glass-card">
        <div className="auth-brand">LifeMap AI Pro</div>
        <h2>OTP Verification</h2>
        <p>Enter the one-time PIN sent to your mobile number.</p>

        <form className="auth-form" onSubmit={handleVerify}>
          <input type="text" placeholder="Enter OTP" value={code} onChange={(e) => setCode(e.target.value)} />
          <button className="primary-btn" type="submit">Verify OTP</button>
        </form>

        {message ? <p className="form-message">{message}</p> : null}
      </div>
    </div>
  );
}

import { useState } from "react";

export default function LoginSection({ currentAccount, onLogin, onRegister, onLogout }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mode === "login") {
      const account = onLogin(email, password);
      setMessage(account ? `Logged in as ${account.name}` : "Invalid login details.");
      return;
    }

    if (!name.trim()) {
      setMessage("Please enter a name to register.");
      return;
    }

    const account = onRegister(name, email, password);
    setMessage(account ? `Account created for ${account.name}` : "Unable to create account. Email may already be registered.");
  };

  const resetForm = (selectedMode) => {
    setMode(selectedMode);
    setMessage("");
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <section id="login" className="glass-card">
      <h2>🔐 Traveler Login</h2>

      {currentAccount ? (
        <div className="ai-card">
          <p>
            Signed in as <strong>{currentAccount.name}</strong>
            {currentAccount.email ? ` (${currentAccount.email})` : ""}
          </p>
          <button className="travel-btn" type="button" onClick={onLogout}>
            Sign Out
          </button>
        </div>
      ) : (
        <>
          <div className="button-row" style={{ gap: "12px", marginBottom: "16px" }}>
            <button
              type="button"
              className="travel-btn"
              onClick={() => resetForm("login")}
            >
              Login
            </button>
            <button
              type="button"
              className="travel-btn"
              onClick={() => resetForm("register")}
            >
              Register
            </button>
          </div>

          <form className="ai-card" onSubmit={handleSubmit}>
            {mode === "register" && (
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <button className="travel-btn" type="submit">
              {mode === "login" ? "Login" : "Create Account"}
            </button>

            {message ? <p style={{ marginTop: "16px", color: "#d1d5db" }}>{message}</p> : null}
          </form>
        </>
      )}
    </section>
  );
}

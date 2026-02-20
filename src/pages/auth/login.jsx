import { useState } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .login-root {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-family: 'DM Sans', sans-serif;
    background: #0a0a0a;
    color: #f0ece4;
  }

  /* Left panel */
  .login-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3rem;
    background: #111;
    overflow: hidden;
  }
  .login-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.12) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(212,175,55,0.06) 0%, transparent 50%);
  }
  .panel-brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #d4af37;
    position: relative;
    z-index: 1;
  }
  .panel-headline {
    position: relative;
    z-index: 1;
  }
  .panel-headline h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.4rem, 4vw, 3.8rem);
    line-height: 1.1;
    font-weight: 400;
    margin-bottom: 1.2rem;
  }
  .panel-headline h2 em {
    font-style: italic;
    color: #d4af37;
  }
  .panel-headline p {
    font-size: 0.95rem;
    color: #888;
    font-weight: 300;
    max-width: 280px;
    line-height: 1.6;
  }
  .panel-footer {
    font-size: 0.75rem;
    color: #444;
    position: relative;
    z-index: 1;
  }

  /* Decorative line */
  .deco-lines {
    position: absolute;
    right: -40px;
    top: 50%;
    transform: translateY(-50%);
    width: 120px;
    height: 400px;
    z-index: 2;
  }
  .deco-lines span {
    display: block;
    width: 1px;
    height: 100%;
    background: linear-gradient(to bottom, transparent, rgba(212,175,55,0.4), transparent);
    position: absolute;
  }
  .deco-lines span:nth-child(1) { right: 0; }
  .deco-lines span:nth-child(2) { right: 8px; opacity: 0.4; }
  .deco-lines span:nth-child(3) { right: 16px; opacity: 0.15; }

  /* Right panel / form */
  .login-form-side {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 2rem;
  }
  .form-container {
    width: 100%;
    max-width: 400px;
    animation: fadeUp 0.6s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .form-title {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 400;
    margin-bottom: 0.4rem;
  }
  .form-subtitle {
    font-size: 0.875rem;
    color: #666;
    margin-bottom: 2.5rem;
  }
  .form-subtitle a {
    color: #d4af37;
    text-decoration: none;
    font-weight: 500;
  }
  .form-subtitle a:hover { text-decoration: underline; }

  .field {
    margin-bottom: 1.4rem;
  }
  .field label {
    display: block;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #888;
    margin-bottom: 0.5rem;
  }
  .field input {
    width: 100%;
    background: #161616;
    border: 1px solid #2a2a2a;
    border-radius: 4px;
    padding: 0.85rem 1rem;
    color: #f0ece4;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .field input:focus {
    border-color: #d4af37;
    box-shadow: 0 0 0 3px rgba(212,175,55,0.1);
  }
  .field input::placeholder { color: #3a3a3a; }

  .field-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }
  .field-row label { margin-bottom: 0; }
  .forgot-link {
    font-size: 0.78rem;
    color: #d4af37;
    text-decoration: none;
    font-weight: 500;
  }
  .forgot-link:hover { text-decoration: underline; }

  .checkbox-row {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 2rem;
  }
  .checkbox-row input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #d4af37;
    cursor: pointer;
  }
  .checkbox-row label {
    font-size: 0.85rem;
    color: #666;
    cursor: pointer;
  }

  .btn-login {
    width: 100%;
    padding: 0.95rem;
    background: #d4af37;
    color: #0a0a0a;
    border: none;
    border-radius: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
    position: relative;
    overflow: hidden;
  }
  .btn-login:hover { background: #c9a52e; }
  .btn-login:active { transform: scale(0.99); }
  .btn-login:disabled { opacity: 0.6; cursor: not-allowed; }

  .divider {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1.8rem 0;
  }
  .divider span { flex: 1; height: 1px; background: #222; }
  .divider p { font-size: 0.75rem; color: #444; white-space: nowrap; }

  .btn-social {
    width: 100%;
    padding: 0.85rem;
    background: transparent;
    border: 1px solid #2a2a2a;
    border-radius: 4px;
    color: #888;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
  }
  .btn-social:hover { border-color: #444; color: #f0ece4; }

  .error-msg {
    font-size: 0.8rem;
    color: #e05c5c;
    margin-top: 0.4rem;
  }

  @media (max-width: 700px) {
    .login-root { grid-template-columns: 1fr; }
    .login-panel { display: none; }
  }
`;

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Enter a valid email address.";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSuccess(true);
    //Old User Object

    const UserObject = {
        email : form.email,
        role : "admin"
    };
    
    console.log(UserObject);
    sessionStorage.setItem("user" , JSON.stringify(UserObject));
    navigate("/dashboard");
  };

  const handleChange = (field) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  return (
    <>
      <style>{styles}</style>
      <div className="login-root">
        {/* Left decorative panel */}
        <div className="login-panel">
          <div className="panel-brand">◆ Aether</div>
          <div className="panel-headline">
            <h2>Where ideas<br />meet <em>clarity.</em></h2>
            <p>A focused workspace for the people who build what matters.</p>
          </div>
          <div className="panel-footer">© 2026 Aether Inc. All rights reserved.</div>
          <div className="deco-lines">
            <span /><span /><span />
          </div>
        </div>

        {/* Right form panel */}
        <div className="login-form-side">
          <div className="form-container">
            {success ? (
              <div style={{ textAlign: "center", animation: "fadeUp 0.5s ease" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✦</div>
                <h2 className="form-title">Welcome back.</h2>
                <p style={{ color: "#666", marginTop: "0.5rem", fontSize: "0.9rem" }}>You've successfully signed in.</p>
              </div>
            ) : (
              <>
                <h1 className="form-title">Sign in</h1>
                <p className="form-subtitle">
                  No account? <a href="#">Create one →</a>
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="field">
                    <label>Email address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange("email")}
                      autoComplete="email"
                    />
                    {errors.email && <p className="error-msg">{errors.email}</p>}
                  </div>

                  <div className="field">
                    <div className="field-row">
                      <label>Password</label>
                      <a href="#" className="forgot-link">Forgot?</a>
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={form.password}
                      onChange={handleChange("password")}
                      autoComplete="current-password"
                    />
                    {errors.password && <p className="error-msg">{errors.password}</p>}
                  </div>

                  <div className="checkbox-row">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={form.remember}
                      onChange={handleChange("remember")}
                    />
                    <label htmlFor="remember">Keep me signed in for 30 days</label>
                  </div>

                  <button className="btn-login" type="submit" disabled={loading}>
                    {loading ? "Signing in…" : "Sign in"}
                  </button>
                </form>

                <div className="divider">
                  <span /><p>or continue with</p><span />
                </div>

                <button className="btn-social" type="button">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
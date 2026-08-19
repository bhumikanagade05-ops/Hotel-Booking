import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Auth() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = (event) => {
    event.preventDefault();
    setError("");
    if (mode === "register" && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const result = mode === "login" ? login(form) : register(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate(location.state?.from || "/", { replace: true });
  };

  return (
    <section className="section auth-page">
      <form className="auth-card card" onSubmit={submit}>
        <p className="auth-kicker">StaySphere account</p>
        <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        <p className="booking-form-subtitle">{mode === "login" ? "Log in to manage your stays." : "Register to book and manage your stays."}</p>
        {mode === "register" && <div className="form-group"><label>Full Name</label><input required name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>}
        <div className="form-group"><label>Email Address</label><input required type="email" name="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div className="form-group"><label>Password</label><input required minLength="6" type="password" name="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        {mode === "register" && <div className="form-group"><label>Confirm Password</label><input required minLength="6" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} /></div>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary confirm-btn" type="submit">{mode === "login" ? "Log In" : "Create Account"}</button>
        <p className="auth-switch">{mode === "login" ? "New to StaySphere?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Sign up" : "Log in"}</button></p>
      </form>
    </section>
  );
}

export default Auth;

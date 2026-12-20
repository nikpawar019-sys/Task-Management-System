import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            });

            const token =
                response.data.token ||
                response.data.accessToken;

            if (!token) {
                setError("JWT token not found in login response.");
                return;
            }

            localStorage.setItem("token", token);
            navigate("/dashboard");

        } catch (error) {
            console.error("Login Error:", error);
            setError(
                error.response?.data?.message || "Invalid email or password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-container">

                <section className="auth-brand-panel">

                    <Link to="/" className="auth-brand">
                        <span className="auth-brand-icon">✓</span>
                        <span>TaskFlow</span>
                    </Link>

                    <div className="brand-content">
                        <span className="brand-tag">YOUR PRODUCTIVITY PARTNER</span>

                        <h1>Organize your work.<br />
                            <span>Achieve more.</span>
                        </h1>

                        <p>
                            Bring all your tasks together, stay focused,
                            and make every day more productive with TaskFlow.
                        </p>

                        <div className="brand-features">
                            <div>✓ &nbsp; Manage your daily tasks</div>
                            <div>✓ &nbsp; Track your progress</div>
                            <div>✓ &nbsp; Achieve your goals</div>
                        </div>
                    </div>

                    <div className="brand-bottom">
                        <span>TaskFlow – Smart Task Management</span>
                        <span>© 2026 TaskFlow</span>
                    </div>

                    <div className="brand-decoration decoration-one"></div>
                    <div className="brand-decoration decoration-two"></div>

                </section>

                <section className="auth-form-panel">

                    <div className="auth-form-wrapper">

                        <div className="mobile-brand">
                            <span className="auth-brand-icon">✓</span>
                            <span>TaskFlow</span>
                        </div>

                        <div className="auth-heading">
                            <span className="welcome-label">WELCOME BACK</span>
                            <h2>Sign in to your account</h2>
                            <p>Enter your details to access your workspace.</p>
                        </div>

                        <form onSubmit={handleLogin}>

                            <div className="auth-input-group">
                                <label>Email Address</label>

                                <div className="auth-input-box">
                                    <span>✉</span>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="auth-input-group">
                                <label>Password</label>

                 <div className="password-wrapper">
    <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
    />

    <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
    >
        {showPassword ? "Hide" : "Show"}
    </button>
</div>
                            </div>

                            {error && (
                                <div className="auth-error">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                {loading ? "Signing in..." : "Sign In to TaskFlow →"}
                            </button>

                        </form>

                        <div className="auth-divider">
                            <span>NEW TO TASKFLOW?</span>
                        </div>

                        <p className="auth-switch">
                            Don't have an account?
                            <Link to="/register"> Create Account</Link>
                        </p>

                        <p className="auth-security">
                            🔒 Your workspace is protected and secure.
                        </p>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Login;
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "./Auth.css";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
   
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            await api.post("/auth/register", {
                name,
                email,
                password
            });

            navigate("/", {
                state: { registrationSuccess: true }
            });

        } catch (error) {
            console.error("Registration Error:", error);

            setError(
                error.response?.data?.message || "Registration failed!"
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

                        <span className="brand-tag">START YOUR PRODUCTIVITY JOURNEY</span>

                        <h1>Make every day<br />
                            <span>count.</span>
                        </h1>

                        <p>
                            Create your TaskFlow account and take control
                            of your work. Plan better, stay organized,
                            and accomplish more.
                        </p>

                        <div className="brand-features">
                            <div>✓ &nbsp; Organize everything in one place</div>
                            <div>✓ &nbsp; Monitor your task progress</div>
                            <div>✓ &nbsp; Stay productive every day</div>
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

                    <div className="auth-form-wrapper register-wrapper">

                        <div className="mobile-brand">
                            <span className="auth-brand-icon">✓</span>
                            <span>TaskFlow</span>
                        </div>

                        <div className="auth-heading">
                            <span className="welcome-label">GET STARTED</span>
                            <h2>Create your account</h2>
                            <p>Join TaskFlow and organize your work smarter.</p>
                        </div>

                        <form onSubmit={handleRegister}>

                            <div className="auth-input-group">
                                <label>Full Name</label>

                                <div className="auth-input-box">
                                    <span>♙</span>
                                    <input
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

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
        placeholder="Password"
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

                            <div className="auth-input-group">
                                <label>Confirm Password</label>

                               <div className="password-wrapper">
    <input
        type={showConfirmPassword ? "text" : "password"}
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
    />

    <button
        type="button"
        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
    >
        {showConfirmPassword ? "Hide" : "Show"}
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
                                {loading ? "Creating Account..." : "Create My Account →"}
                            </button>

                        </form>

                        <p className="auth-switch">
                            Already have an account?
                            <Link to="/"> Sign In</Link>
                        </p>

                        <p className="auth-security">
                            🔒 Your information is kept secure.
                        </p>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Register;
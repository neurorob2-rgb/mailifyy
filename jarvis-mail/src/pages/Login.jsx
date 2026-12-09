import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import API from "../config/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [doorOpening, setDoorOpening] = useState(false);

  const animationStarted = useRef(false);
  const navigationTimer = useRef(null);

  // COMMON SUCCESS ANIMATION
  const startDoorAnimation = () => {
    if (animationStarted.current) return;

    animationStarted.current = true;
    setDoorOpening(true);

    navigationTimer.current = setTimeout(() => {
      navigate("/compose", { replace: true });
    }, 1800);
  };

  // GOOGLE LOGIN SUCCESS HANDLER
  useEffect(() => {
    const handleGoogleLogin = async () => {
      const params = new URLSearchParams(window.location.search);

      const googleLogin = params.get("googleLogin");
      const googleError = params.get("error");

      if (googleError) {
        setError("Google authentication failed. Please try again.");
        window.history.replaceState({}, "", "/login");
        return;
      }

      if (googleLogin !== "success") return;

      try {
        setLoading(true);

        // Verify that Google login created a valid session.
        const response = await fetch(API.CURRENT_USER, {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to verify Google login."
          );
        }

        // Remove success parameter from browser URL.
        window.history.replaceState({}, "", "/login");

        // Play the same animation as normal login.
        startDoorAnimation();

      } catch (err) {
        console.error("MAILIFYY GOOGLE LOGIN ERROR:", err);

        setError(
          err.message || "Google login verification failed."
        );

        setLoading(false);
      }
    };

    handleGoogleLogin();

    return () => {
      if (navigationTimer.current) {
        clearTimeout(navigationTimer.current);
      }
    };
  }, []);

  // FORM INPUT HANDLER
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // EMAIL/PASSWORD LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch(API.LOGIN, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || "Login failed.");
      }

      startDoorAnimation();

    } catch (err) {
      console.error("MAILIFYY LOGIN ERROR:", err);

      setError(err.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div
      className={`mailify-login-page ${
        doorOpening ? "door-opening" : ""
      }`}
    >
      {/* BACKGROUND */}

      <div className="golden-background">

        <div className="golden-background-overlay"></div>

        <div className="golden-floor"></div>

        {/* LEFT TREE */}

        <svg
          className="golden-tree golden-tree-left"
          viewBox="0 0 600 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldBranch" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff0ae" />
              <stop offset="45%" stopColor="#c68b32" />
              <stop offset="100%" stopColor="#4b2c0d" />
            </linearGradient>
          </defs>

          <g
            fill="none"
            stroke="url(#goldBranch)"
            strokeLinecap="round"
          >
            <path d="M-30 760 Q100 610 70 440 Q40 260 190 100" strokeWidth="27" />
            <path d="M65 470 Q180 420 210 280 Q250 160 340 100" strokeWidth="13" />
            <path d="M105 350 Q20 270 15 170" strokeWidth="9" />
            <path d="M190 280 Q310 300 380 190" strokeWidth="8" />
            <path d="M70 590 Q220 570 290 440" strokeWidth="10" />
            <path d="M180 420 Q290 430 360 340" strokeWidth="7" />
            <path d="M270 250 Q330 180 420 170" strokeWidth="5" />
            <path d="M15 690 Q160 690 240 610" strokeWidth="8" />
          </g>
        </svg>

        {/* RIGHT TREE */}

        <svg
          className="golden-tree golden-tree-right"
          viewBox="0 0 600 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g
            fill="none"
            stroke="url(#goldBranch)"
            strokeLinecap="round"
          >
            <path d="M630 760 Q500 610 530 440 Q560 260 410 100" strokeWidth="27" />
            <path d="M535 470 Q420 420 390 280 Q350 160 260 100" strokeWidth="13" />
            <path d="M495 350 Q580 270 585 170" strokeWidth="9" />
            <path d="M410 280 Q290 300 220 190" strokeWidth="8" />
            <path d="M530 590 Q380 570 310 440" strokeWidth="10" />
            <path d="M420 420 Q310 430 240 340" strokeWidth="7" />
            <path d="M330 250 Q270 180 180 170" strokeWidth="5" />
          </g>
        </svg>

        {/* GOLDEN BLOSSOMS */}

        <div className="golden-blossoms" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className={`golden-flower flower-${i + 1}`}
            />
          ))}
        </div>

        {/* FALLING LEAVES */}

        <div className="login-leaves" aria-hidden="true">
          {Array.from({ length: 35 }).map((_, i) => (
            <span
              key={i}
              className={`falling-leaf leaf-${i + 1}`}
            />
          ))}
        </div>

        {/* GOLDEN PARTICLES */}

        <div className="golden-particles" aria-hidden="true">
          {Array.from({ length: 45 }).map((_, i) => (
            <span
              key={i}
              className={`gold-particle particle-${i + 1}`}
            />
          ))}
        </div>

      </div>

      {/* LOGIN CARD */}

      <div className="mailify-login-card">

        <div className="mailify-login-brand">
          <img
            src="/mailify-logo.webp.jpg"
            alt="Mailify Logo"
          />
        </div>

        <div className="mailify-login-heading">
          <h1>Welcome back.</h1>

          <p>
            Sign in to your intelligent email workspace.
          </p>
        </div>

        {error && (
          <div className="mailify-login-error">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <div className="mailify-login-input">
            <Mail size={22} />

            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              disabled={loading || doorOpening}
            />
          </div>

          {/* PASSWORD */}

          <div className="mailify-login-input">
            <Lock size={22} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
              disabled={loading || doorOpening}
            />

            <button
              type="button"
              className="mailify-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={21} />
              ) : (
                <Eye size={21} />
              )}
            </button>
          </div>

          <div className="mailify-forgot-password">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="mailify-login-submit"
            disabled={loading || doorOpening}
          >
            <span>
              {doorOpening
                ? "Opening Workspace..."
                : loading
                  ? "Authenticating..."
                  : "Enter Workspace"}
            </span>

            {!loading && !doorOpening && (
              <ArrowRight size={21} />
            )}

            {loading && !doorOpening && (
              <span className="login-spinner"></span>
            )}
          </button>

        </form>

        {/* DIVIDER */}

        <div className="mailify-login-divider">
          <span></span>
          <p>OR CONTINUE WITH</p>
          <span></span>
        </div>

        {/* GOOGLE LOGIN */}

        <a
          href={API.GOOGLE_LOGIN}
          className="mailify-google-login"
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              fill="#4285F4"
              d="M43.6 24.5c0-1.5-.1-3-.4-4.5H24v8.5h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15.3z"
            />
            <path
              fill="#34A853"
              d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z"
            />
            <path
              fill="#FBBC05"
              d="M12.6 27.5a12 12 0 0 1 0-7v-5.2H5.8a20 20 0 0 0 0 17.4l6.8-5.2z"
            />
            <path
              fill="#EA4335"
              d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9A19.7 19.7 0 0 0 24 4 20 20 0 0 0 5.8 15.3l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4z"
            />
          </svg>

          Continue with Google
        </a>

        {/* SIGNUP */}

        <div className="mailify-login-footer">
          <span>New to Mailify?</span>

          <Link to="/signup">
            Create an account
          </Link>
        </div>

        {/* SECURITY */}

        <div className="mailify-login-security">
          <Lock size={14} />

          <span>
            Secure authentication · Private workspace
          </span>
        </div>

      </div>

      {/* DOOR TRANSITION */}

      {doorOpening && (
        <div className="login-door-transition">

          <div className="login-door-panel login-door-left"></div>

          <div className="login-door-panel login-door-right"></div>

          <div className="login-door-light"></div>

          <div className="login-transition-message">
            <Sparkles size={28} />

            <h2>Welcome to Mailify</h2>

            <p>Preparing your workspace...</p>
          </div>

        </div>
      )}

    </div>
  );
}

export default Login;
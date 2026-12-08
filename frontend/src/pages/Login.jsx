import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { signIn, signUp } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const action = isSignup ? signUp : signIn;

      const { data, error: authError } = await action(
        email.trim(),
        password
      );

      if (authError) {
        throw authError;
      }

      if (isSignup && !data.session) {
        setMessage(
          "Account created. Check your email to confirm your account, then sign in."
        );
        return;
      }

      navigate(location.state?.from || "/planner", {
        replace: true,
      });
    } catch (err) {
      setError(
        err.message || "Authentication failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>
          {isSignup ? "Create your Travique account" : "Welcome to Travique"}
        </h1>

        <p>
          {isSignup
            ? "Create an account to start planning your journeys."
            : "Sign in to start planning your next journey."}
        </p>

        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete={isSignup ? "new-password" : "current-password"}
          minLength={6}
          required
        />

        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}

        {message && (
          <p role="status" className="status-message">
            {message}
          </p>
        )}

        <button
          className="primary-button"
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : isSignup
              ? "Create Account"
              : "Sign In"}
        </button>

        <p>
          {isSignup
            ? "Already have an account? "
            : "New to Travique? "}

          <button
            type="button"
            className="auth-toggle"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
              setMessage("");
            }}
          >
            {isSignup ? "Sign in" : "Create an account"}
          </button>
        </p>

        <Link to="/">Back to Home</Link>
      </form>
    </main>
  );
}

export default Login;
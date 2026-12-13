import { login, signup } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const params = await searchParams;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "36px", fontWeight: 800 }}>
            SkyCA<span style={{ color: "#18d69a" }}>$H</span>
          </h1>

          <p className="muted" style={{ marginTop: "8px" }}>
            Your money. Your control.
          </p>
        </div>

        {params.error && (
          <div
            style={{
              background: "#451d29",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "16px",
              color: "#ffb6c1",
            }}
          >
            {params.error}
          </div>
        )}

        {params.message && (
          <div
            style={{
              background: "#12372d",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "16px",
              color: "#7ff0bd",
            }}
          >
            {params.message}
          </div>
        )}

        <section
          style={{
            background: "#111a2b",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "18px",
            padding: "24px",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ fontSize: "21px", marginBottom: "18px" }}>
            Welcome back
          </h2>

          <form action={login}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              style={inputStyle}
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Your password"
              style={inputStyle}
            />

            <button type="submit" style={buttonStyle}>
              Sign In
            </button>
          </form>
        </section>

        <section
          style={{
            background: "#111a2b",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: "18px",
            padding: "24px",
          }}
        >
          <h2 style={{ fontSize: "21px", marginBottom: "8px" }}>
            Create an account
          </h2>

          <p className="muted" style={{ marginBottom: "18px" }}>
            Join SkyCA$H today.
          </p>

          <form action={signup}>
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              style={inputStyle}
            />

            <label htmlFor="signup-password">Create password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
              placeholder="At least 8 characters"
              style={inputStyle}
            />

            <label htmlFor="confirm-password">
              Confirm password
            </label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
              placeholder="Repeat your password"
              style={inputStyle}
            />

            <button type="submit" style={buttonStyle}>
              Create Account
            </button>
          </form>
        </section>

        <p
          className="muted"
          style={{
            textAlign: "center",
            fontSize: "12px",
            marginTop: "24px",
          }}
        >
          Secure account authentication powered by Supabase.
        </p>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  padding: "14px",
  marginTop: "8px",
  marginBottom: "18px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.12)",
  background: "#080d19",
  color: "#ffffff",
  outline: "none",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background: "#18d69a",
  color: "#080d19",
  fontWeight: 800,
  marginTop: "6px",
};
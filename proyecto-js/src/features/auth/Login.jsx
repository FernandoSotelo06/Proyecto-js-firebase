import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import StatusBanner from "../../components/ui/StatusBanner";
import AmbientBackdrop from "../../components/ui/AmbientBackdrop";
import ThemeToggle from "../../components/ui/ThemeToggle";

const DEMO_EMAIL = "FernandoSot@gmail.com";
const DEMO_PASS = "123456";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError("Credenciales inválidas. Verifica tu correo y contraseña.");
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASS);
    setError("");
  };

  return (
    <main className="auth-screen">
      <AmbientBackdrop />
      <section aria-labelledby="login-title" className="auth-card">
        <div className="brand-group">
          <span className="brand-eyebrow">Portal de IA</span>
          <h1 id="login-title">Iniciar sesión</h1>
          <p className="header-subtitle">
            Accede al contenido, galería visual y foro en tiempo real.
          </p>
        </div>

        <StatusBanner type="error" message={error} />

        <form onSubmit={handleLogin} className="form-stack">
          <div className="field-group">
            <label htmlFor="login-email" className="field-label">
              Correo electrónico
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="field-control"
            />
          </div>

          <div className="field-group">
            <label htmlFor="login-password" className="field-label">
              Contraseña
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="field-control"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary"
          >
            {submitting ? "Ingresando..." : "Entrar al portal"}
          </button>
        </form>

        <aside className="demo-access" aria-label="Credenciales de acceso">
          <div className="demo-access-info">
            <span className="demo-access-title">Acceso de invitado</span>
            <p className="demo-access-detail">
              Correo: <code>{DEMO_EMAIL}</code>
            </p>
            <p className="demo-access-detail">
              Contraseña: <code>{DEMO_PASS}</code>
            </p>
          </div>
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="btn-secondary"
          >
            Usar credenciales
          </button>
        </aside>
      </section>
      <ThemeToggle />
    </main>
  );
};

export default Login;

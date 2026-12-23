"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./login.module.css";

const Arrow = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
  </svg>
);

const Eye = ({ off }) => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M3 3l18 18" />}
  </svg>
);

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const userData = await res.json();
        localStorage.setItem("user", JSON.stringify(userData));
        window.dispatchEvent(new Event("authChange"));
        setMessage("Connexion réussie ! Redirection...");
        setTimeout(() => {
          router.push("/profile");
        }, 500);
      } else {
        const errData = await res.json();
        setError(errData.message || "Email ou mot de passe incorrect.");
      }
    } catch (err) {
      console.error(err);
      setError("Impossible de contacter le serveur d'authentification.");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    setLoading(true);
    setMessage("");
    setError("");

    setTimeout(() => {
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: "guest@nextlevel.gg",
          username: "Jaquan (Invité)",
          firstName: "Jaquan",
          lastName: "Guest",
        })
      );
      window.dispatchEvent(new Event("authChange"));
      setLoading(false);
      setMessage("Connexion en tant qu'invité... Redirection...");
      setTimeout(() => {
        router.push("/profile");
      }, 500);
    }, 800);
  };

  return (
    <main className={styles.authContainer}>
      <div className={styles.shell}>
        <aside className={styles.brand} aria-hidden="true">
          <div className={styles.orb1}></div>
          <div className={styles.orb2}></div>
          <div className={styles.grid}></div>
          <div className={styles.brandInner}>
            <span className={styles.kicker}>Clutch // Arena</span>
            <h2 className={styles.brandTitle}>
              Prêt pour le <span>clutch</span> ?
            </h2>
            <p className={styles.brandText}>
              Retrouve ton équipe, tes stats et ta progression vers le sommet.
            </p>
            <ul className={styles.perks}>
              <li><b>142</b><span>victoires suivies</span></li>
              <li><b>72%</b><span>winrate moyen</span></li>
              <li><b>#1</b><span>classement équipe</span></li>
            </ul>
          </div>
        </aside>

        <section className={styles.authCard}>
          <span className={styles.eyebrow}>Bon retour</span>
          <h1 className={styles.authTitle}>Connexion</h1>
          <p className={styles.sub}>Entre tes identifiants pour accéder à ton profil.</p>

          <form onSubmit={handleLogin} className={styles.authForm}>
            <div className={styles.field}>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                className={styles.authInput}
                autoComplete="email"
                required
              />
              <label htmlFor="login-email" className={styles.authLabel}>Adresse Email</label>
            </div>

            <div className={styles.field}>
              <input
                id="login-password"
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                className={`${styles.authInput} ${styles.withToggle}`}
                autoComplete="current-password"
                required
              />
              <label htmlFor="login-password" className={styles.authLabel}>Mot de passe</label>
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                <Eye off={showPwd} />
              </button>
            </div>

            {message && (
              <div className={`${styles.authStatus} ${styles.success}`} role="status">{message}</div>
            )}
            {error && (
              <div className={`${styles.authStatus} ${styles.error}`} role="alert">{error}</div>
            )}

            <button type="submit" className={styles.authBtn} disabled={loading}>
              {loading && <span className={styles.spinner}></span>}
              <span>{loading ? "Connexion..." : "Se connecter"}</span>
              {!loading && <Arrow className={styles.authBtnIcon} />}
            </button>

            <div className={styles.divider}><span>ou</span></div>

            <button
              type="button"
              onClick={handleGuestLogin}
              className={styles.authBtnSecondary}
              disabled={loading}
            >
              <span>Accès Démo / Invité</span>
            </button>
          </form>

          <p className={styles.authFooterText}>
            Pas encore inscrit ?{" "}
            <Link href="/sign-up" className={styles.authLink}>
              Créer un compte
              <Arrow className={styles.linkIcon} />
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

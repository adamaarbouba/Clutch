"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./signup.module.css";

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

const STRENGTH = [
  { label: "", color: "rgba(255,255,255,0.1)" },
  { label: "Faible", color: "#ef4444" },
  { label: "Moyen", color: "#f59e0b" },
  { label: "Bon", color: "#3b82f6" },
  { label: "Excellent", color: "#10b981" },
];

function scorePassword(p) {
  if (!p) return 0;
  let s = 0;
  if (p.length >= 6) s++;
  if (p.length >= 10) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p) && /[^A-Za-z0-9]/.test(p)) s++;
  return Math.max(1, s);
}

export default function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const score = password ? scorePassword(password) : 0;
  const mismatch = verifyPassword.length > 0 && password !== verifyPassword;
  const match = verifyPassword.length > 0 && password === verifyPassword;

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== verifyPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      if (res.ok) {
        const userData = await res.json();
        localStorage.setItem("user", JSON.stringify(userData));
        window.dispatchEvent(new Event("authChange"));
        setMessage("Inscription réussie ! Redirection...");
        setTimeout(() => {
          router.push("/profile");
        }, 500);
      } else {
        const errData = await res.json();
        setError(errData.message || "Erreur lors de la création du compte.");
      }
    } catch (err) {
      console.error(err);
      setError("Impossible de contacter le serveur d'authentification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.authContainer}>
      <div className={styles.shell}>
        <aside className={styles.brand} aria-hidden="true">
          <div className={styles.orb1}></div>
          <div className={styles.orb2}></div>
          <div className={styles.grid}></div>
          <div className={styles.brandInner}>
            <span className={styles.kicker}>Clutch // Recrutement</span>
            <h2 className={styles.brandTitle}>
              Rejoins la <span>légende</span>
            </h2>
            <p className={styles.brandText}>
              Crée ton compte en quelques secondes et lance ta carrière e-sport.
            </p>
            <ul className={styles.steps}>
              <li><b>1</b>Crée ton profil joueur</li>
              <li><b>2</b>Rejoins ton équipe</li>
              <li><b>3</b>Grimpe au classement</li>
            </ul>
          </div>
        </aside>

        <section className={styles.authCard}>
          <span className={styles.eyebrow}>Nouveau joueur</span>
          <h1 className={styles.authTitle}>Inscription</h1>
          <p className={styles.sub}>Quelques infos et tu es prêt à jouer.</p>

          <form onSubmit={handleSignUp} className={styles.authForm}>
            <div className={styles.authRow}>
            <div className={styles.field}>
              <input
                id="su-first"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder=" "
                className={styles.authInput}
                autoComplete="given-name"
                required
              />
              <label htmlFor="su-first" className={styles.authLabel}>Prénom</label>
            </div>
            <div className={styles.field}>
              <input
                id="su-last"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder=" "
                className={styles.authInput}
                autoComplete="family-name"
                required
              />
              <label htmlFor="su-last" className={styles.authLabel}>Nom</label>
            </div>
            </div>

            <div className={styles.field}>
              <input
                id="su-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                className={styles.authInput}
                autoComplete="email"
                required
              />
              <label htmlFor="su-email" className={styles.authLabel}>Adresse Email</label>
            </div>

            <div className={styles.field}>
              <input
                id="su-password"
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                className={`${styles.authInput} ${styles.withToggle}`}
                autoComplete="new-password"
                required
              />
              <label htmlFor="su-password" className={styles.authLabel}>Mot de passe</label>
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                <Eye off={showPwd} />
              </button>
            </div>

            {password && (
              <div className={styles.strength} aria-live="polite">
                <div className={styles.strengthBars}>
                  {[1, 2, 3, 4].map((n) => (
                    <i key={n} style={{ background: n <= score ? STRENGTH[score].color : undefined }} />
                  ))}
                </div>
                <span className={styles.strengthLabel} style={{ color: STRENGTH[score].color }}>
                  {STRENGTH[score].label}
                </span>
              </div>
            )}

            <div className={styles.field}>
              <input
                id="su-verify"
                type={showPwd ? "text" : "password"}
                value={verifyPassword}
                onChange={(e) => setVerifyPassword(e.target.value)}
                placeholder=" "
                className={styles.authInput}
                autoComplete="new-password"
                style={mismatch ? { borderColor: "rgba(239,68,68,0.7)" } : match ? { borderColor: "rgba(16,185,129,0.55)" } : undefined}
                required
              />
              <label htmlFor="su-verify" className={styles.authLabel}>Confirmer le mot de passe</label>
            </div>
            {mismatch && <div className={styles.hint}>Les mots de passe ne correspondent pas.</div>}
            {match && <div className={`${styles.hint} ${styles.hintOk}`}>Les mots de passe correspondent.</div>}

            {error && (
              <div className={`${styles.authStatus} ${styles.error}`} role="alert">{error}</div>
            )}
            {message && (
              <div className={`${styles.authStatus} ${styles.success}`} role="status">{message}</div>
            )}

            <button type="submit" className={styles.authBtn} disabled={loading}>
              {loading && <span className={styles.spinner}></span>}
              <span>{loading ? "Inscription..." : "S'inscrire"}</span>
              {!loading && <Arrow className={styles.authBtnIcon} />}
            </button>
          </form>

          <p className={styles.authFooterText}>
            Déjà inscrit ?{" "}
            <Link href="/login" className={styles.authLink}>
              Se connecter
              <Arrow className={styles.linkIcon} />
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

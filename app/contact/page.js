"use client";

import { useState } from "react";
import styles from "./contact.module.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback(data.message);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setError(data.error || "Une erreur s'est produite.");
      }
    } catch (err) {
      setError("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.contactMain}>
      <div className={styles.glow} aria-hidden="true"></div>

      <header className={styles.hero}>
        <span className={styles.eyebrow}>Parlons-en</span>
        <h1 className={styles.title}>Contact <span>Us</span></h1>
        <p className={styles.description}>
          Votre avis nous intéresse. Envoyez-nous un message et notre équipe vous répondra dans les plus brefs délais.
        </p>
      </header>

      <div className={styles.layout}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder=" "
              className={styles.input}
              autoComplete="name"
              required
            />
            <label htmlFor="c-name" className={styles.label}>Your Name</label>
          </div>

          <div className={styles.field}>
            <input
              id="c-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className={styles.input}
              autoComplete="email"
              required
            />
            <label htmlFor="c-email" className={styles.label}>Your Email</label>
          </div>

          <div className={styles.field}>
            <textarea
              id="c-msg"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder=" "
              className={`${styles.input} ${styles.textarea}`}
              rows={6}
              required
            ></textarea>
            <label htmlFor="c-msg" className={styles.label}>Your Message...</label>
            <span className={styles.count}>{message.length}</span>
          </div>

          {feedback && <div className={`${styles.status} ${styles.ok}`} role="status">{feedback}</div>}
          {error && <div className={`${styles.status} ${styles.ko}`} role="alert">{error}</div>}

          <button type="submit" className={styles.btnS} disabled={loading}>
            {loading && <span className={styles.spinner}></span>}
            <span>{loading ? "Sending..." : "Submit"}</span>
            {!loading && (
              <svg className={styles.buttonIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}

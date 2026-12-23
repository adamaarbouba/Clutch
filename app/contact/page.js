"use client";

import { useState } from "react";
import styles from "./contact.module.css";

const infos = [
  { icon: "M3 8l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z", title: "Email", text: "contact@nextlevel.gg" },
  { icon: "M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z", title: "Réponse rapide", text: "Sous 24h, 7j/7" },
  { icon: "M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z", title: "Quartier général", text: "Paris, France" },
];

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
        <div className={styles.infoCol}>
          {infos.map((i, idx) => (
            <div key={i.title} className={styles.infoCard} style={{ animationDelay: `${0.15 + idx * 0.1}s` }}>
              <div className={styles.infoIcon}>
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={i.icon} />
                </svg>
              </div>
              <div>
                <h3 className={styles.infoTitle}>{i.title}</h3>
                <p className={styles.infoText}>{i.text}</p>
              </div>
            </div>
          ))}
        </div>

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

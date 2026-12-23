"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./live.module.css";

export default function Live() {
  const [messages, setMessages] = useState([
    { id: 1, user: "AlphaGamer", text: "Phoenix Rising est trop chaud ce soir !", time: "14:55", self: false },
    { id: 2, user: "Katarina_3", text: "Allez SHD !! Ne perdez pas espoir !", time: "14:56", self: false },
    { id: 3, user: "EsportFanatic", text: "Quel round incroyable sur Overwatch !", time: "14:56", self: false },
    { id: 4, user: "DarkKnight", text: "Le live bug pas chez vous ?", time: "14:57", self: false },
    { id: 5, user: "Mod_Gamer", text: "Non tout est fluide en 1080p60 :)", time: "14:57", self: false },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);
  const chatBoxRef = useRef(null);
  const [seconds, setSeconds] = useState(2 * 60 + 41);
  const [viewers, setViewers] = useState(124582);

  useEffect(() => {
    const t = setInterval(() => {
      setSeconds((s) => s + 1);
      setViewers((v) => v + Math.round((Math.random() - 0.4) * 40));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  // Auto-scroll chat box only (not the whole page)
  useEffect(() => {
    const box = chatBoxRef.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: Date.now(),
      user: "Vous",
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      self: true,
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
  };

  const schedule = [
    { t1: "Phoenix Rising", s1: 3, t2: "Shadow Syndicate", s2: 2, state: "Terminé", label: "Demi-finale 1" },
    { t1: "The Spartio", s1: 1, t2: "Team Eclipse", s2: 3, state: "Terminé", label: "Demi-finale 2" },
    { t1: "Phoenix Rising", s1: null, t2: "Shadow Syndicate", s2: null, state: "En cours", label: "Grande Finale" },
    { t1: "Neon Vipers", s1: null, t2: "Team Eclipse", s2: null, state: "À venir", label: "Match pour la 3e place" },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.liveGrid}>
        <div className={styles.streamContainer}>
          <div className={styles.scoreboard}>
            <span className={styles.liveTag}><i className={styles.liveDot} />LIVE</span>
            <div className={styles.team}>
              <span className={styles.teamLogo}>PR</span>
              <span className={styles.teamName}>Phoenix Rising</span>
            </div>
            <div className={styles.scoreMid}>
              <div className={styles.score}><b>2</b><em>:</em><b>1</b></div>
              <span className={styles.timer}>Carte 4 &bull; {mm}:{ss}</span>
            </div>
            <div className={`${styles.team} ${styles.teamRight}`}>
              <span className={`${styles.teamLogo} ${styles.teamLogoB}`}>SS</span>
              <span className={styles.teamName}>Shadow Syndicate</span>
            </div>
          </div>

          <div className={styles.player}>
            <video autoPlay controls muted playsInline>
              <source src="/SupSup.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la lecture de vidéos.
            </video>
          </div>

          <div className={styles.streamMeta}>
            <div className={styles.streamMetaHeader}>
              <h2 className={styles.streamTitle}>Overwatch-2 Worlds Grand Finals</h2>
              <div className={styles.streamStatusBadges}>
                <span className={styles.badgeLiveStream}><i className={styles.liveDot} />En Direct</span>
                <span className={styles.badgeViewers}>{viewers.toLocaleString("fr-FR")} spectateurs</span>
              </div>
            </div>
            <p className={styles.streamDescription}>
              Le choc des titans entre Phoenix Rising et Shadow Syndicate pour le titre mondial sur Overwatch 2. Suivez l'affrontement final en haute définition et commentez en temps réel avec la communauté.
            </p>
          </div>

          <div className={styles.schedule}>
            {schedule.map((m, i) => (
              <div key={i} className={`${styles.matchCard} ${m.state === "En cours" ? styles.matchLive : ""} ${m.state === "À venir" ? styles.matchSoon : ""}`}>
                <div className={styles.matchTop}>
                  <span>{m.label}</span>
                  <span className={styles.matchState}>{m.state === "En cours" && <i className={styles.liveDot} />}{m.state}</span>
                </div>
                <div className={styles.matchRow}><span>{m.t1}</span><b>{m.s1 ?? "-"}</b></div>
                <div className={styles.matchRow}><span>{m.t2}</span><b>{m.s2 ?? "-"}</b></div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.liveChatPanel}>
          <div className={styles.chatHeader}>
            <h3 className={styles.chatHeaderTitle}>Chat en direct</h3>
            <span className={styles.chatTag}>● Compétition</span>
          </div>

          <div className={styles.chatMessages} ref={chatBoxRef}>
            {messages.map((msg) => (
              <div key={msg.id} className={`${styles.chatMessage} ${msg.self ? styles.self : ""}`}>
                <div className={styles.chatMessageMeta}>
                  <span className={styles.chatUser}>{msg.user}</span>
                  <span className={styles.chatTime}>{msg.time}</span>
                </div>
                <p className={styles.chatText}>{msg.text}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className={styles.chatFooter}>
            <form onSubmit={handleSendMessage} className={styles.chatInputForm}>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Envoyer un message..."
                className={styles.chatInput}
              />
              <button type="submit" className={styles.chatSendBtn}>
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

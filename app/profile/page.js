"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./profile.module.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState("Duelist");
  const [bio, setBio] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      setFirstName(parsed.firstName || parsed.username?.split(" ")[0] || "");
      setLastName(parsed.lastName || parsed.username?.split(" ")[1] || "");
      setRole(parsed.role || "Duelist");
      setBio(parsed.bio || "Joueur passionné de Clutch. En route vers le sommet !");
    }
    setLoading(false);
  }, []);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setStatusMessage("");

    const updatedUser = {
      ...user,
      firstName,
      lastName,
      username: `${firstName} ${lastName}`,
      role,
      bio,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    
    // Dispatch authChange to update Header in real-time
    window.dispatchEvent(new Event("authChange"));
    
    setStatusMessage("Profil mis à jour avec succès !");
    setTimeout(() => {
      setStatusMessage("");
    }, 3000);
  };

  if (loading) {
    return (
      <main className={styles.profileContainer}>
        <div className={styles.loadingBox}>
          <span className={styles.spinner}></span>
          Chargement...
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className={styles.profileContainer}>
        <div className={styles.gate}>
          <div className={styles.gateGlow} aria-hidden="true"></div>
          <div className={styles.gateIcon}>
            <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 018 0v4" />
            </svg>
          </div>
          <h1 className={styles.gateTitle}>Accès Restreint</h1>
          <p className={styles.gateText}>
            Veuillez vous connecter ou vous inscrire pour accéder à votre profil e-sport.
          </p>
          <div className={styles.gateActions}>
            <Link href="/login" className={styles.btn}>Se connecter</Link>
            <Link href="/sign-up" className={styles.btnGhost}>Créer un compte</Link>
          </div>
        </div>
      </main>
    );
  }

  const initialLetter = firstName ? firstName[0].toUpperCase() : (user.username ? user.username[0].toUpperCase() : "P");

  const teammates = [
    { name: "Jaquan", role: "Duelist / Capitaine", winrate: "74%", kda: "1.17", img: "/Jaquan.jpg", rank: "#1" },
    { name: "Lokaka", role: "Controller", winrate: "70%", kda: "1.09", img: "/Lokaka.jpg", rank: "#2" },
    { name: "Aalal", role: "Initiator", winrate: "68%", kda: "1.05", img: "/aalal.jpg", rank: "#3" }
  ];

  const stats = [
    { label: "Parties Gagnées", value: "142", color: "#3b82f6" },
    { label: "Taux de Victoire", value: "72%", color: "#10b981" },
    { label: "Headshot Rate", value: "68%", color: "#8b5cf6" },
    { label: "KDA Moyen", value: "1.24", color: "#ec4899" },
  ];

  const matches = [
    { opp: "Fire Bolts", score: "13 - 8", when: "Il y a 2h" },
    { opp: "Neon Shadows", score: "13 - 11", when: "Hier" },
  ];

  const tabs = [
    { id: "dashboard", label: "Tableau de Bord" },
    { id: "team", label: "Mon Équipe" },
    { id: "settings", label: "Paramètres" },
  ];

  return (
    <main className={styles.profileContainer}>
      {/* Profile Banner / Header */}
      <div className={styles.profileHeader}>
        <div className={styles.bannerGlow} aria-hidden="true"></div>
        <div className={styles.avatarWrap}>
          <div className={styles.avatarRing}></div>
          <div className={styles.avatarCircle}>{initialLetter}</div>
          <span className={styles.lvlBadge}>LVL 45</span>
        </div>
        <div className={styles.profileInfo}>
          <span className={styles.profileRole}>{role}</span>
          <h1 className={styles.profileName}>{firstName} {lastName}</h1>
          <p className={styles.profileBio}>{bio}</p>
          <div className={styles.xp}>
            <div className={styles.xpText}>
              <span>Niveau E-Sport</span>
              <span>45% (Progression vers Pro)</span>
            </div>
            <div className={styles.prog}>
              <div className={styles.pf} style={{ width: "45%" }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={styles.tabNav} role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={activeTab === t.id}
            onClick={() => setActiveTab(t.id)}
            className={`${styles.tabBtn} ${activeTab === t.id ? styles.active : ""}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content: Dashboard */}
      {activeTab === "dashboard" && (
        <div className={styles.tabPane} key="dashboard">
          <div className={styles.statsGrid}>
            {stats.map((st, i) => (
              <div key={st.label} className={styles.statItem} style={{ "--c": st.color, animationDelay: `${i * 0.07}s` }}>
                <span className={styles.statLabel}>{st.label}</span>
                <span className={styles.statValue}>{st.value}</span>
              </div>
            ))}
          </div>

          <div className={styles.widgetCard}>
            <h2 className={styles.widgetTitle}>Activité Récente</h2>
            <div className={styles.matchList}>
              {matches.map((m) => (
                <div key={m.opp} className={styles.match}>
                  <div>
                    <strong className={styles.matchRes}>VICTOIRE</strong>
                    <div className={styles.matchSub}>vs {m.opp} • Valorant</div>
                  </div>
                  <div className={styles.matchRight}>
                    <strong className={styles.matchScore}>{m.score}</strong>
                    <div className={styles.matchSub}>{m.when}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Team */}
      {activeTab === "team" && (
        <div className={styles.tabPane} key="team">
          <div className={styles.widgetCard}>
            <h2 className={styles.widgetTitle}>Fiche d'Équipe: Phoenix Rising</h2>
            <div className={styles.teamTop}>
              <div className={styles.teamLogoBox}>
                <img src="/Phoneix_Rising.png" alt="Phoenix Rising Logo" className={styles.teamLogo} />
                <h3 className={styles.playerName}>Phoenix Rising</h3>
                <span className={styles.profileRole}>VALORANT • EU</span>
              </div>
              <div className={`${styles.statsGrid} ${styles.statsGridTeam}`}>
                <div className={styles.statItem} style={{ "--c": "#f59e0b" }}>
                  <span className={styles.statLabel}>Classement Général</span>
                  <span className={styles.statValue}>#1</span>
                </div>
                <div className={styles.statItem} style={{ "--c": "#3b82f6" }}>
                  <span className={styles.statLabel}>Victoires d'Équipe</span>
                  <span className={styles.statValue}>127</span>
                </div>
                <div className={styles.statItem} style={{ "--c": "#10b981" }}>
                  <span className={styles.statLabel}>Taux de Victoire</span>
                  <span className={styles.statValue}>78%</span>
                </div>
                <div className={styles.statItem} style={{ "--c": "#ec4899" }}>
                  <span className={styles.statLabel}>Titres</span>
                  <span className={`${styles.statValue} ${styles.statSmall}`}>2x Champions du Monde</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.widgetCard}>
            <h2 className={styles.widgetTitle}>Roster Actif (Membres)</h2>
            <div className={styles.rosterGrid}>
              {teammates.map((player) => (
                <div key={player.name} className={styles.playerCard}>
                  <div className={styles.playerRank}>{player.rank}</div>
                  <div
                    className={styles.playerPhoto}
                    style={{ backgroundImage: `url(${player.img})` }}
                  />
                  <h3 className={styles.playerName}>{player.name}</h3>
                  <span className={styles.playerRole}>{player.role}</span>
                  <div className={styles.playerStats}>
                    <div>
                      <div className={styles.matchSub}>Winrate</div>
                      <strong>{player.winrate}</strong>
                    </div>
                    <div>
                      <div className={styles.matchSub}>KDA</div>
                      <strong>{player.kda}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Settings */}
      {activeTab === "settings" && (
        <div className={styles.tabPane} key="settings">
          <div className={styles.widgetCard}>
            <h2 className={styles.widgetTitle}>Éditer le profil</h2>
            {statusMessage && (
              <div className={`${styles.status} ${styles.success}`} role="status">
                {statusMessage}
              </div>
            )}
            <form onSubmit={handleSaveSettings} className={styles.settingsForm}>
              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Prénom</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={styles.input}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Nom de famille</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={styles.input}
                    required
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Rôle de Jeu</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className={styles.select}
                >
                  <option value="Duelist">Duelist</option>
                  <option value="Controller">Controller</option>
                  <option value="Initiator">Initiator</option>
                  <option value="Sentinel">Sentinel</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Bio / Tagline</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className={styles.textarea}
                />
              </div>

              <button type="submit" className={styles.btn}>
                Sauvegarder les modifications
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

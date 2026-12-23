"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import styles from "../teams.module.css";

export default function TeamProfile({ params }) {
  const { id } = use(params);
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTeam() {
      try {
        const res = await fetch(`/api/teams/${id}`);
        if (res.ok) {
          const data = await res.json();
          setTeam(data);
        } else {
          setTeam(null);
        }
      } catch (err) {
        console.error("Failed to fetch team:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTeam();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.detail}>
        <div className={`${styles.skeleton} ${styles.loadingBox}`} role="status" aria-label="Chargement du profil d'équipe" />
      </div>
    );
  }

  if (!team) {
    return (
      <div className={styles.detail}>
        <div className={styles.notFound}>
          <h2>Équipe introuvable</h2>
          <p>L'équipe demandée n'existe pas ou a été dissoute.</p>
          <Link href="/teams" className={styles.teamButton}>
            Retour au classement
          </Link>
        </div>
      </div>
    );
  }

  const roster = team.roster || [];
  const total = team.wins + team.losses;
  const winrate = total > 0 ? Math.round((team.wins / total) * 100) : 0;
  const stats = [
    { label: "Classement Général", value: `#${team.rank}` },
    { label: "Victoires", value: team.wins, cls: styles.valGreen },
    { label: "Défaites", value: team.losses, cls: styles.valRed },
    { label: "Taux de Victoire", value: `${winrate}%` },
  ];

  return (
    <div className={styles.detailWrap}>
      <div className={styles.glowA} aria-hidden="true" />
      <div className={styles.glowB} aria-hidden="true" />
      <div className={styles.detail}>

      <Link href="/teams" className={styles.back}>
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
        Retour au classement
      </Link>

      <div className={styles.banner}>
        <span className={styles.bannerRank} aria-hidden="true">#{team.rank}</span>
        <div className={styles.bannerLogo}>
          <img src={team.logo} alt={team.name} />
        </div>
        <div className={styles.bannerInfo}>
          <div className={styles.bannerTags}>
            <span className={styles.tag}>{team.game}</span>
            <span className={styles.tag}>Europe</span>
            {team.rank <= 3 && <span className={`${styles.tag} ${styles.tagGold}`}>Top {team.rank}</span>}
          </div>
          <h1 className={styles.bannerName}>{team.name}</h1>
          <p className={styles.bannerBio}>Équipe professionnelle engagée dans le championnat Clutch.</p>
        </div>
      </div>

      <div className={styles.statsRow}>
        {stats.map((s, i) => (
          <div key={s.label} className={styles.statCard} style={{ "--i": i }}>
            <span className={styles.statCardLabel}>{s.label}</span>
            <span className={`${styles.statCardValue} ${s.cls || ""}`}>{s.value}</span>
          </div>
        ))}
      </div>

      <section className={styles.panel}>
        <h2 className={styles.panelTitle}>Statistiques de Compétition</h2>
        <div className={styles.record} role="img" aria-label={`${team.wins} victoires, ${team.losses} défaites`}>
          <div className={styles.recordWin} style={{ "--w": `${winrate}%` }} />
          <div className={styles.recordLoss} />
        </div>
        <div className={styles.recordLegend}>
          <span><strong>{team.wins}</strong> victoires</span>
          <span><strong>{team.losses}</strong> défaites</span>
        </div>
      </section>

      <section className={styles.panel}>
        <h2 className={styles.panelTitle}>Membres de l'équipe (Roster)</h2>
        <div className={styles.rosterGrid}>
          {roster.map((player, i) => (
            <div key={player.name} className={styles.player} style={{ "--i": i }}>
              <span className={styles.playerRank}>{player.rank}</span>
              <div className={styles.playerPhotoWrap}>
                <div className={styles.playerPhoto} style={{ backgroundImage: `url(${player.img})` }} />
              </div>
              <div className={styles.playerBody}>
                <h3 className={styles.playerName}>{player.name}</h3>
                <span className={styles.playerRole}>{player.role}</span>
                <div className={styles.playerStats}>
                  <div className={styles.playerStat}>
                    <span>Winrate</span>
                    <strong>{player.winrate}</strong>
                  </div>
                  <div className={styles.playerStat}>
                    <span>KDA</span>
                    <strong>{player.kda}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
    </div>
  );
}

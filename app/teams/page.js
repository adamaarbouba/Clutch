"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./teams.module.css";

function winrate(team) {
  const total = team.wins + team.losses;
  return total > 0 ? Math.round((team.wins / total) * 100) : 0;
}

function TeamSkeleton({ podium }) {
  return <div className={`${styles.skeleton} ${podium ? styles.skeletonPodium : styles.skeletonCard}`} />;
}

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [game, setGame] = useState("all");

  useEffect(() => {
    async function fetchTeams() {
      try {
        const res = await fetch("/api/teams");
        if (res.ok) {
          const data = await res.json();
          setTeams(data);
        }
      } catch (err) {
        console.error("Failed to fetch teams:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTeams();
  }, []);

  const games = useMemo(() => [...new Set(teams.map((t) => t.game))], [teams]);
  const totalWins = teams.reduce((s, t) => s + t.wins, 0);
  const totalMatches = teams.reduce((s, t) => s + t.wins + t.losses, 0);

  const filtering = query.trim() !== "" || game !== "all";
  const filtered = teams.filter(
    (t) =>
      (game === "all" || t.game === game) &&
      t.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  const podiumTeams = filtering ? [] : teams.filter((t) => t.rank <= 3);
  const listTeams = filtering ? filtered : teams.filter((t) => t.rank > 3);

  return (
    <section className={styles.teamsSection}>
      <div className={styles.glowA} aria-hidden="true" />
      <div className={styles.glowB} aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} /> Saison 2026 · Classement officiel
          </span>
          <h1 className={styles.heroTitle}>
            Podium <span className={styles.heroAmp}>&</span> Leaderboard
          </h1>
          <p className={styles.heroText}>
            Les meilleures équipes de la plateforme s'affrontent pour le sommet.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <strong>{loading ? "–" : teams.length}</strong>
              <span>Équipes</span>
            </div>
            <div className={styles.heroStat}>
              <strong>{loading ? "–" : games.length}</strong>
              <span>Jeux</span>
            </div>
            <div className={styles.heroStat}>
              <strong>{loading ? "–" : totalMatches}</strong>
              <span>Matchs joués</span>
            </div>
            <div className={styles.heroStat}>
              <strong>{loading ? "–" : totalWins}</strong>
              <span>Victoires</span>
            </div>
          </div>
        </header>

        <div className={styles.toolbar}>
          <label className={styles.search}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une équipe..."
              aria-label="Rechercher une équipe"
            />
          </label>
          <div className={styles.chips} role="group" aria-label="Filtrer par jeu">
            <button
              type="button"
              className={`${styles.chip} ${game === "all" ? styles.chipActive : ""}`}
              onClick={() => setGame("all")}
            >
              Tous
            </button>
            {games.map((g) => (
              <button
                type="button"
                key={g}
                className={`${styles.chip} ${game === g ? styles.chipActive : ""}`}
                onClick={() => setGame(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <>
            <div className={styles.podiumSection}>
              <TeamSkeleton podium />
              <TeamSkeleton podium />
              <TeamSkeleton podium />
            </div>
            <div className={styles.teamsGrid}>
              {[0, 1, 2].map((i) => (
                <TeamSkeleton key={i} />
              ))}
            </div>
          </>
        ) : (
          <>
            {podiumTeams.length > 0 && (
              <div className={styles.podiumSection}>
                {podiumTeams.map((team, i) => (
                  <Link
                    href={`/teams/${team.id}`}
                    key={team.id}
                    className={`${styles.podiumCard} ${styles[`rank${team.rank}`]}`}
                    style={{ "--i": i }}
                  >
                    <span className={styles.podiumBig} aria-hidden="true">{team.rank}</span>
                    <span className={styles.podiumMedal}>
                      {team.rank === 1 ? "Champion" : `Top ${team.rank}`}
                    </span>
                    <div className={styles.podiumLogo}>
                      <img src={team.logo} alt={team.name} />
                    </div>
                    <h3 className={styles.podiumName}>{team.name}</h3>
                    <p className={styles.podiumGame}>{team.game}</p>
                    <div className={styles.wrWrap}>
                      <div className={styles.wrHead}>
                        <span>Taux de victoire</span>
                        <strong>{winrate(team)}%</strong>
                      </div>
                      <div className={styles.wrBar}>
                        <span style={{ "--w": `${winrate(team)}%` }} />
                      </div>
                    </div>
                    <div className={styles.podiumStats}>
                      <div className={styles.podiumStat}>
                        <span className={styles.podiumStatValue}>{team.wins}</span>
                        <span className={styles.podiumStatLabel}>Victoires</span>
                      </div>
                      <div className={styles.podiumStat}>
                        <span className={styles.podiumStatValue}>{team.losses}</span>
                        <span className={styles.podiumStatLabel}>Défaites</span>
                      </div>
                    </div>
                    <span className={styles.teamButton}>
                      Voir le profil <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {listTeams.length > 0 && (
              <>
                {!filtering && <h2 className={styles.listTitle}>Le reste du classement</h2>}
                <div className={styles.teamsGrid}>
                  {listTeams.map((team, i) => (
                    <Link
                      href={`/teams/${team.id}`}
                      key={team.id}
                      className={styles.teamCard}
                      style={{ "--i": i }}
                    >
                      <span className={styles.rankNumber}>#{team.rank}</span>
                      <div className={styles.teamLogo}>
                        <img src={team.logo} alt={team.name} />
                      </div>
                      <h3 className={styles.teamName}>{team.name}</h3>
                      <p className={styles.teamGame}>{team.game} • EU</p>
                      <div className={styles.wrWrap}>
                        <div className={styles.wrHead}>
                          <span>Taux de victoire</span>
                          <strong>{winrate(team)}%</strong>
                        </div>
                        <div className={styles.wrBar}>
                          <span style={{ "--w": `${winrate(team)}%` }} />
                        </div>
                      </div>
                      <div className={styles.teamStats}>
                        <div className={styles.teamStat}>
                          <span className={styles.statValue}>{team.wins}</span>
                          <span className={styles.statLabel}>Victoires</span>
                        </div>
                        <div className={styles.teamStat}>
                          <span className={styles.statValue}>{team.losses}</span>
                          <span className={styles.statLabel}>Défaites</span>
                        </div>
                      </div>
                      <span className={styles.teamButton}>
                        Voir le profil <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {podiumTeams.length === 0 && listTeams.length === 0 && (
              <div className={styles.empty}>Aucune équipe ne correspond à votre recherche.</div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

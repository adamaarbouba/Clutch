"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./news.module.css";

export default function News() {
  const [newsList, setNewsList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("Tous");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch("/api/news");
        if (res.ok) {
          const data = await res.json();
          setNewsList(data);
        }
      } catch (err) {
        console.error("Failed to fetch news:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const categories = ["Tous", "Mise à jour", "Tournoi", "Transfert"];

  const filteredNews = newsList.filter((item) => {
    const matchesTag = selectedTag === "Tous" || item.category === selectedTag;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  // Determine if we show a featured article at the top (only on initial list view)
  const isDefaultView = searchQuery.trim() === "" && selectedTag === "Tous";
  const featuredArticle = isDefaultView && filteredNews.length > 0 ? filteredNews[0] : null;
  const gridArticles = featuredArticle ? filteredNews.slice(1) : filteredNews;

  const arrow = (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
  const trending = newsList.slice(0, 3);

  return (
    <main id="news" className={styles.page}>
      <div className={styles.container}>
        <header className={styles.masthead}>
          <span className={styles.kicker}>Clutch Media</span>
          <h1 className={styles.bigTitle}>Actualités <span>E-Sport</span></h1>
          <p className={styles.lead}>
            Suivez les derniers patchs, résultats de tournois et actualités de transferts.
          </p>
        </header>

        {loading && <div className={styles.heroGrid}><div className={styles.skeleton} style={{ minHeight: 480 }} /><div className={styles.skeleton} style={{ minHeight: 480 }} /></div>}

        {featuredArticle && !loading && (
          <div className={styles.heroGrid}>
            <Link href={`/news/article?slug=${featuredArticle.slug}`} className={styles.featured}>
              <img src={featuredArticle.image} alt={featuredArticle.title} />
              <div className={styles.featuredInner}>
                <span className={styles.chip}>{featuredArticle.category}</span>
                <h2 className={styles.featuredTitle}>{featuredArticle.title}</h2>
                <p className={styles.featuredExcerpt}>{featuredArticle.excerpt}</p>
                <div className={styles.meta}>
                  <span className={styles.game}>{featuredArticle.game || "E-Sport"}</span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime || "5 min de lecture"}</span>
                </div>
                <span className={styles.cta}>Lire l'article {arrow}</span>
              </div>
            </Link>
            <aside className={styles.trending}>
              <h3 className={styles.trendHead}><span className={styles.trendDot} />Tendances</h3>
              {trending.map((t, i) => (
                <Link key={t.id} href={`/news/article?slug=${t.slug}`} className={styles.trendItem}>
                  <span className={styles.trendNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <span className={styles.trendMeta}>{t.category} • {t.date}</span>
                    <h4 className={styles.trendTitle}>{t.title}</h4>
                  </div>
                </Link>
              ))}
            </aside>
          </div>
        )}

        <div className={styles.toolbar}>
          <div className={styles.search}>
            <svg className={styles.searchIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher des articles..."
              className={styles.searchInput}
            />
          </div>
          <div className={styles.pills}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTag(cat)}
                className={`${styles.pill} ${selectedTag === cat ? styles.active : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className={styles.state}>Chargement des actualités...</div>
        ) : gridArticles.length === 0 && !featuredArticle ? (
          <div className={styles.state}>Aucun article ne correspond à votre recherche.</div>
        ) : (
          <div className={styles.grid}>
            {gridArticles.map((item, i) => (
              <Link key={item.id} href={`/news/article?slug=${item.slug}`} className={styles.card} style={{ "--i": i }}>
                <div className={styles.thumb}>
                  <img src={item.image} alt={item.title} />
                  <span className={styles.chip}>{item.category}</span>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.meta}>
                    <span className={styles.game}>{item.game || "Général"}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardText}>{item.excerpt}</p>
                  <span className={styles.more}>Lire la suite {arrow}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

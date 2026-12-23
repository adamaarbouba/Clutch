"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AUTH_PAGES = ["/login", "/sign-up"];
const NO_MARQUEE_PAGES = ["/contact", "/profile"];

export default function Footer() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  // Same source of truth as the header: the "user" entry in localStorage.
  useEffect(() => {
    const sync = () => setLoggedIn(Boolean(localStorage.getItem("user")));
    sync();
    window.addEventListener("authChange", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("authChange", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isAuthPage = AUTH_PAGES.includes(pathname);
  const showMarquee = !isAuthPage && !NO_MARQUEE_PAGES.includes(pathname);
  // A "create an account" banner makes no sense when you are signed in, or already on the contact page.
  const showCta = !loggedIn && pathname !== "/contact";

  const logos = [
    { name: "team-liquid", url: "https://escharts.com/img/partners/landing/team-liquid.svg" },
    { name: "esl", url: "https://escharts.com/img/partners/landing/esl.svg" },
    { name: "ea", url: "https://escharts.com/img/partners/landing/electronic-arts.svg" },
    { name: "fnatic", url: "https://escharts.com/img/partners/landing/fnatic.svg" },
    { name: "red-bull", url: "https://escharts.com/img/partners/landing/red-bull.svg" },
    { name: "amd", url: "https://escharts.com/img/partners/landing/amd.svg" },
    { name: "valve", url: "https://escharts.com/img/partners/landing/valve.svg" },
    { name: "esic", url: "https://escharts.com/img/partners/landing/esic.svg" },
    { name: "razer", url: "https://cdn.simpleicons.org/razer" },
    { name: "nvidia", url: "https://cdn.simpleicons.org/nvidia" },
    { name: "intel", url: "https://cdn.simpleicons.org/intel" },
    { name: "steelseries", url: "https://cdn.simpleicons.org/steelseries" },
    { name: "corsair", url: "https://cdn.simpleicons.org/corsair" },
    { name: "msi", url: "https://cdn.simpleicons.org/msi" },
    { name: "asus", url: "https://cdn.simpleicons.org/asus" },
    { name: "playstation", url: "https://cdn.simpleicons.org/playstation" },
    { name: "twitch", url: "https://cdn.simpleicons.org/twitch" },
    { name: "riotgames", url: "https://cdn.simpleicons.org/riotgames" }
  ];

  if (isAuthPage) {
    return (
      <footer className="footer-slim">
        <Link href="/" className="footer-slim-brand">
          <span className="logo-text">Clutch</span> <span className="logo-accent">E-Sport</span>
        </Link>
        <p className="footer-copyright">© 2026 Clutch. Tous droits réservés.</p>
      </footer>
    );
  }

  return (
    <>
      {/* Infinite Partner Logos Marquee Section (Above Footer) */}
      {showMarquee && (
      <div className="logo-container">
        <div className="logo-track">
          {logos.map((logo, idx) => (
            <div className="logo-img" key={`logo-1-${idx}`}>
              <img
                loading="lazy"
                decoding="async"
                src={logo.url}
                height={logo.name === "fnatic" ? 48 : 28}
                width={logo.name === "amd" ? 100 : 40}
                alt={logo.name}
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
          {logos.map((logo, idx) => (
            <div className="logo-img" key={`logo-2-${idx}`} aria-hidden="true">
              <img
                loading="lazy"
                decoding="async"
                src={logo.url}
                height={logo.name === "fnatic" ? 48 : 28}
                width={logo.name === "amd" ? 100 : 40}
                alt=""
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>
      )}

      <footer id="contact" className="footer">
        <div className="container">
          {showCta && (
          <div className="footer-cta">
            <div>
              <span className="footer-cta-kicker">Prêt à jouer ?</span>
              <p className="footer-cta-title">Rejoins la compétition dès aujourd&apos;hui.</p>
            </div>
            <Link href="/sign-up" className="footer-cta-btn">Créer mon compte</Link>
          </div>
          )}
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo" style={{ marginBottom: "1.5rem" }}>
                <Link href="/">
                  <span className="logo-text">Clutch</span>
                  <span className="logo-accent">E-Sport</span>
                </Link>
              </div>
              <p className="footer-tagline">
                La plateforme ultime pour les compétitions e-sport. Rejoignez des
                milliers de joueurs passionnés, participez à des tournois mondiaux et forgez votre légende.
              </p>
            </div>
            
            <div className="footer-column">
              <h3 className="footer-heading">Navigation</h3>
              <ul className="footer-list">
                <li>
                  <Link href="/tournaments" className="footer-link">Tournois</Link>
                </li>
                <li>
                  <Link href="/teams" className="footer-link">Équipes & Classements</Link>
                </li>
                <li>
                  <Link href="/live" className="footer-link">Calendrier & Live</Link>
                </li>
                <li>
                  <Link href="/news" className="footer-link">Actualités</Link>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-heading">Support & Contact</h3>
              <ul className="footer-list">
                <li>
                  <Link href="/contact" className="footer-link">Contactez-nous</Link>
                </li>
                <li>
                  <a href="https://discord.com" className="footer-link" target="_blank" rel="noreferrer">Serveur Discord</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              © 2026 Clutch. Tous droits réservés.
            </p>
            <a href="#top" className="footer-top" aria-label="Retour en haut">↑ Haut de page</a>
          </div>
        </div>
      </footer>
    </>
  );
}

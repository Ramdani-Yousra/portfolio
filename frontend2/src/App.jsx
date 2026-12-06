import { useState, useEffect, useRef } from "react";
import { TEXTES, EMAIL, GITHUB, LINKEDIN, CV } from "./data.js";

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [vu, setVu] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVu(true), { threshold: 0.15 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${vu ? "vu" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Curseur() {
  const ref = useRef(null);

  useEffect(() => {
    const bouger = (e) => {
      ref.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const survol = (e) => {
      const lien = e.target.closest("a, button, .projet");
      ref.current.classList.toggle("grand", !!lien);
    };
    window.addEventListener("mousemove", bouger);
    window.addEventListener("mouseover", survol);
    return () => {
      window.removeEventListener("mousemove", bouger);
      window.removeEventListener("mouseover", survol);
    };
  }, []);

  return <div ref={ref} className="curseur" />;
}

function Sticker({ nom, x, y }) {
  if (!nom) return null;
  return (
    <div className="sticker" style={{ left: x, top: y }}>
      <span className="scotch" />
      <em>{nom}</em>
    </div>
  );
}

export default function App() {
  const [langue, setLangue] = useState("fr");
  const [theme, setTheme] = useState("clair");
  const [survol, setSurvol] = useState({ nom: null, x: 0, y: 0 });
  const t = TEXTES[langue];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const ids = ["projets", "competences", "parcours", "contact"];

  return (
    <>
      <Curseur />

      <nav>
        <span className="logo">Yousra Ramdani</span>
        {t.menu.map((nom, i) => (
          <a key={nom} href={"#" + ids[i]} className="mono">{nom}</a>
        ))}
        <button onClick={() => setLangue(langue === "fr" ? "en" : "fr")}>{t.langue}</button>
        <button onClick={() => setTheme(theme === "clair" ? "sombre" : "clair")}>
          {theme === "clair" ? t.theme[0] : t.theme[1]}
        </button>
      </nav>

      <main>
        <section className="hero">
          <span className="caret" />
          <p className="mono doux">{t.etiquette}</p>
          <h1>
            <span>YOUSRA</span>
            <span className="accent">RAMDANI.</span>
          </h1>
          <p className="accroche">
            {t.accroche[0]}<br />
            {t.accroche[1]}<br />
            <em className="trait">{t.accroche[2]}</em>
          </p>
          <p className="doux">{t.recherche}</p>
          <div className="liens">
            <a href="#projets" className="trait"><em>{t.voirProjets}</em></a>
            <a href={CV} className="trait" target="_blank" rel="noreferrer"><em>{t.cv}</em></a>
          </div>
          <div className="boutons">
            <a className="bouton" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="bouton" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </section>

        <div className="bandeau">
          <div className="defile">
            {[...t.bandeau, ...t.bandeau, ...t.bandeau, ...t.bandeau].map((mot, i) => (
              <span key={i}>{mot}<b>+</b></span>
            ))}
          </div>
        </div>

        <section id="projets">
          <h2>{t.titreProjets}</h2>
          {t.projets.map(([nom, desc], i) => (
            <Reveal key={nom}>
              <div
                className="projet"
                onMouseMove={(e) => setSurvol({ nom, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setSurvol({ nom: null, x: 0, y: 0 })}
              >
                <span className="mono doux">0{i + 1}</span>
                <div>
                  <strong>{nom}</strong>
                  <p className="doux">{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="ligne" />
        </section>
        <Sticker {...survol} />

        <section id="competences">
          <h2>{t.titreComp}</h2>
          <div className="grille">
            {t.comps.map(([tag, texte], i) => (
              <Reveal key={tag}>
                <div className="comp">
                  <span className={`tag couleur${i % 4}`}>{tag}</span>
                  <span>{texte}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <h2 className="espace">{t.titreMoi}</h2>
          <Reveal><p className="moi">{t.moi}</p></Reveal>
        </section>

        <section id="parcours">
          <h2>{t.titreParcours}</h2>
          <Reveal className="timeline">
            {t.parcours.map(([annee, titre, detail], i) => (
              <div className="etape" key={titre}>
                <span className="point" />
                <span className={`tag couleur${i % 4}`}>{annee}</span>
                <p className="titre-etape">{titre}</p>
                <p className="doux">{detail}</p>
              </div>
            ))}
          </Reveal>
        </section>

        <section id="contact" className="contact">
          <h1 className="accent">{t.parlons}</h1>
          <p className="accroche">{t.contact}</p>
          <a className="trait mail" href={"mailto:" + EMAIL}><em>{EMAIL}</em></a>
          <div className="liens grands">
            <a href={GITHUB} className="trait" target="_blank" rel="noreferrer"><em>GitHub ↗</em></a>
            <a href={LINKEDIN} className="trait" target="_blank" rel="noreferrer"><em>LinkedIn ↗</em></a>
          </div>
        </section>
      </main>

      <footer className="mono doux">© 2026 Yousra Ramdani — {t.pied}</footer>
    </>
  );
}
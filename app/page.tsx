import { Logo, Mascot, ServiceArt } from "@/components/Art";
import { Estimator, QuoteForm, ZoneChecker } from "@/components/Interactive";
import { BRAND, PHONE, PHONE_TEL, services, towns } from "@/components/data";

const promises = ["Pose propre", "Devis gratuit", "Prix fixé à l'avance", "Clim réversible", "Artisans du pays d'Aix"];

const faq = [
  { q: "Le devis est vraiment gratuit\u00a0?", a: "Oui. On passe, on mesure les pièces, on vous conseille la bonne puissance et on vous donne un prix clair. Sans engagement." },
  { q: "Combien de temps pour poser une clim\u00a0?", a: "En général une journée pour une clim dans une pièce. Une pompe à chaleur ou une clim multi-pièces demande souvent deux à trois jours." },
  { q: "Il y a des aides\u00a0?", a: "Pour une pompe à chaleur, des aides de l'État peuvent s'appliquer selon vos revenus et votre logement. On vous explique ce à quoi vous avez droit lors de la visite." },
  { q: "L'unité extérieure fait du bruit\u00a0?", a: "Les appareils récents sont discrets. On choisit l'emplacement avec vous pour ne gêner ni vous ni vos voisins." },
  { q: "Il faut faire un entretien\u00a0?", a: "Oui, c'est conseillé chaque année pour garder une clim efficace et économe, et c'est parfois obligatoire selon l'appareil. On vous dit ce qui s'applique chez vous." },
];

const steps = [
  { t: "Vous nous appelez", d: "Ou vous faites votre demande en trois clics. On vous rappelle vite." },
  { t: "Visite et devis", d: "On mesure vos pièces, on choisit la bonne puissance et on vous donne le prix avant tout." },
  { t: "Pose propre", d: "À l'heure, sans poussière, avec des goulottes discrètes. Souvent en une journée." },
  { t: "Mise en service", d: "On teste, on règle et on vous montre comment tout marche. Vous payez quand c'est fini." },
];

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <Logo light />
          <nav>
            <a href="#services">Services</a>
            <a href="#prix">Tarifs</a>
            <a href="#zone">Zone</a>
          </nav>
          <a className="btn lime sm" href={`tel:${PHONE_TEL}`}>Appeler</a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="kicker lime-t">Climatisation · Pompe à chaleur · Aix-en-Provence</p>
            <h1>Trop chaud ? Trop froid ?<br /><span className="hl">On règle ça.</span></h1>
            <p className="lead">Pose, entretien et dépannage de clims et pompes à chaleur. Prix annoncé avant travaux, pose propre, à l'heure.</p>
            <p className="stars">✓ Devis gratuit <span>· clim réversible été comme hiver</span></p>
          </div>
          <div className="hero-card">
            <div className="hero-mascot"><Mascot size={96} wave /></div>
            <ZoneChecker />
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Nos engagements">
        <div className="track">
          {[...promises, ...promises, ...promises].map((p, i) => <span key={i}>{p} <b>✦</b></span>)}
        </div>
      </div>

      <section className="sec" id="services">
        <div className="wrap">
          <p className="kicker">Ce qu'on fait</p>
          <div className="sec-head">
            <h2 className="big">Choisissez.<br /><span className="hl blue-t">On installe.</span></h2>
            <Mascot size={90} />
          </div>
          <p className="lead dark">Une clim dans la chambre ou une pompe à chaleur pour toute la maison : la même équipe, du devis à la mise en service.</p>
          <div className="cards scroll-x">
            {services.map((s) => (
              <article className="card" key={s.title}>
                <span className="pill">{s.tag}</span>
                <ServiceArt icon={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <strong>Dès {s.from.toLocaleString("fr-FR")} €</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec blue-bg" id="prix">
        <div className="wrap price-in">
          <div>
            <p className="kicker lime-t">Guide des prix</p>
            <h2 className="big light">Votre prix en<br /><span className="hl">dix secondes.</span></h2>
            <p className="lead">Choisissez l'intervention, bougez le curseur. Vous avez une idée du budget avant même de nous appeler.</p>
          </div>
          <Estimator />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kicker">Comment ça marche</p>
          <h2 className="big">Quatre étapes.<br /><span className="hl blue-t">Zéro stress.</span></h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t}><span className="num">{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec zone" id="zone">
        <div className="wrap">
          <p className="kicker">Zone d'intervention</p>
          <h2 className="big">Partout autour <span className="hl blue-t">d'Aix.</span></h2>
          <div className="towns">{towns.map((t) => <span key={t}>{t}</span>)}<span className="more">et alentours</span></div>
        </div>
      </section>

      <section className="sec" id="devis">
        <div className="wrap devis-in">
          <div>
            <p className="kicker">Devis gratuit</p>
            <div className="sec-head">
              <h2 className="big">Trois clics pour<br /><span className="hl blue-t">un devis gratuit.</span></h2>
              <Mascot size={90} wave />
            </div>
            <p className="lead dark">Pas de long formulaire. Vous choisissez, on vous rappelle. Ou appelez directement le <a className="phone-d" href={`tel:${PHONE_TEL}`}>{PHONE}</a>.</p>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="sec faq">
        <div className="wrap">
          <p className="kicker">Réponses rapides</p>
          <h2 className="big">Bonnes <span className="hl blue-t">questions.</span></h2>
          <div className="qs">
            {faq.map((q) => (
              <details key={q.q}><summary>{q.q}<span aria-hidden="true">+</span></summary><p>{q.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap final-in">
          <Mascot size={150} wave />
          <div className="final-logo"><Logo light /></div>
          <h2 className="big light">Prêts quand<br /><span className="hl">vous l'êtes.</span></h2>
          <a className="btn lime wide" href="#devis">Avoir mon devis gratuit</a>
          <a className="btn white wide" href={`tel:${PHONE_TEL}`}>Appeler le {PHONE}</a>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <Logo light />
          <p>Climatisation · Pompe à chaleur · Entretien<br />Aix-en-Provence et alentours</p>
          <p><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></p>
          <small>Tarifs indicatifs TTC, à confirmer par devis. © {new Date().getFullYear()} {BRAND.full} · Site réalisé par haakyl.com</small>
        </div>
      </footer>

      <div className="dock">
        <a className="btn white" href={`tel:${PHONE_TEL}`}>Appeler</a>
        <a className="btn lime" href="#devis">Devis gratuit</a>
      </div>
    </>
  );
}

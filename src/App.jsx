import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  contact,
  experiences,
  images,
  instagramPosts,
  menuSections,
  openingHours,
  signatureDishes,
} from "./data";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  ["La carte", "/menu"],
  ["Anniversaire", "/anniversaire"],
  ["Expériences", "/experiences"],
  ["Galerie", "/galerie"],
  ["Contact", "/contact"],
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function Brand({ compact = false }) {
  return (
    <Link className={`brand${compact ? " brand--compact" : ""}`} to="/" aria-label="Le Confidentiel, accueil">
      <span className="brand-the">Le</span>
      <span className="brand-name">Confidentiel</span>
      {!compact && <span className="brand-city">Paris VIII</span>}
    </Link>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className={`site-header${scrolled || open || pathname !== "/" ? " is-solid" : ""}`}>
      <div className="nav-shell">
        <Brand compact />
        <nav className="desktop-nav" aria-label="Navigation principale">
          {navItems.map(([label, to]) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-tools">
          <Link className="button button--gold button--small nav-book" to="/reservation">
            <CalendarDays size={16} />
            <span>Réserver</span>
          </Link>
          <button
            className="icon-button menu-trigger"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
          >
            <MenuIcon size={21} />
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="drawer-top">
          <Brand compact />
          <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu">
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Navigation mobile">
          <NavLink to="/">Accueil</NavLink>
          {navItems.map(([label, to]) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/a-propos">La maison</NavLink>
        </nav>
        <div className="drawer-contact">
          <a href={contact.phoneHref}>{contact.phone}</a>
          <span>{contact.address}</span>
        </div>
      </div>
    </header>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        },
      );
    }, ref);

    return () => context.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{children}</p>;
}

function ArrowLink({ to, children, external = false }) {
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight size={17} />
    </>
  );

  return external ? (
    <a className="arrow-link" href={to} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <Link className="arrow-link" to={to}>
      {content}
    </Link>
  );
}

function HomeHero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(".hero-intro-curtain", { display: "none" });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

      gsap.set(".hero-title-line > span", { yPercent: 115 });
      gsap.set([".hero-kicker", ".hero-copyline", ".hero-actions", ".hero-bottom"], {
        autoAlpha: 0,
        y: 18,
      });
      gsap.set(".hero-portraits figure", { autoAlpha: 0, y: 26 });

      timeline
        .fromTo(".hero-intro-mark__rule", { scaleX: 0 }, { scaleX: 1, duration: 0.55, transformOrigin: "left" })
        .to(".hero-intro-curtain", { yPercent: -100, duration: 1.05, ease: "power4.inOut" }, 0.42)
        .fromTo(".home-hero__image", { scale: 1.09 }, { scale: 1, duration: 2.1 }, 0.38)
        .to(".hero-kicker", { autoAlpha: 1, y: 0, duration: 0.65 }, 0.78)
        .to(".hero-title-line > span", { yPercent: 0, duration: 0.95, stagger: 0.1 }, 0.82)
        .to(".hero-copyline", { autoAlpha: 1, y: 0, duration: 0.7 }, 1.12)
        .to(".hero-actions", { autoAlpha: 1, y: 0, duration: 0.65 }, 1.22)
        .to(".hero-portraits figure", { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.09 }, 1.18)
        .to(".hero-bottom", { autoAlpha: 1, y: 0, duration: 0.55 }, 1.35);

      gsap.to(".home-hero__image", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <section className="home-hero" ref={heroRef}>
      <div className="home-hero__media">
        <img
          className="home-hero__image"
          src={images.hero}
          alt="Plat de viande grillée et frites du restaurant Le Confidentiel"
        />
      </div>
      <div className="home-hero__veil" />
      <div className="hero-intro-curtain" aria-hidden="true">
        <div className="hero-intro-mark">
          <span>Le</span>
          <strong>Confidentiel</strong>
          <i className="hero-intro-mark__rule" />
        </div>
      </div>
      <div className="home-hero__content container">
        <div className="hero-copy">
          <p className="hero-kicker">
            Restaurant français halal <span>Paris VIII</span>
          </p>
          <h1 aria-label="Le Confidentiel">
            <span className="hero-title-line hero-title-line--small"><span>Le</span></span>
            <span className="hero-title-line"><span>Confidentiel</span></span>
          </h1>
          <div className="hero-copyline">
            <span aria-hidden="true" />
            <p>Une table parisienne pensée pour les soirs qui méritent de durer.</p>
          </div>
          <div className="hero-actions">
            <Link className="hero-action hero-action--primary" to="/reservation">
              <span>Réserver une table</span>
              <i><ArrowUpRight size={18} /></i>
            </Link>
            <Link className="hero-action hero-action--secondary" to="/menu">
              <span>Découvrir la carte</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-portraits" aria-label="Images du compte Instagram du restaurant">
        <figure>
          <img src={images.dessert} alt="Dessert au chocolat du Confidentiel" />
          <figcaption>01</figcaption>
        </figure>
        <figure>
          <img src={images.mocktail} alt="Cocktail sans alcool du Confidentiel" />
          <figcaption>02</figcaption>
        </figure>
      </div>
      <div className="hero-bottom">
        <a href={contact.instagram} target="_blank" rel="noreferrer">
          <Instagram size={14} /> @le.confidentiel
        </a>
        <a href="#maison">
          Découvrir <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}

function HomeIntroduction() {
  return (
    <section className="intro-section section-pad" id="maison">
      <div className="container intro-grid">
        <Reveal>
          <Eyebrow>La maison</Eyebrow>
          <h2>Une adresse discrète.<br />Une cuisine qui se révèle.</h2>
        </Reveal>
        <Reveal className="intro-copy" delay={0.08}>
          <p>
            Le Confidentiel reçoit ses convives dans un esprit intime et soigné. Une cuisine française halal,
            des assiettes généreuses et un service attentif composent l’expérience.
          </p>
          <ArrowLink to="/a-propos">Découvrir la maison</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}

function SignatureSection() {
  return (
    <section className="signature-section section-pad">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <Eyebrow>La carte</Eyebrow>
            <h2>Les signatures</h2>
          </div>
          <ArrowLink to="/menu">Voir toute la carte</ArrowLink>
        </Reveal>

        <div className="signature-layout">
          <Reveal className="signature-visual">
            <figure className="signature-photo signature-photo--large">
              <img src={images.burrata} alt="Assiette fraîche publiée par Le Confidentiel" loading="lazy" />
              <figcaption>La générosité, avec précision.</figcaption>
            </figure>
            <figure className="signature-photo signature-photo--small">
              <img src={images.dessert} alt="Création chocolatée du Confidentiel" loading="lazy" />
              <figcaption>La note finale.</figcaption>
            </figure>
          </Reveal>

          <Reveal className="signature-list" delay={0.08}>
            {signatureDishes.map((dish, index) => (
              <article className="signature-row" key={dish.name}>
                <span className="signature-number">0{index + 1}</span>
                <div>
                  <h3>{dish.name}</h3>
                  <p>{dish.desc}</p>
                </div>
                <strong>{dish.price}</strong>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AddressSection() {
  return (
    <section className="address-section section-pad">
      <div className="container address-grid">
        <Reveal className="address-copy">
          <Eyebrow light>L’expérience</Eyebrow>
          <h2>Paris, en toute intimité.</h2>
          <p>
            Derrière une façade discrète de la rue Robert Estienne, le temps ralentit. Le dîner devient un
            moment à part, pensé pour les rendez-vous qui comptent.
          </p>
          <div className="address-meta">
            <span>6 rue Robert Estienne</span>
            <span>75008 Paris</span>
          </div>
          <ArrowLink to="/experiences">Choisir son expérience</ArrowLink>
        </Reveal>
        <Reveal className="address-image" delay={0.08}>
          <img src={images.signage} alt="Façade et enseigne du restaurant Le Confidentiel" loading="lazy" />
          <span>Paris VIII</span>
        </Reveal>
      </div>
    </section>
  );
}

function BirthdayFeature() {
  const details = ["Menu dédié dès 8 personnes", "Bougie fournie par la maison", "Desserts maison sur réservation"];

  return (
    <section className="birthday-feature section-pad">
      <div className="container birthday-grid">
        <Reveal className="birthday-image">
          <img src={images.dessert} alt="Dessert au chocolat du Confidentiel" loading="lazy" />
          <span>Célébrer</span>
        </Reveal>
        <Reveal className="birthday-copy" delay={0.08}>
          <Eyebrow>Anniversaire</Eyebrow>
          <h2>Votre soirée,<br />préparée avec attention.</h2>
          <p>
            Pour les tables de huit personnes ou plus, la maison propose une carte anniversaire dédiée et
            accompagne chaque détail de la réservation.
          </p>
          <ul className="quiet-list">
            {details.map((detail) => (
              <li key={detail}>
                <Check size={16} /> {detail}
              </li>
            ))}
          </ul>
          <Link className="button button--dark" to="/anniversaire">
            Organiser un anniversaire <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function InstagramPreview() {
  return (
    <section className="instagram-section section-pad">
      <div className="container">
        <Reveal className="section-heading section-heading--light">
          <div>
            <Eyebrow light>Journal visuel</Eyebrow>
            <h2>@le.confidentiel</h2>
          </div>
          <ArrowLink to={contact.instagram} external>
            Suivre sur Instagram
          </ArrowLink>
        </Reveal>
        <div className="instagram-grid">
          {instagramPosts.slice(2, 7).map((post, index) => (
            <a
              className={`instagram-tile instagram-tile--${index + 1}`}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              key={post.href}
              aria-label={`${post.label} sur Instagram`}
            >
              <img src={post.src} alt={post.alt} loading="lazy" />
              <span>{post.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReservationCallout() {
  return (
    <section className="reservation-callout section-pad">
      <Reveal className="container reservation-callout__inner">
        <Eyebrow>Votre table</Eyebrow>
        <h2>La soirée commence ici.</h2>
        <p>Réservez en quelques instants ou échangez directement avec notre équipe sur WhatsApp.</p>
        <div>
          <Link className="button button--gold" to="/reservation">
            Réserver une table <ArrowUpRight size={16} />
          </Link>
          <a className="button button--line-dark" href={contact.whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <HomeHero />
      <main>
        <HomeIntroduction />
        <SignatureSection />
        <AddressSection />
        <BirthdayFeature />
        <InstagramPreview />
        <ReservationCallout />
      </main>
    </>
  );
}

function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="page-header section-pad">
      <Reveal className="container page-header__inner">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{intro}</p>
      </Reveal>
    </section>
  );
}

function MenuPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Cuisine française halal"
        title="La carte"
        intro="Une cuisine généreuse, inspirée et servie avec précision."
      />
      <section className="menu-feature container">
        <img src={images.hero} alt="Viande grillée et frites servies au Confidentiel" />
        <div>
          <Eyebrow>Signature</Eyebrow>
          <h2>Le goût du détail.</h2>
          <p>Des cuissons maîtrisées, des sauces de caractère et des assiettes pensées pour le partage.</p>
        </div>
      </section>
      <section className="menu-sections section-pad">
        <div className="container menu-grid">
          {menuSections.map((section, sectionIndex) => (
            <Reveal className="menu-category" key={section.title} delay={(sectionIndex % 2) * 0.05}>
              <p className="menu-category__number">0{sectionIndex + 1}</p>
              <h2>{section.title}</h2>
              {section.items.map(([name, desc, price]) => (
                <article className="menu-item" key={name}>
                  <div>
                    <h3>{name}</h3>
                    {desc && <p>{desc}</p>}
                  </div>
                  <strong>{price}</strong>
                </article>
              ))}
            </Reveal>
          ))}
        </div>
      </section>
      <ReservationCallout />
    </main>
  );
}

function BirthdayPage() {
  const rules = [
    ["01", "À partir de 8 personnes", "La carte anniversaire est proposée pour les tables de huit convives ou plus."],
    ["02", "Desserts de la maison", "Fraisier pistache ou entremet chocolat, selon la formule et la disponibilité."],
    ["03", "Bougie fournie", "La maison prépare la bougie. Les gâteaux venant de l’extérieur ne sont pas acceptés."],
    ["04", "Carte de saison", "Les entrées et les plats évoluent selon la saison et les propositions de la cuisine."],
  ];

  return (
    <main>
      <PageHeader
        eyebrow="Célébrations privées"
        title="Anniversaire"
        intro="Un moment important mérite une préparation attentive."
      />
      <section className="birthday-page section-pad">
        <div className="container birthday-page__lead">
          <Reveal className="birthday-page__image">
            <img src={images.dessert} alt="Dessert au chocolat du Confidentiel" />
          </Reveal>
          <Reveal className="birthday-page__intro" delay={0.08}>
            <Eyebrow>L’essentiel</Eyebrow>
            <h2>Recevoir, célébrer, se souvenir.</h2>
            <p>
              Notre équipe vous accompagne dans le choix de la date, de l’horaire et de la formule pour
              composer une soirée fluide et chaleureuse.
            </p>
            <a className="button button--gold" href={contact.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> Échanger sur WhatsApp
            </a>
          </Reveal>
        </div>
        <div className="container birthday-rules">
          {rules.map(([number, title, text]) => (
            <Reveal className="birthday-rule" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <ReservationCallout />
    </main>
  );
}

function ExperiencesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Les occasions"
        title="Expériences"
        intro="Une même adresse, plusieurs façons de vivre la soirée."
      />
      <section className="experiences-page section-pad">
        <div className="container experiences-layout">
          <Reveal className="experiences-photo">
            <img src={images.mocktail} alt="Cocktail sans alcool du Confidentiel" />
          </Reveal>
          <div className="experience-rows">
            {experiences.map(([title, desc], index) => (
              <Reveal className="experience-row" key={title} delay={index * 0.03}>
                <span>0{index + 1}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ReservationCallout />
    </main>
  );
}

function GalleryPage() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((active + 1) % instagramPosts.length);
      if (event.key === "ArrowLeft") setActive((active - 1 + instagramPosts.length) % instagramPosts.length);
    };
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <main>
      <PageHeader
        eyebrow="Le journal visuel"
        title="Galerie"
        intro="Les assiettes et instants partagés par Le Confidentiel sur Instagram."
      />
      <section className="gallery-page section-pad">
        <div className="container gallery-masonry">
          {instagramPosts.map((post, index) => (
            <button className="gallery-item" type="button" key={post.href} onClick={() => setActive(index)}>
              <img src={post.src} alt={post.alt} loading="lazy" />
              <span>{post.label}</span>
            </button>
          ))}
        </div>
      </section>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Agrandissement de la photo">
          <button className="icon-button lightbox-close" type="button" onClick={() => setActive(null)} aria-label="Fermer">
            <X size={24} />
          </button>
          <button
            className="icon-button lightbox-prev"
            type="button"
            onClick={() => setActive((active - 1 + instagramPosts.length) % instagramPosts.length)}
            aria-label="Photo précédente"
          >
            <ArrowLeft size={22} />
          </button>
          <figure>
            <img src={instagramPosts[active].src} alt={instagramPosts[active].alt} />
            <figcaption>
              <span>{instagramPosts[active].label}</span>
              <a href={instagramPosts[active].href} target="_blank" rel="noreferrer">
                Voir la publication <Instagram size={14} />
              </a>
            </figcaption>
          </figure>
          <button
            className="icon-button lightbox-next"
            type="button"
            onClick={() => setActive((active + 1) % instagramPosts.length)}
            aria-label="Photo suivante"
          >
            <ArrowRight size={22} />
          </button>
        </div>
      )}
    </main>
  );
}

function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Le Confidentiel"
        title="La maison"
        intro="Une adresse française halal, élégante et chaleureuse au cœur du huitième arrondissement."
      />
      <section className="about-page section-pad">
        <div className="container about-grid">
          <Reveal className="about-image">
            <img src={images.signage} alt="Entrée du restaurant Le Confidentiel" />
          </Reveal>
          <Reveal className="about-copy" delay={0.08}>
            <Eyebrow>Notre esprit</Eyebrow>
            <h2>Discret par nature.<br />Généreux à table.</h2>
            <p>
              Le Confidentiel cultive l’équilibre entre l’élégance d’une table parisienne et la chaleur d’un
              lieu où l’on aime revenir. Ici, la cuisine, le service et l’atmosphère racontent la même histoire.
            </p>
            <p>
              À quelques pas des Champs-Élysées, la maison accueille aussi bien les dîners à deux que les
              célébrations et les repas professionnels.
            </p>
            <ArrowLink to="/contact">Nous trouver</ArrowLink>
          </Reveal>
        </div>
      </section>
      <InstagramPreview />
    </main>
  );
}

function ReservationForm({ compact = false }) {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <Check size={22} />
        <h2>Demande préparée.</h2>
        <p>La réservation devra être confirmée par l’équipe du restaurant.</p>
        <button className="text-button" type="button" onClick={() => setSent(false)}>
          Faire une autre demande
        </button>
      </div>
    );
  }

  return (
    <form className={`reservation-form${compact ? " reservation-form--compact" : ""}`} onSubmit={submit}>
      <label>
        Nom et prénom
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Téléphone
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        E-mail
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Date souhaitée
        <input name="date" type="date" required />
      </label>
      <label>
        Horaire
        <select name="time" defaultValue="20:00">
          <option value="19:00">19h00</option>
          <option value="19:30">19h30</option>
          <option value="20:00">20h00</option>
          <option value="20:30">20h30</option>
          <option value="21:00">21h00</option>
          <option value="21:30">21h30</option>
        </select>
      </label>
      <label>
        Convives
        <select name="guests" defaultValue="2">
          {[1, 2, 3, 4, 5, 6, 7].map((count) => (
            <option value={count} key={count}>{`${count} personne${count > 1 ? "s" : ""}`}</option>
          ))}
          <option value="8+">8 personnes ou plus</option>
        </select>
      </label>
      {!compact && (
        <label className="form-wide">
          Votre message
          <textarea name="message" rows="4" placeholder="Anniversaire, demande particulière..." />
        </label>
      )}
      <div className="form-actions form-wide">
        <button className="button button--gold" type="submit">
          Envoyer la demande <ArrowUpRight size={16} />
        </button>
        <a className="button button--line-dark" href={contact.whatsappHref} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> WhatsApp
        </a>
      </div>
      <p className="form-note form-wide">Toute demande reste soumise à la confirmation du restaurant.</p>
    </form>
  );
}

function ReservationPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Votre table"
        title="Réserver"
        intro="Indiquez-nous votre date. Notre équipe confirmera votre demande dans les meilleurs délais."
      />
      <section className="reservation-page section-pad">
        <div className="container reservation-layout">
          <Reveal className="reservation-aside">
            <Eyebrow>Le Confidentiel</Eyebrow>
            <h2>Un dîner à Paris.</h2>
            <p>{contact.address}</p>
            <a href={contact.phoneHref}><Phone size={17} /> {contact.phone}</a>
            <div className="reservation-hours">
              {openingHours.map((row) => (
                <p key={row.days}><span>{row.days}</span><strong>{row.hours}</strong></p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ReservationForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Paris VIII" title="Contact" intro="À quelques pas de l’avenue des Champs-Élysées." />
      <section className="contact-page section-pad">
        <div className="container contact-layout">
          <Reveal className="contact-details">
            <div>
              <Eyebrow>Adresse</Eyebrow>
              <a href={contact.maps} target="_blank" rel="noreferrer">
                <MapPin size={18} /> {contact.address}
              </a>
            </div>
            <div>
              <Eyebrow>Réservations</Eyebrow>
              <a href={contact.phoneHref}><Phone size={18} /> {contact.phone}</a>
              <a href={contact.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> {contact.whatsapp}
              </a>
            </div>
            <div>
              <Eyebrow>Instagram</Eyebrow>
              <a href={contact.instagram} target="_blank" rel="noreferrer">
                <Instagram size={18} /> @le.confidentiel
              </a>
            </div>
          </Reveal>
          <Reveal className="contact-hours" delay={0.08}>
            <Clock3 size={21} />
            <h2>Horaires</h2>
            {openingHours.map((row) => (
              <p key={row.days}><span>{row.days}</span><strong>{row.hours}</strong></p>
            ))}
            <Link className="button button--gold" to="/reservation">Réserver une table <ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function LegalPage() {
  return (
    <main>
      <PageHeader eyebrow="Informations" title="Mentions légales" intro="Informations légales et confidentialité." />
      <section className="legal-page section-pad">
        <div className="container legal-copy">
          <h2>Éditeur</h2>
          <p>Le Confidentiel, {contact.address}. Téléphone : {contact.phone}.</p>
          <h2>Confidentialité</h2>
          <p>
            Les informations transmises via le formulaire de réservation servent uniquement au traitement de
            la demande. Elles ne sont pas cédées à des tiers.
          </p>
          <h2>Publication</h2>
          <p>Les informations d’identification de l’exploitant et de l’hébergeur seront complétées avant publication.</p>
        </div>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Restaurant français halal<br />au cœur de Paris VIII.</p>
        </div>
        <div className="footer-column">
          <p className="footer-title">La maison</p>
          <Link to="/menu">La carte</Link>
          <Link to="/anniversaire">Anniversaire</Link>
          <Link to="/experiences">Expériences</Link>
          <Link to="/galerie">Galerie</Link>
        </div>
        <div className="footer-column footer-contact">
          <p className="footer-title">Nous trouver</p>
          <a href={contact.maps} target="_blank" rel="noreferrer">{contact.address}</a>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={contact.instagram} target="_blank" rel="noreferrer">@le.confidentiel</a>
        </div>
        <div className="footer-column footer-hours">
          <p className="footer-title">Horaires</p>
          <p>Ouvert 7 jours sur 7</p>
          <p>Service du soir dès 18h30</p>
          <Link className="arrow-link" to="/contact"><span>Voir les horaires</span><ArrowRight size={16} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Le Confidentiel</span>
        <Link to="/mentions-legales">Mentions légales & confidentialité</Link>
      </div>
    </footer>
  );
}

function MobileReservationBar() {
  return (
    <Link className="mobile-reservation" to="/reservation">
      <i><CalendarDays size={17} /></i>
      <span>Réserver une table</span>
      <ArrowUpRight size={17} />
    </Link>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/anniversaire" element={<BirthdayPage />} />
        <Route path="/experiences" element={<ExperiencesPage />} />
        <Route path="/galerie" element={<GalleryPage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/reservation" element={<ReservationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/mentions-legales" element={<LegalPage />} />
      </Routes>
      <Footer />
      <MobileReservationBar />
    </>
  );
}

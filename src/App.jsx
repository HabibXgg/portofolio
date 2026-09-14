import { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiArrowDown,
  FiArrowUp,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMenu,
  FiX,
  FiCode,
  FiLayers,
  FiDatabase,
  FiExternalLink,
  FiDownload,
} from "react-icons/fi";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiLaravel,
  SiNodedotjs,
  SiMysql,
} from "react-icons/si";
import JourneySection from "./components/JourneySection";
import usePortfolioMotion from "./hooks/usePortfolioMotion";
import translations from "./i18n/translations";
import portrait from "./assets/portrait.jpeg";
import cvUrl from "./assets/CV - Irawan Habib Yulianto.pdf?url";
import "./styles/index.css";
import "./styles/motion.css";

const email = "habibyulianto234@gmail.com";
const github = "https://github.com/HabibXgg";
const linkedin = "https://www.linkedin.com/in/irawan-habib-yulianto-18ba18373/";
const copy = {
  en: {
    nav: ["Work", "About", "Experience"],
    contact: "Let’s talk",
    skip: "Skip to content",
    availability: "Open to conversations",
    intro: "FULL STACK DEVELOPER · INDONESIA",
    headline: ["A little logic.", "A lot of", "possibility."],
    hello: "Hi, I’m Habib.",
    description:
      "I turn complex problems into thoughtful web experiences. From the first interaction to the last database query.",
    work: "Explore my work",
    about: "A bit about me",
    downloadCv: "Download CV",
    portraitNote: "The human behind the code.",
    location: "Based in Central Java, Indonesia",
    scroll: "SCROLL TO EXPLORE",
    selected: "A FEW THINGS I’VE BUILT",
    workTitle: "Selected work",
    workDescription:
      "Real problems. Purposeful solutions. A look at what happens when curiosity meets code.",
    filters: ["All work", "Full-stack", "Backend"],
    details: "Explore project",
    concept: "INTERFACE CONCEPT",
    projectNames: [
      "Production Report",
      "Web Dokter Ikan",
      "Tourism Reservation",
    ],
    categories: ["PROGRESSIVE WEB APP", "WEB APPLICATION", "BACKEND SYSTEM"],
    roles: [
      "Full-stack development",
      "Full-stack development",
      "Backend development",
    ],
    projectDescriptions: [
      "Bringing daily production data into one clear, connected workspace.",
      "A central workspace for fish health, diagnosis, and better care.",
      "A dependable foundation for smooth tourism reservations.",
    ],
    close: "Close project details",
    overview: "THE PROJECT",
    role: "MY CONTRIBUTION",
    stack: "BUILT WITH",
    profile: "Visit GitHub profile",
    repoNote:
      "Project-specific repositories and live demos are not linked here.",
    illustrationNote:
      "The visual above is an interface concept created for this portfolio.",
    contactLabel: "HAVE SOMETHING IN MIND?",
    contactTitle: ["Good things start", "with a hello."],
    contactDescription:
      "A project, an opportunity, or just a shared love of building things. I’d love to hear from you.",
    copy: "Copy email",
    copied: "Email copied",
    copyFailed: "Could not copy. You can select the email address above.",
    name: "Your name",
    namePlaceholder: "How should I call you?",
    email: "Your email",
    message: "What are you thinking?",
    messagePlaceholder: "Tell me a little about your idea…",
    send: "Let’s start a conversation",
    formHint: "This opens your email app with a ready-to-send draft.",
    draft:
      "Your draft is ready in your email app. Send it there to get in touch.",
    footer: "Thoughtfully designed. Carefully developed.",
    back: "Back to top",
    menu: "Open navigation",
    result: "projects shown",
    social: "ELSEWHERE ON THE INTERNET",
  },
  id: {
    nav: ["Proyek", "Tentang", "Pengalaman"],
    contact: "Mari ngobrol",
    skip: "Langsung ke konten",
    availability: "Terbuka untuk berdiskusi",
    intro: "FULL STACK DEVELOPER · INDONESIA",
    headline: ["Sedikit logika.", "Banyak", "kemungkinan."],
    hello: "Halo, aku Habib.",
    description:
      "Mengubah masalah kompleks menjadi pengalaman web yang bermakna. Dari interaksi pertama sampai kueri database terakhir.",
    work: "Jelajahi karyaku",
    about: "Kenali aku",
    downloadCv: "Unduh CV",
    portraitNote: "Sosok di balik baris kode.",
    location: "Berbasis di Jawa Tengah, Indonesia",
    scroll: "GULIR UNTUK MENJELAJAH",
    selected: "BEBERAPA KARYA YANG KUBANGUN",
    workTitle: "Proyek pilihan",
    workDescription:
      "Masalah nyata. Solusi yang berguna. Hasil pertemuan rasa ingin tahu dan baris kode.",
    filters: ["Semua karya", "Full-stack", "Backend"],
    details: "Jelajahi proyek",
    concept: "KONSEP ANTARMUKA",
    projectNames: ["Laporan Produksi", "Web Dokter Ikan", "Reservasi Wisata"],
    categories: ["PROGRESSIVE WEB APP", "APLIKASI WEB", "SISTEM BACKEND"],
    roles: [
      "Pengembangan full-stack",
      "Pengembangan full-stack",
      "Pengembangan backend",
    ],
    projectDescriptions: [
      "Menyatukan data produksi harian dalam ruang kerja yang jelas dan terhubung.",
      "Ruang kerja terpusat untuk kesehatan, diagnosis, dan perawatan ikan.",
      "Fondasi yang andal untuk proses reservasi wisata yang lancar.",
    ],
    close: "Tutup detail proyek",
    overview: "TENTANG PROYEK",
    role: "KONTRIBUSIKU",
    stack: "TEKNOLOGI",
    profile: "Kunjungi profil GitHub",
    repoNote:
      "Repository khusus proyek dan demo langsung belum ditautkan di sini.",
    illustrationNote:
      "Visual di atas adalah konsep antarmuka yang dibuat untuk portofolio ini.",
    contactLabel: "PUNYA IDE MENARIK?",
    contactTitle: ["Hal baik dimulai", "dari sebuah halo."],
    contactDescription:
      "Sebuah proyek, peluang, atau sekadar berbagi cerita tentang membangun sesuatu. Aku siap mendengar.",
    copy: "Salin email",
    copied: "Email tersalin",
    copyFailed: "Belum bisa menyalin. Silakan pilih alamat email di atas.",
    name: "Namamu",
    namePlaceholder: "Siapa namamu?",
    email: "Emailmu",
    message: "Apa yang sedang kamu pikirkan?",
    messagePlaceholder: "Ceritakan sedikit tentang idemu…",
    send: "Mari mulai percakapan",
    formHint: "Tombol ini membuka aplikasi email dengan draf siap kirim.",
    draft:
      "Draf siap di aplikasi emailmu. Kirim dari sana untuk menghubungiku.",
    footer: "Dirancang dengan niat. Dibangun dengan cermat.",
    back: "Kembali ke atas",
    menu: "Buka navigasi",
    result: "proyek ditampilkan",
    social: "TEMUI AKU DI",
  },
};

function Asterisk({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      {[0, 45, 90, 135].map((angle) => (
        <path
          key={angle}
          d="M50 4V96"
          stroke="currentColor"
          strokeWidth="15"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  );
}

function ProjectVisual({ index, label }) {
  return (
    <div className={`project-visual visual-${index}`} aria-hidden="true">
      <span className="concept-label">{label}</span>
      {index === 0 ? (
        <div className="mini-dashboard">
          <aside className="mini-sidebar">
            <span className="mini-mark">
              p<span>↗</span>
            </span>
            <FiLayers />
            <FiDatabase />
            <FiCode />
            <span className="mini-avatar">H</span>
          </aside>
          <div className="mini-main">
            <div className="mini-top">
              <span>Production workspace</span>
              <span>TRUST ↗</span>
            </div>
            <div className="mini-heading">
              <div>
                <small>WORKSPACE OVERVIEW</small>
                <strong>Looking good today.</strong>
              </div>
              <span className="mini-date">Daily report ↗</span>
            </div>
            <div className="mini-stats">
              <div>
                <small>Production</small>
                <b>
                  24,580 <em>+12.8%</em>
                </b>
                <span>Units this month</span>
              </div>
              <div>
                <small>Efficiency</small>
                <b>
                  98.2<span>%</span>
                </b>
                <span>Across production lines</span>
              </div>
              <div>
                <small>Reports</small>
                <b>128</b>
                <span>All caught up</span>
              </div>
            </div>
            <div className="mini-chart">
              <div>
                <b>Production overview</b>
                <small>This week</small>
              </div>
              <div className="chart-bars">
                {[35, 52, 44, 66, 57, 82, 69, 91, 78, 98, 86, 94].map(
                  (height, i) => (
                    <span key={i} style={{ "--bar-height": `${height}%` }} />
                  ),
                )}
              </div>
              <div className="chart-days">
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
                <span>FRI</span>
                <span>SAT</span>
              </div>
            </div>
          </div>
        </div>
      ) : index === 1 ? (
        <div className="fish-scene">
          <div className="fish-rings" />
          <div className="fish-dashboard">
            <div className="fish-brand">
              <span>
                dokter<span>ikan.</span>
              </span>
              <FiLayers />
            </div>
            <small>HEALTHIER FISH. BETTER CARE.</small>
            <strong>
              A little care.
              <br />A thriving ecosystem.
            </strong>
            <div className="fish-status">
              <span className="fish-symbol">◡</span>
              <div>
                <b>Health monitoring</b>
                <small>Everything, in one place.</small>
              </div>
              <span className="fish-check">
                <FiCheck />
              </span>
            </div>
            <div className="fish-lines">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <span className="fish-orbit">+ care that connects</span>
        </div>
      ) : (
        <div className="api-scene">
          <div className="api-node node-client">
            <FiLayers />
            <span>Client</span>
          </div>
          <span className="api-connector" />
          <div className="api-node node-api">
            <FiCode />
            <span>REST API</span>
            <small>Laravel</small>
          </div>
          <span className="api-connector second" />
          <div className="api-node node-data">
            <FiDatabase />
            <span>MySQL</span>
          </div>
          <div className="api-code">
            <span>
              <i>GET</i> /api/reservations
            </span>
            <b>
              <span />
              200 OK
            </b>
            <code>{'{ "status": "ready", "possibilities": ∞ }'}</code>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectDialog({ index, language, onClose }) {
  const dialogRef = useRef(null);
  const c = copy[language];
  const project = translations[language].projects.items[index];
  const job = translations[language].experience.jobs[index];
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
      opener?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-top">
        <span className="eyebrow">PROJECT / 0{index + 1}</span>
        <button
          autoFocus
          className="icon-button"
          onClick={onClose}
          aria-label={c.close}
        >
          <FiX />
        </button>
      </div>
      <ProjectVisual index={index} label={c.concept} />
      <div className="dialog-content">
        <span className="eyebrow">{c.overview}</span>
        <h2 id="project-dialog-title">{c.projectNames[index]}</h2>
        <p>{project.description}</p>
        <p className="concept-note">{c.illustrationNote}</p>
        <div className="dialog-details">
          <div>
            <h3 className="eyebrow">{c.role}</h3>
            <p>{c.roles[index]}</p>
            <ul>
              {job.description.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow">{c.stack}</h3>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="button button-dark"
        >
          <FiGithub />
          {c.profile}
          <FiExternalLink />
        </a>
        <p className="concept-note">{c.repoNote}</p>
      </div>
    </dialog>
  );
}

function Contact({ language }) {
  const c = copy[language];
  const [copyStatus, setCopyStatus] = useState("");
  const [draftReady, setDraftReady] = useState(false);
  const timerRef = useRef();
  useEffect(() => () => clearTimeout(timerRef.current), []);
  async function copyEmail() {
    clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("copyFailed");
    }
    timerRef.current = setTimeout(() => setCopyStatus(""), 4500);
  }
  function prepareEmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio — ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraftReady(true);
  }
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy" data-motion="reveal">
          <span className="eyebrow">
            <span className="tiny-dot" />
            {c.contactLabel}
          </span>
          <h2>
            {c.contactTitle[0]}
            <br />
            <span>{c.contactTitle[1]}</span>
            <Asterisk />
          </h2>
          <p>{c.contactDescription}</p>
          <a className="email-link" href={`mailto:${email}`}>
            {email}
            <FiArrowUpRight />
          </a>
          <button className="copy-button" onClick={copyEmail}>
            {copyStatus === "copied" ? <FiCheck /> : <FiCopy />}
            {copyStatus === "copied" ? c.copied : c.copy}
          </button>
          <span className="copy-feedback" role="status">
            {copyStatus === "copyFailed"
              ? c.copyFailed
              : copyStatus === "copied"
                ? c.copied
                : ""}
          </span>
          <div className="contact-social">
            <span className="eyebrow">{c.social}</span>
            <div>
              <a href={github} target="_blank" rel="noreferrer">
                <FiGithub />
                GitHub
                <FiArrowUpRight />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin />
                LinkedIn
                <FiArrowUpRight />
              </a>
              <a href="tel:+6287717673386">
                +62 877 1767 3386
                <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={prepareEmail}
          data-motion="reveal"
        >
          <div className="form-row">
            <label htmlFor="contact-name">
              {c.name}
              <span> *</span>
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder={c.namePlaceholder}
              required
              maxLength={100}
            />
          </div>
          <div className="form-row">
            <label htmlFor="contact-email">
              {c.email}
              <span> *</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              maxLength={254}
            />
          </div>
          <div className="form-row">
            <label htmlFor="contact-message">
              {c.message}
              <span> *</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder={c.messagePlaceholder}
              rows={3}
              required
              maxLength={3000}
            />
          </div>
          <button type="submit" className="button button-lime">
            {c.send}
            <FiArrowUpRight />
          </button>
          <p className="form-hint" role="status">
            {draftReady ? c.draft : c.formHint}
          </p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("portfolio-lang") === "id" ? "id" : "en";
    } catch {
      return "en";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState(0);
  usePortfolioMotion(filter);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const c = copy[language];
  useEffect(() => {
    if (menuOpen) document.querySelector("#main-nav a")?.focus();
  }, [menuOpen]);
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem("portfolio-lang", language);
    } catch {
      /* The page also works without storage. */
    }
  }, [language]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const projectIndices = [0, 1, 2].filter(
    (index) => filter === 0 || (filter === 1 ? index < 2 : index === 2),
  );
  return (
    <>
      <a className="skip-link" href="#main">
        {c.skip}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="wordmark" aria-label="Habib — home">
            habib<span className="brand-period">.</span>
            <span className="brand-tag">/ dev</span>
          </a>
          <nav
            aria-label={
              language === "en" ? "Main navigation" : "Navigasi utama"
            }
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            id="main-nav"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                document.getElementById("menu-toggle").focus();
              }
            }}
          >
            {["projects", "about", "experience"].map((id, i) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {c.nav[i]}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="language-switch" aria-label="Language">
              <button
                aria-label="English"
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
              <span>/</span>
              <button
                aria-label="Bahasa Indonesia"
                aria-pressed={language === "id"}
                onClick={() => setLanguage("id")}
              >
                ID
              </button>
            </div>
            <a
              href="#contact"
              className="nav-contact"
              onClick={() => setMenuOpen(false)}
            >
              {c.contact}
              <FiArrowUpRight />
            </a>
            <button
              id="menu-toggle"
              className="icon-button menu-toggle"
              aria-label={
                menuOpen
                  ? language === "en"
                    ? "Close navigation"
                    : "Tutup navigasi"
                  : c.menu
              }
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero-section" id="home">
          <div className="container">
            <div className="hero-topline">
              <span className="eyebrow">PORTFOLIO — VOL. 2026</span>
              <span className="availability">
                <span className="tiny-dot" />
                {c.availability}
              </span>
            </div>
            <div className="hero-grid">
              <div className="hero-copy">
                <p
                  className="eyebrow hero-intro"
                  data-motion="hero"
                  data-motion-order="0"
                >
                  {c.intro}
                </p>
                <h1 data-motion="hero" data-motion-order="1">
                  <span>{c.headline[0]}</span>
                  <span>{c.headline[1]}</span>
                  <span className="highlight-word">
                    {c.headline[2]}
                    <svg
                      viewBox="0 0 500 14"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path d="M3 9Q170 -4 498 6" />
                    </svg>
                  </span>
                </h1>
                <p
                  className="hero-description"
                  data-motion="hero"
                  data-motion-order="2"
                >
                  <strong>{c.hello}</strong> {c.description}
                </p>
                <div
                  className="hero-actions"
                  data-motion="hero"
                  data-motion-order="3"
                >
                  <a className="button button-dark" href="#projects">
                    {c.work}
                    <FiArrowUpRight />
                  </a>
                  <a
                    className="button button-outline cv-button"
                    href={cvUrl}
                    download="CV - Irawan Habib Yulianto.pdf"
                    aria-label={`${c.downloadCv} (PDF)`}
                  >
                    {c.downloadCv}
                    <FiDownload aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div
                className="hero-art"
                data-motion="hero"
                data-motion-order="4"
              >
                <div className="art-grid" aria-hidden="true" />
                <Asterisk className="hero-asterisk" />
                <span className="art-coordinate eyebrow" aria-hidden="true">
                  FIG. 01 — THE BUILDER
                </span>
                <figure className="portrait-card">
                  <div className="portrait-top">
                    <span className="eyebrow">IRAWAN HABIB YULIANTO</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </div>
                  <div className="portrait-photo">
                    <img
                      src={portrait}
                      alt="Irawan Habib Yulianto"
                      width="998"
                      height="998"
                      fetchPriority="high"
                    />
                    <span className="portrait-sticker" aria-hidden="true">
                      {language === "en" ? "NICE TO" : "SALAM"}
                      <br />
                      {language === "en" ? "MEET YOU!" : "KENAL!"}
                    </span>
                  </div>
                  <figcaption>
                    <div>
                      <strong>Irawan Habib Yulianto</strong>
                      <span>{c.portraitNote}</span>
                    </div>
                    <span className="signature" aria-hidden="true">
                      habib.
                    </span>
                  </figcaption>
                </figure>
                <div className="code-note" aria-hidden="true">
                  <div>
                    <span />
                    <span />
                    <span />
                    <small>mindset.js</small>
                  </div>
                  <code>
                    <span>const</span> developer = {"{"}
                    <br />
                    &nbsp; curiosity: <em>"always on"</em>,<br />
                    &nbsp; craft: <em>"getting better"</em>,<br />
                    &nbsp; coffee: <b>true</b>
                    <br />
                    {"}"};
                  </code>
                  <p>
                    <span />
                    building something meaningful_
                  </p>
                </div>
              </div>
            </div>
            <div className="hero-bottom">
              <span>
                <FiMapPin />
                {c.location}
              </span>
              <a href="#projects" className="eyebrow">
                {c.scroll}
                <FiArrowDown />
              </a>
              <span className="hero-social">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <FiGithub />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FiLinkedin />
                </a>
                <a href={`mailto:${email}`} aria-label="Email Habib">
                  <FiMail />
                </a>
              </span>
            </div>
          </div>
        </section>
        <div className="tech-strip">
          <div className="container">
            <span className="eyebrow">
              {language === "en"
                ? "MY EVERYDAY TOOLKIT"
                : "TEKNOLOGI ANDALANKU"}
            </span>
            <div>
              {[
                [SiReact, "React"],
                [SiNextdotjs, "Next.js"],
                [SiVuedotjs, "Vue.js"],
                [SiLaravel, "Laravel"],
                [SiNodedotjs, "Node.js"],
                [SiMysql, "MySQL"],
              ].map(([Icon, name]) => (
                <span key={name}>
                  <Icon aria-hidden="true" />
                  {name}
                </span>
              ))}
            </div>
            <a
              href="#skills"
              aria-label={
                language === "en" ? "View all skills" : "Lihat semua keahlian"
              }
            >
              <FiArrowDown />
            </a>
          </div>
        </div>
        <section className="work-section" id="projects">
          <div className="container">
            <div className="work-heading" data-motion="reveal">
              <div>
                <span className="eyebrow">
                  <span className="section-index">01 /</span> {c.selected}
                </span>
                <h2 className="section-heading">
                  {c.workTitle}
                  <span className="sup-count">(03)</span>
                </h2>
              </div>
              <p>{c.workDescription}</p>
            </div>
            <div className="work-toolbar">
              <div
                className="project-filters"
                role="group"
                aria-label={
                  language === "en" ? "Filter projects" : "Filter proyek"
                }
              >
                {c.filters.map((label, i) => (
                  <button
                    key={label}
                    aria-pressed={filter === i}
                    onClick={() => setFilter(i)}
                  >
                    {label}
                    <span>0{i === 0 ? 3 : i === 1 ? 2 : 1}</span>
                  </button>
                ))}
              </div>
              <span className="eyebrow project-result" aria-live="polite">
                0{projectIndices.length} {c.result}
              </span>
            </div>
            <div className="projects-grid">
              {projectIndices.map((index) => (
                <article
                  key={index}
                  data-motion="reveal"
                  className={`project-card ${index === 0 ? "project-featured" : ""}`}
                >
                  <button
                    className="project-image-button"
                    onClick={() => setSelectedProject(index)}
                    aria-label={`${c.details}: ${c.projectNames[index]}`}
                  >
                    <ProjectVisual index={index} label={c.concept} />
                    <span className="project-open-icon">
                      <FiArrowUpRight />
                    </span>
                  </button>
                  <div className="project-info">
                    <span className="eyebrow">
                      0{index + 1} / {c.categories[index]}
                    </span>
                    <h3>
                      <button onClick={() => setSelectedProject(index)}>
                        {c.projectNames[index]}
                        <FiArrowUpRight />
                      </button>
                    </h3>
                    <p>{c.projectDescriptions[index]}</p>
                    <div className="tags">
                      {translations[language].projects.items[index].tags
                        .slice(0, 4)
                        .map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                    </div>
                    <button
                      className="text-link project-details"
                      onClick={() => setSelectedProject(index)}
                    >
                      {c.details}
                      <FiArrowRight />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <JourneySection language={language} cvUrl={cvUrl} />
        <Contact language={language} />
      </main>
      <footer className="site-footer">
        <div className="container">
          <a className="wordmark" href="#home">
            habib<span className="brand-period">.</span>
          </a>
          <p>
            © {new Date().getFullYear()} Irawan Habib Yulianto
            <span>{c.footer}</span>
          </p>
          <a href="#home" className="back-to-top">
            {c.back}
            <FiArrowUp />
          </a>
        </div>
      </footer>
      {selectedProject !== null && (
        <ProjectDialog
          index={selectedProject}
          language={language}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

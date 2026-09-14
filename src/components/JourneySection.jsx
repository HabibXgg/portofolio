import translations from "../i18n/translations";
import "../styles/journey.css";

const copy = {
  en: {
    aboutEyebrow: "A little about me",
    aboutTitle: "Curiosity is where it starts. Building is what I do.",
    aboutDescription:
      "I’m Habib, a Computer Engineering graduate from Diponegoro University. I connect the dots between thoughtful interfaces, reliable backends, and the people who use them.",
    aboutNote:
      "From a first idea to the details that make it work — I enjoy the whole process.",
    education: "Computer Engineering",
    university: "Diponegoro University",
    experienceEyebrow: "The journey so far",
    experienceTitle: "Learning by building.",
    experienceDescription:
      "Different teams. Real challenges. A little more perspective with every project.",
    current: "Currently",
    toolkitEyebrow: "Tools of the trade",
    toolkitTitle: "A versatile stack.\nA practical mindset.",
    toolkitDescription:
      "The right tools for the problem — from the first interaction to the last database query.",
    toolkitFooter: "Always exploring. Always improving.",
    groups: [
      "Interfaces",
      "Behind the scenes",
      "Data & integration",
      "Everyday essentials",
    ],
  },
  id: {
    aboutEyebrow: "Sedikit tentang saya",
    aboutTitle: "Berawal dari rasa ingin tahu. Berlanjut jadi karya.",
    aboutDescription:
      "Saya Habib, lulusan Teknik Komputer Universitas Diponegoro. Saya menghubungkan antarmuka yang nyaman, backend yang andal, dan kebutuhan orang yang menggunakannya.",
    aboutNote:
      "Dari ide awal sampai detail yang membuatnya berjalan — saya menikmati seluruh prosesnya.",
    education: "Teknik Komputer",
    university: "Universitas Diponegoro",
    experienceEyebrow: "Perjalanan sejauh ini",
    experienceTitle: "Belajar lewat karya.",
    experienceDescription:
      "Tim yang berbeda. Tantangan nyata. Perspektif baru di setiap proyek.",
    current: "Saat ini",
    toolkitEyebrow: "Peralatan kerja",
    toolkitTitle: "Stack yang beragam.\nPendekatan yang praktis.",
    toolkitDescription:
      "Memilih alat yang sesuai kebutuhan — dari interaksi pertama hingga kueri database terakhir.",
    toolkitFooter: "Terus menjelajah. Terus berkembang.",
    groups: [
      "Antarmuka",
      "Di balik layar",
      "Data & integrasi",
      "Peralatan sehari-hari",
    ],
  },
};

const technologyGroups = [
  ["React", "Next.js", "Vue.js", "JavaScript", "HTML5", "CSS3"],
  ["Laravel", "PHP", "Express.js", "Node.js"],
  ["MySQL", "REST API", "Postman"],
  ["Git", "GitHub", "VS Code"],
];

const roles = ["IT Staff", "Full-stack Developer", "Backend Developer"];

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function JourneySection({ language = "en" }) {
  const locale = language === "id" ? "id" : "en";
  const text = copy[locale];
  const jobs = translations[locale].experience.jobs;

  return (
    <>
      <section
        className="about-editorial"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="container about-editorial-layout">
          <div className="about-editorial-aside">
            <p className="eyebrow">{text.aboutEyebrow}</p>
            <div className="about-education">
              <span className="about-education-mark" aria-hidden="true">
                ↗
              </span>
              <p>
                {text.education}
                <span>{text.university}</span>
              </p>
            </div>
          </div>
          <div className="about-editorial-copy">
            <h2 id="about-title">{text.aboutTitle}</h2>
            <p>{text.aboutDescription}</p>
            <p className="about-editorial-note">{text.aboutNote}</p>
          </div>
        </div>
      </section>

      <section
        className="journey-section"
        id="experience"
        aria-labelledby="journey-title"
      >
        <div className="container">
          <header className="journey-heading">
            <div>
              <p className="eyebrow">{text.experienceEyebrow}</p>
              <h2 className="section-heading" id="journey-title">
                {text.experienceTitle}
              </h2>
            </div>
            <p className="journey-heading-note">{text.experienceDescription}</p>
          </header>

          <div className="journey-list">
            {jobs.map((job, index) => (
              <details
                className="journey-entry"
                key={job.company}
                open={index === 0}
              >
                <summary className="journey-summary">
                  <span className="journey-period">
                    {job.period}
                    {index === 0 && (
                      <span className="journey-current">
                        <i aria-hidden="true" />
                        {text.current}
                      </span>
                    )}
                  </span>
                  <span className="journey-role">
                    <span className="journey-role-title">{roles[index]}</span>
                    <span className="journey-company">{job.company}</span>
                  </span>
                  <span className="journey-toggle">
                    <PlusIcon />
                  </span>
                </summary>
                <div className="journey-entry-content">
                  <p className="journey-context">
                    <span>{job.type}</span>
                    <span>{job.location}</span>
                  </p>
                  <ul className="journey-responsibilities">
                    {job.description.map((description) => (
                      <li key={description}>{description}</li>
                    ))}
                  </ul>
                  <ul
                    className="journey-technologies"
                    aria-label={
                      locale === "id"
                        ? "Teknologi yang digunakan"
                        : "Technologies used"
                    }
                  >
                    {job.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="toolkit-section"
        id="skills"
        aria-labelledby="toolkit-title"
      >
        <div className="container toolkit-layout">
          <header className="toolkit-heading">
            <p className="eyebrow">{text.toolkitEyebrow}</p>
            <h2 className="section-heading" id="toolkit-title">
              {text.toolkitTitle}
            </h2>
            <p className="toolkit-description">{text.toolkitDescription}</p>
            <div className="toolkit-symbol" aria-hidden="true">
              <span>{"{"}</span>
              <span>✳</span>
              <span>{"}"}</span>
            </div>
          </header>
          <div className="toolkit-content">
            <dl className="toolkit-list">
              {technologyGroups.map((technologies, index) => (
                <div className="toolkit-row" key={text.groups[index]}>
                  <dt>
                    <span className="toolkit-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    {text.groups[index]}
                  </dt>
                  <dd>
                    <ul>
                      {technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="toolkit-footer">
              <span aria-hidden="true">↗</span>
              {text.toolkitFooter}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

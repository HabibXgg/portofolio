import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/experience.css';

export default function ExperienceSection() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.15}s`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const jobs = t('experience.jobs');

  return (
    <section className="experience" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="stage-label">{t('experience.subtitle')}</span>
          <h2>{t('experience.title')}</h2>
          <div className="pixel-divider"><span /><span /><span /></div>
        </div>

        <div className="quest-log">
          {Array.isArray(jobs) && jobs.map((job, index) => (
            <div key={index} className="quest-item fade-in">
              <div className="quest-header">
                <span className="quest-stage">🚩 {job.stage}</span>
                <span className={`quest-status ${job.status === 'COMPLETED' || job.status === 'SELESAI' ? 'completed' : 'in-progress'}`}>
                  {job.status}
                </span>
              </div>
              <div className="quest-body">
                <h3 className="quest-title">{job.title}</h3>
                <p className="quest-company">{job.company}</p>
                <div className="quest-meta">
                  <span className="period">{job.period}</span>
                  <span>📍 {job.location}</span>
                  <span>| {job.type}</span>
                </div>
                <ul className="quest-objectives">
                  {job.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="quest-rewards">
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

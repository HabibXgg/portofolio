import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/contact.css';

export default function ContactSection() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:habibyulianto234@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.open(mailtoLink);
  };

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="stage-label">{t('contact.subtitle')}</span>
          <h2>{t('contact.title')}</h2>
          <div className="pixel-divider"><span /><span /><span /></div>
        </div>

        <div className="boss-arena">
          <p className="boss-description fade-in">{t('contact.description')}</p>

          <div className="contact-content">
            <div className="battle-menu fade-in-left">
              <div className="battle-menu-title">⚔️ {t('contact.menu.fight')}</div>

              <a href="tel:087717673386" className="menu-option">
                <span className="select-arrow">▶</span>
                <div className="menu-option-icon">📱</div>
                <div>
                  <div className="menu-option-label">{t('contact.info.phone')}</div>
                  <div className="menu-option-value">087717673386</div>
                </div>
              </a>

              <a href="mailto:habibyulianto234@gmail.com" className="menu-option">
                <span className="select-arrow">▶</span>
                <div className="menu-option-icon">📧</div>
                <div>
                  <div className="menu-option-label">{t('contact.info.email')}</div>
                  <div className="menu-option-value">habibyulianto234@gmail.com</div>
                </div>
              </a>

              <a href="https://github.com/HabibXgg" target="_blank" rel="noopener noreferrer" className="menu-option">
                <span className="select-arrow">▶</span>
                <div className="menu-option-icon">🐙</div>
                <div>
                  <div className="menu-option-label">GitHub</div>
                  <div className="menu-option-value">HabibXgg</div>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/irawan-habib-yulianto-18ba18373/" target="_blank" rel="noopener noreferrer" className="menu-option">
                <span className="select-arrow">▶</span>
                <div className="menu-option-icon">💼</div>
                <div>
                  <div className="menu-option-label">LinkedIn</div>
                  <div className="menu-option-value">Irawan Habib Y.</div>
                </div>
              </a>
            </div>

            <div className="command-box fade-in-right">
              <div className="command-box-header">📜 SEND MESSAGE</div>
              <div className="command-box-body">
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder={t('contact.form.name')}
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder={t('contact.form.email')}
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder={t('contact.form.message')}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button type="submit" className="form-submit">
                    {t('contact.form.send')}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

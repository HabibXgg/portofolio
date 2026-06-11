import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/about.css';
import '../styles/pixel-borders.css';

export default function AboutSection() {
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

    const elements = sectionRef.current?.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const calculateAge = () => {
    const birthDate = new Date('2003-07-19');
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const [level, setLevel] = useState(calculateAge());
  const [levelUps, setLevelUps] = useState([]);

  const handleCharacterClick = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'square';
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.setValueAtTime(1200, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.2);
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 0.2);
    } catch(e) {}

    setLevel(prev => prev + 1);
    const newId = Date.now();
    setLevelUps(prev => [...prev, { id: newId }]);
    setTimeout(() => {
      setLevelUps(prev => prev.filter(item => item.id !== newId));
    }, 1000);
  };

  let profileSrc = null;
  try {
    profileSrc = new URL('../assets/profile.png', import.meta.url).href;
  } catch (e) {
    profileSrc = null;
  }

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="stage-label">{t('about.subtitle')}</span>
          <h2>{t('about.title')}</h2>
          <div className="pixel-divider"><span /><span /><span /></div>
        </div>

        <div className="about-content">
          <div className="about-character fade-in-left">
            <div className="character-portrait">
              <div className="pixel-frame" onClick={handleCharacterClick} style={{ cursor: 'pointer' }}>
                {levelUps.map(l => <div key={l.id} className="level-up-text">LEVEL UP! +1</div>)}
                {profileSrc ? (
                  <img src={profileSrc} alt="Irawan Habib Yulianto" />
                ) : (
                  <div className="no-photo">🧑‍💻</div>
                )}
              </div>
            </div>
            <div className="character-name-plate">
              {t('about.charInfo.level')} {level} — {t('about.charInfo.classValue')}
            </div>
          </div>

          <div className="about-info fade-in-right">
            <div className="char-info-panel">
              <div className="char-info-header">📋 {t('about.title')}</div>
              <div className="char-info-body">
                <div className="char-info-item">
                  <span className="char-info-label">{t('about.charInfo.name')}</span>
                  <span className="char-info-value">Irawan Habib Yulianto</span>
                </div>
                <div className="char-info-item">
                  <span className="char-info-label">{t('about.charInfo.class')}</span>
                  <span className="char-info-value">{t('about.charInfo.classValue')}</span>
                </div>
                <div className="char-info-item">
                  <span className="char-info-label">{t('about.charInfo.guild')}</span>
                  <span className="char-info-value">{t('about.charInfo.guildValue')}</span>
                </div>
                <div className="char-info-item">
                  <span className="char-info-label">{t('about.charInfo.level')}</span>
                  <span className="char-info-value">{level}</span>
                </div>
              </div>
            </div>

            <div className="char-stats">
              <div className="stat-bar-label">
                <span>HP</span>
                <span>85/100</span>
              </div>
              <div className="stat-bar">
                <div className="stat-bar-fill hp" style={{ width: '85%' }} />
              </div>

              <div className="stat-bar-label">
                <span>MP</span>
                <span>70/100</span>
              </div>
              <div className="stat-bar">
                <div className="stat-bar-fill mp" style={{ width: '70%' }} />
              </div>

              <div className="stat-bar-label">
                <span>EXP</span>
                <span>6500/10000</span>
              </div>
              <div className="stat-bar">
                <div className="stat-bar-fill xp" style={{ width: '65%' }} />
              </div>
            </div>

            <div className="about-bio">{t('about.bio')}</div>

            <div className="about-stats-grid">
              <div className="stat-card">
                <div className="stat-number">2+</div>
                <div className="stat-label">{t('about.stats.experience')}</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">3+</div>
                <div className="stat-label">{t('about.stats.projects')}</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">10+</div>
                <div className="stat-label">{t('about.stats.technologies')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

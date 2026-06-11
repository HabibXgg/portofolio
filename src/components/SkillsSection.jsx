import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  SiReact, SiNextdotjs, SiVuedotjs, SiJavascript, SiHtml5, 
  SiLaravel, SiPhp, SiExpress, SiNodedotjs, SiMysql, 
  SiGit, SiGithub, SiPostman 
} from 'react-icons/si';
import { FaNetworkWired, FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import '../styles/skills.css';

const skillsData = [
  {
    categoryKey: 'frontend',
    icon: '⚔️',
    skills: [
      { name: 'React', icon: <SiReact /> },
      { name: 'Next.js', icon: <SiNextdotjs /> },
      { name: 'Vue.js', icon: <SiVuedotjs /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'HTML5', icon: <SiHtml5 /> },
      { name: 'CSS3', icon: <FaCss3Alt /> },
    ],
  },
  {
    categoryKey: 'backend',
    icon: '🛡️',
    skills: [
      { name: 'Laravel', icon: <SiLaravel /> },
      { name: 'PHP', icon: <SiPhp /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Node.js', icon: <SiNodedotjs /> },
    ],
  },
  {
    categoryKey: 'database',
    icon: '🧪',
    skills: [
      { name: 'MySQL', icon: <SiMysql /> },
    ],
  },
  {
    categoryKey: 'tools',
    icon: '🔧',
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'GitHub', icon: <SiGithub /> },
      { name: 'VS Code', icon: <VscVscode /> },
      { name: 'Postman', icon: <SiPostman /> },
      { name: 'REST API', icon: <FaNetworkWired /> },
    ],
  },
];

export default function SkillsSection() {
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
      el.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <span className="stage-label">{t('skills.subtitle')}</span>
          <h2>{t('skills.title')}</h2>
          <div className="pixel-divider"><span /><span /><span /></div>
        </div>

        <div className="skills-grid">
          {skillsData.map((category) => (
            <div key={category.categoryKey} className="skill-category fade-in">
              <div className="skill-category-header">
                <span className="skill-category-icon">{category.icon}</span>
                <h3 className="skill-category-title">
                  {t(`skills.categories.${category.categoryKey}`)}
                </h3>
              </div>
              <div className="skill-list">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <span className="skill-icon">{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

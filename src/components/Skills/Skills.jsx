import { motion } from 'framer-motion';
import { aboutData } from '../../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1], delay },
});

export default function Skills() {
  const { skillsByCategory } = aboutData;

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.p className="section__eyebrow" {...fadeUp(0)}>Skills</motion.p>
        <motion.h2 className="section__title" {...fadeUp(0.08)}>
          Tools and technologies
        </motion.h2>

        <motion.div className="skills__groups" {...fadeUp(0.16)}>
          {skillsByCategory.map((group) => (
            <div key={group.category} className="skills__row">
              <span className="skills__category">{group.category}</span>
              <div className="skills__chips">
                {group.skills.map(skill => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

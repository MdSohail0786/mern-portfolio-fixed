import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const GROUPS = [
  {
    icon: '⚛️', title: 'Frontend',
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    icon: '🚀', title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Middleware'],
  },
  {
    icon: '🍃', title: 'Database',
    skills: ['MongoDB', 'Mongoose', 'Aggregation Pipeline', 'Indexing & Queries'],
  },
  {
    icon: '🛠️', title: 'Tools & DevOps',
    skills: ['Git & GitHub', 'Postman', 'VS Code', 'Vercel', 'Render', 'MongoDB Atlas'],
  },
]

function SkillGroup({ icon, title, skills, delay }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="sp-card"
      style={{ padding: '1.6rem' }}
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
    >
      {/* Group header */}
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.68rem', color: 'var(--cyan)',
        letterSpacing: '0.15em', textTransform: 'uppercase',
        marginBottom: '1.1rem',
        display: 'flex', alignItems: 'center', gap: '0.5rem',
      }}>
        <span style={{ fontSize: '1rem' }}>{icon}</span>
        {title}
      </div>

      {/* Skill tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {skills.map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        minHeight: '100vh',
        padding: '7rem 2.5rem 5rem',
        background: '#020408',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-label">Engineering Bay</div>
          <h2 style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            fontWeight: 700, lineHeight: 1.1,
          }}>
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
        </motion.div>

        {/* 2x2 Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {GROUPS.map((g, i) => (
            <SkillGroup key={g.title} {...g} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const NODES = [
  { label:'🌐  Browser / Client',         color:'#00d4ff', bg:'rgba(0,212,255,0.05)',   border:'rgba(0,212,255,0.3)'   },
  { label:'⚛️  React Frontend  (Vite)',    color:'#61dafb', bg:'rgba(97,218,251,0.05)',  border:'rgba(97,218,251,0.3)'  },
  { label:'🚀  Express.js  API Layer',     color:'#a3e635', bg:'rgba(163,230,53,0.05)',  border:'rgba(163,230,53,0.25)' },
  { label:'🟢  Node.js  Runtime',          color:'#4ade80', bg:'rgba(74,222,128,0.05)',  border:'rgba(74,222,128,0.25)' },
  { label:'🍃  MongoDB  Atlas',            color:'#4DB33D', bg:'rgba(77,179,61,0.05)',   border:'rgba(77,179,61,0.3)'   },
]

const FLOWS = [
  {
    title: '🔐  Auth Flow',
    steps: [
      'Client sends credentials via POST /api/auth/login',
      'Express validates → bcrypt compares password hash',
      'JWT signed with secret → returned to client',
      'Client stores JWT → sent as Bearer on every request',
      'Auth middleware verifies token on protected routes',
    ],
  },
  {
    title: '📦  CRUD Flow',
    steps: [
      'React dispatches state action → Axios HTTP call',
      'Express router matches method + path',
      'Controller calls Mongoose model method',
      'Mongoose translates to MongoDB query',
      'JSON response → React state updated',
    ],
  },
  {
    title: '⚡  API Design Principles',
    tags: ['RESTful Routes','JSON Responses','Error Middleware','Rate Limiting','CORS Config','Input Validation'],
  },
]

export default function Architecture() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="architecture"
      ref={ref}
      style={{
        minHeight:'100vh',
        padding:'7rem 2.5rem 5rem',
        background:'#020408',
        position:'relative', zIndex:10,
      }}
    >
      <div style={{ maxWidth:1100, margin:'0 auto' }}>

        <motion.div
          initial={{ opacity:0, y:20 }}
          animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.6 }}
          style={{ marginBottom:'3rem' }}
        >
          <div className="section-label">System Engineering Room</div>
          <h2 style={{ fontFamily:'Orbitron,monospace', fontSize:'clamp(1.8rem,4vw,3rem)', fontWeight:700, lineHeight:1.1 }}>
            MERN <span className="gradient-text">Architecture</span>
          </h2>
          <p style={{ color:'var(--muted)', marginTop:'0.75rem', fontSize:'0.88rem', maxWidth:560 }}>
            How data flows through a production MERN stack — from browser request to MongoDB query and back.
          </p>
        </motion.div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',
          gap:'3.5rem',
          alignItems:'start',
        }}>

          {/* Stack Diagram */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
            {NODES.map((node, i) => (
              <div key={node.label} style={{ display:'flex', flexDirection:'column', alignItems:'center', width:'100%' }}>
                <motion.div
                  style={{
                    fontFamily:'JetBrains Mono,monospace',
                    textAlign:'center', padding:'0.9rem 1.5rem',
                    borderRadius:6, width:'100%', maxWidth:340,
                    color:node.color, background:node.bg,
                    border:`1px solid ${node.border}`,
                    fontSize:'0.82rem', letterSpacing:'0.04em',
                  }}
                  initial={{ opacity:0, scale:0.88 }}
                  animate={inView ? { opacity:1, scale:1 } : {}}
                  transition={{ duration:0.45, delay:i*0.12 }}
                  whileHover={{ scale:1.04, boxShadow:`0 0 24px ${node.border}` }}
                >
                  {node.label}
                </motion.div>

                {i < NODES.length - 1 && (
                  <motion.div
                    style={{ display:'flex', flexDirection:'column', alignItems:'center' }}
                    initial={{ opacity:0 }}
                    animate={inView ? { opacity:1 } : {}}
                    transition={{ delay:i*0.12+0.3 }}
                  >
                    <div style={{ width:1, height:32, background:'linear-gradient(180deg,rgba(0,212,255,0.4),rgba(124,58,237,0.4))' }}/>
                    <div style={{ color:'var(--purple2)', fontSize:'0.55rem', marginTop:-2 }}>▼</div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Flow Cards */}
          <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
            {FLOWS.map((flow, i) => (
              <motion.div
                key={flow.title}
                className="sp-card"
                style={{ padding:'1.4rem' }}
                initial={{ opacity:0, x:25 }}
                animate={inView ? { opacity:1, x:0 } : {}}
                transition={{ duration:0.5, delay:0.2 + i*0.12 }}
              >
                <div style={{
                  fontFamily:'JetBrains Mono,monospace', fontSize:'0.68rem',
                  color:'var(--cyan)', letterSpacing:'0.15em',
                  textTransform:'uppercase', marginBottom:'0.85rem',
                }}>
                  {flow.title}
                </div>
                {flow.steps && (
                  <ol style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'0.45rem' }}>
                    {flow.steps.map((s, j) => (
                      <li key={j} style={{ display:'flex', gap:'0.5rem', fontSize:'0.8rem', color:'var(--muted)' }}>
                        <span style={{ color:'var(--cyan)', fontFamily:'JetBrains Mono,monospace', flexShrink:0 }}>{j+1}.</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                )}
                {flow.tags && (
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
                    {flow.tags.map(t => (
                      <span key={t} style={{
                        fontFamily:'JetBrains Mono,monospace', fontSize:'0.65rem',
                        padding:'0.25rem 0.65rem', color:'var(--muted)',
                        border:'1px solid rgba(0,212,255,0.15)', borderRadius:3,
                        display:'inline-block',
                      }}>{t}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

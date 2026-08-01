import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STEPS = [
  'Initializing Space Station...',
  'Connecting Systems...',
  'Loading Developer Profile...',
  'Loading Projects...',
  'Launching Experience...',
]

export default function LoadingScreen({ onDone }) {
  const [step, setStep]         = useState(0)
  const [progress, setProgress] = useState(0)
  const [done, setDone]         = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setStep(prev => {
        const next = prev + 1
        setProgress(Math.round((next / STEPS.length) * 100))
        if (next >= STEPS.length) {
          clearInterval(interval)
          setTimeout(() => { setDone(true); setTimeout(onDone, 800) }, 400)
        }
        return next
      })
    }, 650)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9000] flex flex-col items-center justify-center gap-8"
          style={{ background: '#020408' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <motion.h1
            className="font-orbitron font-black text-[var(--cyan)] tracking-[0.2em] pulse-glow text-glow-cyan"
            style={{ fontSize: 'clamp(1.4rem, 4vw, 2.4rem)' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ⬡ SPACE STATION ⬡
          </motion.h1>

          {/* Spinner */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg viewBox="0 0 100 100" style={{ position: 'absolute', width: '100%', height: '100%' }} className="spin-slow">
              <polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5"
                fill="none" stroke="rgba(0,212,255,0.35)" strokeWidth="1.5" />
            </svg>
            <svg viewBox="0 0 100 100" style={{ position: 'absolute', width: '65%', height: '65%' }} className="spin-reverse">
              <polygon points="50,8 88,30 88,70 50,92 12,70 12,30"
                fill="none" stroke="rgba(124,58,237,0.35)" strokeWidth="1.5" />
            </svg>
            <div
              className="w-3 h-3 rounded-full bg-[var(--cyan)] pulse-glow"
              style={{ boxShadow: 'var(--glow-cyan)' }}
            />
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-2.5 items-center">
            {STEPS.map((s, i) => (
              <motion.div
                key={s}
                className="font-mono text-[0.72rem] tracking-[0.12em] flex items-center gap-2.5"
                animate={{
                  color:   i < step ? '#8892a4' : i === step - 1 ? '#00d4ff' : '#1e2d42',
                  opacity: i < step ? 0.35 : i === step - 1 ? 1 : 0.2,
                }}
                transition={{ duration: 0.3 }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    background:  i === step - 1 ? 'var(--cyan)' : '#1e2d42',
                    boxShadow:   i === step - 1 ? 'var(--glow-cyan)' : 'none',
                  }}
                />
                {s}
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ width: 'min(380px, 80vw)' }} className="flex flex-col gap-1.5">
            <div className="h-[2px] rounded overflow-hidden" style={{ background: 'rgba(0,212,255,0.08)' }}>
              <motion.div
                className="h-full rounded"
                style={{ background: 'linear-gradient(90deg, var(--cyan), var(--purple2))', boxShadow: 'var(--glow-cyan)' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <div className="font-mono text-[0.68rem] text-[var(--cyan)] text-right">{progress}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

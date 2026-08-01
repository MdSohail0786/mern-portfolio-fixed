export default function Footer() {
  return (
    <footer
      className="relative z-10 text-center py-8 font-mono text-[0.7rem] text-[var(--muted)]"
      style={{ borderTop: '1px solid rgba(0,212,255,0.06)' }}
    >
      <p>
        ⬡ <span className="text-[var(--cyan)]">SOHAIL SAYED</span> · MERN Stack Developer ·{' '}
        Built with React, Node.js, Express &amp; MongoDB ⬡
      </p>
      <p className="mt-1 text-[0.62rem] opacity-40">
        {new Date().getFullYear()} — All systems online
      </p>
    </footer>
  )
}

'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaFacebookF, FaDownload, FaPaperPlane } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import Marquee from 'react-fast-marquee'

const roles = ['MERN Stack Developer', 'Frontend Developer', 'React Developer', 'Next.js Developer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  })

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16 relative overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.15) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(0,212,255,0.08) 0%, transparent 60%)'
          }}
        />
        <div className="absolute inset-0 grid-bg" />
      </div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* TEXT */}
        <div>
         
          <motion.h1 {...fadeUp(0.1)} className="font-poppins text-7xl md:text-7xl font-bold leading-tight mb-3">
           <h1 className='text-3xl'> Hi, I&apos;m{' '}</h1>
            <span className="text-7xl gradient-text">Tasmim Mira</span>
          </motion.h1>

          <motion.div {...fadeUp(0.2)} className="text-xl text-[#94a3b8] mb-5 h-8 flex items-center gap-1">
            <span className="text-[var(--accent4)] font-semibold">{displayed}</span>
            <span className="cursor text-2xl font-light">|</span>
          </motion.div>

          <motion.p {...fadeUp(0.3)} className="text-[#94a3b8] leading-relaxed max-w-xl mb-8">
            Aspiring MERN Stack and Frontend Developer passionate about building
            responsive, user-friendly applications and continuously improving
            through real-world projects. Seeking opportunities to grow toward global tech careers.
          </motion.p>

          {/* Buttons */}
          <motion.div {...fadeUp(0.4)} className="flex gap-4 flex-wrap">
                 <a
       href="/resume.pdf"
       download
       className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,212,255,0.3)] cursor-pointer border-none no-underline"
       style={{ background: 'linear-gradient(135deg,var(--accent),var(--accent2))' }}
       >     
  <FaDownload /> Download Resume
</a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-[var(--accent)] border border-[rgba(0,212,255,0.4)] bg-transparent transition-all duration-300 hover:bg-[rgba(0,212,255,0.08)] hover:-translate-y-1 no-underline"
            >
              <FaPaperPlane /> Contact Me
            </a>
          </motion.div>

          {/* Social */}
          <motion.div {...fadeUp(0.5)} className="flex gap-3 mt-8">
            {[
              { icon: <FaGithub />, href: 'https://github.com/Mira-2234', label: 'GitHub' },
              { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/tasmim-mira-476745268/', label: 'LinkedIn' },
             
              { icon: <MdEmail size={18} />, href: 'mailto:tasmimmira822@gmail.com', label: 'Email' },
            ].map(({ icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.1 }}
                className="w-11 h-11 flex items-center justify-center rounded-lg border border-[var(--border)] text-[#94a3b8] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[rgba(0,212,255,0.08)] transition-colors duration-300 no-underline"
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex justify-center items-center"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            {/* Spinning ring */}
            <div
              className="absolute inset-[-3px] rounded-full conic-spin"
              style={{ background: 'conic-gradient(var(--accent), var(--accent2), var(--accent3), var(--accent))' }}
            />
            {/* Glow */}
            <div className="absolute inset-[-24px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)' }}
            />
            {/* Inner circle */}
            <div className="relative z-10 w-full h-full rounded-full bg-gradient-to-br from-[var(--card3)] to-[var(--card)] border-4 border-[var(--bg)] flex items-center justify-center overflow-hidden">
            <img src="/mira.jpg" alt="Tasmim Mira" className="w-full h-full object-cover" />
              {/* <span className="font-syne text-7xl font-extrabold gradient-text select-none">TM</span> */}
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-4 -left-10 bg-[var(--card2)] border border-[var(--border)] rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-2 text-[var(--accent3)] shadow-lg z-20 whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent3)] animate-pulse" />
              Open to Work
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-4 -right-10 bg-[var(--card2)] border border-[var(--border)] rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-2 text-[var(--accent)] shadow-lg z-20 whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              MERN Stack
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#94a3b8] text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-[var(--accent)] to-transparent rounded"
        />
      </motion.div>
    </section>
  )
}


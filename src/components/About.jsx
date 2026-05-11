'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

function RevealDiv({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative z-10">
      
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <RevealDiv delay={0.15}>
            <div className="relative w-full aspect-[4/5] rounded-2xl bg-gradient-to-br from-[var(--card)] to-[var(--card2)] border border-[var(--border)] flex items-center justify-center overflow-hidden mb-6">
              <div className="absolute inset-0" style={{ background: 'conic-gradient(transparent, rgba(0,212,255,0.05), transparent 30%)' }} />
             <img src="/developer.png" alt="developer" className=' w-full h-full object-cover' />
              <div className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-3xl"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', opacity: 0.15 }} />
            </div>
            {/* <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Projects Built', value: '3+' },
                { label: 'Technologies', value: '8+' },
                { label: 'Passion Level', value: '100%' },
                { label: 'Always Learning', value: '∞' },
              ].map(({ label, value }) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -4, borderColor: 'var(--accent)' }}
                  className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 text-center transition-all duration-300"
                >
                  <div className="font-syne text-2xl font-extrabold gradient-text">{value}</div>
                  <div className="text-xs text-[#94a3b8] mt-1">{label}</div>
                </motion.div>
              ))}
            </div> */}
          </RevealDiv>
          <RevealDiv>
            <p className="text-[var(--accent)] text-xs font-bold tracking-[0.15em] uppercase flex items-center gap-2 mb-2">
              <span className="w-5 h-0.5 bg-[var(--accent)] inline-block" /> Who Am I
            </p>
            <h2 className="font-poppins text-4xl font-extrabold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="section-divider" />
            <p className="text-[#94a3b8] leading-relaxed mb-4">
              I&apos;m <strong className="text-white">Tasmim Mira</strong>, an aspiring MERN Stack and Frontend Developer with strong foundational skills in modern web development technologies including React, Next.js, JavaScript, and MongoDB.
            </p>
            <p className="text-[#94a3b8] leading-relaxed mb-4">
              I&apos;m passionate about building responsive, user-friendly applications and continuously improving through real-world projects. My journey in programming started with a curiosity about how websites work — which grew into a deep love for creating meaningful digital experiences.
            </p>
            <p className="text-[#94a3b8] leading-relaxed mb-8">
              I&apos;m seeking opportunities in software companies to gain experience and grow toward global tech careers. Outside of coding, I enjoy exploring new technologies and working on personal projects that solve real-world problems.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-[var(--accent)] border border-[rgba(0,212,255,0.4)] bg-transparent transition-all duration-300 hover:bg-[rgba(0,212,255,0.08)] hover:-translate-y-1 no-underline"
            >
              Let&apos;s Connect →
            </a>
          </RevealDiv>

         
        </div>
      </div>
    </section>
  )
}

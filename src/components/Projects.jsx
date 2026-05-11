'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '@/data/data'
import { FaExternalLinkAlt, FaGithub, FaTimes } from 'react-icons/fa'
import Image from 'next/image'


export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="py-24 px-6 bg-[var(--bg2)] relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[var(--accent)] text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2 mb-2">
            <span className="w-5 h-0.5 bg-[var(--accent)] inline-block" />
            My Work
            <span className="w-5 h-0.5 bg-[var(--accent)] inline-block" />
          </p>
          <h2 className="font-poppins text-6xl font-extrabold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[#94a3b8] mt-3 max-w-lg mx-auto">
            A collection of my best work showcasing real-world problem solving.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8, borderColor: 'var(--accent)', boxShadow: '0 20px 60px rgba(0,212,255,0.15)' }}
              onClick={() => setSelected(p)}
              className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
            >
              {/* Project image area */}
              <div className="relative h-48 flex items-center justify-center overflow-hidden"
                style={{ background: 'linear-gradient(135deg, var(--card2), var(--bg2))' }}
              >
                <div className="absolute inset-0"
                  // style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(0,212,255,0.2))' }}
                />
                {/* <span className="text-6xl font-syne font-black text-[var(--accent)] opacity-10 absolute right-3 bottom-0 text-8xl select-none">
                  0{i + 1}
                </span> */}
                <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-cover z-10"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.2)] text-[var(--accent)]">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className=" text-lg font-bold mb-2">{p.name}</h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed line-clamp-3 mb-5">{p.shortDesc}</p>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white border-none cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,212,255,0.3)]"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
                >
                  View Details →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={(e) => e.target === e.currentTarget && setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-[var(--card)] border border-[var(--border)] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-[var(--border)] text-[#94a3b8] hover:text-[var(--accent)] hover:border-[var(--accent)] flex items-center justify-center cursor-pointer transition-all duration-300"
              >
                <FaTimes />
              </button>

              <div className="inline-flex items-center gap-2 bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.2)] text-[var(--accent)] px-3 py-1 rounded-full text-xs font-bold mb-3">
                {selected.icon} Project Details
              </div>
              <h2 className=" text-3xl font-extrabold mb-1">{selected.name}</h2>

              <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mt-5 mb-2">Tech Stack</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {selected.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full text-xs font-bold bg-[rgba(124,58,237,0.1)] border border-[rgba(124,58,237,0.3)] text-[#a78bfa]">
                    {t}
                  </span>
                ))}
              </div>

              <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">Description</p>
              <p className="text-[#94a3b8] leading-relaxed text-sm mb-5">{selected.desc}</p>

              
              <div className="flex gap-3 flex-wrap">
                <a href={selected.live} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white no-underline transition-all hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
                >
                  <FaExternalLinkAlt size={12} /> Live Project
                </a>
                <a href={selected.github} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white border border-[var(--border)] bg-white/5 no-underline transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
                >
                  <FaGithub size={14} /> GitHub Repo
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

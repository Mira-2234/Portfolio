'use client'
import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="text-[var(--accent)] text-xs font-bold tracking-[0.15em] uppercase flex items-center  gap-2 mb-2 justify-center">
            <span className="w-5 h-0.5 bg-[var(--accent)] inline-block " />
            Academic Background
          </p>
          <h2 className="font-poppins text-5xl font-extrabold">
            My <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--accent)] via-[var(--accent2)] to-transparent -translate-x-1/2" />

          {/* SSC - LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-1/2 pr-8 mb-12 relative"
          >
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8">
              <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--accent)] border-4 border-[var(--bg)] shadow-[0_0_12px_var(--accent)]" />

              <div className=" text-xl font-bold mb-1">
                Secondary School Certificate (SSC)
              </div>
              <div className="text-[var(--accent)] font-poppins font-semibold mb-3">
                B.H.Knowladge fair school, Chattogram
              </div>
              <p className="text-[#94a3b8] text-sm">
                Completed secondary education with science background and strong foundation in basic computing and mathematics.
              </p>

              <div className="mt-4 text-xs text-[var(--accent)] font-bold">
                 Completed
              </div>
            </div>
          </motion.div>

          {/* Diploma - RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-1/2 ml-auto pl-8 relative"
          >
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8">
              <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--accent)] border-4 border-[var(--bg)] shadow-[0_0_12px_var(--accent)]" />

              <div className=" text-xl font-bold mb-1">
                Diploma in Computer Science & Technology
              </div>
              <div className="text-[var(--accent)] font-semibold mb-3">
                Chattogram Mohila Polytechnic Institute
              </div>
              <p className="text-[#94a3b8] text-sm">
                Studying programming, web development, database, networking and software engineering with hands-on projects.
              </p>

              <div className="mt-4 text-xs text-[var(--accent3)] font-bold">
                Ongoing
              </div>
            </div>
          </motion.div>

           <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-1/2 pr-8 mb-12 relative"
          >
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8">
              <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--accent)] border-4 border-[var(--bg)] shadow-[0_0_12px_var(--accent)]" />

              <div className=" text-xl font-bold mb-1">
                Complete Frontend Development
              </div>
              <div className="text-[var(--accent)] font-poppins font-semibold mb-3">
               PROGRAMMING HERO
              </div>
              <p className="text-[#94a3b8] text-sm">
               Developed practical experience through real-world projects using HTML, Tailwind CSS, JavaScript, React, Next.js, and REST APIs. Emphasized building responsive, clean, and intuitive interfaces with a strong focus on performance and overall user experience.
              </p>

              <div className="mt-4 text-xs text-[var(--accent)] font-bold">
                 Completed
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
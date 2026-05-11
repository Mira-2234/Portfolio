'use client'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[var(--accent)] text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-2 mb-2">
            <span className="w-5 h-0.5 bg-[var(--accent)] inline-block" />
            Get In Touch
            <span className="w-5 h-0.5 bg-[var(--accent)] inline-block" />
          </p>
          <h2 className="font-poppins text-6xl font-extrabold">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-[#94a3b8] mt-3">Have a project in mind? Let&apos;s work together!</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8"
          >
            <h3 className=" text-xl font-bold mb-6">Contact Information</h3>

            {[
              { icon: <FaEnvelope />, label: 'Email', value: 'tasmimmira822@gmail.com', href: 'mailto:tasmimmira822@gmail.com' },
              { icon: <FaPhone />, label: 'Phone', value: '01936607364', href: 'tel:+8801936607364' },
              { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Chattogram, Bangladesh', href: null },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 rounded-xl bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.2)] flex items-center justify-center text-[var(--accent)] flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <div className="text-xs text-[#94a3b8] font-bold uppercase tracking-wider mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-white font-semibold no-underline hover:text-[var(--accent)] transition-colors">{value}</a>
                  ) : (
                    <span className="text-white font-semibold">{value}</span>
                  )}
                </div>
              </div>
            ))}

            <div className="mt-6">
              <div className="text-xs text-[#94a3b8] font-bold uppercase tracking-wider mb-3">Social Profiles</div>
              <div className="flex gap-3">
                <a href="https://github.com/Mira-2234" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-[var(--accent)] border border-[rgba(0,212,255,0.4)] no-underline hover:bg-[rgba(0,212,255,0.08)] transition-all">
                  <FaGithub /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/tasmim-mira-476745268/" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-[var(--accent)] border border-[rgba(0,212,255,0.4)] no-underline hover:bg-[rgba(0,212,255,0.08)] transition-all">
                  <FaLinkedinIn /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8"
          >
            <h3 className=" text-xl font-bold mb-6">Send a Message</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-1.5">Your Name</label>
                <input type="text" placeholder="Your Name" className="form-input" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-1.5">Email Address</label>
                <input type="email" placeholder="john@example.com" className="form-input" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-1.5">Message</label>
                <textarea rows={4} placeholder="Tell me about your project..." className="form-input resize-none" />
              </div>
              <button
                onClick={() => alert('Message sent! I will get back to you soon. ')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white border-none cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,212,255,0.3)]"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
              >
                <FaPaperPlane /> Send Message
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

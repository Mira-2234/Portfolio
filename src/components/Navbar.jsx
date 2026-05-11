import Link from "next/link";
import { Code2 } from 'lucide-react'


export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-[1200px] h-[70px] bg-bg-card/70 backdrop-blur-xl border border-white/10 flex items-center justify-between px-8 z-[1000] shadow-2xl shadow-black/30">
      <div className="text-xl font-extrabold tracking-tighter">
         <Link href="/" className="flex items-center gap-2 group">
      <Code2 className="w-7 h-7 text-blue-500 group-hover:rotate-6 transition-transform duration-300" />
      
      <span className="text-2xl font-bold font-poppins">
        <span className="text-blue-400">Tasmim</span>
        <span className="text-white">Mira</span>
      </span>
    </Link>
      </div>
      <ul className="hidden lg:flex gap-8">
        <li><a href="#home" className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:height-[2px] after:bg-accent-gradient after:rounded-full">Home</a></li>
        <li><a href="#about" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">About Me</a></li>
        <li><a href="#skills" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Skills</a></li>
        <li><a href="#services" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Services</a></li>
        <li><a href="#projects" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Projects</a></li>
        <li><a href="#education" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Education</a></li>
        {/* <li><a href="#tools" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Tools</a></li> */}
      </ul>
      <a href="#contact" className="btn btn-primary">
        Contact Me
      </a>
    </nav>
  );
}
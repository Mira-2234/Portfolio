# 🌟 Tasmim Mira — Portfolio Website

A modern, dark-themed portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Getting Started

### 1. Prerequisites
Make sure you have installed:
- **Node.js** (v18 or higher) → [Download here](https://nodejs.org)
- **npm** (comes with Node.js)

### 2. Install Dependencies
Open terminal inside the project folder and run:
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Then open your browser and go to → **http://localhost:3000**

---

## 🏗️ Build for Production
```bash
npm run build
npm start
```

---

## 📁 Project Structure
```
src/
├── app/
│   ├── globals.css      ← Global styles & CSS animations
│   ├── layout.tsx       ← Root layout (metadata, fonts)
│   └── page.tsx         ← Main page (combines all sections)
├── components/
│   ├── Navbar.tsx       ← Responsive navbar with hamburger
│   ├── Hero.tsx         ← Hero with typing animation & resume btn
│   ├── About.tsx        ← About me section
│   ├── Skills.tsx       ← Animated skill bars
│   ├── Education.tsx    ← Education timeline
│   ├── Projects.tsx     ← Project cards + modal popup
│   ├── Contact.tsx      ← Contact info + form
│   └── Footer.tsx       ← Footer
└── data/
    └── data.ts          ← All project/skill data (edit here!)
```

---

## 🖼️ Adding Your Profile Photo
1. Put your photo (e.g. `profile.jpg`) inside the `public/` folder
2. Open `src/components/Hero.tsx`
3. Find this line:
   ```tsx
   <span className="font-syne text-7xl font-extrabold gradient-text select-none">TM</span>
   ```
4. Replace it with:
   ```tsx
   <img src="/profile.jpg" alt="Tasmim Mira" className="w-full h-full object-cover" />
   ```
5. Do the same in `About.tsx` — find the 👩‍💻 emoji and replace with `<img>`

---

## 📄 Adding Your Resume
1. Put your resume PDF (e.g. `resume.pdf`) inside the `public/` folder
2. Open `src/components/Hero.tsx`
3. Find the `handleDownload` function:
   ```tsx
   const handleDownload = () => {
     alert('Resume is not ready yet...')
   }
   ```
4. Replace it with:
   ```tsx
   const handleDownload = () => {
     const link = document.createElement('a')
     link.href = '/resume.pdf'
     link.download = 'Tasmim_Mira_Resume.pdf'
     link.click()
   }
   ```

---

## ✏️ Editing Content
All projects, skills, and social links are in `src/data/data.ts` — just edit that file!

---

## 🌐 Deploy to Vercel (Free)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Click **Deploy** — done! ✅

---

## 🛠️ Tech Stack
| Technology | Purpose |
|---|---|
| Next.js 14 | Framework (App Router) |
| React 18 | UI Library |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| React Icons | Icon Library |

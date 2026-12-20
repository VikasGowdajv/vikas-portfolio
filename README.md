<<<<<<< HEAD
# Vikas Gowda JV — Portfolio

A clean, modular React + Vite + Tailwind CSS portfolio website for **Vikas Gowda JV** (Aspiring DevOps Engineer | Cloud Enthusiast).

## Project Structure

```text
vikas-portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # App entry point
    ├── index.css                 # Tailwind v4 setup & dark mode variant
    ├── App.jsx                   # Root layout & theme state
    ├── data/
    │   └── portfolioData.js      # Centralized portfolio content
    ├── hooks/
    │   └── useActiveSection.js   # Scroll-spy hook for navbar highlighting
    ├── utils/
    │   └── resume.js             # Printable PDF resume generator
    └── components/
        ├── SectionHeader.jsx
        ├── Navbar.jsx            # Responsive nav with mobile menu & theme toggle
        ├── Hero.jsx              # Intro + interactive terminal preview
        ├── About.jsx             # Bio, photo preview, quick info cards
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Education.jsx
        ├── Certifications.jsx
        ├── Contact.jsx           # Validated form with mailto fallback
        └── Footer.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Profile Photo

Place your profile image in `public/1BI24MC162.jpg.jpeg` (or update `profileImage` in `src/data/portfolioData.js`). If no image is found, the About section displays initials and allows clicking to preview a local photo.
=======
# vikas-portfolio
>>>>>>> a3a9ffb7c41df50aefe6161c74f43a771aef137d

# Sanjana Shetti — Portfolio

Personal portfolio for Sanjana Shetti, a Computer Science undergraduate building full-stack products, AI systems, and data engineering work.

**Live site:** [https://sanjana-portfolio-website-three.vercel.app/](https://sanjana-portfolio-website-three.vercel.app/)

## What's on the site

- Hero, about, and experience
- Projects with filters, search, and project pages
- GitHub activity, skills, certificates, and achievements
- Education and a contact section
- Resume preview and download

## Stack

- React 19, TypeScript, and Vite
- Tailwind CSS 4
- React Three Fiber for the 3D scenes
- Framer Motion
- Deployed on Vercel

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Other scripts:

```bash
npm run build    # typecheck and production build
npm run preview  # serve the production build
npm run lint
```

## Edit content

Most copy, projects, experience, skills, and links live in `data/content.ts`.

Replace the resume by overwriting `public/resume.pdf` and keeping that filename. The site serves it at `/resume.pdf`.

GitHub activity uses the `/api/github` routes on Vercel. An optional `GITHUB_TOKEN` raises the API rate limit.

## Links

- Website: [https://sanjana-portfolio-website-three.vercel.app/](https://sanjana-portfolio-website-three.vercel.app/)
- GitHub: [https://github.com/sanjanashetti13](https://github.com/sanjanashetti13)
- LinkedIn: [https://www.linkedin.com/in/sanjana-shetti-8bb8072ab](https://www.linkedin.com/in/sanjana-shetti-8bb8072ab)

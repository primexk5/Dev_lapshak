# Dev_lapshak — Portfolio Website

A personal portfolio for **Barnabas Lapshak**, a full-stack & blockchain developer based in Jos, Nigeria. Built with React, Vite, and Tailwind CSS.

The portfolio is written as **problem-first case studies** rather than a gallery of screenshots: every project explains the problem it solves, what was built, who it helps, and how it creates lasting economic or social value.

## Features

- **Hero**: bento-style intro, availability status, resume download, and links to case studies.
- **Case studies** (`src/components/Projects.jsx`): live scaled iframe previews, a shared four-part lens (Problem → What I built → Impact → Value created), featured work, tag filtering, and expandable case studies for the rest.
- **Skills & About**: tech stack, capability pillars, working principles, and stats.
- **Contact form**: validated form with honeypot spam protection, powered by EmailJS.
- **Responsive design**: optimized for mobile, tablet, and desktop with scroll-reveal animations.

## Tech stack

- **Frontend**: React 19, Vite (`rolldown-vite`), Tailwind CSS 3
- **Icons**: Lucide React, React Icons
- **Email**: EmailJS
- **Fonts**: Inter, Instrument Serif, JetBrains Mono (self-hosted in `public/fonts`)

## Getting started

```bash
git clone https://github.com/primexk5/Dev_lapshak.git
cd Dev_lapshak
npm install
cp .env.example .env
npm run dev
```

### EmailJS setup

The contact form uses [EmailJS](https://www.emailjs.com/). Create a service and template, then add your credentials to `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The template should use `from_name`, `user_email`, `subject`, and `message`. Without these variables set, the form shows a friendly fallback asking visitors to email directly.

## Editing the case studies

All project content lives in `src/data/projects.js`. Each entry has:

| Field | Purpose |
| --- | --- |
| `problem` | The real friction that existed before the product |
| `built` | What was shipped to solve it |
| `impact` | Who benefits and what changes for them |
| `value` | How the product creates lasting value (donations, sales, bookings, savings, accountability, reach) |
| `metrics` | Optional array of **verified** figures, e.g. `[{ value: '1,200+', label: 'monthly visitors' }]` — nothing renders while empty |

Keep claims qualitative and defensible unless you have real numbers to back them up; employers will ask about them in interviews.

## Scripts

```bash
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run lint     # run ESLint
npm run preview  # preview the production build
```

Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.

## License

Open source under the MIT License.

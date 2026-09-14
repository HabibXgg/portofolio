# Habib — Developer Portfolio

A bilingual portfolio for **Irawan Habib Yulianto**, a full stack web developer and Computer Engineering graduate from Diponegoro University.

The remake uses an editorial layout with warm ivory surfaces, ink typography, lime accents, a personal portrait, project concept previews, an expandable work history, and a grouped technology toolkit. Its design direction is informed by the local **UI/UX Pro Max** skill; the final decisions are recorded in [`design-system/habib/MASTER.md`](design-system/habib/MASTER.md).

## Development

Built with React 19, Vite 8, plain CSS, and React Icons. Use a Node.js version supported by the installed Vite release.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. This is a static frontend; it does not include a server, API, database, or contact submission backend.

## Features

- English and Bahasa Indonesia with a saved language preference.
- Responsive navigation, native section links, and a skip link.
- Project category filters and project detail dialogs.
- CV download in the hero and a PDF preview link in the about section.
- Native `details`/`summary` experience accordions.
- Email copying and a contact form that prepares a `mailto:` draft.
- Keyboard focus indicators and reduced-motion styling.
- Brief staggered hero entrances and one-time scroll reveals, with motion cancelled for keyboard interaction or reduced-motion preferences.

The contact form opens the visitor’s configured email application. **The visitor must send the draft from that application**; the website cannot confirm delivery. The direct email link remains available if no email application is configured.

## Content and assets

- `src/App.jsx`: hero, navigation, project previews/details, contact, and bilingual interface copy.
- `src/components/JourneySection.jsx`: about, experience, and toolkit sections.
- `src/i18n/translations.js`: existing project and work-history content in both languages.
- `src/styles/index.css` and `src/styles/journey.css`: design tokens and responsive layouts.
- `src/hooks/usePortfolioMotion.js` and `src/styles/motion.css`: optional entrance animations and small hover effects, without an animation dependency.
- `src/assets/portrait.jpeg`: the supplied square portrait, copied without conversion or retouching.
- `src/assets/CV - Irawan Habib Yulianto.pdf`: the supplied CV, linked directly without editing its contents. Vite bundles it as a PDF asset for production.

The three project visuals are **illustrative interface concepts created for this portfolio**. The dashboard figures and interface labels are example content, not verified project metrics or screenshots of shipped applications. Project descriptions and work history retain the supplied portfolio facts. GitHub links lead to Habib’s profile because project-specific repositories and live demos were not supplied.

To add a real screenshot, repository, or live demo later, update the relevant project UI and label the destination accurately. Do not present an illustrative preview as a production screenshot.

## Contact

- Email: [habibyulianto234@gmail.com](mailto:habibyulianto234@gmail.com)
- GitHub: [HabibXgg](https://github.com/HabibXgg)
- LinkedIn: [Irawan Habib Yulianto](https://www.linkedin.com/in/irawan-habib-yulianto-18ba18373/)

Fonts are requested from Google Fonts with system fallbacks. The page content and interactions remain available while fonts load.

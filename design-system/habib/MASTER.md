# Habib Portfolio — Design System

## Basis and verified skill output

This system applies to the existing React/Vite portfolio in `D:/Habib/portofolio`. It was developed from the local `D:/Habib/ui-ux-pro-max-skill` package, with the user authorizing a creative remake.

Verified search on 14 September 2026:

```sh
python D:/Habib/ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py "creative portfolio" --design-system -p Habib -f markdown
```

The search returned:

- **Pattern:** Scroll-Triggered Storytelling. Keep the narrative readable without scroll effects, maintain complete DOM reading order, simplify mobile motion, and render the final readable state under reduced motion.
- **Style:** Brutalism. High contrast, visible structure, asymmetric composition, large typography, and distinct blocks, suited to creative portfolios.
- **Typography:** Archivo headings with Space Grotesk body text.
- **Suggested default palette:** monochrome with a blue accent.
- **Anti-patterns:** generic layouts and corporate templates.

The choices below are deliberate project-specific overrides to the recommendation. The result is warm and editorial, using precise borders and expressive composition without sacrificing legibility.

## Colors

| Token | Value | Purpose |
|---|---|---|
| `--paper` | `#f5f4ed` | Main warm ivory background |
| `--surface` | `#fffef9` | Portrait and raised content surfaces |
| `--ink` | `#252820` | Main text and dark sections |
| `--muted` | `#62675a` | Supporting copy |
| `--line` | `#d6d8cc` | Fine dividers and borders |
| `--accent` | `#d9f879` | Lime calls to action and small emphasis |
| `--teal` | `#dbece7` | Fish-health project concept surface |
| `--lilac` | `#e6e2f2` | API project concept surface |
| `--focus` | `#4c6b13` | Focus outline on light surfaces |

Use ink text over lime. Dark panels use ivory primary text and lighter muted text; they need a clearly visible focus outline. Project preview colors distinguish concepts without making color the only source of meaning.

## Typography

- **Display:** Archivo, with strong scale contrast, compact tracking, and responsive sizes.
- **Body:** Space Grotesk, generally 16px or larger for reading copy, with comfortable line height.
- **Metadata:** IBM Plex Mono for short eyebrows, dates, numbering, and technical annotations.
- Use sentence case for meaningful headings; uppercase is reserved for short metadata.
- Use system fallbacks and `display=swap` for remote Google Fonts.

## Layout and hierarchy

- Shared `.container` has a maximum content width of 1280px and responsive gutters.
- Reading order: introduction, selected work, about, experience, toolkit, contact.
- Hero pairs expressive typography with the supplied portrait and decorative code notation.
- Selected work uses one emphasized project followed by supporting projects, rather than uniform cards throughout the page.
- About is an editorial text layout. Experience and toolkit use thin rules and generous spacing.
- Toolkit and contact form the darker final chapter of the page.
- Use sharp corners and restrained border treatments; avoid excessive pills, ornamental gradients, or repeated generic card grids.

## Responsive behavior

Design for 375px, 768px, 1024px, and 1440px widths. Collapse multi-column layouts in natural DOM order. Allow descriptions, titles, and technology groups to wrap. Avoid horizontal overflow and maintain usable tap targets.

On narrow screens, simplify decorative hero details, use a disclosure navigation menu, stack experience metadata, and convert the project layout to one column. Every key interaction must work without hover.

## Interaction and accessibility

- All content is immediately available; there is no forced loading splash.
- Use real fragment links for navigation, with a main landmark and skip link.
- Use native buttons with visible focus outlines for actions.
- Project category filters expose their selection with `aria-pressed` and a result status.
- Project detail dialogs use native `<dialog>`, accessible naming, an explicit close action, and Escape behavior.
- Experience uses native `<details>` and `<summary>`; the first item is initially expanded. The entire summary is the interactive target.
- Form fields have persistent labels and browser validation. Feedback explains that submitting prepares an email draft.
- Decorative preview graphics and artwork are hidden from assistive technology. The real portrait has meaningful alternative text.
- The selected language updates document language and survives reload when local storage is available.

## Motion

Motion is a usability enhancement, not a content dependency. Hero elements enter with a 520ms fade/16px translation and up to 220ms stagger; selected content reveals once on scroll with a 12px translation. Content is visible by default, with Web Animations API and IntersectionObserver adding the enhancement. Filtering observes new project nodes without replaying the rest of the page. Focus or pointer interaction cancels the target's animation immediately. Initial and live `prefers-reduced-motion` preferences suppress or cancel motion. Small CV-icon and decorative-asterisk hover effects are finite. Do not add parallax, autoplay audio, screen shake, or perpetual blinking.

## CV access

The supplied PDF is imported as a Vite URL asset without changing its contents. The hero offers a bilingual download action with a descriptive PDF filename; the about section offers a preview link explicitly marked as opening a new tab. Keep both controls available on narrow screens.

## Content integrity

Retain the supplied name, education, employment history, technologies, and contact destinations. Project visuals are labeled interface concepts and contain illustrative content; their numbers are not portfolio achievement claims. GitHub calls to action must say they lead to a profile until individual repository URLs are supplied.

The website is a static frontend. The contact form is a `mailto:` convenience and must never claim that a message was delivered. The visitor sends it from their own email application.

## Source of truth

- Global visual tokens and primary page styles: `src/styles/index.css`.
- About, experience, and toolkit styles: `src/styles/journey.css`.
- UI copy and main composition: `src/App.jsx`.
- Supporting sections: `src/components/JourneySection.jsx`.
- Existing bilingual professional content: `src/i18n/translations.js`.

When changing the design, update this document to match the implemented decisions rather than overwriting them with unreviewed skill output.

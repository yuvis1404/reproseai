# Reprose fintech visual redesign

## Goal
Give every existing Reprose screen a cohesive, high-end consumer-fintech look while preserving its content, data, and behavior.

## What will change
- Establish a warm editorial visual foundation: alabaster and white/stone surfaces, near-black text, forest-green primary actions, lime highlights, and coral warnings. Load Plus Jakarta Sans and JetBrains Mono; reserve mono for prices, percentages, and timers.
- Restyle shared buttons, fields, badges, cards, and navigation with subtle borders, no heavy shadows, pill-shaped actions, and restrained press feedback.
- Apply the same design across the marketing homepage, sign-in/sign-up and recovery screens, onboarding, dashboard repurposing workspace, history, account, and upgrade dialogs.
- Replace visible emoji decoration with lucide icons at 1.75 stroke width. Use compact bento-like groupings and keep metric cards focused.
- Keep authentication, AI generation, usage limits, history, account actions, links, and other existing interactions unchanged.

## Technical approach
- Use the existing semantic theme tokens and shared UI components rather than adding an animation or styling dependency.
- Update existing page/component presentation and shared styles only; keep server, data, and business rules untouched.
- Preserve responsive layouts, accessibility states, and reduced-motion behavior.

## Validation
- Check the homepage and all authentication and authenticated screens at desktop and mobile widths.
- Exercise the visible navigation, workspace controls, and dialogs without changing their underlying behavior; check build diagnostics and browser console.

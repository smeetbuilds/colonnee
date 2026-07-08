# Layout Recipe Report

Source: https://www.aahavlabs.in/
Canonical viewport: 1280
Captured viewports: 375, 768, 1280, 1920
Sampled responsive widths: 4

## Summary

- Candidates: 8
- High confidence: 7
- By kind: card-grid 3, feature-grid 2, gallery-showcase 1, logo-cloud 1, cta-band 1

## Candidates

### recipe-001: card-grid

- Confidence: 0.87 (low risk)
- Root: section `n54`, section-004 (section)
- Item parent: `n62`
- Component target: CardGridSection with `cards`
- Items: 2
- Responsive regimes: 375: 1c/2r, 2 items; 768: 2c/1r, 2 items; 1280: 2c/1r, 2 items; 1920: 2c/1r, 2 items
- Signals: 2 repeated media cards; children form a grid/flex responsive layout; most cards include link/button affordances; most cards include title-like text
- Source hints: `container-large`, `cooperation_1st-card-title`, `cooperation_2nd-card-title`, `cooperation_2rd-card-title`, `cooperation_card-1st`, `cooperation_card-2nd`, `cooperation_card-2nd_left`, `cooperation_card-3rd`, `padding-section-medium`, `section-heading-component`, `section_cooperation`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n63` "From the ground up We'll create a distinctive design that truly represe…", `n81` "Building on your current design We'll transform your mockup/vison into…"

### recipe-002: card-grid

- Confidence: 0.87 (low risk)
- Root: section `n118`, section-005 (section)
- Item parent: `n126`
- Component target: CardGridSection with `cards`
- Items: 2
- Responsive regimes: 375: 1c/2r, 2 items; 768: 2c/1r, 2 items; 1280: 2c/1r, 2 items; 1920: 2c/1r, 2 items
- Signals: 2 repeated media cards; children form a grid/flex responsive layout; most cards include link/button affordances; most cards include title-like text
- Source hints: `container-large`, `padding-section-medium`, `section-heading-component`, `section_standarts`, `standarts_card`, `standarts_card-top-wrapper`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n127` "Lightning-fast performance PSI score 95 +", `n149` "Projects secured by advanced cybersecurity. Comprehensive SEO optimizat…"

### recipe-003: feature-grid

- Confidence: 1 (low risk)
- Root: section `n174`, section-006 (section)
- Item parent: `n181`
- Component target: FeatureGridSection with `features`
- Items: 6
- Responsive regimes: 375: 1c/6r, 6 items; 768: 2c/3r, 6 items; 1280: 3c/2r, 6 items; 1920: 3c/2r, 6 items
- Signals: 6 repeated title/body cards; children form a grid/flex responsive layout; most feature cards include media/icon content; most feature cards have card surfaces; section copy/source context is feature-like
- Source hints: `container-large`, `our-work_card`, `our-work_title-card`, `padding-section-medium`, `section-heading-component`, `section_our-work`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n182` "Tailored Solutions We create custom designs and functional solutions fo…", `n189` "Enduring Design We focus on timeless design principles rather than shor…", `n196` "Transparent Communication Open and honest dialogue is at the heart of o…", `n203` "Adaptive Timelines We allocate the right amount of time for each projec…", `n210` "Long-Term Collaboration Many clients choose to partner with us over the…", ...

### recipe-004: gallery-showcase

- Confidence: 0.9 (low risk)
- Root: section `n224`, section-007 (section)
- Item parent: `n232`
- Component target: GalleryShowcaseSection
- Items: 6
- Responsive regimes: 375: 1c/6r, 6 items; 768: 3c/2r, 6 items; 1280: 3c/2r, 6 items; 1920: 3c/2r, 6 items
- Signals: 6 repeated testimonial/gallery items; source text/classes identify a testimonial or horizontal story strip; most gallery items include media; copy matches testimonial/social-proof language
- Source hints: `container-large`, `databases_images-grid`, `marketing_cards`, `padding-section-medium`, `section-heading-component`, `section_services`, `security_bar-container`, `security_grid`, `services_card`, `site_left-card`, `site_right-card`, `site_top-card-inner`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n233` "Landing page Crafting high-converting landing pages with modern design…", `n244` "Full-Stack Solutions We engineer complete digital solutions from code t…", `n263` "AI Automation We build AI agents and automations that save hours and sc…", `n335` "Cyber Security We secure your stack with audits, hardening, and continu…", `n376` "E-commerce Development We build fast, secure, and scalable online store…", ...

### recipe-005: logo-cloud

- Confidence: 0.97 (low risk)
- Root: section `n224`, section-007 (section)
- Item parent: `n399`
- Component target: LogoCloudSection with `logos`
- Items: 6
- Responsive regimes: 375: 3c/2r, 6 items; 768: 3c/2r, 6 items; 1280: 3c/2r, 6 items; 1920: 3c/2r, 6 items
- Signals: 6 repeated media-light children; item parent behaves like grid/flex/wrapped row; logo item boxes stay small
- Source hints: `container-large`, `databases_images-grid`, `marketing_cards`, `padding-section-medium`, `section-heading-component`, `section_services`, `security_bar-container`, `security_grid`, `services_card`, `site_left-card`, `site_right-card`, `site_top-card-inner`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n400`, `n401`, `n402`, `n403`, `n404`, ...

### recipe-006: card-grid

- Confidence: 0.82 (medium risk)
- Root: section `n524`, section-010 (section)
- Item parent: `n531`
- Component target: CardGridSection with `cards`
- Items: 2
- Responsive regimes: 375: 1c/2r, 2 items; 768: 2c/1r, 2 items; 1280: 2c/1r, 2 items; 1920: 2c/1r, 2 items
- Signals: 2 repeated media cards; children form a grid/flex responsive layout; most cards include title-like text
- Source hints: `container-large`, `frameworks_card`, `padding-section-medium`, `section-heading-component`, `section_frameworks`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n532` "ClientFirst by Finsweet A trusted standard for fast, consistent website…", `n541` "Lumos by Timothy Ricks Flexible patterns for rapid theming and componen…"

### recipe-007: feature-grid

- Confidence: 0.95 (low risk)
- Root: section `n550`, section-011 (section)
- Item parent: `n565`
- Component target: FeatureGridSection with `features`
- Items: 4
- Responsive regimes: 375: 2c/1r, 2 items; 768: 2c/1r, 2 items; 1280: 4c/1r, 4 items; 1920: 4c/1r, 4 items
- Signals: 4 repeated title/body cards; children form a grid/flex responsive layout; most feature cards include media/icon content; most feature cards have card surfaces
- Source hints: `container-large`, `padding-section-medium`, `section-heading-component`, `section_skills`, `skills_card`, `skills_card-text`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree
- Item sample: `n569` "Windsurf AI-powered IDE for seamless development", `n576` "Replit Build, share, and ship software collaboratively", `n583` "Lovable Build full-stack applications with AI assistance", `n590` "Bolt Prompt, run, edit, and deploy full-stack apps"

### recipe-008: cta-band

- Confidence: 0.7 (high risk)
- Root: section `n980`, section-015 (contact)
- Component target: CtaBandSection
- Responsive regimes: 375: block; 768: block; 1280: block; 1920: block
- Signals: 1 heading-like node(s) and 1 button-like CTA(s); copy contains CTA language
- Source hints: `container-large`, `form_inputs-grid`, `padding-section-medium`, `section-heading-component`, `section_form`
- Emission: report-only; inventory-only pass; current generator still emits the measured subtree

# The Crunchy Fry

## Current State
New project. No existing pages or backend.

## Requested Changes (Diff)

### Add
- Full restaurant website for "The Crunchy Fry" fast-food brand, Nashik, India
- Hero section with logo, heading, subheading, description, CTA button scrolling to order section
- Ramadan Special Menu section: green-themed with SVG lantern/crescent decorations, 6 special item cards
- Full Menu section: tabbed interface with 5 categories (Non-Veg, Veg, Pizza, French Fries, Fish Special) and all listed items with prices in Rs.
- Order/CTA section: bold yellow/black theme, phone number as tel: link, delivery info
- Footer: brand name, phone, location, social icons (Facebook, Instagram, WhatsApp), copyright

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Generate burger + fries logo image asset
2. Generate minimal Motoko backend (static info canister)
3. Build React frontend:
   - Import Oswald or Black Han Sans from Google Fonts
   - Global styles: bg #0a0a0a, accent #FFD700, white text, smooth scroll
   - HeroSection component: logo image, headings, Order Now CTA
   - RamadanSection component: green-tinted background, SVG lanterns + crescent moon, 6 item cards
   - MenuSection component: tab bar (Non-Veg, Veg, Pizza, Fries, Fish), menu item cards with name + price
   - OrderSection component: yellow/black CTA with tel: link
   - Footer component: brand info, social links, copyright
   - Full mobile responsiveness with Tailwind breakpoints
   - Hover animations on cards and buttons

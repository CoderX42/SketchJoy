---
name: Creative Sketch Breeze
colors:
  surface: '#f8f9ff'
  surface-dim: '#d8dae1'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3fb'
  surface-container: '#ecedf5'
  surface-container-high: '#e6e8ef'
  surface-container-highest: '#e1e2e9'
  on-surface: '#191c21'
  on-surface-variant: '#414751'
  inverse-surface: '#2e3036'
  inverse-on-surface: '#eff0f8'
  outline: '#717783'
  outline-variant: '#c1c7d3'
  surface-tint: '#0060ac'
  primary: '#005da7'
  on-primary: '#ffffff'
  primary-container: '#2976c7'
  on-primary-container: '#fdfcff'
  inverse-primary: '#a4c9ff'
  secondary: '#496080'
  on-secondary: '#ffffff'
  secondary-container: '#c1d9fe'
  on-secondary-container: '#485e7e'
  tertiary: '#7f5300'
  on-tertiary: '#ffffff'
  tertiary-container: '#a06900'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#a4c9ff'
  on-primary-fixed: '#001c39'
  on-primary-fixed-variant: '#004883'
  secondary-fixed: '#d4e3ff'
  secondary-fixed-dim: '#b1c8ed'
  on-secondary-fixed: '#001c39'
  on-secondary-fixed-variant: '#314867'
  tertiary-fixed: '#ffddb4'
  tertiary-fixed-dim: '#ffb953'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#633f00'
  background: '#f8f9ff'
  on-background: '#191c21'
  surface-variant: '#e1e2e9'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  number-display:
    fontFamily: DIN Alternate
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  gutter: 12px
  margin: 16px
  tabbar_height: 56px
---

## Brand & Style

The visual identity of the design system is anchored in the concept of "Effortless Creativity." It targets a Gen-Z demographic that values self-expression and the aesthetic of hand-drawn art. The brand personality is approachable, airy, and inspiring.

The design style follows a **Modern Minimalist** approach with a **Tactile** twist. It utilizes heavy whitespace to allow the AI-generated sketch artwork to breathe, combined with subtle depth effects that make the digital "stickers" feel physical and collectible. Every interaction should evoke a sense of freshness—like a cold drink on a summer day—ensuring the complex AI backend feels light and playful at the frontend.

## Colors

The design system employs a palette that balances professional utility with youthful energy. The **Fresh Blue** primary color provides a calm, creative foundation, while the **Vibrant Red** accent is used sparingly to draw attention to high-value actions and promotional offers.

Neutral tones are carefully tiered to maintain high legibility. The background uses a soft grey to reduce eye strain, while cards and interactive surfaces pop in pure white. For the membership experience, the system utilizes a prestige-based metallic palette, ranging from copper for monthly users to a vibrant gold for annual subscribers, ensuring VIP status is immediately recognizable.

## Typography

This design system prioritizes clarity and a friendly tone. It uses **Plus Jakarta Sans** as the primary Latin typeface for its open counters and modern geometric feel, which complements the "Fresh" brand pillar. For Chinese characters, **PingFang SC** provides a clean, standard reading experience.

A specialized role is assigned to **DIN Alternate** for all numerical data, including prices, item counts, and dates, giving the UI a precise, technical edge that balances the organic nature of the sketch artwork. Headings should be bold and confident, while body text maintains generous line spacing to ensure a breezy, uncrowded reading experience.

## Layout & Spacing

The layout is built on a flexible **8px grid system**, ensuring consistent rhythm across all views. On mobile, a 4-column fluid grid is used with 16px side margins and 12px gutters.

Spacing is used to create visual groups without the need for excessive dividers. Content cards should typically use "lg" (16px) padding, while vertical stacking of items within a card uses "md" (12px) spacing. The bottom TabBar is strictly 56px in height (excluding the system safe area) to ensure a comfortable thumb-zone for navigation.

## Elevation & Depth

Visual hierarchy in the design system is achieved through **Soft Ambient Shadows** and **Tonal Layering**. Instead of harsh borders, the system relies on a light shadow (0 2px 8px) with a very low opacity (6%) to lift cards off the grey background.

Depth levels are defined as follows:
- **Level 0 (Base):** #F5F5F5 background.
- **Level 1 (Surface):** #FFFFFF card surfaces with the standard shadow.
- **Level 2 (Interaction):** Elements that are being dragged or active use a slightly more pronounced shadow to indicate they are "closer" to the user.
- **Overlays:** Navigation bars and TabBars use a 1px #E8E8E8 bottom/top border respectively to define boundaries without adding visual weight.

## Shapes

The shape language is purposefully **Rounded and Friendly**. To maintain a youthful and approachable aesthetic, sharp corners are avoided. 

- **8px (sm):** Small interactive components like tags, chips, or checkboxes.
- **12px (md):** Secondary cards, input fields, and tooltips.
- **16px (lg):** Primary content cards and container backgrounds.
- **24px (pill):** Standard for all primary and secondary buttons, emphasizing their touch-friendly and inviting nature.

## Components

### Buttons
Primary buttons must use a linear gradient from #4A90E2 to #357ABD, angled at 135 degrees. They always feature a 24px (pill) radius. The text inside is white, bold, and centered. Secondary buttons should use a ghost style with a 1px primary color border or a light blue tint background.

### Cards
Cards are the primary container for sticker previews and AI prompts. They use the #FFFFFF surface color, 16px corner radius, and the designated 0 2px 8px shadow. When displaying sketch results, the card should have a minimal 1px #F0F0F0 inner border to define the image area.

### Input Fields
Inputs for AI prompts should have a 12px corner radius and a subtle #F5F5F5 background when inactive, turning white with a 1px #4A90E2 border when focused.

### VIP Indicators
Membership tiers should be represented by small badges or text color accents using the metallic hex codes. The annual VIP status can also include a very subtle gold outer glow (shadow) for extra emphasis.

### Navigation & TabBar
The TabBar is pure white (#FFFFFF) with a 1px top border (#E8E8E8). Icons use the secondary text color (#8C8C8C) in their inactive state and transition to the primary blue (#4A90E2) when active.
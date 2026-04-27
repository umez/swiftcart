# Design Brief — QuickMart (Blinkit-style Quick Commerce)

**Tone**: Energetic, utilitarian, direct. No decoration. Maximum clarity and velocity.

**Palette**: Brilliant yellow accent (#FCCF1F, L 78 C 0.28 H 99), vibrant green primary (#1ABC9C, L 65 C 0.19 H 163), pure white background, charcoal text. Yellow draws attention to CTAs and highlights; green anchors navigation.

**Typography**: Satoshi (body/display), JetBrains Mono (code/meta). Single sans-serif family for speed and accessibility.

**Shape Language**: Minimal radii (6px), sharp cards, no shadows in light mode. Tight 4px grid spacing. Bottom navigation fixed on mobile.

**Differentiation**: Speed-obsessed UI. Every interaction is instant visual feedback. Yellow accent is aggressive but purposeful—only for actionable elements (add-to-cart, primary buttons, search bar focus).

| Token | Light | Dark |
|-------|-------|------|
| **Background** | L 1.0 C 0 (pure white) | L 0.12 C 0 (pure black) |
| **Foreground** | L 0.14 C 0 (charcoal) | L 0.98 C 0 (off-white) |
| **Primary (Green)** | L 0.65 C 0.19 H 163 | L 0.72 C 0.22 H 163 |
| **Accent (Yellow)** | L 0.78 C 0.28 H 99 | L 0.82 C 0.26 H 99 |
| **Border** | L 0.94 C 0 | L 0.22 C 0 |
| **Muted** | L 0.92 C 0 | L 0.25 C 0 |

**Structural Zones**: Header (sticky search bar on white bg, minimal padding), product grid (card-based, 2–3 columns on mobile), bottom navigation (4 tabs, fixed on mobile: Home / Categories / Cart / Account), featured section (yellow accent background for promotional tiles).

**Spacing & Rhythm**: 4px base grid. Cards: 12px padding. Button height: 40px. Bottom nav height: 56px (mobile-optimized touch target).

**Component Patterns**: Product cards (image, name, price, stock indicator, quick-add button). Search bar (sticky, yellow focus ring). Tab navigation (icon + label, active state in green). Add-to-cart flow (yellow button, instant feedback).

**Motion**: `transition-smooth` (0.3s cubic-bezier) on interactive elements. No animations—speed > delight.

**Constraints**: Light mode only (no dark mode bloat, focus on speed). No decorative elements. One accent color per action. Minimal typeface scale (3 sizes: title, body, caption).

**Signature Detail**: Yellow accent forms the "pulse" of the interface—every interactive moment highlights in yellow. This mirrors Blinkit's design language and creates instant, energetic visual feedback.

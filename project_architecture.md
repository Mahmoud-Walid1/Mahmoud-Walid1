# Project Architecture & Context Map

## Project Overview
- **Name**: Mahmoud Walid - Vibe Coder & AI-Native Portfolio
- **Owner**: Mahmoud Walid (`Mahmoud-Walid1`)
- **Theme**: Dark Cyberpunk / Tech Minimalist (Cyan `#00f2fe`, Violet `#8b5cf6`, Slate `#090d16`)
- **Design Standard**: Strict 4px modular grid, systematic design tokens, zero-emoji policy, Doherty-compliant performance (<400ms).
- **Deployment**: Static Plug-and-Play (GitHub Pages & Vercel compatible without build steps).

---

## Folder Structure & Responsibilities

```text
d:\downloads\MY portoflio/
│
├── project_architecture.md             # Continuous context index & file mapping
├── package.json                        # Node.js ESM configuration for profile-engine
├── index.html                          # Main developer portfolio & founded ventures root
├── contact.html                        # Dedicated contact hub, direct channels & message dispatch
├── README.md                           # Auto-generated Bento Grid GitHub profile README
│
├── .github/workflows/
│   └── update-profile.yml              # Scheduled (12h) workflow to regenerate Bento SVGs & README
│
├── profile-engine/                     # Clean Architecture Node.js SVG & README Generator
│   ├── index.js                        # Orchestrator entrypoint (`npm run generate`)
│   ├── config/
│   │   ├── tokens.js                   # Dark & Light semantic color tokens, spacing, radii, fonts
│   │   └── profile.config.js           # Identity, ventures, curated repo metadata, stack, contacts
│   ├── services/
│   │   ├── github.service.js           # Public-only GitHub GraphQL telemetry + REST fallback
│   │   └── metrics.service.js          # Top languages, 12-week pulse, featured repo scoring
│   ├── svg/
│   │   ├── primitives.js               # XML-safe wrapper, word wrapping, keyframes, base64 loader
│   │   └── icons.js                    # Lucide-style inline SVG vector icon paths
│   ├── cards/
│   │   ├── hero.card.js                # 860x216 Hero overview + KPI tiles + language bar
│   │   ├── venture.card.js             # 422x188 Tafra & Akeel venture cards
│   │   ├── project.card.js             # 422x142 Featured project cards
│   │   ├── stack-activity.card.js      # 860x160 Core stack pills + 12-week animated pulse chart
│   │   └── contact-pill.card.js        # 162x46 Clickable connect dock pills
│   └── builders/
│       └── readme.builder.js           # Dark/Light <picture> Bento layout README builder
│
├── assets/                             # Visual Vector & Brand Assets (Zero-Emoji Standard)
│   ├── avatar.jpg                      # Hero portrait showcase & OpenGraph image
│   ├── bot-cyber.svg                   # Vector Cyber-Bot graphic
│   ├── favicon.svg                     # Cyberpunk brand mark icon
│   ├── bento/                          # Auto-generated Dark & Light SVG Bento cards
│   └── ventures/                       # Founded Ventures Media
│       ├── akeel.png                   # Akeel food tech platform brand logo
│       └── tafra.png                   # Tafra live platform brand logo (bytafra.com)
│
├── css/                                # Modular Styling System
│   ├── tokens.css                      # Design tokens (4px scale, 100-900 ramps, status colors, easing)
│   ├── layout.css                      # Grid container, mobile drawer, portrait showcase card & footer
│   ├── components.css                  # Venture cards, live/demo badges, repo cards, 2x2 skills bento
│   └── contact.css                     # Dedicated contact layout, CSS :has() form states & channel cards
│
└── js/                                 # Modular Logic (Clean Architecture ES6)
    ├── config.js                       # Social links, profile metadata, skills & curated repo overrides
    ├── nav.js                          # Responsive mobile navigation drawer controller
    ├── particles.js                    # Interactive cyber grid canvas background (60fps)
    ├── github.js                       # GitHub REST API client with localStorage TTL caching
    ├── ui.js                           # DOM renderer, Live Demo badges, Bento skills & search debounce
    ├── contact.js                      # Contact form validation, WhatsApp dynamic builder, email dispatch
    └── main.js                         # Application bootstrap & lifecycle orchestrator
```

---

## File Responsibilities Matrix

| File | Primary Responsibility | Key Interfaces / Exports |
| :--- | :--- | :--- |
| `contact.html` | Standalone contact hub with direct channels and interactive form | HTML structure |
| `css/tokens.css` | Color ramps, spacing scale, typographic hierarchy, elevation | CSS variables (`:root`) |
| `css/layout.css` | Page layout, developer profile card, flex/grid alignment, responsive | Layout classes |
| `css/components.css` | Component styling (buttons, venture cards, terminal window, skeletons) | Component classes |
| `css/contact.css` | Contact hub styling, CSS `:has()` validation, direct channel themes | Contact classes |
| `js/config.js` | User configuration, terminal command responses, verified social links | `CONFIG` object |
| `js/particles.js` | Canvas initialization, 2D particle simulation, mouse interaction | `initParticlesCanvas()` |
| `js/github.js` | Fetching repos, caching with 45m TTL, parsing demo links | `fetchUserRepositories()` |
| `js/terminal.js` | Parsing terminal commands, auto-typing, terminal history | `initCyberTerminal()` |
| `js/ui.js` | Rendering repo cards, search debouncing (200ms), topic pills | `renderRepositories()`, `setupFilters()` |
| `js/contact.js` | Form validation (<100ms), WhatsApp generator, optimistic email submission | Event listeners |
| `js/main.js` | Initializing modules (particles, terminal, github sync) | DOMContentLoaded listener |

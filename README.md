# Chromatex Paints — Multi-Page Website

## 📁 Project Structure
```
chromatex/
├── index.html
├── package.json           ← includes react-router-dom
├── tailwind.config.js     ← Chromatex design tokens
├── postcss.config.js
├── vite.config.ts         ← host:true for phone testing
├── tsconfig.json / tsconfig.node.json
└── src/
    ├── main.tsx           ← Entry point with BrowserRouter
    ├── App.tsx            ← Routes + ScrollToTop + Layout
    ├── index.css          ← Tailwind + shared classes + scroll-reveal
    ├── images.ts          ← All image URLs (swap when assets arrive)
    └── components/
        ├── ScrollReveal.tsx
        └── layout/
            ├── Navbar.tsx  ← Sticky, desktop + mobile drawer
            └── Footer.tsx  ← Dark navy footer
    └── pages/
        ├── Home.tsx        ← Full homepage (hero, features, products, CTAs)
        ├── About.tsx       ← About page (hero, story, stats, values, commitment)
        ├── Products.tsx    ← Products page (filters sidebar, grid/list, paint cans)
        ├── Colors.tsx      ← Color gallery (search, filter tabs, interactive grid)
        └── Contact.tsx     ← Contact page (form, info, FAQ, newsletter)
```

---

## 🚀 Run in Cursor

```bash
# 1. Open terminal — Ctrl+` (Windows) or Cmd+` (Mac)
# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open browser
# http://localhost:5173

# 5. Test on phone (same WiFi)
# Look for Network URL: http://192.168.x.x:5173
```

### Build for production
```bash
npm run build
# → dist/ folder — hand to backend developer
```

---

## 🗺️ Pages & Routes

| Page          | Route           | Description                                   |
|---------------|-----------------|-----------------------------------------------|
| Home          | `/`             | Hero, features, products preview, CTAs        |
| About Us      | `/about`        | Story, stats bar, values, commitment          |
| Products      | `/products`     | Filter sidebar, 9 products, paint can cards   |
| Color Gallery | `/color-gallery`| Search, filter tabs, interactive color grid   |
| Contact Us    | `/contact`      | Form, contact info, FAQ, newsletter           |

---

## 🎨 Design System

### Colors (`tailwind.config.js`)
| Token        | Value     | Used For                              |
|--------------|-----------|---------------------------------------|
| `blue`       | `#1A3E8A` | Primary — nav, buttons, icons         |
| `blue-dark`  | `#0F2860` | Hover states, hero gradients          |
| `blue-pale`  | `#EEF2FF` | Light backgrounds, mobile nav hover   |
| `gold`       | `#F0A818` | CTA buttons, accent underlines        |
| `gold-dark`  | `#D4920A` | Gold hover state                      |
| `navy`       | `#1B2030` | Footer background, dark text          |
| `off-white`  | `#F7F8FA` | Section alternate backgrounds         |
| `gray-line`  | `#E5E7EB` | Borders, dividers                     |
| `gray-text`  | `#6B7280` | Body copy, subtitles                  |

### Fonts
| Token  | Family  | Used For    |
|--------|---------|-------------|
| `font-head` | Poppins | Everything |

### Shared Classes (`src/index.css`)
| Class                | What it does                           |
|----------------------|----------------------------------------|
| `.wrap`              | Max-width centred container            |
| `.btn-gold`          | Gold filled CTA button (primary)       |
| `.btn-blue`          | Blue filled button                     |
| `.btn-outline-white` | White outlined (dark backgrounds)      |
| `.btn-outline-blue`  | Blue outlined button                   |
| `.icon-circle`       | Blue filled circle icon wrapper (48px) |
| `.icon-circle-sm`    | Blue filled circle icon wrapper (40px) |
| `.icon-circle-outline` | Outlined circle icon wrapper         |
| `.gold-line`         | Short gold underline decoration        |
| `.section-tag`       | Blue uppercase eyebrow label           |
| `.breadcrumb`        | White/muted breadcrumb text            |

---

## ✏️ Updating Content

| What               | Where                                  |
|--------------------|----------------------------------------|
| Nav links          | `Navbar.tsx` → `navLinks`              |
| Hero text/images   | `Home.tsx`, each page hero section     |
| Product list       | `Products.tsx` → `allProducts`         |
| Color swatches     | `Colors.tsx` → `colorRows`             |
| Contact details    | `Contact.tsx` → `contactItems`         |
| FAQ questions      | `Contact.tsx` → `faqs`                 |
| Footer tagline     | `Footer.tsx`                           |
| All images         | `src/images.ts` — swap URLs here only  |

---

## 🔌 Backend Integration Points
| Feature            | File           | Action                          |
|--------------------|----------------|---------------------------------|
| Contact form       | `Contact.tsx`  | `POST /api/contact`             |
| Newsletter         | `Contact.tsx`  | `POST /api/newsletter`          |
| Products list      | `Products.tsx` | `GET /api/products`             |
| Color search       | `Colors.tsx`   | `GET /api/colors?q=`            |
| Find a store       | All pages      | `GET /api/stores?location=`     |

Search for `// 🔌 BACKEND` in the code for all integration points.

---

## ⚠️ When Real Assets Arrive

Replace these in `src/images.ts`:
- `heroRoom` → actual armchair/room photo
- `paintCan` → actual Chromatex branded paint can
- `building` → actual Chromatex headquarters photo
- All product images → actual product photography

Replace in `tailwind.config.js`:
- `blue: '#1A3E8A'` → exact hex from brand guidelines
- `gold: '#F0A818'` → exact hex from brand guidelines

---

## 📦 Tech Stack
| Tool             | Purpose                            |
|------------------|------------------------------------|
| React 18         | Component-based UI                 |
| TypeScript       | Type safety                        |
| React Router v6  | Multi-page routing                 |
| Vite             | Dev server + production build      |
| Tailwind CSS     | Utility-first styling              |
| Poppins          | Single font throughout             |
| Unsplash         | Placeholder images (replace later) |

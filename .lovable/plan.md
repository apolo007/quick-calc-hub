

## All-in-One Calculator Website — Implementation Plan

### Architecture
A scalable, registry-based calculator engine where each calculator is defined by a config object (metadata, fields, formula, SEO content). This allows adding new calculators by simply adding a config file — no routing or layout changes needed.

### Phase 1: Core Infrastructure
- **Calculator Registry System**: Central registry where each calculator is a config object with: slug, title, category, icon, input fields, calculation logic, SEO metadata, and content sections
- **Layout & Navigation**: Header with logo, search bar, category nav, dark/light mode toggle. Footer with sitemap links. Breadcrumb navigation on all pages
- **Routing**: `/` (home), `/calculator/:slug` (calculator pages), `/category/:slug` (category pages), `/blog/:slug` (blog pages)
- **SEO System**: React Helmet for dynamic meta tags, JSON-LD schema markup (FAQ, WebApplication, BreadcrumbList, HowTo) on every calculator page
- **Design System**: Clean, minimal card-based UI with blue/green trust colors, calculator icons, fully responsive mobile-first design

### Phase 2: All 60+ Calculators
Build every calculator listed across all 10 categories:
- **Finance (10)**: EMI, Loan, SIP, Compound Interest, Simple Interest, GST, Salary, ROI, Discount, Currency Converter
- **Health (8)**: BMI, BMR, Body Fat, Ideal Weight, Calorie, Water Intake, Pregnancy, Ovulation
- **Math (8)**: Percentage, Average, Ratio, Fraction, Age, Time, Speed, Distance
- **Daily Life (7)**: Age Difference, Date, Tip, Electricity Bill, Fuel Cost, Unit Converter, Password Generator
- **Construction (5)**: Area, Concrete, Paint, Tile, Brick
- **Tech (5)**: Binary to Decimal, Decimal to Binary, IP Subnet, Data Storage Converter, Download Time
- **Education (3)**: GPA, Percentage to CGPA, Study Time Planner
- **E-commerce (3)**: Profit Margin, Break-even, Sales Tax
- **Advanced (4)**: Inflation, CAGR, Net Worth, Investment Growth
- **Miscellaneous (7)**: Random Number Generator, Love Calculator, Name Numerology, Zodiac, Retirement, Life Expectancy, Loan Eligibility

Each calculator: instant calculation, India-focused defaults (INR ₹), clean input/output UI with result cards.

### Phase 3: SEO Content & Internal Linking
- **Per-calculator content**: 500+ word auto-generated explanation with "What is this?", "How it works", formula, example, and 3-5 FAQs
- **Related Calculators**: Auto-suggested based on same category + cross-category relevance
- **Internal Linking Engine**: Each page links to related calculators, category pages, and relevant blog posts
- **Schema Markup**: FAQ, WebApplication, BreadcrumbList, HowTo schemas on every page

### Phase 4: Programmatic SEO Pages
- Dynamic pages like `/calculator/emi-calculator/10000`, `/calculator/sip-calculator/1000-per-month`
- Pre-filled calculator values with unique titles and auto-generated content
- Popular amount variants for EMI, SIP, Loan calculators

### Phase 5: Blog System
- Blog listing page and individual blog post pages
- Pre-built articles: "How EMI is calculated", "What is SIP investment", "GST explained in India", etc.
- Each blog links to relevant calculators
- SEO-optimized with structured headings and schema markup

### Phase 6: Engagement Features
- **Save Results**: localStorage-based result saving
- **Share Results**: Copy link / share button with pre-filled calculator values
- **Recently Used Calculators**: Tracked in localStorage, shown on homepage
- **Search**: Full-text search across all calculators from the homepage hero

### Design & Performance
- Minimal, card-based layout with soft blue/green palette
- Dark/light mode toggle
- Mobile-first responsive design
- Code-split calculator pages with lazy loading
- Optimized for fast LCP and minimal JS bundle

This will be built as a modular, scalable system where adding a new calculator requires only creating a new config file.


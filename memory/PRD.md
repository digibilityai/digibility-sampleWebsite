# Digibility - Marketing Website PRD

## Original Problem Statement
Build a frontend-only marketing website for "Digibility" - an AI-powered social media automation platform. The site should showcase the product's features, pricing, and value proposition while maintaining strict brand guidelines.

## Brand Guidelines
- **Primary Dark:** #4E5674
- **Gradient:** #6D5CEB to #2DA4EF
- **Background:** #F8FAFF
- **Typography:** Space Grotesk (headings), Inter (body)

## Target Audience
- Small to medium businesses
- Marketing teams
- Solopreneurs seeking social media automation

## Core Requirements
- Frontend-only SPA (React)
- Static data from JSON files
- Fully responsive design
- Accessible components
- No backend/database

---

## What's Been Implemented (December 2025)

### Pages
- ✅ Homepage with Hero, Modules, Product Tour, Personas, Comparison Table, Social Proof, FAQ, Final CTA
- ✅ Features Page - detailed feature breakdown
- ✅ Pricing Page - three-tier pricing cards
- ✅ Roadmap Page - product timeline
- ✅ About Page - company story and team
- ✅ Blog Page - article listings
- ✅ FAQ Page - expandable Q&A
- ✅ Contact Page - contact form
- ✅ **Comparison Page** - full comparison vs alternatives (NEW)
- ✅ Legal Pages (Privacy, Terms, Acceptable Use, Sub-Processors, DPA)

### Tool Pages (7 total)
- ✅ Caption Generator Tool
- ✅ Hashtag Generator Tool
- ✅ Best Time Demo Tool
- ✅ UTM Builder Tool
- ✅ Hook/Headline Tool
- ✅ Post Ideas from URL Tool
- ✅ Calendar Template Tool

### Components
- ✅ Header with navigation
- ✅ Footer with full links
- ✅ Hero section
- ✅ ModulesBand
- ✅ ProductTour
- ✅ PersonasOutcomes
- ✅ ComparisonTable
- ✅ SocialProof
- ✅ FAQ accordion
- ✅ FinalCTA
- ✅ CommonGatingForm (lead capture for tools)
- ✅ DigiLoader (custom animated SVG)
- ✅ SecurityCompliance
- ✅ FreeToolsTeaser

### Recent Changes
- ✅ **Font Migration:** Changed from Unbounded to Space Grotesk (headings) + Inter (body)
- ✅ **Cleanup:** Removed legacy font files and unused components
- ✅ **Comparison Page:** Created full /comparison page with feature table and alternatives breakdown

---

## Prioritized Backlog

### P1 - High Priority
- [ ] Enhance Pricing Page with monthly/yearly toggle
- [ ] Add enterprise contact form for "Scale" plan
- [ ] Add Comparison link to main navigation

### P2 - Medium Priority
- [ ] DigiLoader dark mode implementation
- [ ] Customer Stories page
- [ ] Mobile navigation improvements

### P3 - Future/Nice to Have
- [ ] Live chat widget integration
- [ ] Newsletter signup popup
- [ ] Performance optimizations

---

## Technical Stack
- **Framework:** React.js (CRA)
- **Routing:** react-router-dom
- **Styling:** Tailwind CSS + custom CSS
- **Icons:** Lucide React
- **Data:** Static JSON files in /public/data

## File Structure
```
/app/frontend/
├── public/
│   ├── data/           # JSON data files
│   └── index.html      # Google Fonts loaded here
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   │   └── tools/      # Tool page components
│   ├── config/         # Analytics config
│   ├── App.js          # Routes
│   └── index.css       # Global styles + fonts
└── package.json
```

---

## Notes
- All data is MOCKED via static JSON
- Analytics scripts are placeholder (disabled by default)
- No backend connectivity

# Thanvasu Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the three responsive Thanvasu marketing routes from the supplied desktop references with shared, maintainable React components.

**Architecture:** Use the Next.js App Router with one route file per page, a small set of shared components, and typed content arrays for repeated cards. Keep visual rules in one global stylesheet with semantic CSS variables; keep page-specific compositions explicit instead of introducing a generic renderer.

**Tech Stack:** Next.js, React, TypeScript, CSS, `next/font`, Node.js built-in test runner

**Spec:** `docs/superpowers/specs/2026-08-23-thanvasu-website-design.md`

## Global Constraints

- Routes are exactly `/`, `/products`, and `/blog`.
- The frontend is static; do not add a CMS, authentication, search, forms, or backend integrations.
- Use CSS variables and global CSS; do not add Tailwind or a UI library.
- Use Prompt as the primary Thai/Latin typeface with a system sans-serif fallback.
- Store user-approved screenshot crops locally under `public/images`.
- Navigation must remain usable without JavaScript, tap targets must be at least 44px, and the page must not scroll horizontally.
- Support reduced motion and visible keyboard focus.

---

### Task 1: Create the runnable Next.js shell

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `next.config.ts`
- Create: `.gitignore`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `tests/project-contract.test.mjs`

**Interfaces:**
- Consumes: none
- Produces: the App Router shell and global semantic tokens used by every later task

- [ ] **Step 1: Write the project contract check**

Create `tests/project-contract.test.mjs` with Node's built-in test runner. It must assert that `package.json` exposes `dev`, `build`, `start`, `lint`, and `test`, and that `app/layout.tsx`, `app/page.tsx`, and `app/globals.css` exist.

```js
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

test("project exposes required scripts and app shell", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  for (const script of ["dev", "build", "start", "lint", "test"])
    assert.equal(typeof pkg.scripts[script], "string");
  for (const file of ["app/layout.tsx", "app/page.tsx", "app/globals.css"])
    assert.equal(existsSync(file), true, `${file} is missing`);
});
```

- [ ] **Step 2: Run the check and verify it fails**

Run: `node --test tests/project-contract.test.mjs`

Expected: FAIL because `package.json` does not exist.

- [ ] **Step 3: Add the minimal project shell**

Create the package manifest with these scripts, then let npm record the resolved package versions in the lockfile:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "test": "node --test tests/*.test.mjs"
  }
}
```

In `app/layout.tsx`, load `Prompt` from `next/font/google`, apply its class to `<body>`, import `globals.css`, and export Thai metadata. In `globals.css`, define only shared tokens and resets: canvas/surface/text/muted/border/accent/focus colors, a 1180px container, fluid gutter, radii, shadows, base typography, focus-visible, image defaults, and reduced-motion handling.

- [ ] **Step 4: Install dependencies and run the check**

Run: `npm install next react react-dom && npm install -D typescript @types/node @types/react @types/react-dom eslint eslint-config-next`

Run: `npm test`

Expected: PASS with one contract test.

- [ ] **Step 5: Verify the shell builds**

Run: `npm run build`

Expected: a successful production build containing `/`.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json tsconfig.json next-env.d.ts next.config.ts .gitignore app tests/project-contract.test.mjs
git commit -m "chore: create Next.js app shell"
```

### Task 2: Add shared navigation and card primitives

**Files:**
- Create: `components/SiteHeader.tsx`
- Create: `components/SiteFooter.tsx`
- Create: `components/ButtonLink.tsx`
- Create: `components/SectionHeading.tsx`
- Create: `components/FeatureCard.tsx`
- Create: `components/ArticleCard.tsx`
- Create: `data/site.ts`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `tests/project-contract.test.mjs`

**Interfaces:**
- Consumes: global CSS tokens and App Router layout from Task 1
- Produces: `SiteHeader`, `SiteFooter`, `ButtonLink`, `SectionHeading`, `FeatureCard`, and `ArticleCard`; exports `navItems`, `features`, `articles`, and `contacts` from `data/site.ts`

- [ ] **Step 1: Extend the contract check**

Add assertions for all six component files and verify that `app/layout.tsx` contains both `<SiteHeader` and `<SiteFooter`.

```js
for (const file of [
  "components/SiteHeader.tsx",
  "components/SiteFooter.tsx",
  "components/ButtonLink.tsx",
  "components/SectionHeading.tsx",
  "components/FeatureCard.tsx",
  "components/ArticleCard.tsx"
]) assert.equal(existsSync(file), true, `${file} is missing`);

const layout = readFileSync("app/layout.tsx", "utf8");
assert.match(layout, /<SiteHeader/);
assert.match(layout, /<SiteFooter/);
```

- [ ] **Step 2: Run the check and verify it fails**

Run: `npm test`

Expected: FAIL because the shared components do not exist.

- [ ] **Step 3: Implement the shared components**

Use these public props and no wrapper abstraction beyond them:

```ts
type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
};

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
};

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

type ArticleCardProps = {
  image: string;
  category: string;
  title: string;
  excerpt?: string;
  href?: string;
};
```

`SiteHeader` must use the typed `navItems` array and a native `<details>` menu on mobile. `SiteFooter` must reuse the same navigation data and show contact links. Mount both once in `app/layout.tsx`.

- [ ] **Step 4: Add component grammar styles**

In `app/globals.css`, add shared `.container`, `.button`, `.section-heading`, `.feature-card`, `.article-card`, `.site-header`, `.site-footer`, and mobile disclosure rules. Include hover, focus, active navigation, narrow text wrapping, image fallback background, and 44px interactive targets.

- [ ] **Step 5: Run checks**

Run: `npm test && npm run lint && npm run build`

Expected: all commands pass and the shell renders shared header/footer.

- [ ] **Step 6: Commit**

```bash
git add app components data tests/project-contract.test.mjs
git commit -m "feat: add shared site components"
```

### Task 3: Extract local reference assets and build all routes

**Files:**
- Create: `public/images/logo.png`
- Create: `public/images/home-devices.png`
- Create: `public/images/product-devices.png`
- Create: `public/images/blog-dashboard.png`
- Create: `public/images/restaurant.jpg`
- Create: `public/images/cafe.jpg`
- Create: `public/images/buffet.jpg`
- Create: `public/images/pub.jpg`
- Create: `public/images/retail.jpg`
- Create: `public/images/warehouse.jpg`
- Create: `public/images/article-pos.jpg`
- Create: `public/images/article-food-cost.jpg`
- Create: `public/images/article-crm.jpg`
- Create: `public/images/article-stock.jpg`
- Create: `public/images/article-dashboard.jpg`
- Create: `public/images/article-case-study.jpg`
- Modify: `data/site.ts`
- Modify: `app/page.tsx`
- Create: `app/products/page.tsx`
- Create: `app/blog/page.tsx`
- Modify: `app/globals.css`
- Modify: `tests/project-contract.test.mjs`

**Interfaces:**
- Consumes: all shared components from Task 2 and the three source screenshots in `/Users/aumnitipath/Downloads`
- Produces: complete static routes `/`, `/products`, and `/blog`, plus local image assets referenced by `next/image`

- [ ] **Step 1: Extend the route and content check**

Assert that all three route files exist, contain one `<h1`, and contain the expected Thai page title.

```js
for (const [file, title] of [
  ["app/page.tsx", "ระบบบริหารธุรกิจ"],
  ["app/products/page.tsx", "ผลิตภัณฑ์ของเรา"],
  ["app/blog/page.tsx", "บทความและข่าวสาร"]
]) {
  const source = readFileSync(file, "utf8");
  assert.match(source, /<h1/);
  assert.match(source, new RegExp(title));
}
```

- [ ] **Step 2: Run the check and verify it fails**

Run: `npm test`

Expected: FAIL because the product and blog routes do not exist and the home title is absent.

- [ ] **Step 3: Extract the approved image crops**

Create `public/images`, then use macOS `sips` with explicit source coordinates. The first command establishes the pattern; repeat it with the listed crop tuples (`height width y x`) and output names.

```bash
mkdir -p public/images
sips -c 52 165 --cropOffset 12 27 /Users/aumnitipath/Downloads/a0ba4690-38ee-4ea2-bc29-dffbe7d42b59_0.png --out public/images/logo.png
sips -c 520 635 --cropOffset 70 389 /Users/aumnitipath/Downloads/a0ba4690-38ee-4ea2-bc29-dffbe7d42b59_0.png --out public/images/home-devices.png
sips -c 270 460 --cropOffset 94 420 /Users/aumnitipath/Downloads/7155e4c7-0e29-4100-9932-0554859d3032_0.png --out public/images/product-devices.png
sips -c 285 500 --cropOffset 72 393 /Users/aumnitipath/Downloads/a942f48c-3869-4f0d-b7ce-71aeaa0a4267_0.png --out public/images/blog-dashboard.png
```

For solution photos from the products reference, use these output/crop tuples: `restaurant.jpg 132 256 765 41`, `cafe.jpg 132 256 765 315`, `buffet.jpg 132 256 765 589`, `pub.jpg 132 256 1072 41`, `retail.jpg 132 256 1072 315`, and `warehouse.jpg 132 256 1072 589`. For latest articles from the blog reference, use: `article-pos.jpg 78 268 679 42`, `article-food-cost.jpg 78 268 679 332`, `article-crm.jpg 78 268 679 622`, `article-stock.jpg 78 268 857 42`, `article-dashboard.jpg 78 268 857 332`, and `article-case-study.jpg 78 268 857 622`. Add `-s format jpeg` to JPEG commands. Visually inspect each output and adjust only its crop tuple when surrounding screenshot UI remains visible.

- [ ] **Step 4: Add typed page content**

Export literal arrays for six shared features, six solution cards, twelve business types, six latest articles, three popular articles, and three case studies. Use real copy visible in the references; do not invent customer metrics or outcomes beyond those printed in the screenshots.

- [ ] **Step 5: Implement the home route**

Compose: image-led hero, four proof points, customer-logo rail, connected-features split layout, neutral team silhouettes matching the reference, and contact channels. Keep page-only markup in `app/page.tsx`; render repeated entries from `data/site.ts`.

- [ ] **Step 6: Implement the products route**

Compose: product hero, six-feature grid, six solution cards, business-type matrix, and consultation call-to-action. Reuse `FeatureCard`, `SectionHeading`, and `ButtonLink`.

- [ ] **Step 7: Implement the blog route**

Compose: editorial hero, proof points, featured article, native category links, latest article grid, popular row, insight banner, case-study row, and footer. Reuse `ArticleCard`, `SectionHeading`, and `ButtonLink`.

- [ ] **Step 8: Add page composition styles**

Add explicit hero, proof-strip, media-grid, solutions-grid, business-matrix, editorial-feature, popular-row, and CTA rules. Use CSS Grid for multi-column composition and responsive breakpoints at content-driven widths near 960px and 680px; do not duplicate component-state styles.

- [ ] **Step 9: Run checks**

Run: `npm test && npm run lint && npm run build`

Expected: all commands pass and build output includes `/`, `/products`, and `/blog`.

- [ ] **Step 10: Commit**

```bash
git add app components data public/images tests/project-contract.test.mjs
git commit -m "feat: build Thanvasu marketing pages"
```

### Task 4: Verify responsive and accessible presentation

**Files:**
- Modify: `app/globals.css`
- Modify: route or component files only when rendered evidence reveals a defect

**Interfaces:**
- Consumes: completed routes from Task 3
- Produces: verified desktop/mobile rendering with documented remaining visual limitations in the final handoff

- [ ] **Step 1: Run automated gates**

Run: `npm test && npm run lint && npm run build`

Expected: all commands exit successfully.

- [ ] **Step 2: Start the production server**

Run: `npm run start`

Expected: server listens locally and all three routes return HTTP 200.

- [ ] **Step 3: Inspect representative desktop widths**

Render `/`, `/products`, and `/blog` at 1440×1000. Compare the dominant hero, content order, grid density, red/white hierarchy, image cropping, and footer against each supplied reference.

- [ ] **Step 4: Inspect representative mobile widths**

Render all three routes at 390×844. Exercise mobile navigation, verify 44px tap targets and keyboard focus, and check for page-level horizontal overflow, clipped Thai text, or unreadable image crops.

- [ ] **Step 5: Inspect reduced motion and asset failure**

Enable reduced motion and confirm transitions are removed. Temporarily block one image request in browser tools and confirm the fixed media surface keeps the surrounding card readable.

- [ ] **Step 6: Fix only observed defects and rerun gates**

Limit changes to the responsible component or shared CSS rule. Run `npm test && npm run lint && npm run build` after fixes.

- [ ] **Step 7: Commit**

```bash
git add app components data public/images tests/project-contract.test.mjs
git commit -m "fix: polish responsive Thanvasu layouts"
```

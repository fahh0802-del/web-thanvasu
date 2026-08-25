# Thanvasu Website Design

## Scope

Build a maintainable, responsive Next.js website from the three supplied desktop references:

- `/` — company and solution overview
- `/products` — products and supported business types
- `/blog` — knowledge hub, article lists, and case studies

The result is a static frontend. Calls to action and navigation are working links, but forms, CMS, authentication, search, and backend integrations are outside this scope.

## Direction

Create a Thai business website for restaurant and retail operators, organized by a quiet rational grid, expressed through the established white/red brand, and led by authentic product-device and business imagery extracted from the supplied references.

Preserve the reference palette, information hierarchy, rounded business cards, product screenshots, and Thai-first content. Recompose layouts on small screens instead of shrinking the desktop design.

## Technical Approach

- Next.js App Router with TypeScript.
- CSS variables and CSS Modules/global CSS; no Tailwind or UI library. The three-page custom marketing layout is smaller and easier to trace without utility-class or component-library dependencies.
- Prompt as the primary Thai/Latin typeface, loaded with `next/font` when the build environment allows it, with a system sans-serif fallback.
- Semantic HTML and native links/buttons. A native disclosure pattern may be used for compact mobile navigation.
- Images cropped from the user-supplied screenshots and stored locally under `public/images`.

## Design System

- Canvas: white and warm-white surfaces.
- Text: near-black primary, neutral gray secondary.
- Accent: Thanvasu red for actions, labels, and active navigation; orange-red is reserved for hero emphasis.
- Focus: visible high-contrast red outline with offset.
- Layout: shared centered container, fluid gutters, and section spacing controlled by a small CSS token set.
- Shape: restrained medium radii for cards and buttons; shadows indicate interactive or grouped surfaces only.
- Media: product imagery uses contained crops; business and article imagery uses fixed aspect ratios with `object-fit: cover`.
- Motion: short hover/focus transitions only, disabled by `prefers-reduced-motion`.

## Components and Data

Reuse components only where anatomy is genuinely shared:

- `SiteHeader` and `SiteFooter`
- `SectionHeading`
- `FeatureCard`
- `ArticleCard`
- `ButtonLink`

Repeated feature, solution, business-type, article, and contact content lives in typed arrays and is rendered with `.map()`. Page-specific hero and section compositions remain in their routes to avoid a generic page-renderer abstraction.

## Responsive Behavior

- Desktop follows the reference proportions and multi-column layouts.
- Tablet reduces column count while retaining product imagery and hierarchy.
- Mobile uses a compact navigation disclosure, single-column hero, horizontally scrollable logo/content rails where appropriate, and two- or one-column card layouts based on available width.
- Tap targets remain at least 44px and content does not require horizontal page scrolling.

## Accessibility and Failure Behavior

- Landmarks, heading order, descriptive image alternatives, keyboard focus, and adequate contrast are required.
- Decorative crops use empty alternative text.
- Missing optional media falls back to a neutral branded surface without breaking card dimensions.
- All navigation remains available without JavaScript.

## Verification

- Run lint and a production build.
- Render and inspect all three routes at approximately 1440px and 390px widths.
- Check navigation, focus visibility, overflow, image cropping, readable Thai text, and reduced-motion behavior.
- Compare hierarchy, spacing, color, and content density against the supplied references; exact pixel identity is not required because the original design assets are unavailable.

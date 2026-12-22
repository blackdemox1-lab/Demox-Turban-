import { StructuredCourse } from '../courseTypes';

export const CSS_COURSE: StructuredCourse = {
  languageId: 'css',
  name: 'CSS3',
  chapters: [
    {
      id: 'css-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Understand CSS rulesets, cascade specificity, inheritance, and modern selectors.',
      lessons: [
        {
          id: 'css-1-1',
          title: 'Selectors & Rulesets',
          explanation: 'A CSS ruleset pairs a selector (which elements to target) with a declaration block of property: value pairs. Clean selectors keep stylesheets maintainable as projects grow.',
          proRules: [
            'Prefer class selectors (.card) over deep tag chains for reusable styling.',
            'End every declaration with a semicolon to prevent silent parse failures.',
            'Avoid styling directly via #id selectors because high specificity blocks overrides.',
          ],
          code: `.demo-card {
  background: #eff6ff;
  color: #0f172a;
  padding: 20px;
  border-radius: 14px;
  border: 1px solid #93c5fd;
}
.demo-card h2 {
  margin: 0 0 8px;
  color: #0071e3;
}`,
        },
        {
          id: 'css-1-2',
          title: 'The Cascade & Specificity',
          explanation: 'When multiple rules target the same element, browsers resolve conflicts using origin, specificity (inline > ID > class > element), and finally source order (later rules win).',
          proRules: [
            'Keep specificity flat so you never need !important hacks.',
            'Use source order intentionally: base resets first, component classes last.',
            'Inspect winning declarations inside the browser DevTools Styles pane.',
          ],
          code: `.demo-card {
  background: #f8fafc;
  padding: 20px;
  border-radius: 12px;
  border-left: 5px solid #94a3b8;
}
/* Higher specificity overrides element/earlier rule */
div.demo-card {
  border-left-color: #0071e3;
}`,
        },
        {
          id: 'css-1-3',
          title: 'Inheritance & CurrentColor',
          explanation: 'Typography properties like color, font-family, and line-height inherit automatically from parent to child, while layout properties like margin and border do not.',
          proRules: [
            'Set font-family and base text color on body once for clean inheritance.',
            'Use currentColor on borders or SVG icons to match text color automatically.',
            'Reset button and input fonts using font: inherit.',
          ],
          code: `.demo-card {
  color: #0f766e;
  padding: 20px;
  border: 2px solid currentColor;
  border-radius: 12px;
  background: #f0fdfa;
}`,
        },
        {
          id: 'css-1-4',
          title: 'Attribute & Combinator Selectors',
          explanation: 'Combinators express DOM relationships: child (>), descendant (space), adjacent sibling (+), and attribute matchers ([data-state="open"]) let you style states without extra classes.',
          proRules: [
            'Use the direct child combinator (>) to avoid unintended styling inside nested widgets.',
            'Style semantic states with [aria-expanded="true"] or [disabled] directly.',
            'Keep selector chains under 3 levels deep for speed and readability.',
          ],
          code: `.demo-card {
  padding: 20px;
  background: #f8fafc;
  border-radius: 12px;
}
.demo-card > h2 {
  margin: 0 0 6px;
  color: #1d4ed8;
}
.demo-card > h2 + p {
  color: #334155;
  margin: 0;
}`,
        },
        {
          id: 'css-1-5',
          title: 'Pseudo-Classes (:hover, :is)',
          explanation: 'Pseudo-classes style interactive states (:hover, :focus-visible, :active) and structural positions (:first-child, :not). Modern :is() and :where() simplify complex selector lists.',
          proRules: [
            'Always pair :hover affordances with :focus-visible for keyboard parity.',
            'Use :where() when you want zero-specificity default styles.',
            'Reserve :active for crisp tactile press feedback.',
          ],
          code: `.demo-card {
  padding: 20px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  transition: transform 0.15s ease, border-color 0.15s ease;
}
.demo-card:hover {
  transform: translateY(-2px);
  border-color: #0071e3;
}`,
        },
      ],
    },
    {
      id: 'css-ch2',
      number: 2,
      title: 'Box Model & Sizing',
      summary: 'Control padding, borders, margins, overflow, and predictable responsive sizing.',
      lessons: [
        {
          id: 'css-2-1',
          title: 'border-box Sizing',
          explanation: 'By default (content-box), padding and border inflate an element beyond its declared width. Switching to box-sizing: border-box makes width include content, padding, and border.',
          proRules: [
            'Apply *, *::before, *::after { box-sizing: border-box; } globally.',
            'Use padding for inner breathing room and margin/gap for outer separation.',
            'Verify computed box sizes using the DevTools Box Model diagram.',
          ],
          code: `* { box-sizing: border-box; }
.demo-card {
  width: 100%;
  max-width: 320px;
  padding: 24px;
  border: 4px solid #0071e3;
  border-radius: 12px;
  background: #eff6ff;
}`,
        },
        {
          id: 'css-2-2',
          title: 'Margin Collapse & Gap',
          explanation: 'Vertical margins between adjacent block elements collapse into the largest single margin instead of adding together. Modern layouts avoid surprises by spacing siblings with Flexbox or Grid gap.',
          proRules: [
            'Prefer flex/grid gap over manual bottom margins on repeated cards.',
            'Remember horizontal margins never collapse—only vertical block margins do.',
            'Use margin-inline: auto to center block elements horizontally.',
          ],
          code: `.demo-card {
  display: grid;
  gap: 12px;
  max-width: 320px;
  margin-inline: auto;
  padding: 20px;
  background: #f1f5f9;
  border-radius: 12px;
}
.demo-card h2, .demo-card p { margin: 0; }`,
        },
        {
          id: 'css-2-3',
          title: 'CSS Units (rem, em, %, vh)',
          explanation: 'rem scales relative to the root html font size for consistent accessibility, em scales relative to the parent element, and dvh/svh fix mobile browser URL-bar viewport jumps.',
          proRules: [
            'Use rem for typography and spacing so browser font zoom settings work.',
            'Use percentages or fr units for fluid layout widths instead of rigid px.',
            'Prefer 100dvh over 100vh for full-screen mobile layouts.',
          ],
          code: `.demo-card {
  padding: 1.5rem;
  border-radius: 0.75rem;
  background: #eef2ff;
  font-size: 1rem;
  border: 1px solid #c7d2fe;
}
.demo-card h2 {
  font-size: 1.35rem;
  margin: 0 0 0.5rem;
  color: #3730a3;
}`,
        },
        {
          id: 'css-2-4',
          title: 'Overflow & Aspect Ratio',
          explanation: 'overflow controls what happens when content exceeds its box (hidden, auto, clip). aspect-ratio locks media and cards to exact proportions like 16 / 9 before images arrive.',
          proRules: [
            'Prefer overflow: clip over hidden when you want clipping without creating a scroll container.',
            'Use aspect-ratio: 16 / 9 with object-fit: cover on responsive thumbnails.',
            'Test overflow containers with unusually long words using overflow-wrap: anywhere.',
          ],
          code: `.demo-card {
  aspect-ratio: 16 / 9;
  display: grid;
  place-content: center;
  text-align: center;
  padding: 16px;
  background: linear-gradient(135deg, #0071e3, #0ea5e9);
  color: #ffffff;
  border-radius: 16px;
}`,
        },
        {
          id: 'css-2-5',
          title: 'Logical Properties',
          explanation: 'Logical properties like padding-inline, margin-block, and border-inline-start adapt automatically to right-to-left (RTL) languages without duplicating stylesheet rules.',
          proRules: [
            'Use margin-inline and padding-block for modern internationalized layouts.',
            'Replace border-left accents with border-inline-start.',
            'Use text-align: start instead of hardcoded left alignment.',
          ],
          code: `.demo-card {
  padding-block: 18px;
  padding-inline: 22px;
  border-inline-start: 4px solid #059669;
  background: #ecfdf5;
  color: #064e3b;
  border-radius: 8px;
}`,
        },
      ],
    },
    {
      id: 'css-ch3',
      number: 3,
      title: 'Colors, Typography & Glass',
      summary: 'Design readable type scales, contrast-safe palettes, shadows, and frosted glass.',
      lessons: [
        {
          id: 'css-3-1',
          title: 'Modern Color & Alpha',
          explanation: 'CSS supports hex, rgb(), hsl(), and translucent alpha channels. Using HSL or subtle alpha tinting makes generating consistent hover, border, and dark-mode shades effortless.',
          proRules: [
            'Keep body text contrast >= 4.5:1 against its effective background.',
            'Store brand hues inside :root custom properties rather than repeating hex codes.',
            'Use hsla() or color-mix() for subtle translucent borders.',
          ],
          code: `.demo-card {
  background: hsl(212 100% 96%);
  color: hsl(222 47% 11%);
  border: 1px solid hsla(212, 100%, 45%, 0.35);
  padding: 20px;
  border-radius: 14px;
}`,
        },
        {
          id: 'css-3-2',
          title: 'Fluid Typography with clamp()',
          explanation: 'clamp(min, preferred, max) scales headings smoothly between mobile and desktop widths with a single line of CSS—no stacks of breakpoint media queries required.',
          proRules: [
            'Combine a rem term inside the middle preferred value (e.g. 1.2rem + 2vw) so zoom stays accessible.',
            'Constrain long reading paragraphs to max-width: 65ch for comfortable line lengths.',
            'Set generous line-height (1.5–1.65) for body copy and tighter (1.1–1.2) for large headings.',
          ],
          code: `.demo-card {
  max-width: 60ch;
  padding: 20px;
  background: #ffffff;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
}
.demo-card h2 {
  font-size: clamp(1.25rem, 1rem + 2vw, 2rem);
  line-height: 1.15;
  margin: 0 0 8px;
}`,
        },
        {
          id: 'css-3-3',
          title: 'Linear & Radial Gradients',
          explanation: 'CSS gradients render resolution-independent backgrounds cleanly without downloading image files. Layering subtle radial glows creates depth behind frosted cards.',
          proRules: [
            'Keep gradient saturation calm behind readable text.',
            'Specify explicit fallback background-color before complex gradients.',
            'Test text contrast against the brightest stop of every gradient.',
          ],
          code: `.demo-card {
  padding: 24px;
  border-radius: 18px;
  color: #ffffff;
  background: radial-gradient(circle at top right, #38bdf8, transparent 55%),
              linear-gradient(135deg, #0f172a, #1e3a8a);
}`,
        },
        {
          id: 'css-3-4',
          title: 'Layered Soft Shadows',
          explanation: 'A single harsh dark shadow looks artificial. Combining a wide, soft ambient shadow with a crisp close contact shadow mimics realistic physical elevation.',
          proRules: [
            'Use low-opacity tinted slate shadows on light surfaces instead of pure black.',
            'Add a subtle inset 1px top white highlight for polished glass cards.',
            'Reduce shadow blur distance on dark-mode surfaces where contrast differs.',
          ],
          code: `.demo-card {
  background: #ffffff;
  padding: 22px;
  border-radius: 16px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 4px 12px rgba(15, 23, 42, 0.06),
    0 20px 36px -16px rgba(15, 23, 42, 0.16);
}`,
        },
        {
          id: 'css-3-5',
          title: 'Frosted Glass (backdrop-filter)',
          explanation: 'Apple-style frosted glass pairs a semi-transparent background with backdrop-filter: blur() and saturate(), plus a crisp 1px light border catching the edge.',
          proRules: [
            'Include -webkit-backdrop-filter for full Safari compatibility.',
            'Put colorful shapes or gradients behind glass cards so blur is visibly perceptible.',
            'Maintain sufficient background opacity so text stays crisp and accessible.',
          ],
          code: `body {
  background: linear-gradient(120deg, #bfdbfe, #ddd6fe, #bae6fd);
  min-height: 160px;
}
.demo-card {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 18px;
  padding: 22px;
}`,
        },
      ],
    },
    {
      id: 'css-ch4',
      number: 4,
      title: 'Flexbox Layout',
      summary: 'Align navbars, rows, columns, and flexible cards along a single axis effortlessly.',
      lessons: [
        {
          id: 'css-4-1',
          title: 'Flex Container & Axis',
          explanation: 'Setting display: flex arranges direct children along the main axis (row by default). Use justify-content along the main axis and align-items along the cross axis.',
          proRules: [
            'Visualize main vs cross axis whenever switching flex-direction: column.',
            'Use gap for even spacing between flex children instead of margins.',
            'Remember justify-content distributes extra space; align-items aligns perpendicular.',
          ],
          code: `.demo-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 8px;
  min-height: 140px;
  background: #f8fafc;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
}`,
        },
        {
          id: 'css-4-2',
          title: 'Flex Wrapping & Spacing',
          explanation: 'Adding flex-wrap: wrap prevents overflowing buttons or tags from bursting past narrow mobile widths by wrapping neatly onto the next row.',
          proRules: [
            'Enable flex-wrap: wrap on horizontal chip/tag rows and button bars.',
            'Combine justify-content: space-between with gap so wrapped items never touch.',
            'Check long text items with min-width: 0 so flex items can shrink gracefully.',
          ],
          code: `.demo-card {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 18px;
  background: #eff6ff;
  border-radius: 12px;
}`,
        },
        {
          id: 'css-4-3',
          title: 'Grow, Shrink & Basis',
          explanation: 'The flex shorthand (grow shrink basis) determines how each item shares extra room or shrinks under pressure. flex: 1 creates equal-width fluid panels.',
          proRules: [
            'Use flex: 1 to make a main content column fill remaining space beside a sidebar.',
            'Apply flex-shrink: 0 to icons and badges so text never squishes them.',
            'Set min-width: 0 on shrinking flex children holding truncated text.',
          ],
          code: `.demo-card {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #f1f5f9;
  border-radius: 12px;
}
.demo-card h2 {
  flex: 0 0 120px;
  margin: 0;
  color: #0071e3;
}
.demo-card p {
  flex: 1;
  margin: 0;
}`,
        },
        {
          id: 'css-4-4',
          title: 'Centering Anything cleanly',
          explanation: 'Both Flexbox (justify-content + align-items) and Grid (place-items: center) center any element vertically and horizontally in just three lines.',
          proRules: [
            'Ensure the container has a real height (such as min-height: 160px) before centering vertically.',
            'Prefer place-items: center on Grid containers for one-line centering.',
            'Use margin-inline-start: auto on a single nav item to push it to the far right.',
          ],
          code: `.demo-card {
  display: grid;
  place-items: center;
  min-height: 150px;
  text-align: center;
  background: #0f172a;
  color: #f8fafc;
  border-radius: 16px;
  padding: 20px;
}`,
        },
        {
          id: 'css-4-5',
          title: 'Equal-Height Card Footers',
          explanation: 'When cards sit side by side with different text lengths, setting flex-direction: column on each card and margin-top: auto on its footer pins every action button cleanly to the bottom edge.',
          proRules: [
            'Combine flex-direction: column with height: 100% inside grid card slots.',
            'Use margin-top: auto on the CTA link or footer button.',
            'Keep horizontal alignment crisp across sibling cards.',
          ],
          code: `.demo-card {
  display: flex;
  flex-direction: column;
  min-height: 170px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
}
.demo-card p {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #e2e8f0;
  color: #0071e3;
  font-weight: 600;
}`,
        },
      ],
    },
    {
      id: 'css-ch5',
      number: 5,
      title: 'CSS Grid Layout',
      summary: 'Architect powerful two-dimensional page templates and auto-fitting responsive grids.',
      lessons: [
        {
          id: 'css-5-1',
          title: 'Grid Columns & fr Units',
          explanation: 'CSS Grid controls rows and columns simultaneously. The fractional unit (fr) distributes available space proportionally without fragile percentage math.',
          proRules: [
            'Use Grid for 2D page layouts and card matrices; Flexbox for 1D bars.',
            'Use minmax(0, 1fr) instead of bare 1fr to prevent wide code/tables from overflowing columns.',
            'Control spacing cleanly with gap.',
          ],
          code: `.demo-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 16px;
  align-items: center;
  padding: 20px;
  background: #eff6ff;
  border-radius: 14px;
}`,
        },
        {
          id: 'css-5-2',
          title: 'Auto-Fit Responsive Grids',
          explanation: 'repeat(auto-fit, minmax(220px, 1fr)) automatically adjusts column counts based on container width—creating responsive grids with zero media queries.',
          proRules: [
            'Use auto-fit to expand existing tracks across empty space.',
            'Use auto-fill when you want fixed empty slot columns reserved.',
            'Wrap minmax minimum with min(220px, 100%) so tiny phones never overflow.',
          ],
          code: `.demo-card {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
  gap: 12px;
  padding: 18px;
  background: #f8fafc;
  border: 1px dashed #94a3b8;
  border-radius: 14px;
}`,
        },
        {
          id: 'css-5-3',
          title: 'Named Grid Template Areas',
          explanation: 'grid-template-areas lets you draw your layout visually as an ASCII map inside CSS, making responsive template reordering instantly readable.',
          proRules: [
            'Ensure every row in grid-template-areas has the exact same column count.',
            'Use a dot (.) to represent an intentionally empty cell.',
            'Reassign grid-template-areas inside a mobile media query to stack cleanly.',
          ],
          code: `.demo-card {
  display: grid;
  grid-template-areas:
    "title title"
    "copy  copy";
  gap: 10px;
  padding: 20px;
  background: #f0f9ff;
  border-radius: 14px;
}
.demo-card h2 { grid-area: title; margin: 0; color: #0369a1; }
.demo-card p { grid-area: copy; margin: 0; }`,
        },
        {
          id: 'css-5-4',
          title: 'Spanning Rows & Columns',
          explanation: 'Grid items can span multiple tracks with grid-column: span 2 or grid-row: 1 / -1 to build bento dashboards and editorial feature highlights.',
          proRules: [
            'Use negative line index -1 to stretch across the entire grid width regardless of count.',
            'Test dense packing carefully so visual order never breaks keyboard Tab order.',
            'Keep bento spans subtle (1–2 tracks) for balanced rhythm.',
          ],
          code: `.demo-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
}
.demo-card h2 {
  grid-column: 1 / -1;
  margin: 0;
  padding-bottom: 8px;
  border-bottom: 2px solid #0071e3;
}`,
        },
        {
          id: 'css-5-5',
          title: 'Subgrid Alignment',
          explanation: 'grid-template-rows: subgrid allows child elements inside nested cards to snap cleanly to the parent grid tracks, aligning titles, bodies, and buttons effortlessly.',
          proRules: [
            'Span the parent tracks explicitly (e.g. grid-row: span 2) before enabling subgrid.',
            'Remember subgrid works independently for columns and rows.',
            'Great for keeping pricing tiers and comparison tables perfectly aligned.',
          ],
          code: `.demo-card {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto 1fr;
  gap: 8px;
  padding: 20px;
  border-radius: 14px;
  background: #eef2ff;
  border: 1px solid #a5b4fc;
}`,
        },
      ],
    },
    {
      id: 'css-ch6',
      number: 6,
      title: 'Positioning & Stacking',
      summary: 'Master relative, absolute, fixed, sticky, and predictable z-index layering.',
      lessons: [
        {
          id: 'css-6-1',
          title: 'Relative & Absolute',
          explanation: 'Giving a parent position: relative establishes a containing block so an absolute child (such as a close button or badge) positions precisely against the card corners.',
          proRules: [
            'Use position: absolute for small overlapping decorators, not whole-page layouts.',
            'Use the inset shorthand (inset: 12px 12px auto auto) for crisp offsets.',
            'Reserve padding space so badges never obscure readable headings.',
          ],
          code: `.demo-card {
  position: relative;
  padding: 24px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
}
.demo-card::after {
  content: "PRO";
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 11px;
  font-weight: 700;
  color: #0071e3;
}`,
        },
        {
          id: 'css-6-2',
          title: 'Sticky Headers & Sidebars',
          explanation: 'position: sticky toggles between normal flow and fixed positioning while scrolling inside its parent container—ideal for course sidebars and top navigation bars.',
          proRules: [
            'Always specify an offset like top: 0 or top: 24px.',
            'Avoid overflow: hidden on ancestor wrappers or sticky positioning silently stops.',
            'Add backdrop-filter blur to sticky headers so scrolling text feels layered.',
          ],
          code: `.demo-card {
  position: sticky;
  top: 16px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid #cbd5e1;
  border-radius: 12px;
}`,
        },
        {
          id: 'css-6-3',
          title: 'z-index & Stacking Contexts',
          explanation: 'z-index only compares elements inside the same stacking context. Properties like opacity < 1, transform, filter, and isolation: isolate create brand-new stacking contexts.',
          proRules: [
            'Define semantic layering scales (nav: 30, drawer: 40, modal: 50) instead of z-index: 99999.',
            'Use isolation: isolate on cards to contain internal z-index cleanly.',
            'Debug trapped layers by checking ancestor transform or opacity rules.',
          ],
          code: `.demo-card {
  isolation: isolate;
  position: relative;
  z-index: 1;
  padding: 20px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #93c5fd;
}`,
        },
        {
          id: 'css-6-4',
          title: 'inset & Modal Backdrops',
          explanation: 'inset: 0 replaces top/right/bottom/left: 0 in a single line, making full-screen dimmed modal backdrops and click-outside overlays effortless.',
          proRules: [
            'Pair position: fixed; inset: 0 with backdrop-filter: blur(4px) for clean modals.',
            'Use pointer-events: none on decorative gradient overlays so clicks pass through.',
            'Ensure Escape closes every fixed overlay cleanly.',
          ],
          code: `.demo-card {
  position: relative;
  overflow: hidden;
  padding: 24px;
  border-radius: 14px;
  background: #0f172a;
  color: #f8fafc;
}
.demo-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 80% 20%, rgba(56,189,248,0.28), transparent 60%);
  pointer-events: none;
}`,
        },
        {
          id: 'css-6-5',
          title: 'Fixed Launchers & Safe Areas',
          explanation: 'position: fixed anchors floating action buttons to the viewport corner. Add env(safe-area-inset-bottom) so notches and mobile home bars never overlap controls.',
          proRules: [
            'Keep fixed launchers compact on small mobile viewports.',
            'Leave generous bottom padding on footers so fixed buttons never hide final text.',
            'Respect safe-area insets on notched mobile displays.',
          ],
          code: `.demo-card {
  padding: 20px;
  border-radius: 14px;
  background: #ecfdf5;
  border: 1px solid #6ee7b7;
  padding-bottom: max(20px, env(safe-area-inset-bottom));
}`,
        },
      ],
    },
    {
      id: 'css-ch7',
      number: 7,
      title: 'Responsive Design & Media Queries',
      summary: 'Adapt layouts fluidly across phones, tablets, desktops, and dark mode preferences.',
      lessons: [
        {
          id: 'css-7-1',
          title: 'Mobile-First Breakpoints',
          explanation: 'Write clean single-column mobile styles as your default, then layer wider multi-column upgrades with min-width media queries as screen width grows.',
          proRules: [
            'Use min-width breakpoints (640px, 768px, 1024px) rather than overriding down from desktop.',
            'Keep stylesheets simpler by letting Flexbox/Grid reflow before adding breakpoints.',
            'Verify real layouts at 390px mobile and 1440px desktop.',
          ],
          code: `.demo-card {
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}
@media (min-width: 480px) {
  .demo-card {
    padding: 26px;
    border-color: #0071e3;
  }
}`,
        },
        {
          id: 'css-7-2',
          title: 'Container Queries (@container)',
          explanation: 'Container queries style a reusable component based on its own parent width rather than the full viewport, allowing the same card to shine in both narrow sidebars and wide hero slots.',
          proRules: [
            'Set container-type: inline-size on the card wrapper.',
            'Combine container queries with fluid clamp() type for modular design systems.',
            'Name containers when nesting multiple query boundaries.',
          ],
          code: `body { container-type: inline-size; }
.demo-card {
  padding: 18px;
  background: #eff6ff;
  border-radius: 14px;
}
@container (min-width: 340px) {
  .demo-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }
}`,
        },
        {
          id: 'css-7-3',
          title: 'Dark Mode via prefers-color-scheme',
          explanation: 'Respect user OS appearance preferences automatically with prefers-color-scheme: dark while exposing clean custom property tokens that override surfaces in one block.',
          proRules: [
            'Swap CSS variable tokens on :root/.dark rather than rewriting every component.',
            'Avoid pure #000000 backgrounds paired with harsh #FFFFFF text—soften slightly.',
            'Declare color-scheme: light dark so scrollbars and form controls match.',
          ],
          code: `.demo-card {
  --bg: #f8fafc;
  --ink: #0f172a;
  background: var(--bg);
  color: var(--ink);
  padding: 20px;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
}
@media (prefers-color-scheme: dark) {
  .demo-card {
    --bg: #0f172a;
    --ink: #f1f5f9;
    border-color: #334155;
  }
}`,
        },
        {
          id: 'css-7-4',
          title: 'Reduced Motion Preferences',
          explanation: 'Some users experience motion sickness from parallax or aggressive transforms. Wrapping animations inside prefers-reduced-motion honors accessibility settings effortlessly.',
          proRules: [
            'Wrap big slides, bounces, and smooth scrolling inside prefers-reduced-motion checks.',
            'Keep opacity fades subtle and brief if reducing motion.',
            'Never hide essential information behind an animation that might be disabled.',
          ],
          code: `.demo-card {
  padding: 20px;
  border-radius: 14px;
  background: #f0f9ff;
  transition: transform 0.25s ease;
}
.demo-card:hover { transform: translateY(-3px); }
@media (prefers-reduced-motion: reduce) {
  .demo-card { transition: none; }
  .demo-card:hover { transform: none; }
}`,
        },
        {
          id: 'css-7-5',
          title: 'Print & Media Polish',
          explanation: 'Clean @media print rules hide floating toolbars, switch backgrounds to crisp white, and keep link borders readable when learners print lesson guides or invoices.',
          proRules: [
            'Hide navigation, modals, and floating buttons inside @media print.',
            'Avoid dark solid fills on printed pages to conserve ink.',
            'Set break-inside: avoid on cards and code blocks.',
          ],
          code: `.demo-card {
  padding: 20px;
  background: #eff6ff;
  border-radius: 12px;
  break-inside: avoid;
}
@media print {
  .demo-card { background: #ffffff; border: 1px solid #000000; }
}`,
        },
      ],
    },
    {
      id: 'css-ch8',
      number: 8,
      title: 'Transitions & Animations',
      summary: 'Build smooth 60fps micro-interactions using GPU-composited transforms and keyframes.',
      lessons: [
        {
          id: 'css-8-1',
          title: 'GPU-Friendly Transitions',
          explanation: 'Animating transform and opacity runs smoothly on the compositor thread without triggering expensive browser reflows. Avoid animating width, height, or top/left.',
          proRules: [
            'Transition transform, opacity, or colors—never layout properties like height.',
            'Keep UI micro-interactions snappy (140ms–240ms) with ease-out curves.',
            'Specify exact property names instead of transition: all.',
          ],
          code: `.demo-card {
  padding: 22px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease;
}
.demo-card:hover {
  transform: scale(1.02);
  border-color: #0071e3;
}`,
        },
        {
          id: 'css-8-2',
          title: '2D Transforms & Origin',
          explanation: 'transform lets you translate, scale, rotate, and skew elements cleanly. Combining transform-origin with scaleX() creates ultra-smooth progress bars.',
          proRules: [
            'Use transform-origin: left with scaleX() to animate progress bars without layout shift.',
            'Combine transforms in a single property string (e.g. translateY(-2px) scale(1.02)).',
            'Keep hover tilt subtle so text remains effortless to read.',
          ],
          code: `.demo-card {
  padding: 20px;
  border-radius: 14px;
  background: #eff6ff;
  border-top: 4px solid #0071e3;
  transition: transform 200ms ease;
  transform-origin: center;
}
.demo-card:hover {
  transform: translateY(-4px) rotate(-0.5deg);
}`,
        },
        {
          id: 'css-8-3',
          title: 'Keyframe Animations',
          explanation: '@keyframes defines multi-stage motion timelines that run independently of hover state—ideal for subtle shimmer indicators, entrance reveals, and pulsing status dots.',
          proRules: [
            'Use animation-fill-mode: both for clean entrance states.',
            'Reserve infinite animations for subtle indicators so screens never feel chaotic.',
            'Test keyframes under prefers-reduced-motion: reduce.',
          ],
          code: `@keyframes floatUp {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
.demo-card {
  padding: 22px;
  border-radius: 14px;
  background: #0f172a;
  color: #f8fafc;
  animation: floatUp 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
}`,
        },
        {
          id: 'css-8-4',
          title: 'Cubic Bezier Easing',
          explanation: 'Natural motion accelerates briskly and settles gently. Custom cubic-bezier(0.22, 1, 0.36, 1) curves give dialogs and accordions an unmistakably crisp, Apple-like feel.',
          proRules: [
            'Use ease-out curves for elements entering the screen.',
            'Use ease-in curves for elements leaving the screen.',
            'Keep durations proportional to travel distance.',
          ],
          code: `.demo-card {
  padding: 22px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease;
}
.demo-card:hover {
  transform: translateX(8px);
  background: #e0f2fe;
}`,
        },
        {
          id: 'css-8-5',
          title: 'Animated Progress Bar',
          explanation: 'Animating scaleX() inside an overflow-hidden rounded track delivers buttery-smooth progress updates with zero paint or reflow cost.',
          proRules: [
            'Clamp progress between 0 and 1 before binding scaleX().',
            'Keep transform-origin: left so the bar fills from the start edge.',
            'Always pair visual bars with an accessible text percentage.',
          ],
          code: `@keyframes fillBar {
  from { transform: scaleX(0.1); }
  to { transform: scaleX(0.85); }
}
.demo-card {
  padding: 20px;
  border-radius: 14px;
  background: #f1f5f9;
  position: relative;
  overflow: hidden;
}
.demo-card::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 6px;
  background: #0071e3;
  transform-origin: left;
  animation: fillBar 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}`,
        },
      ],
    },
    {
      id: 'css-ch9',
      number: 9,
      title: 'Architecture & Design Tokens',
      summary: 'Scale CSS across large teams with variables, @layer, and maintainable patterns.',
      lessons: [
        {
          id: 'css-9-1',
          title: 'CSS Custom Properties',
          explanation: 'Custom properties (--brand, --surface) are live variables that cascade through the DOM and can be updated dynamically at runtime for theming and dark mode.',
          proRules: [
            'Define global semantic tokens (--bg, --ink, --accent) instead of raw color names.',
            'Always pass a sensible fallback value when reading optional variables.',
            'Override tokens inside component scopes or .dark classes cleanly.',
          ],
          code: `:root {
  --surface: #eff6ff;
  --accent: #0071e3;
  --radius: 16px;
}
.demo-card {
  background: var(--surface);
  border: 1px solid var(--accent);
  border-radius: var(--radius);
  padding: 22px;
}`,
        },
        {
          id: 'css-9-2',
          title: 'Cascade Layers (@layer)',
          explanation: '@layer explicitly orders stylesheet priority (reset < base < components < utilities) regardless of import order or accidental selector specificity.',
          proRules: [
            'Declare layer order once at the top of your stylesheet.',
            'Keep base element styles inside @layer base so utility classes always win cleanly.',
            'Avoid unlayered rules unless you intentionally want them overriding every layer.',
          ],
          code: `@layer base, components;
@layer base {
  .demo-card { background: #f1f5f9; padding: 12px; }
}
@layer components {
  .demo-card { background: #e0f2fe; padding: 22px; border-radius: 14px; }
}`,
        },
        {
          id: 'css-9-3',
          title: 'Modern :has() Parent Selector',
          explanation: 'The relational :has() pseudo-class lets you style a parent container based on its children—such as highlighting a card when its checkbox is checked or input is invalid.',
          proRules: [
            'Use :has() to eliminate fragile JavaScript wrapper class toggling.',
            'Keep :has() selectors scoped to small components for fast matching.',
            'Pair with clear focus styling for accessible form states.',
          ],
          code: `.demo-card {
  padding: 20px;
  border-radius: 14px;
  background: #f8fafc;
  border: 2px solid #cbd5e1;
}
.demo-card:has(h2) {
  border-color: #059669;
  background: #ecfdf5;
}`,
        },
        {
          id: 'css-9-4',
          title: 'Native CSS Nesting',
          explanation: 'Modern browsers support native CSS nesting right inside .css files without Sass or preprocessors, grouping related child and hover states inside one clean block.',
          proRules: [
            'Use & to reference the parent selector unambiguously for states like &:hover.',
            'Avoid nesting more than 3 levels deep to keep readability high.',
            'Separate component modules cleanly.',
          ],
          code: `.demo-card {
  padding: 22px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  & h2 {
    margin: 0 0 6px;
    color: #0071e3;
  }
  &:hover {
    background: #eff6ff;
  }
}`,
        },
        {
          id: 'css-9-5',
          title: 'Zero-Pill Focus & Clean UI',
          explanation: 'Consistent corner radii, clear typographic hierarchy, and visible keyboard focus outlines separate calm professional software from noisy visual clutter.',
          proRules: [
            'Use a tight radius scale (8px inputs, 14px cards, 999px buttons).',
            'Maintain crisp whitespace between sections so ideas breathe.',
            'Use focus-visible rings so mouse clicks stay clean while keyboard focus pops.',
          ],
          code: `.demo-card {
  padding: 24px;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  outline-offset: 3px;
}
.demo-card:focus-within {
  outline: 2px solid #0071e3;
}`,
        },
      ],
    },
    {
      id: 'css-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Build a complete frosted glass product card system with dark tokens and micro-motion.',
      lessons: [
        {
          id: 'css-10-1',
          title: 'Capstone: Ambient Canvas',
          explanation: 'Build the luminous ambient backdrop that makes frosted glass cards visibly glow and blur soft radial light sources underneath.',
          proRules: [
            'Keep radial glow opacities gentle (0.14–0.28) so readability stays effortless.',
            'Pair gradients with a solid fallback var(--canvas-bg).',
            'Fix background attachment carefully only on desktop if needed.',
          ],
          code: `body {
  background-color: #f5f5f7;
  background-image:
    radial-gradient(28rem 16rem at 15% 15%, rgba(0, 113, 227, 0.22), transparent 65%),
    radial-gradient(26rem 16rem at 85% 80%, rgba(16, 185, 129, 0.18), transparent 65%);
}
.demo-card {
  padding: 24px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.9);
}`,
        },
        {
          id: 'css-10-2',
          title: 'Capstone: Frosted Pricing Card',
          explanation: 'Combine inner highlight bevels, soft layered shadows, crisp headings, and balanced padding into a flagship frosted card component.',
          proRules: [
            'Separate inner padding from outer grid gap.',
            'Use font-variant-numeric: tabular-nums on numeric prices or progress.',
            'Keep card border alpha soft on both light and dark modes.',
          ],
          code: `.demo-card {
  background: rgba(255, 255, 255, 0.78);
  backdrop-filter: blur(22px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 22px;
  padding: 26px;
  box-shadow: inset 0 1px 0 #fff, 0 20px 44px -18px rgba(15, 23, 42, 0.2);
}
.demo-card h2 {
  font-size: 1.5rem;
  letter-spacing: -0.02em;
  margin: 0 0 8px;
}`,
        },
        {
          id: 'css-10-3',
          title: 'Capstone: Interactive Hover Lift',
          explanation: 'Add refined GPU-only hover elevation paired with border accent lighting so interactive cards respond immediately under the cursor.',
          proRules: [
            'Lift cards slightly (-2px to -4px) instead of dramatic zoom jumps.',
            'Keep transitions short (180ms–220ms) and eased out.',
            'Disable motion under prefers-reduced-motion.',
          ],
          code: `.demo-card {
  background: #ffffff;
  padding: 24px;
  border-radius: 18px;
  border: 1px solid #e2e8f0;
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
}
.demo-card:hover {
  transform: translateY(-4px);
  border-color: #0071e3;
}`,
        },
        {
          id: 'css-10-4',
          title: 'Capstone: Responsive Typography',
          explanation: 'Lock down fluid headings and balanced line wrapping with text-wrap: balance and max-width: 60ch for editorial legibility.',
          proRules: [
            'Use text-wrap: balance on short headings to eliminate orphan words.',
            'Keep paragraph widths comfortable across ultrawide screens.',
            'Always verify readable contrast on small muted captions.',
          ],
          code: `.demo-card {
  max-width: 56ch;
  padding: 24px;
  border-radius: 18px;
  background: #f8fafc;
}
.demo-card h2 {
  font-size: clamp(1.3rem, 1rem + 1.8vw, 1.9rem);
  text-wrap: balance;
  margin: 0 0 8px;
}
.demo-card p {
  line-height: 1.65;
  color: #475569;
  margin: 0;
}`,
        },
        {
          id: 'css-10-5',
          title: 'Capstone: Complete Dark Theme',
          explanation: 'Finish by switching your custom property palette cleanly into a deep sapphire dark mode with glowing subtle borders and high-contrast typography.',
          proRules: [
            'Avoid harsh pure black canvases; rich navy-slate gives softer eye comfort.',
            'Use translucent white borders (rgba(255,255,255,0.12)) in dark mode.',
            'Verify accent links pass contrast checks against dark card surfaces.',
          ],
          code: `body { background: #070b14; }
.demo-card {
  --surface: rgba(17, 25, 42, 0.78);
  --ink: #f5f5f7;
  --accent: #60a5fa;
  background: var(--surface);
  color: var(--ink);
  backdrop-filter: blur(22px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 20px;
  padding: 24px;
}
.demo-card h2 { color: var(--accent); margin: 0 0 8px; }`,
        },
      ],
    },
  ],
};

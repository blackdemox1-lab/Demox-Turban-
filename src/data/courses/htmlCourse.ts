import { StructuredCourse } from '../courseTypes';

export const HTML_COURSE: StructuredCourse = {
  languageId: 'html',
  name: 'HTML5',
  chapters: [
    {
      id: 'html-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Master how browsers parse HTML5 documents, elements, nesting, and metadata.',
      lessons: [
        {
          id: 'html-1-1',
          title: 'DOCTYPE & Document Skeleton',
          explanation: 'Every modern HTML5 document starts with <!DOCTYPE html> to trigger standards mode so browsers render CSS and layout predictably. The root <html> element wraps <head> for machine metadata and <body> for visible content.',
          proRules: [
            'Place <!DOCTYPE html> on line 1 with zero whitespace or comments before it.',
            'Always declare a lang attribute on <html> (for example lang="en") for screen readers and SEO.',
            'Keep visible UI elements strictly inside <body> and metadata tags inside <head>.',
          ],
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My First HTML5 Page</title>
  </head>
  <body>
    <main>
      <h1>Hello, HTML5</h1>
      <p>Standards mode ensures consistent rendering across every browser.</p>
    </main>
  </body>
</html>`,
        },
        {
          id: 'html-1-2',
          title: 'Head Metadata & Viewport',
          explanation: 'The <head> section tells browsers how to decode text (UTF-8), scale layouts on phones (viewport), and display page titles in tabs and search results. Proper metadata stops mobile browsers from zooming pages out to tiny desktop widths.',
          proRules: [
            'Declare <meta charset="UTF-8" /> as the first element inside <head>.',
            'Include <meta name="viewport" content="width=device-width, initial-scale=1.0" /> on every page.',
            'Write a unique, descriptive <title> under 60 characters for every route.',
          ],
          code: `<section class="meta-demo">
  <h2>Viewport Ready</h2>
  <p>With <code>width=device-width</code>, text stays crisp on phones, tablets, and desktops.</p>
  <p><strong>Encoding:</strong> UTF-8 supports accents, symbols, and emojis natively.</p>
</section>`,
        },
        {
          id: 'html-1-3',
          title: 'Elements, Tags & Nesting',
          explanation: 'HTML elements consist of an opening tag, inner content, and a closing tag, forming a tree called the DOM. Proper nesting means the most recently opened tag must always close first.',
          proRules: [
            'Close elements in reverse order (LIFO) so the DOM tree stays predictable.',
            'Use lowercase tag and attribute names consistently across your codebase.',
            'Recognize void elements (<img>, <input>, <br>, <hr>) which never wrap inner content.',
          ],
          code: `<article>
  <h2>Clean Nesting Example</h2>
  <p>This paragraph holds <strong>bold <em>and italic</em> text</strong> closed in proper order.</p>
  <hr />
  <p>Void tags like <code>&lt;hr /&gt;</code> stand alone without a closing tag.</p>
</article>`,
        },
        {
          id: 'html-1-4',
          title: 'Attributes & Global Properties',
          explanation: 'Attributes add extra configuration or behavior to an opening tag using name="value" pairs. Global attributes like id, class, title, hidden, and data-* work on virtually any HTML element.',
          proRules: [
            'Always wrap attribute values in double quotes for clarity and safety.',
            'Keep id values unique on a page; reuse class names for styling groups.',
            'Store custom component state in data-* attributes rather than inventing fake attributes.',
          ],
          code: `<div id="lesson-card" class="card" data-level="beginner" title="Hover tooltip">
  <h3>Attribute Showcase</h3>
  <p>Inspect this element in DevTools to see <code>data-level="beginner"</code>.</p>
  <p hidden>This line is hidden using the boolean hidden attribute.</p>
</div>`,
        },
        {
          id: 'html-1-5',
          title: 'HTML Comments & Entities',
          explanation: 'Comments document why a block of markup exists without rendering it on screen. Character entities like &lt;, &gt;, &amp;, and &copy; safely display reserved symbols that would otherwise be parsed as HTML.',
          proRules: [
            'Use <!-- comments --> to explain intent or section boundaries, never to store secrets.',
            'Escape literal <, >, and & characters with &lt;, &gt;, and &amp; in prose.',
            'Avoid nesting -- inside an HTML comment because browsers terminate comments unexpectedly.',
          ],
          code: `<!-- Primary legal notice block -->
<section>
  <h2>Reserved Symbols</h2>
  <p>Write a paragraph tag using <code>&lt;p&gt;Hello&lt;/p&gt;</code>.</p>
  <p>Brand &amp; Education &copy; 2026 Demox Turban</p>
</section>`,
        },
      ],
    },
    {
      id: 'html-ch2',
      number: 2,
      title: 'Text & Semantic Structure',
      summary: 'Organize readable typography, headings, quotations, and meaningful landmarks.',
      lessons: [
        {
          id: 'html-2-1',
          title: 'Heading Hierarchy (h1–h6)',
          explanation: 'Headings create an outline that search engines and screen-reader users scan to jump directly to topics. Treat heading levels as document structure rather than font-size shortcuts.',
          proRules: [
            'Use exactly one <h1> per page to represent the main topic.',
            'Never skip heading levels (avoid jumping straight from <h2> to <h4>).',
            'Control visual font size with CSS instead of picking the wrong heading tag.',
          ],
          code: `<main>
  <h1>Web Engineering Guide</h1>
  <h2>Frontend Architecture</h2>
  <h3>Semantic Markup</h3>
  <p>Logical headings give assistive tech an instant table of contents.</p>
</main>`,
        },
        {
          id: 'html-2-2',
          title: 'Paragraphs, Line Breaks & Pre',
          explanation: 'Browsers collapse consecutive spaces and newlines inside <p> tags into a single space. Use <pre> when whitespace matters (such as code snippets) and <br> sparingly for poems or street addresses.',
          proRules: [
            'Use separate <p> elements for prose blocks instead of stacking <br><br>.',
            'Reserve <pre><code>...</code></pre> for formatted code or ASCII output.',
            'Use CSS margin or gap for vertical spacing between paragraphs.',
          ],
          code: `<article>
  <p>First paragraph with    collapsed   spaces.</p>
  <p>Second paragraph spaced naturally by the browser.</p>
  <pre><code>const greet = (name) => {
  return "Hello " + name;
};</code></pre>
</article>`,
        },
        {
          id: 'html-2-3',
          title: 'Inline Emphasis & Code',
          explanation: 'Inline semantics describe the meaning of words inside a sentence. <strong> indicates importance, <em> adds vocal stress, <mark> highlights search matches, and <kbd> represents keyboard keys.',
          proRules: [
            'Prefer <strong> and <em> over presentational <b> and <i> for meaningful emphasis.',
            'Wrap shortcuts inside <kbd> (for example <kbd>Ctrl</kbd> + <kbd>S</kbd>).',
            'Use <time datetime="ISO"> so machines can parse human-readable dates.',
          ],
          code: `<p>Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>I</kbd> to inspect this page.</p>
<p><strong>Important:</strong> Save your <mark>semantic HTML</mark> before deploying.</p>
<p>Updated on <time datetime="2026-12-22">December 22, 2026</time>.</p>`,
        },
        {
          id: 'html-2-4',
          title: 'Blockquotes & Citations',
          explanation: 'Use <blockquote> for extended quotations from another source and <q> for short inline quotes. Pair blockquotes with <figure> and <figcaption> when attributing an author or publication.',
          proRules: [
            'Provide the source URL in the cite attribute whenever quoting web references.',
            'Never use <blockquote> just to indent text visually—use CSS padding instead.',
            'Wrap author names and work titles inside <cite> for semantic attribution.',
          ],
          code: `<figure>
  <blockquote cite="https://www.w3.org/">
    <p>The power of the Web is in its universality. Access by everyone is essential.</p>
  </blockquote>
  <figcaption>— Tim Berners-Lee, <cite>W3C</cite></figcaption>
</figure>`,
        },
        {
          id: 'html-2-5',
          title: 'Core Landmark Regions',
          explanation: 'HTML5 landmark elements—<header>, <nav>, <main>, <aside>, and <footer>—replace anonymous <div> wrappers with clear roles that power keyboard navigation and accessibility trees.',
          proRules: [
            'Place only one visible <main> landmark per document.',
            'Label multiple <nav> elements with distinct aria-label values.',
            'Use <aside> only for tangentially related content like sidebars or callouts.',
          ],
          code: `<header><strong>Site Brand</strong></header>
<nav aria-label="Main"><a href="#docs">Docs</a> | <a href="#labs">Labs</a></nav>
<main>
  <h1>Article Title</h1>
  <p>Primary content lives inside the main landmark.</p>
</main>
<aside><p>Related note: semantic landmarks boost accessibility.</p></aside>
<footer><small>&copy; 2026 Demox Turban</small></footer>`,
        },
        {
          id: 'html-2-6',
          title: 'Article vs Section',
          explanation: '<article> represents a standalone unit you could syndicate or share on its own (blog post, product card, comment), while <section> groups related thematic content inside a page.',
          proRules: [
            'Test <article> by asking: would this still make sense inside an RSS feed?',
            'Give every <section> a heading (<h2>–<h6>) to name its theme.',
            'Use <div> when a wrapper exists strictly for CSS layout with no semantic meaning.',
          ],
          code: `<section aria-labelledby="news-heading">
  <h2 id="news-heading">Latest Releases</h2>
  <article>
    <h3>Demox Curriculum v2</h3>
    <p>Full 10-chapter tracks are now live for seven core languages.</p>
  </article>
</section>`,
        },
      ],
    },
    {
      id: 'html-ch3',
      number: 3,
      title: 'Links, Lists & Navigation',
      summary: 'Build bulletproof hyperlinks, multi-level lists, and accessible site navigation.',
      lessons: [
        {
          id: 'html-3-1',
          title: 'Hyperlinks & URL Types',
          explanation: 'Anchor elements (<a>) connect documents using absolute URLs (full domain), root-relative paths (/docs), or fragment anchors (#section). Descriptive link text helps users understand destinations out of context.',
          proRules: [
            'Write descriptive link copy ("Read SQL guide") instead of "Click here".',
            'Use relative paths for internal navigation so staging and production both work.',
            'Never omit href on <a> if it represents a button action—use <button type="button">.',
          ],
          code: `<nav aria-label="Resources">
  <ul>
    <li><a href="#html-guide">Jump to HTML guide section</a></li>
    <li><a href="mailto:blackdemox1@gmail.com">Email course support</a></li>
    <li><a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer">MDN Web Docs</a></li>
  </ul>
</nav>
<section id="html-guide"><h3>HTML Guide Anchor Target</h3></section>`,
        },
        {
          id: 'html-3-2',
          title: 'External Link Safety',
          explanation: 'When opening links in a new tab using target="_blank", browsers should isolate the new browsing context. Adding rel="noopener noreferrer" defends older environments against tabnabbing and referrer leaks.',
          proRules: [
            'Pair target="_blank" with rel="noopener noreferrer" on every external link.',
            'Tell users when a link opens a new tab via text or screen-reader note.',
            'Avoid forcing new tabs for internal navigation so the Back button stays natural.',
          ],
          code: `<p>
  Explore official specs at
  <a href="https://html.spec.whatwg.org/" target="_blank" rel="noopener noreferrer">
    WHATWG HTML Standard (opens in new tab)
  </a>.
</p>`,
        },
        {
          id: 'html-3-3',
          title: 'Unordered & Ordered Lists',
          explanation: 'Use <ul> when item order does not matter (navigation links, feature bullets) and <ol> when sequence matters (recipes, ranked results, installation steps). Lists can be nested cleanly inside <li> items.',
          proRules: [
            'Place only <li> elements as direct children of <ul> and <ol>.',
            'Nest a child <ul> or <ol> inside an <li>, never directly beside it.',
            'Use the start or reversed attributes on <ol> when numbering requires customization.',
          ],
          code: `<h3>Setup Steps</h3>
<ol>
  <li>Install a code editor
    <ul>
      <li>VS Code</li>
      <li>WebStorm</li>
    </ul>
  </li>
  <li>Create <code>index.html</code></li>
  <li>Open in your browser</li>
</ol>`,
        },
        {
          id: 'html-3-4',
          title: 'Description Lists (dl/dt/dd)',
          explanation: 'Description lists (<dl>) pair terms (<dt>) with definitions or values (<dd>). They are ideal for glossaries, metadata specs, FAQs, and key-value product summaries.',
          proRules: [
            'Always pair each <dt> term with one or more <dd> descriptions.',
            'You can wrap each dt/dd group inside a <div> inside <dl> for CSS Grid alignment.',
            'Use <dl> instead of cramming key-value specs into unstyled paragraphs.',
          ],
          code: `<dl>
  <div>
    <dt><strong>HTML</strong></dt>
    <dd>Defines document meaning and structure.</dd>
  </div>
  <div>
    <dt><strong>CSS</strong></dt>
    <dd>Controls visual styling, layout, and responsive sizing.</dd>
  </div>
</dl>`,
        },
        {
          id: 'html-3-5',
          title: 'Breadcrumb Navigation',
          explanation: 'Breadcrumbs show users where they sit inside a site hierarchy and let them step upward cleanly. Wrap the trail in <nav aria-label="Breadcrumb"> and mark the active item with aria-current="page".',
          proRules: [
            'Use an ordered list <ol> inside <nav aria-label="Breadcrumb">.',
            'Set aria-current="page" on the final active breadcrumb item.',
            'Render separator slashes with CSS pseudo-elements or aria-hidden spans.',
          ],
          code: `<nav aria-label="Breadcrumb">
  <ol style="display:flex;gap:8px;list-style:none;padding:0;font-size:14px;">
    <li><a href="#home">Courses</a> <span aria-hidden="true">/</span></li>
    <li><a href="#html">HTML5</a> <span aria-hidden="true">/</span></li>
    <li aria-current="page"><strong>Breadcrumbs</strong></li>
  </ol>
</nav>`,
        },
      ],
    },
    {
      id: 'html-ch4',
      number: 4,
      title: 'Images & Rich Media',
      summary: 'Embed responsive images, inline SVGs, audio, video, and lazy-loaded media.',
      lessons: [
        {
          id: 'html-4-1',
          title: 'Images & Alt Text',
          explanation: 'The <img> element embeds visual assets and requires alt text describing the purpose of the image. When images fail to load or are read aloud by screen readers, alt text preserves meaning.',
          proRules: [
            'Always include both width and height attributes to prevent Cumulative Layout Shift (CLS).',
            'Write meaningful alt text describing function, or alt="" for purely decorative images.',
            'Add loading="lazy" to below-the-fold images to accelerate initial page loads.',
          ],
          code: `<figure>
  <svg width="260" height="90" viewBox="0 0 260 90" role="img" aria-label="HTML5 Media Card Graphic">
    <rect width="260" height="90" rx="12" fill="#0f172a" />
    <circle cx="46" cy="45" r="22" fill="#0071e3" />
    <text x="82" y="42" fill="#ffffff" font-family="system-ui" font-size="16" font-weight="700">Media Ready</text>
    <text x="82" y="62" fill="#93c5fd" font-family="system-ui" font-size="12">Zero layout shift demo</text>
  </svg>
  <figcaption>Always reserve intrinsic dimensions for graphics and photos.</figcaption>
</figure>`,
        },
        {
          id: 'html-4-2',
          title: 'Figure & Figcaption',
          explanation: 'The <figure> element wraps self-contained visual content—photos, diagrams, charts, or code listings—and associates it directly with a caption via <figcaption>.',
          proRules: [
            'Place <figcaption> as either the first or last child of <figure>.',
            'Avoid using generic <div> + <small> when a semantic caption relationship exists.',
            'Reference the figure concisely in surrounding prose so readers connect both.',
          ],
          code: `<figure style="margin:0;padding:12px;border:1px solid #cbd5e1;border-radius:10px;">
  <pre style="margin:0;"><code>&lt;img src="photo.webp" alt="Studio desk" width="800" height="450" /&gt;</code></pre>
  <figcaption style="margin-top:8px;font-size:13px;color:#475569;">Listing 1: Modern WebP image markup with explicit aspect ratio.</figcaption>
</figure>`,
        },
        {
          id: 'html-4-3',
          title: 'Responsive Picture Element',
          explanation: 'The <picture> element lets browsers pick the best image format (AVIF, WebP, fallback JPEG) or crop art direction per screen width using <source> media queries.',
          proRules: [
            'List modern formats (AVIF, WebP) first because browsers use the first match.',
            'Always end <picture> with a standard <img> fallback carrying alt text.',
            'Use srcset width descriptors (400w, 800w) for resolution switching.',
          ],
          code: `<picture>
  <source type="image/avif" srcset="hero-800.avif 800w" />
  <source type="image/webp" srcset="hero-800.webp 800w" />
  <p style="padding:14px;background:#e0f2fe;border-radius:8px;font-size:14px;">
    Browser automatically picks AVIF, falls back to WebP, then finally the inner <code>&lt;img&gt;</code>.
  </p>
</picture>`,
        },
        {
          id: 'html-4-4',
          title: 'Inline SVG Graphics',
          explanation: 'SVG is XML-based vector markup that scales crisply to any pixel density without blurring. Inline SVGs can be styled directly with CSS colors and animated cleanly.',
          proRules: [
            'Always set viewBox="0 0 W H" so SVGs scale proportionally.',
            'Add aria-hidden="true" to decorative icons inside labeled buttons.',
            'Use role="img" with <title> or aria-label for standalone informative graphics.',
          ],
          code: `<svg width="200" height="60" viewBox="0 0 200 60" role="img" aria-label="Crisp Vector Badge">
  <rect x="2" y="2" width="196" height="56" rx="14" fill="#0071e3" />
  <polygon points="28,16 42,30 28,44 14,30" fill="#ffffff" />
  <text x="58" y="36" fill="#ffffff" font-family="system-ui" font-size="18" font-weight="700">SVG Vector</text>
</svg>`,
        },
        {
          id: 'html-4-5',
          title: 'Audio & Video Elements',
          explanation: 'HTML5 plays native audio and video without plugins. Providing multiple <source> codecs, captions (<track>), and preload="metadata" delivers smooth, accessible playback.',
          proRules: [
            'Include controls so keyboard and mouse users can operate playback natively.',
            'Add playsinline and muted if you ever autoplay decorative background video.',
            'Provide WebVTT subtitle tracks via <track kind="captions"> for accessibility.',
          ],
          code: `<section>
  <h3>Accessible Media Player Pattern</h3>
  <p>Include <code>controls</code>, <code>preload="metadata"</code>, and fallback text:</p>
  <pre style="background:#0f172a;color:#e2e8f0;padding:12px;border-radius:8px;overflow:auto;"><code>&lt;video controls width="480" preload="metadata"&gt;
  &lt;source src="lesson.webm" type="video/webm" /&gt;
  &lt;source src="lesson.mp4" type="video/mp4" /&gt;
  &lt;track kind="captions" src="en.vtt" srclang="en" label="English" default /&gt;
&lt;/video&gt;</code></pre>
</section>`,
        },
      ],
    },
    {
      id: 'html-ch5',
      number: 5,
      title: 'Tables & Structured Data',
      summary: 'Display tabular datasets with proper headers, scopes, captions, and grouping.',
      lessons: [
        {
          id: 'html-5-1',
          title: 'Table Header, Body & Footer',
          explanation: 'Data tables divide content into <thead> for column labels, <tbody> for records, and <tfoot> for totals. Never use tables for page layout—CSS Grid and Flexbox handle layout cleanly.',
          proRules: [
            'Separate headers, rows, and summaries into <thead>, <tbody>, and <tfoot>.',
            'Add a <caption> inside <table> to name the dataset clearly.',
            'Use tables strictly for 2D relational data, never for visual page columns.',
          ],
          code: `<table style="width:100%;border-collapse:collapse;font-size:14px;">
  <caption style="text-align:left;font-weight:700;margin-bottom:8px;">Core Course Tracks</caption>
  <thead>
    <tr><th scope="col" align="left">Track</th><th scope="col" align="right">Chapters</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML5</td><td align="right">10</td></tr>
    <tr><td>CSS3</td><td align="right">10</td></tr>
  </tbody>
  <tfoot>
    <tr><td><strong>Total</strong></td><td align="right"><strong>20</strong></td></tr>
  </tfoot>
</table>`,
        },
        {
          id: 'html-5-2',
          title: 'Scope Attributes for Accessibility',
          explanation: 'Screen readers announce table coordinates only when header cells clarify direction using scope="col" for columns or scope="row" for row headers.',
          proRules: [
            'Assign scope="col" to every <th> in <thead>.',
            'Use scope="row" on the primary identifier cell in each data row.',
            'Avoid merged cells when simple normalized columns work better.',
          ],
          code: `<table style="width:100%;border-collapse:collapse;font-size:14px;">
  <thead>
    <tr><th scope="col" align="left">Language</th><th scope="col" align="left">Runtime</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left">JavaScript</th><td>Browser / Node.js</td></tr>
    <tr><th scope="row" align="left">Python</th><td>CPython Interpreter</td></tr>
  </tbody>
</table>`,
        },
        {
          id: 'html-5-3',
          title: 'Rowspan & Colspan',
          explanation: 'colspan merges cells horizontally across columns, while rowspan merges vertically across rows. Use them thoughtfully for grouped schedules or summary headers.',
          proRules: [
            'Ensure total cell spans add up identically on every row to prevent ragged tables.',
            'Prefer simple flat tables for datasets that users sort or filter.',
            'Verify spanned headers visually on narrow viewports inside scroll wrappers.',
          ],
          code: `<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%;font-size:14px;">
  <thead>
    <tr><th colspan="3">Weekly Study Schedule</th></tr>
    <tr><th>Mon</th><th>Wed</th><th>Fri</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML5</td><td>CSS3</td><td>JavaScript</td></tr>
  </tbody>
</table>`,
        },
        {
          id: 'html-5-4',
          title: 'Responsive Table Wrappers',
          explanation: 'Wide tables break mobile layouts when they overflow the viewport. Wrapping <table> in a horizontally scrollable container keeps phones clean with zero horizontal page scroll.',
          proRules: [
            'Wrap wide data tables in <div style="overflow-x:auto" tabindex="0">.',
            'Give keyboard users focusability via tabindex="0" and an aria-label.',
            'Right-align numeric columns and use tabular-nums for clean vertical scanning.',
          ],
          code: `<div style="overflow-x:auto;border:1px solid #cbd5e1;border-radius:8px;padding:8px;" role="region" aria-label="Scrollable scores table" tabindex="0">
  <table style="min-width:460px;width:100%;border-collapse:collapse;font-size:13px;">
    <thead><tr><th align="left">Student</th><th align="right">HTML</th><th align="right">CSS</th><th align="right">JS</th><th align="right">SQL</th></tr></thead>
    <tbody><tr><td>Amina</td><td align="right">98</td><td align="right">95</td><td align="right">92</td><td align="right">96</td></tr></tbody>
  </table>
</div>`,
        },
        {
          id: 'html-5-5',
          title: 'Colgroup Styling',
          explanation: 'The <colgroup> and <col> tags let you apply consistent background tinting or column widths across an entire column without repeating inline classes on every row cell.',
          proRules: [
            'Place <colgroup> immediately after <caption> and before <thead>.',
            'Keep <col> rules limited to background, border, visibility, and width.',
            'Remember total <col> spans must match the table column count.',
          ],
          code: `<table style="width:100%;border-collapse:collapse;font-size:14px;">
  <colgroup>
    <col style="background:#f8fafc;width:45%;" />
    <col style="background:#eff6ff;width:55%;" />
  </colgroup>
  <thead><tr><th align="left">Topic</th><th align="left">Outcome</th></tr></thead>
  <tbody>
    <tr><td>Forms</td><td>Collect validated input</td></tr>
    <tr><td>APIs</td><td>Connect live data</td></tr>
  </tbody>
</table>`,
        },
      ],
    },
    {
      id: 'html-ch6',
      number: 6,
      title: 'Forms & Input Controls',
      summary: 'Capture, validate, and group user inputs with native HTML5 controls.',
      lessons: [
        {
          id: 'html-6-1',
          title: 'Forms, Labels & Inputs',
          explanation: 'Every form control needs a visible <label> connected via matching for and id attributes. Clicking the label automatically focuses the input, expanding the tap target on mobile screens.',
          proRules: [
            'Always pair every input with a visible <label for="..."> — never rely on placeholders alone.',
            'Specify explicit type="submit" or type="button" on every <button>.',
            'Provide descriptive name attributes so submitted payloads serialize cleanly.',
          ],
          code: `<form onsubmit="event.preventDefault(); console.log('Signed up:', this.email.value);">
  <label for="user-email"><strong>Email address</strong></label><br />
  <input id="user-email" name="email" type="email" placeholder="you@example.com" required style="padding:8px;margin:6px 0;width:100%;max-width:280px;" /><br />
  <button type="submit" style="padding:8px 16px;background:#0071e3;color:#fff;border:0;border-radius:8px;">Create account</button>
</form>`,
        },
        {
          id: 'html-6-2',
          title: 'Modern Input Types',
          explanation: 'HTML5 offers specialized inputs—email, url, number, date, color, range, and search—that trigger helpful mobile keyboards and built-in browser pickers.',
          proRules: [
            'Pick the most specific input type so touch devices show the right keypad.',
            'Provide min, max, and step on numeric and range inputs.',
            'Use autocomplete tokens (email, given-name, current-password) to speed sign-ins.',
          ],
          code: `<form style="display:grid;gap:8px;max-width:260px;">
  <label for="vol">Volume (0–100)</label>
  <input id="vol" type="range" min="0" max="100" value="70" oninput="out.value=this.value" />
  <output name="out" for="vol">70</output>
  <label for="accent">Accent color</label>
  <input id="accent" type="color" value="#0071e3" />
</form>`,
        },
        {
          id: 'html-6-3',
          title: 'Fieldset & Legend Grouping',
          explanation: 'When presenting radio buttons, checkboxes, or multi-part addresses, wrap related fields inside <fieldset> and title the group with <legend> so screen readers announce the shared question.',
          proRules: [
            'Always place <legend> as the first child of <fieldset>.',
            'Give radio inputs sharing one choice the exact same name attribute.',
            'Use checkboxes when users can pick zero, one, or multiple options.',
          ],
          code: `<form>
  <fieldset style="border:1px solid #cbd5e1;border-radius:10px;padding:12px;">
    <legend><strong>Preferred Learning Track</strong></legend>
    <label><input type="radio" name="track" value="web" checked /> Web (HTML/CSS/JS)</label><br />
    <label><input type="radio" name="track" value="systems" /> Systems (C++/Java)</label><br />
    <label><input type="radio" name="track" value="data" /> Data (Python/SQL)</label>
  </fieldset>
</form>`,
        },
        {
          id: 'html-6-4',
          title: 'Select Menus & Datalist',
          explanation: '<select> enforces choosing from a fixed dropdown list (optionally organized with <optgroup>), while <datalist> adds autocomplete suggestions while still allowing free-form text.',
          proRules: [
            'Include a clear default prompt option when a selection is required.',
            'Group long dropdown lists with <optgroup label="..."> for readability.',
            'Connect an input to <datalist> via matching list and id attributes.',
          ],
          code: `<label for="lang-pick"><strong>Pick a language</strong></label><br />
<input id="lang-pick" list="langs" placeholder="Type to filter..." style="padding:8px;margin-top:6px;" />
<datalist id="langs">
  <option value="HTML5"></option>
  <option value="CSS3"></option>
  <option value="JavaScript"></option>
  <option value="Python"></option>
  <option value="SQL"></option>
</datalist>`,
        },
        {
          id: 'html-6-5',
          title: 'Native Constraint Validation',
          explanation: 'HTML5 validates required fields, lengths (minlength/maxlength), numeric bounds, and regex patterns before submission with zero JavaScript required. Always re-validate on the server too.',
          proRules: [
            'Never treat client-side HTML validation as security—always validate server-side.',
            'Describe pattern rules clearly in helper text next to the field.',
            'Use aria-invalid and visible error text when adding custom JS validation.',
          ],
          code: `<form onsubmit="event.preventDefault(); console.log('Username accepted:', this.user.value);" style="display:grid;gap:8px;max-width:280px;">
  <label for="u">Username (3–12 letters/digits)</label>
  <input id="u" name="user" required minlength="3" maxlength="12" pattern="[A-Za-z0-9]+" placeholder="demox99" style="padding:8px;" />
  <button type="submit" style="padding:8px;background:#0f172a;color:#fff;border:0;border-radius:8px;">Validate</button>
</form>`,
        },
      ],
    },
    {
      id: 'html-ch7',
      number: 7,
      title: 'Accessibility (A11y)',
      summary: 'Engineer inclusive interfaces that work seamlessly with keyboards and screen readers.',
      lessons: [
        {
          id: 'html-7-1',
          title: 'Keyboard Focus & Tab Order',
          explanation: 'Native interactive elements (<button>, <a>, <input>) automatically enter the keyboard Tab order and respond to Enter/Space. Avoid making clickable <div> elements.',
          proRules: [
            'Never strip focus outlines without supplying a high-contrast :focus-visible replacement.',
            'Avoid positive tabindex values (use 0 or -1 only when managing custom widgets).',
            'Ensure every mouse flow can be completed using Tab, Shift+Tab, Enter, and Escape.',
          ],
          code: `<div style="display:flex;gap:10px;">
  <button type="button" onclick="console.log('Primary triggered')" style="padding:10px 14px;border-radius:8px;border:0;background:#0071e3;color:white;">Accessible Button</button>
  <a href="#help" style="padding:10px 14px;border-radius:8px;border:1px solid #94a3b8;color:#0f172a;text-decoration:none;">Help Link</a>
</div>`,
        },
        {
          id: 'html-7-2',
          title: 'ARIA Roles & States',
          explanation: 'The first rule of ARIA is: do not use ARIA when native HTML solves it. When building custom disclosures or tabs, synchronize aria-expanded, aria-selected, and aria-controls accurately.',
          proRules: [
            'Prefer native <button>, <dialog>, and <details> before adding ARIA roles.',
            'Update aria-expanded ("true"/"false") dynamically whenever toggling menus.',
            'Give icon-only buttons a specific, action-oriented aria-label.',
          ],
          code: `<button type="button" aria-expanded="false" aria-controls="tip-panel" onclick="const p=document.getElementById('tip-panel'); const open=this.getAttribute('aria-expanded')==='true'; this.setAttribute('aria-expanded', String(!open)); p.hidden=open;" style="padding:8px 14px;border-radius:8px;border:1px solid #94a3b8;">
  Toggle Hint
</button>
<p id="tip-panel" hidden style="margin-top:8px;padding:10px;background:#f1f5f9;border-radius:8px;">Native state stays synced with screen readers.</p>`,
        },
        {
          id: 'html-7-3',
          title: 'Live Regions (aria-live)',
          explanation: 'When JavaScript updates a toast, cart counter, or error banner without reloading the page, aria-live="polite" lets screen readers announce the update without interrupting the user.',
          proRules: [
            'Use aria-live="polite" for routine status updates and role="alert" for urgent errors.',
            'Mount the live container empty on initial load before injecting dynamic messages.',
            'Keep status announcements concise and free of noisy timestamps.',
          ],
          code: `<button type="button" onclick="document.getElementById('status').textContent='Lesson saved to progress!'" style="padding:8px 14px;background:#059669;color:#fff;border:0;border-radius:8px;">Save Progress</button>
<div id="status" role="status" aria-live="polite" style="margin-top:10px;font-size:14px;color:#065f46;"></div>`,
        },
        {
          id: 'html-7-4',
          title: 'Skip Links for Speed',
          explanation: 'Keyboard-only users otherwise have to press Tab past header menus on every single page load. A skip link jumps straight to #main-content as the very first focusable item.',
          proRules: [
            'Place <a href="#main-content">Skip to main content</a> as the first child of <body>.',
            'Hide it off-screen visually until focused via :focus-visible.',
            'Give <main> id="main-content" so focus transfers cleanly.',
          ],
          code: `<a href="#main-content" style="display:inline-block;padding:6px 10px;background:#0f172a;color:#fff;border-radius:6px;text-decoration:none;font-size:13px;">Skip to main content</a>
<main id="main-content" style="margin-top:12px;">
  <h3>Main Workspace</h3>
  <p>Keyboard users land right here on the first link activation.</p>
</main>`,
        },
        {
          id: 'html-7-5',
          title: 'Color Contrast & Labels',
          explanation: 'Accessible pages maintain at least 4.5:1 contrast for body text and never communicate meaning (like error state) through color alone—always pair color with icons or clear text.',
          proRules: [
            'Target >= 4.5:1 contrast ratio for regular text and >= 3:1 for large headings.',
            'Never rely on red/green color alone to show pass/fail status.',
            'Use clear helper text alongside required asterisks (*) inside forms.',
          ],
          code: `<div style="display:grid;gap:8px;font-size:14px;">
  <p style="margin:0;padding:10px;background:#ecfdf5;color:#065f46;border-left:4px solid #059669;"><strong>Passed:</strong> Quiz answer verified.</p>
  <p style="margin:0;padding:10px;background:#fef2f2;color:#991b1b;border-left:4px solid #dc2626;"><strong>Error:</strong> Email format is invalid.</p>
</div>`,
        },
      ],
    },
    {
      id: 'html-ch8',
      number: 8,
      title: 'Interactive Native Elements',
      summary: 'Leverage zero-JS HTML5 disclosure panels, dialogs, progress bars, and templates.',
      lessons: [
        {
          id: 'html-8-1',
          title: 'Details & Summary Accordions',
          explanation: 'HTML5 <details> and <summary> create keyboard-accessible collapsible sections natively with zero JavaScript. Adding a shared name attribute creates mutually exclusive accordions.',
          proRules: [
            'Place <summary> as the very first child inside <details>.',
            'Use the boolean open attribute only when a panel should start expanded.',
            'Style smoothly without hiding the native focus ring on <summary>.',
          ],
          code: `<details open style="border:1px solid #cbd5e1;border-radius:10px;padding:10px 14px;margin-bottom:8px;">
  <summary style="font-weight:600;cursor:pointer;">What is semantic HTML?</summary>
  <p style="margin:8px 0 0;font-size:14px;">Tags that communicate meaning and structure, not just appearance.</p>
</details>
<details style="border:1px solid #cbd5e1;border-radius:10px;padding:10px 14px;">
  <summary style="font-weight:600;cursor:pointer;">Does this require JavaScript?</summary>
  <p style="margin:8px 0 0;font-size:14px;">No! Keyboard and toggle state work natively in every modern browser.</p>
</details>`,
        },
        {
          id: 'html-8-2',
          title: 'Native Dialog Modals',
          explanation: 'The <dialog> element provides built-in modal rendering in the browser top layer, Escape key dismissal, focus trapping, and a ::backdrop pseudo-element when opened with showModal().',
          proRules: [
            'Call dialog.showModal() for blocking dialogs so Escape and backdrop work automatically.',
            'Use <form method="dialog"> buttons to close dialogs cleanly without extra listeners.',
            'Always include an explicit Close button labeled clearly for touch users.',
          ],
          code: `<button type="button" onclick="document.getElementById('demo-dlg').showModal()" style="padding:8px 14px;background:#0071e3;color:white;border:0;border-radius:8px;">Open Native Dialog</button>
<dialog id="demo-dlg" style="border:1px solid #cbd5e1;border-radius:14px;padding:20px;max-width:300px;">
  <h3 style="margin-top:0;">Native Modal</h3>
  <p>Press Esc or click Close.</p>
  <form method="dialog"><button type="submit" style="padding:6px 12px;">Close</button></form>
</dialog>`,
        },
        {
          id: 'html-8-3',
          title: 'Progress & Meter Gauges',
          explanation: 'Use <progress> to show completion of an ongoing task (uploads, course progress) and <meter> to show a known scalar measurement within a range (disk usage, battery, quiz score).',
          proRules: [
            'Always include a descriptive <label> or inner fallback text inside <progress>.',
            'Use <meter min max low high optimum> for static ratings or capacity bars.',
            'Do not confuse a task completion bar (<progress>) with a gauge (<meter>).',
          ],
          code: `<div style="display:grid;gap:10px;max-width:260px;font-size:14px;">
  <div>
    <label for="course-p">Course Progress (65%)</label><br />
    <progress id="course-p" value="65" max="100" style="width:100%;">65%</progress>
  </div>
  <div>
    <label for="score-m">Quiz Score (88/100)</label><br />
    <meter id="score-m" min="0" max="100" low="40" high="80" optimum="95" value="88" style="width:100%;">88/100</meter>
  </div>
</div>`,
        },
        {
          id: 'html-8-4',
          title: 'HTML Template Element',
          explanation: 'The <template> element stores inert HTML markup that browsers parse once without rendering or executing nested scripts until JavaScript clones and appends it.',
          proRules: [
            'Clone template.content.cloneNode(true) safely instead of concatenating raw HTML strings.',
            'Keep dynamic user text injected via textContent to prevent XSS vulnerabilities.',
            'Great for repeating list rows, cards, and notifications cleanly.',
          ],
          code: `<button type="button" onclick="const t=document.getElementById('item-tpl').content.cloneNode(true); t.querySelector('span').textContent='Added lesson #' + (document.getElementById('list').children.length + 1); document.getElementById('list').appendChild(t);">Add Item</button>
<ul id="list" style="margin-top:8px;"></ul>
<template id="item-tpl"><li><span></span></li></template>`,
        },
        {
          id: 'html-8-5',
          title: 'Sandboxed Iframes',
          explanation: 'Iframes embed external pages or isolated live code previews. The sandbox attribute locks down scripts, forms, popups, and parent access unless you opt in explicitly.',
          proRules: [
            'Start with the strictest sandbox="" and allow only required tokens like allow-scripts.',
            'Always provide a clear title attribute on every <iframe> for screen readers.',
            'Never combine allow-scripts with allow-same-origin for untrusted user code.',
          ],
          code: `<iframe
  title="Isolated preview example"
  sandbox=""
  srcdoc="<p style='font-family:system-ui;padding:8px;margin:0;'>Safely isolated sandbox frame.</p>"
  style="width:100%;height:56px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;"
></iframe>`,
        },
      ],
    },
    {
      id: 'html-ch9',
      number: 9,
      title: 'SEO, Performance & Architecture',
      summary: 'Ship fast, crawlable, social-ready HTML5 pages for production.',
      lessons: [
        {
          id: 'html-9-1',
          title: 'OpenGraph & Social Cards',
          explanation: 'OpenGraph (<meta property="og:*">) and Twitter Card tags control the preview title, description, and thumbnail image shown whenever users share your link on social apps.',
          proRules: [
            'Define og:title, og:description, og:type, and an absolute https:// og:image URL.',
            'Keep og:title crisp (under 65 chars) and match the visible page heading.',
            'Test social metadata before launching public landing pages.',
          ],
          code: `<pre style="background:#0f172a;color:#93c5fd;padding:12px;border-radius:10px;font-size:12px;overflow:auto;"><code>&lt;meta property="og:title" content="Demox Turban Academy" /&gt;
&lt;meta property="og:description" content="Master 7 core languages live." /&gt;
&lt;meta property="og:type" content="website" /&gt;
&lt;meta name="twitter:card" content="summary_large_image" /&gt;</code></pre>`,
        },
        {
          id: 'html-9-2',
          title: 'Canonical URLs & Robots',
          explanation: 'Duplicate URLs (such as ?ref=social or trailing slashes) split search ranking signals. A canonical link tag declares the single preferred URL for search engines to index.',
          proRules: [
            'Place <link rel="canonical" href="https://..." /> in the <head> of public pages.',
            'Use absolute URLs in canonical tags rather than relative paths.',
            'Use meta robots="noindex" for private preview or internal staging pages.',
          ],
          code: `<section style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;">
  <h3 style="margin:0 0 6px;">Canonical Tag Pattern</h3>
  <code>&lt;link rel="canonical" href="https://example.com/courses/html5" /&gt;</code>
  <p style="font-size:13px;color:#475569;margin-bottom:0;">Consolidates ranking across query parameters.</p>
</section>`,
        },
        {
          id: 'html-9-3',
          title: 'Script Defer & Async',
          explanation: 'Classic <script> tags block HTML parsing while downloading and running. Adding defer downloads scripts in parallel and runs them in exact document order right before DOMContentLoaded.',
          proRules: [
            'Use <script defer> (or type="module", which defers automatically) for app code.',
            'Reserve async for independent scripts like analytics that never touch DOM order.',
            'Avoid render-blocking scripts inside <head>.',
          ],
          code: `<ul style="font-size:14px;line-height:1.7;">
  <li><code>&lt;script src="app.js" defer&gt;</code> — parallel download, ordered execution.</li>
  <li><code>&lt;script src="stats.js" async&gt;</code> — runs immediately once fetched.</li>
  <li><code>&lt;script type="module" src="main.js"&gt;</code> — strict mode + deferred by default.</li>
</ul>`,
        },
        {
          id: 'html-9-4',
          title: 'Preconnect & Preload Hints',
          explanation: 'Resource hints let browsers warm up TLS connections to font/API origins (preconnect) and prioritize critical hero assets (preload) before CSS finishes parsing.',
          proRules: [
            'Limit preconnect to the 2–3 most critical third-party origins.',
            'Always include the matching as="" attribute on <link rel="preload">.',
            'Avoid preloading everything—over-prioritizing starves real critical assets.',
          ],
          code: `<pre style="background:#0f172a;color:#a7f3d0;padding:12px;border-radius:10px;font-size:12px;overflow:auto;"><code>&lt;link rel="preconnect" href="https://fonts.googleapis.com" /&gt;
&lt;link rel="preload" href="/hero.webp" as="image" /&gt;</code></pre>`,
        },
        {
          id: 'html-9-5',
          title: 'Structured Data (JSON-LD)',
          explanation: 'JSON-LD inside <script type="application/ld+json"> describes structured entities (Courses, Articles, FAQs) directly for search engines without cluttering your visual HTML.',
          proRules: [
            'Keep JSON-LD content truthful and consistent with visible on-page text.',
            'Escape closing script tags if serializing dynamic data into JSON-LD.',
            'Validate schemas against Schema.org property types before launch.',
          ],
          code: `<pre style="background:#0f172a;color:#fde68a;padding:12px;border-radius:10px;font-size:12px;overflow:auto;"><code>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HTML5 Foundations to Pro",
  "provider": { "@type": "Organization", "name": "Demox Turban" }
}
&lt;/script&gt;</code></pre>`,
        },
      ],
    },
    {
      id: 'html-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Assemble semantic landmarks, forms, tables, and accessible disclosures into a portfolio page.',
      lessons: [
        {
          id: 'html-10-1',
          title: 'Capstone: Header & Hero',
          explanation: 'Start the capstone portfolio by combining a clean landmark <header>, labeled navigation links, a single <h1> hero message, and a clear primary CTA anchor.',
          proRules: [
            'Keep top-bar navigation concise with clear destination labels.',
            'Ensure the hero holds the single <h1> of the page.',
            'Use semantic links for navigation and buttons for in-page actions.',
          ],
          code: `<header style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid #cbd5e1;">
  <strong>Jordan Dev</strong>
  <nav aria-label="Portfolio"><a href="#work">Work</a> · <a href="#contact">Contact</a></nav>
</header>
<main style="padding-top:16px;">
  <h1 style="margin:0 0 6px;">Accessible Web Engineer</h1>
  <p style="margin:0 0 12px;color:#475569;">Building fast, semantic HTML5 interfaces.</p>
  <a href="#work" style="display:inline-block;padding:8px 14px;background:#0071e3;color:#fff;border-radius:8px;text-decoration:none;">View Projects</a>
</main>`,
        },
        {
          id: 'html-10-2',
          title: 'Capstone: Project Cards Grid',
          explanation: 'Model each portfolio project as an <article> inside a titled <section> so every card stays self-contained, readable, and easy to syndicate or reorder.',
          proRules: [
            'Nest each project inside <article> with a proper <h3> heading.',
            'Pair visual badges with concise outcomes and live links.',
            'Maintain consistent visual rhythm across sibling cards.',
          ],
          code: `<section id="work">
  <h2>Selected Work</h2>
  <div style="display:grid;gap:10px;">
    <article style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;">
      <h3 style="margin:0 0 4px;">Demox Docs Portal</h3>
      <p style="margin:0;font-size:13px;color:#475569;">Semantic documentation built with HTML5 &amp; zero CLS.</p>
    </article>
    <article style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;">
      <h3 style="margin:0 0 4px;">SQL Query Studio</h3>
      <p style="margin:0;font-size:13px;color:#475569;">Accessible data tables with responsive scroll wrappers.</p>
    </article>
  </div>
</section>`,
        },
        {
          id: 'html-10-3',
          title: 'Capstone: Skills Matrix Table',
          explanation: 'Add a compact, accessible skills matrix table using <caption>, <thead>, scope="col", and scope="row" to present proficiency cleanly.',
          proRules: [
            'Include scope attributes on both row and column headers.',
            'Use <caption> to summarize what the matrix tracks.',
            'Keep data cells concise so tables remain scannable on phones.',
          ],
          code: `<table style="width:100%;border-collapse:collapse;font-size:14px;">
  <caption style="text-align:left;font-weight:700;margin-bottom:6px;">Core Technical Stack</caption>
  <thead><tr><th scope="col" align="left">Area</th><th scope="col" align="left">Level</th></tr></thead>
  <tbody>
    <tr><th scope="row" align="left">Semantic HTML5</th><td>Proficient</td></tr>
    <tr><th scope="row" align="left">Accessibility (WCAG)</th><td>Strong</td></tr>
    <tr><th scope="row" align="left">Performance Hints</th><td>Practiced</td></tr>
  </tbody>
</table>`,
        },
        {
          id: 'html-10-4',
          title: 'Capstone: FAQ Accordion',
          explanation: 'Provide answers to common client or recruiter questions using native <details> and <summary> elements so no extra JavaScript is needed.',
          proRules: [
            'Keep <summary> phrasing short and question-focused.',
            'Open only the top FAQ item by default to reduce clutter.',
            'Ensure crisp focus outlines for keyboard users.',
          ],
          code: `<section aria-labelledby="faq-h">
  <h2 id="faq-h">FAQ</h2>
  <details open style="margin-bottom:6px;">
    <summary style="font-weight:600;cursor:pointer;">Are you available for freelance builds?</summary>
    <p style="margin:6px 0;font-size:14px;">Yes, currently booking Q1 frontend projects.</p>
  </details>
  <details>
    <summary style="font-weight:600;cursor:pointer;">Do you include accessibility audits?</summary>
    <p style="margin:6px 0;font-size:14px;">Every build ships with keyboard, contrast, and ARIA checks.</p>
  </details>
</section>`,
        },
        {
          id: 'html-10-5',
          title: 'Capstone: Validated Contact Form',
          explanation: 'Finish your HTML5 capstone with an accessible, natively validated contact form that announces confirmation cleanly inside an aria-live region.',
          proRules: [
            'Pair every field with a visible <label> and matching id.',
            'Use native email and required attributes for instant client feedback.',
            'Show confirmation inside a role="status" live region.',
          ],
          code: `<form id="contact" onsubmit="event.preventDefault(); document.getElementById('sent-msg').textContent='Message received! Thank you, ' + this.name.value + '.';" style="display:grid;gap:8px;max-width:300px;">
  <h2 style="margin:0;">Contact</h2>
  <label for="c-name">Name</label>
  <input id="c-name" name="name" required placeholder="Your name" style="padding:8px;" />
  <label for="c-email">Email</label>
  <input id="c-email" name="email" type="email" required placeholder="you@example.com" style="padding:8px;" />
  <button type="submit" style="padding:9px;background:#0071e3;color:#fff;border:0;border-radius:8px;font-weight:600;">Send Message</button>
  <p id="sent-msg" role="status" aria-live="polite" style="margin:0;font-size:13px;color:#059669;"></p>
</form>`,
        },
      ],
    },
  ],
};

import type { TechLogoId } from '@/components/TechLogos';
import type {
  ChapterSubTopic,
  ExternalDrill,
  BeginnerProblem,
  TopicNote,
  VideoCheckpoint,
} from '@/data/beginnerCurriculum';

export type CourseLanguageId =
  | 'java'
  | 'python'
  | 'html'
  | 'css'
  | 'javascript'
  | 'sql'
  | 'mysql'
  | 'excel'
  | 'react'
  | 'cpp'
  | 'c';

export interface CourseModule {
  id: string;
  language: CourseLanguageId;
  indexLabel: string;
  title: string;
  isCapstone?: boolean;
  estimatedMinutes: number;
  whyItMatters: string;
  subTopics: ChapterSubTopic[];
  videoCheckpoints: VideoCheckpoint[];
  notes: TopicNote[];
  starterCode: string;
  problems: BeginnerProblem[];
  externalDrills: ExternalDrill[];
}

export interface CourseTrackMeta {
  id: CourseLanguageId;
  logo: TechLogoId;
  name: string;
  shortLabel: string;
  subtitle: string;
  accentHex: string;
  glowRgb: string;
  bannerTop: string;
  bannerMid: string;
  bannerLow: string;
  fileExt: string;
  durationLabel: string;
  idealFor: string;
  history: string;
  summary: string;
  runnableMode: 'java' | 'python' | 'javascript' | 'html-css' | 'notes-only';
}

export const EXTENDED_TRACK_METAS: CourseTrackMeta[] = [
  {
    id: 'html',
    logo: 'html',
    name: 'HTML',
    shortLabel: 'HTML',
    subtitle: 'Semantic Markup, Forms & Accessibility',
    accentHex: '#EF652A',
    glowRgb: '239, 101, 42',
    bannerTop: '#9A2E11',
    bannerMid: '#451508',
    bannerLow: 'rgba(26, 11, 7, 0.92)',
    fileExt: '.html',
    durationLabel: '2 Weeks · 4 Chapters',
    idealFor: 'Structuring accessible pages, forms, media, and web apps from scratch',
    history:
      'Invented by Tim Berners-Lee at CERN in 1991 with just 18 initial tags so physicists could link research papers, HTML became the universal structural foundation of every webpage on the internet.',
    summary:
      'Master clean semantic HTML5 document architecture—headings, landmarks, forms, tables, and accessible media—so every interface starts on rock-solid structure.',
    runnableMode: 'html-css',
  },
  {
    id: 'css',
    logo: 'css',
    name: 'CSS',
    shortLabel: 'CSS',
    subtitle: 'Box Model, Flexbox, Grid & Responsive Design',
    accentHex: '#33A9DC',
    glowRgb: '51, 169, 220',
    bannerTop: '#0B538A',
    bannerMid: '#072A47',
    bannerLow: 'rgba(8, 20, 34, 0.92)',
    fileExt: '.css',
    durationLabel: '3 Weeks · 4 Chapters',
    idealFor: 'Crafting responsive layouts, spacing systems, and crisp modern UI styling',
    history:
      'Proposed by Håkon Wium Lie in 1994 while working beside Tim Berners-Lee at CERN, CSS separated visual presentation from HTML—turning plain academic documents into responsive modern interfaces.',
    summary:
      'Go beyond trial-and-error styling by mastering specificity, the CSS box model, Flexbox alignment, CSS Grid layouts, and fluid responsive breakpoints.',
    runnableMode: 'html-css',
  },
  {
    id: 'javascript',
    logo: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JS',
    subtitle: 'DOM Logic, Arrays, Async & Interactive UI',
    accentHex: '#F7DF1E',
    glowRgb: '234, 179, 8',
    bannerTop: '#7D540B',
    bannerMid: '#3B2807',
    bannerLow: 'rgba(24, 18, 8, 0.92)',
    fileExt: '.js',
    durationLabel: '3–4 Weeks · 4 Chapters',
    idealFor: 'Bringing web pages to life, APIs, Node.js backends & React prep',
    history:
      'Created by Brendan Eich at Netscape in just ten days during May 1995 to give static pages interactive life, JavaScript evolved from quick browser scripts into the universal language of full-stack apps.',
    summary:
      'Build real browser interactivity from let/const variables and array transforms to DOM event listeners, fetch requests, and clean modular functions.',
    runnableMode: 'javascript',
  },
  {
    id: 'sql',
    logo: 'sql',
    name: 'SQL',
    shortLabel: 'SQL',
    subtitle: 'SELECT Queries, Aggregates, JOINs & Analytics',
    accentHex: '#38BDF8',
    glowRgb: '45, 212, 191',
    bannerTop: '#0F5E59',
    bannerMid: '#092B2A',
    bannerLow: 'rgba(10, 22, 22, 0.92)',
    fileExt: '.sql',
    durationLabel: '2–3 Weeks · 4 Chapters',
    idealFor: 'Analytics, backend querying, reporting & SQL interviews',
    history:
      'Born from Edgar F. Codd’s 1970 relational model at IBM and designed by Donald Chamberlin and Raymond Boyce, SQL became the declarative standard language for querying and shaping structured data.',
    summary:
      'Master core ANSI SQL querying—filtering rows cleanly with WHERE, summarizing groups with GROUP BY and HAVING, joining normalized tables, and writing readable CTE analytics.',
    runnableMode: 'notes-only',
  },
  {
    id: 'mysql',
    logo: 'mysql',
    name: 'MySQL',
    shortLabel: 'MySQL',
    subtitle: 'Relational Tables, Constraints, Indexes & InnoDB',
    accentHex: '#009BB5',
    glowRgb: '0, 155, 181',
    bannerTop: '#0B4E5C',
    bannerMid: '#07272F',
    bannerLow: 'rgba(9, 20, 24, 0.92)',
    fileExt: '.sql',
    durationLabel: '2–3 Weeks · 4 Chapters',
    idealFor: 'Database administration, backend schemas, indexing & transactions',
    history:
      'Created in 1995 by Michael Widenius and David Axmark in Sweden, open-source MySQL became the transactional database engine behind modern web stacks, e-commerce platforms, and cloud backends.',
    summary:
      'Design normalized MySQL schemas with strict data types, primary/foreign key constraints, fast B-Tree indexes analyzed with EXPLAIN, and safe InnoDB ACID transactions.',
    runnableMode: 'notes-only',
  },
  {
    id: 'excel',
    logo: 'excel',
    name: 'Excel',
    shortLabel: 'Excel',
    subtitle: 'Formulas, XLOOKUP, Pivot Tables & KPI Dashboards',
    accentHex: '#21A366',
    glowRgb: '33, 163, 102',
    bannerTop: '#0F5132',
    bannerMid: '#092B1B',
    bannerLow: 'rgba(8, 22, 14, 0.92)',
    fileExt: '.xlsx',
    durationLabel: '2–3 Weeks · 4 Chapters',
    idealFor: 'Data analysis, financial modeling, reporting & operations KPIs',
    history:
      'First launched by Microsoft in 1985 for Mac and expanded across Windows in 1987, Excel turned tabular modeling, live formulas, and Pivot Tables into the everyday operating system of business analytics.',
    summary:
      'Turn raw spreadsheets into decision-ready insights using locked cell references, SUMIFS/COUNTIFS aggregations, modern XLOOKUP joins, dynamic Pivot Tables, and structured KPI dashboards.',
    runnableMode: 'notes-only',
  },
  {
    id: 'react',
    logo: 'react',
    name: 'React',
    shortLabel: 'React',
    subtitle: 'Components, Props, State & Custom Hooks',
    accentHex: '#61DAFB',
    glowRgb: '97, 218, 251',
    bannerTop: '#0E5B75',
    bannerMid: '#092C3A',
    bannerLow: 'rgba(10, 22, 27, 0.92)',
    fileExt: '.tsx',
    durationLabel: '3–4 Weeks · 4 Chapters',
    idealFor: 'Modern frontend interfaces, dashboards, and full-stack web apps',
    history:
      'Built by engineer Jordan Walke at Meta in 2011 and open-sourced in 2013, React introduced declarative components and predictable state—transforming how teams build complex interactive UIs.',
    summary:
      'Think in declarative UI components: pass typed props cleanly, manage reactive state with useState, synchronize effects, and structure scalable component trees.',
    runnableMode: 'notes-only',
  },
  {
    id: 'cpp',
    logo: 'cpp',
    name: 'C++',
    shortLabel: 'C++',
    subtitle: 'Fast I/O, References, Vectors & STL Algorithms',
    accentHex: '#659AD2',
    glowRgb: '56, 189, 248',
    bannerTop: '#0B4B78',
    bannerMid: '#08243B',
    bannerLow: 'rgba(10, 18, 28, 0.92)',
    fileExt: '.cpp',
    durationLabel: '4 Weeks · 4 Chapters',
    idealFor: 'Competitive programming, high-performance systems & DSA mastery',
    history:
      'Created by Bjarne Stroustrup at Bell Labs in 1979 as “C with Classes” and renamed C++ in 1983, it combined low-level hardware speed with object-oriented power for game engines, browsers, and contests.',
    summary:
      'Master compiled C++ fundamentals from references and vectors to sorting, hash maps, and fast Standard Template Library patterns for coding contests.',
    runnableMode: 'notes-only',
  },
  {
    id: 'c',
    logo: 'c',
    name: 'C',
    shortLabel: 'C',
    subtitle: 'Memory Addresses, Pointers, Arrays & Strings',
    accentHex: '#7986CB',
    glowRgb: '129, 140, 248',
    bannerTop: '#2E2B85',
    bannerMid: '#181745',
    bannerLow: 'rgba(14, 14, 30, 0.92)',
    fileExt: '.c',
    durationLabel: '3–4 Weeks · 4 Chapters',
    idealFor: 'CS foundations, operating systems, embedded firmware & memory clarity',
    history:
      'Developed by Dennis Ritchie at Bell Labs in 1972 to build the UNIX operating system, C gave programmers direct control over memory and hardware—becoming the ancestor of C++, Java, Python, and JS.',
    summary:
      'Understand what every higher-level language sits on top of: stack memory, printf formatting, arrays, null-terminated strings, and safe pointer arithmetic.',
    runnableMode: 'notes-only',
  },
];

// ============================================================================
// HTML TRACK (4 CHAPTERS · 12 LESSONS · 4 CURATED VIDEOS)
// ============================================================================

const HTML_MODULES: CourseModule[] = [
  {
    id: 'html-structure',
    language: 'html',
    indexLabel: '01',
    title: 'Document Skeleton & Core Elements',
    estimatedMinutes: 30,
    whyItMatters:
      'Every webpage starts with a valid HTML5 document tree. Clean nesting tells browsers and screen readers exactly what belongs where.',
    subTopics: [
      {
        id: 'html-doc-boilerplate',
        indexLabel: '01.1',
        title: 'HTML5 Boilerplate & Head Tags',
        coversSummary: '<!DOCTYPE html>, <head>, <meta>, <title>',
        items: [
          { label: '<!DOCTYPE html>', detail: 'Activates modern standards mode' },
          { label: '<meta charset="UTF-8">', detail: 'Supports symbols and international text' },
          { label: '<title>', detail: 'Sets browser tab and search result title' },
        ],
        explanation:
          'HTML separates page configuration (<head>) from visible page content (<body>). Always declare viewport and charset inside <head>.',
        codeExample: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <title>CodeNapkin Lesson 1</title>\n  </head>\n  <body>\n    <h1>Hello, Web!</h1>\n  </body>\n</html>`,
        watchOut: 'Never place visible paragraphs or buttons inside <head>; keep all rendered UI inside <body>.',
      },
      {
        id: 'html-headings-text',
        indexLabel: '01.2',
        title: 'Headings & Text Hierarchy',
        coversSummary: '<h1>–<h6>, <p>, <strong>, <em>',
        items: [
          { label: '<h1> once', detail: 'Primary title of the current page' },
          { label: '<h2>–<h3>', detail: 'Section and subsection hierarchy' },
          { label: '<p>', detail: 'Semantic paragraph blocks with natural spacing' },
        ],
        explanation:
          'Choose heading levels by document outline rather than font size. One clear <h1> followed by <h2> sections creates accessible navigation.',
        codeExample: `<article>\n  <h1>HTML Foundations</h1>\n  <h2>Why Structure Matters</h2>\n  <p>Clean hierarchy helps readers and screen readers scan fast.</p>\n</article>`,
        watchOut: 'Avoid skipping heading levels like jumping directly from <h1> to <h4> just for smaller text.',
      },
      {
        id: 'html-links-lists',
        indexLabel: '01.3',
        title: 'Hyperlinks & Ordered Lists',
        coversSummary: '<a href>, target, <ul>, <ol>, <li>',
        items: [
          { label: '<a href="...">', detail: 'Links to internal routes or external pages' },
          { label: '<ul> vs <ol>', detail: 'Unordered bullets vs numbered steps' },
          { label: 'rel="noreferrer"', detail: 'Safe external links with target="_blank"' },
        ],
        explanation:
          'Use <ol> when sequence matters (like chapters or instructions) and <ul> when item order is flexible.',
        codeExample: `<nav>\n  <ul>\n    <li><a href="#chapters">Chapters</a></li>\n    <li><a href="https://developer.mozilla.org" target="_blank" rel="noreferrer">MDN Docs</a></li>\n  </ul>\n</nav>`,
        watchOut: 'Use descriptive link labels like "Read HTML Guide" rather than vague "Click here" text.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-html-1',
        title: 'HTML Basics, Tags & Document Tree',
        creator: 'Bro Code',
        youtubeId: 'HD13eq_Pmp8',
        startSec: 0,
        endSec: 420,
        timeRangeLabel: '00:00–07:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Every HTML element pairs an opening tag and closing tag around content, wrapped inside a clean <html> -> <head> + <body> tree.',
        microTask: {
          id: 'mt-html-1',
          prompt: 'Update the heading and paragraph inside <body> to build a valid intro block.',
          starterCode: `<section>\n  <h1>Welcome to HTML</h1>\n  <p>Semantic structure starts here.</p>\n</section>`,
          expectedOutput: 'Welcome to HTML',
          nudge: 'Keep opening <h1> and closing </h1> tags matched cleanly.',
        },
      },
    ],
    notes: [
      {
        heading: 'Anatomy of an HTML Element',
        explanation:
          'Elements combine an opening tag (<a href="/notes">), inner content, and a closing tag (</a>). Void elements like <img> and <meta> self-close without a closing tag.',
        codeExample: `<a href="/courses" title="Browse all courses">Explore Courses</a>`,
        watchOut: 'Closing tags always include a forward slash (</p>), never a backslash.',
      },
    ],
    starterCode: `<!DOCTYPE html>\n<html lang="en">\n  <body style="font-family: sans-serif; padding: 20px; background: #121212; color: #f8fafc;">\n    <h1>HTML Foundations</h1>\n    <p>Build clear, accessible structure before adding CSS.</p>\n  </body>\n</html>`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'html-semantics',
    language: 'html',
    indexLabel: '02',
    title: 'Semantic Landmarks & Media',
    estimatedMinutes: 35,
    whyItMatters:
      'Replacing generic <div> soup with <header>, <main>, <section>, and <figure> boosts accessibility, keyboard navigation, and SEO instantly.',
    subTopics: [
      {
        id: 'html-landmarks',
        indexLabel: '02.1',
        title: 'Page Landmarks',
        coversSummary: '<header>, <nav>, <main>, <footer>',
        items: [
          { label: '<header>', detail: 'Top intro band or site navigation wrapper' },
          { label: '<main>', detail: 'Primary unique content of the page' },
          { label: '<footer>', detail: 'Closing links, copyright, and attribution' },
        ],
        explanation:
          'Screen readers jump straight to <main> and <nav> landmarks so keyboard users never tab through repetitive header links.',
        codeExample: `<header><nav><a href="/">Home</a></nav></header>\n<main>\n  <section><h2>Course Chapters</h2></section>\n</main>\n<footer>Built with semantic HTML5</footer>`,
        watchOut: 'Include only one visible <main> element per page.',
      },
      {
        id: 'html-media',
        indexLabel: '02.2',
        title: 'Images, Alt Text & Video',
        coversSummary: '<img alt>, <figure>, <video>',
        items: [
          { label: 'alt="..."', detail: 'Describes image meaning if it fails to load' },
          { label: '<figure>', detail: 'Groups media with <figcaption>' },
        ],
        explanation:
          'Always provide descriptive alt text on informative images and empty alt="" only for purely decorative icons.',
        codeExample: `<figure>\n  <img src="/assets/logos/java.jpg" alt="Java programming emblem" width="96" />\n  <figcaption>Java Foundation Track</figcaption>\n</figure>`,
        watchOut: 'Always reserve width/height or aspect ratio so pages do not jump while media loads.',
      },
      {
        id: 'html-tables',
        indexLabel: '02.3',
        title: 'Structured Data Tables',
        coversSummary: '<table>, <thead>, <tbody>, <th scope>',
        items: [
          { label: '<thead>', detail: 'Column headers separated from rows' },
          { label: '<th scope="col">', detail: 'Associates header cells with columns' },
        ],
        explanation:
          'Use tables strictly for tabular schedules, comparisons, or scoreboards—never for page layout.',
        codeExample: `<table>\n  <thead><tr><th scope="col">Chapter</th><th scope="col">Pace</th></tr></thead>\n  <tbody><tr><td>01. Markup</td><td>30m</td></tr></tbody>\n</table>`,
        watchOut: 'Avoid layout tables; CSS Grid and Flexbox handle multi-column layouts.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-html-2',
        title: 'Semantic HTML5 Layout & Media Elements',
        creator: 'Bro Code',
        youtubeId: 'HD13eq_Pmp8',
        startSec: 450,
        endSec: 900,
        timeRangeLabel: '07:30–15:00',
        durationLabel: '7.5 min clip',
        keyTakeaway:
          'Landmark tags like <header>, <nav>, <main>, <article>, and <footer> give meaning to layout blocks without changing default flow.',
        microTask: {
          id: 'mt-html-2',
          prompt: 'Wrap the course title inside <main> and add a <figure> caption.',
          starterCode: `<main>\n  <article>\n    <h2>Semantic Landmarks</h2>\n    <p>Clear landmarks replace nested divs.</p>\n  </article>\n</main>`,
          expectedOutput: 'Semantic Landmarks',
          nudge: 'Place primary article sections inside <main>.',
        },
      },
    ],
    notes: [
      {
        heading: 'When to Use <section> vs <article>',
        explanation:
          'Use <article> for self-contained units (a lesson card or post) and <section> to group related chapters or thematic bands.',
        codeExample: `<section aria-label="Module 1">\n  <article><h3>Lesson 01.1</h3></article>\n</section>`,
        watchOut: 'Every <section> should typically begin with a heading (<h2>–<h6>).',
      },
    ],
    starterCode: `<main style="font-family: sans-serif; color: #f8fafc; background: #121212; padding: 20px;">\n  <header><h1>Course Outline</h1></header>\n  <section>\n    <h2>Chapter 02: Semantics</h2>\n    <p>Readable structure for browsers and assistive tools.</p>\n  </section>\n</main>`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'html-forms',
    language: 'html',
    indexLabel: '03',
    title: 'Interactive Forms & Native Validation',
    estimatedMinutes: 35,
    whyItMatters:
      'Login screens, search bars, and course planners rely on properly labeled HTML inputs and built-in constraint validation.',
    subTopics: [
      {
        id: 'html-labels',
        indexLabel: '03.1',
        title: 'Labels & Input Types',
        coversSummary: '<label for>, email, password, search',
        items: [
          { label: '<label for="id">', detail: 'Connects label click and screen reader name' },
          { label: 'type="email"', detail: 'Triggers mobile email keyboard and checks format' },
        ],
        explanation:
          'Binding <label for="email"> to <input id="email"> enlarges the tap target and ensures accessibility.',
        codeExample: `<form>\n  <label for="email">Learner Email</label>\n  <input id="email" type="email" required placeholder="alex@example.com" />\n  <button type="submit">Save</button>\n</form>`,
        watchOut: 'Never replace <label> solely with placeholder text—placeholders vanish while typing.',
      },
      {
        id: 'html-controls',
        indexLabel: '03.2',
        title: 'Selects, Checkboxes & Buttons',
        coversSummary: '<select>, <textarea>, type="button" vs "submit"',
        items: [
          { label: 'type="button"', detail: 'Prevents accidental page reloads inside forms' },
          { label: 'fieldset', detail: 'Groups related radio or checkbox options' },
        ],
        explanation:
          'Explicitly set type="button" on non-submit buttons inside forms so clicking a helper toggle never submits early.',
        codeExample: `<label for="track">Track</label>\n<select id="track">\n  <option value="html">HTML</option>\n  <option value="css">CSS</option>\n</select>`,
        watchOut: 'Buttons without a type attribute default to type="submit" inside a <form>.',
      },
      {
        id: 'html-validation',
        indexLabel: '03.3',
        title: 'Constraint Attributes',
        coversSummary: 'required, minlength, pattern, aria-describedby',
        items: [
          { label: 'required', detail: 'Blocks empty submissions natively' },
          { label: 'minlength', detail: 'Enforces minimum character count' },
        ],
        explanation:
          'Built-in attributes catch blank or malformed inputs before JavaScript even runs.',
        codeExample: `<input type="text" minlength="3" maxlength="40" required aria-label="Chapter note" />`,
        watchOut: 'Always revalidate submitted form values on the backend as well.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-html-3',
        title: 'HTML Forms, Inputs & Native Validation',
        creator: 'Bro Code',
        youtubeId: 'HD13eq_Pmp8',
        startSec: 1740,
        endSec: 2160,
        timeRangeLabel: '29:00–36:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Pairing <label for="..."> with <input id="..."> and semantic input types unlocks native validation and mobile keyboards for free.',
        microTask: {
          id: 'mt-html-3',
          prompt: 'Build a clean accessible signup form with email label and submit button.',
          starterCode: `<form>\n  <label for="user-email">Email</label>\n  <input id="user-email" type="email" required />\n  <button type="submit">Join Track</button>\n</form>`,
          expectedOutput: 'Join Track',
          nudge: 'Match the label for attribute to the input id.',
        },
      },
    ],
    notes: [
      {
        heading: 'Always Specify Button Type',
        explanation:
          'Inside forms, <button> defaults to submit. Write type="button" for reset/toggle controls and type="submit" for the primary form action.',
        codeExample: `<button type="button">Cancel</button>\n<button type="submit">Continue</button>`,
        watchOut: 'Missing type="button" causes unexpected form refreshes.',
      },
    ],
    starterCode: `<form style="font-family: sans-serif; color: #F1F5F2; background: #1C211E; padding: 20px; display: grid; gap: 10px; max-width: 320px;">\n  <label for="goal">Daily Study Goal (mins)</label>\n  <input id="goal" type="number" value="30" min="10" style="padding: 8px; border-radius: 6px;" />\n  <button type="submit" style="padding: 8px 14px; border-radius: 8px; background: #008F55; color: #ffffff; border: 0; font-weight: 700;">Save Goal</button>\n</form>`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'html-capstone',
    language: 'html',
    indexLabel: '04',
    title: 'Capstone: Semantic Course Syllabus Page',
    isCapstone: true,
    estimatedMinutes: 40,
    whyItMatters:
      'Combine document metadata, landmark sections, ordered lessons, and an enrollment form into one clean HTML5 blueprint.',
    subTopics: [
      {
        id: 'html-cap-hero',
        indexLabel: '04.1',
        title: 'Header & Track Intro',
        coversSummary: '<header>, <h1>, summary',
        items: [
          { label: 'Single <h1>', detail: 'Clear course heading at the top of the page' },
          { label: 'Nav links', detail: 'Anchor links jumping to chapters below' },
        ],
        explanation: 'Anchor links (#chapters, #enroll) give instant in-page navigation.',
        codeExample: `<header>\n  <h1>Web Markup Course</h1>\n  <nav><a href="#chapters">Chapters</a> · <a href="#enroll">Enroll</a></nav>\n</header>`,
        watchOut: 'Match href="#id" to exact element ids in the document.',
      },
      {
        id: 'html-cap-list',
        indexLabel: '04.2',
        title: 'Chapter Outline Grid',
        coversSummary: '<ol>, <article>, time',
        items: [
          { label: '<ol>', detail: 'Preserves chapter 01 through 04 order' },
          { label: '<time>', detail: 'Machine-readable duration metadata' },
        ],
        explanation: 'Represent ordered modules with <ol> and individual modules with <article>.',
        codeExample: `<ol id="chapters">\n  <li><article><h3>01. Core Markup</h3><p>3 lessons · 1 video</p></article></li>\n</ol>`,
        watchOut: 'Place <li> directly inside <ol> or <ul>.',
      },
      {
        id: 'html-cap-audit',
        indexLabel: '04.3',
        title: 'Accessibility & SEO Check',
        coversSummary: 'lang="en", alt, meta description',
        items: [
          { label: 'lang="en"', detail: 'Helps screen readers pronounce words accurately' },
          { label: 'meta description', detail: 'Summarizes page in search cards' },
        ],
        explanation: 'A quick semantic audit guarantees clean markup before styling begins.',
        codeExample: `<meta name="description" content="Learn semantic HTML5 step by step." />`,
        watchOut: 'Never nest interactive buttons inside links or headings inside buttons.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-html-4',
        title: 'Building a Complete Semantic HTML Page',
        creator: 'freeCodeCamp',
        youtubeId: 'kUMe1FH4CHE',
        startSec: 7200,
        endSec: 7620,
        timeRangeLabel: '2:00:00–2:07:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Putting header, nav, main sections, and footer together creates a complete, accessible document ready for CSS layout.',
        microTask: {
          id: 'mt-html-4',
          prompt: 'Assemble a full semantic course card inside <main>.',
          starterCode: `<main>\n  <h1>HTML Capstone</h1>\n  <section id="chapters">\n    <ol><li>Document Skeleton</li><li>Semantics</li></ol>\n  </section>\n</main>`,
          expectedOutput: 'HTML Capstone',
          nudge: 'Keep heading hierarchy ordered (h1 -> h2).',
        },
      },
    ],
    notes: [
      {
        heading: 'Pre-CSS Semantic Checklist',
        explanation:
          'Read your page without CSS enabled: if headings, lists, and forms still read logically top-to-bottom, your HTML structure is solid.',
        codeExample: `<!-- Good structure reads cleanly even before CSS -->`,
        watchOut: 'Never pick tags just for default browser font sizes; use CSS for styling.',
      },
    ],
    starterCode: `<main style="font-family: sans-serif; color: #f8fafc; background: #121212; padding: 24px; border-radius: 12px;">\n  <h1>Web Foundations Syllabus</h1>\n  <ol>\n    <li>Document Tree &amp; Text</li>\n    <li>Semantic Landmarks</li>\n    <li>Interactive Forms</li>\n  </ol>\n</main>`,
    problems: [],
    externalDrills: [],
  },
];

// ============================================================================
// CSS TRACK (4 CHAPTERS · 12 LESSONS · 4 CURATED VIDEOS)
// ============================================================================

const CSS_MODULES: CourseModule[] = [
  {
    id: 'css-box-model',
    language: 'css',
    indexLabel: '01',
    title: 'Selectors, Cascade & The Box Model',
    estimatedMinutes: 35,
    whyItMatters:
      'Every element on screen is a rectangular box. Mastering padding, border, margin, and box-sizing prevents layout surprises immediately.',
    subTopics: [
      {
        id: 'css-cascade',
        indexLabel: '01.1',
        title: 'Selectors & Specificity',
        coversSummary: 'element, .class, #id, cascade order',
        items: [
          { label: '.class', detail: 'Reusable style hook with predictable weight' },
          { label: 'specificity', detail: 'Class beats element; inline/ID overrides class' },
        ],
        explanation:
          'Prefer clean classes (.course-card) over IDs or !important so styles remain modular and easy to override.',
        codeExample: `.course-card {\n  background: #121826;\n  color: #f8fafc;\n  border-radius: 12px;\n}`,
        watchOut: 'Overusing !important breaks the natural cascade and makes debugging painful.',
      },
      {
        id: 'css-box',
        indexLabel: '01.2',
        title: 'Padding, Border & Margin',
        coversSummary: 'box-sizing: border-box, inner vs outer space',
        items: [
          { label: 'border-box', detail: 'Keeps padding inside declared width' },
          { label: 'padding', detail: 'Breathing room inside the container' },
          { label: 'margin', detail: 'Spacing outside between sibling blocks' },
        ],
        explanation:
          'Always reset box-sizing: border-box so adding padding never pushes a card wider than 100%.',
        codeExample: `* {\n  box-sizing: border-box;\n}\n.panel {\n  padding: 20px;\n  margin-bottom: 16px;\n}`,
        watchOut: 'Vertical margins between stacked blocks can collapse into the larger value.',
      },
      {
        id: 'css-units',
        indexLabel: '01.3',
        title: 'Modern Units & Colors',
        coversSummary: 'rem, %, clamp(), rgba()',
        items: [
          { label: 'rem', detail: 'Scales cleanly with user root font preferences' },
          { label: 'clamp()', detail: 'Fluid typography between min and max bounds' },
        ],
        explanation:
          'Use rem for typography and spacing scale, % or fr for container tracks, and rgba() for translucent glass surfaces.',
        codeExample: `h1 {\n  font-size: clamp(1.75rem, 3vw, 3rem);\n  color: rgba(255, 255, 255, 0.94);\n}`,
        watchOut: 'Avoid hardcoding px font sizes on body copy—it ignores user zoom defaults.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-css-1',
        title: 'CSS Box Model, Padding & Margin Deep Dive',
        creator: 'SuperSimpleDev',
        youtubeId: 'G3e-cpL7ofc',
        startSec: 2700,
        endSec: 3120,
        timeRangeLabel: '45:00–52:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Padding expands space inside a box border, margin separates boxes outside, and box-sizing: border-box keeps widths predictable.',
        microTask: {
          id: 'mt-css-1',
          prompt: 'Style a frosted card with 20px padding and rounded corners.',
          starterCode: `<div style="padding: 20px; border-radius: 16px; background: rgba(15, 36, 58, 0.85); color: white; border: 1px solid rgba(255,255,255,0.12); font-family: sans-serif;">\n  <strong>CSS Box Model</strong>\n  <p style="margin: 6px 0 0; opacity: 0.8;">Clean padding inside border-box.</p>\n</div>`,
          expectedOutput: 'CSS Box Model',
          nudge: 'Adjust padding and border-radius values directly.',
        },
      },
    ],
    notes: [
      {
        heading: 'Container Outer Padding Rule',
        explanation:
          'Keep outer container padding equal to or larger than inner child gaps, and match inner radius = outer radius - padding.',
        codeExample: `.outer { padding: 16px; border-radius: 20px; }\n.inner { border-radius: 12px; }`,
        watchOut: 'Zero-padding outer wrappers around bordered cards look cramped.',
      },
    ],
    starterCode: `<style>\n  .card { box-sizing: border-box; padding: 20px; border-radius: 16px; background: #0d2744; color: #fff; font-family: sans-serif; }\n</style>\n<div class="card">\n  <h2 style="margin: 0 0 8px;">CSS Foundations</h2>\n  <p style="margin: 0; opacity: 0.8;">Mastering padding, margin, and cascade rules.</p>\n</div>`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'css-flexbox',
    language: 'css',
    indexLabel: '02',
    title: 'Flexbox Alignment & Navigation Bars',
    estimatedMinutes: 40,
    whyItMatters:
      'Headers, lesson rows, and toolbar actions rely on Flexbox to align items cleanly on one row without float hacks.',
    subTopics: [
      {
        id: 'css-flex-axis',
        indexLabel: '02.1',
        title: 'Main Axis & Cross Axis',
        coversSummary: 'display: flex, justify-content, align-items',
        items: [
          { label: 'justify-content', detail: 'Distributes space along row direction' },
          { label: 'align-items', detail: 'Centers items vertically in a row' },
        ],
        explanation:
          'When flex-direction is row, justify-content controls horizontal spacing while align-items aligns items vertically.',
        codeExample: `.navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}`,
        watchOut: 'Always use gap instead of fragile margins between flex siblings.',
      },
      {
        id: 'css-flex-grow',
        indexLabel: '02.2',
        title: 'Wrapping & Flexible Sizing',
        coversSummary: 'flex: 1, flex-shrink: 0, flex-wrap',
        items: [
          { label: 'flex: 1; min-width: 0;', detail: 'Lets content grow while still truncating text' },
          { label: 'shrink: 0', detail: 'Keeps icons and buttons from squishing' },
        ],
        explanation:
          'Add min-width: 0 alongside flex: 1 so long titles truncate cleanly instead of pushing containers off screen.',
        codeExample: `.row-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`,
        watchOut: 'Missing min-width: 0 on a flex child breaks text-overflow: ellipsis.',
      },
      {
        id: 'css-flex-patterns',
        indexLabel: '02.3',
        title: 'Glass Card & Media Split',
        coversSummary: 'align-items: stretch, gap',
        items: [
          { label: 'stretch', detail: 'Matches sibling heights cleanly across columns' },
        ],
        explanation:
          'Flexbox aligns media thumbnails and lesson notes smoothly across both narrow and wide cards.',
        codeExample: `.lesson-split { display: flex; gap: 20px; align-items: stretch; }`,
        watchOut: 'Use flex-wrap: wrap or media queries on narrow screens so rows never overflow.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-css-2',
        title: 'Flexbox Layout & Alignment Tutorial',
        creator: 'SuperSimpleDev',
        youtubeId: 'G3e-cpL7ofc',
        startSec: 9420,
        endSec: 9840,
        timeRangeLabel: '2:37:00–2:44:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'display: flex with gap, align-items: center, and justify-content: space-between solves 90% of header and row alignment needs.',
        microTask: {
          id: 'mt-css-2',
          prompt: 'Align a lesson row horizontally using display: flex and gap.',
          starterCode: `<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; background: #102a43; color: #fff; border-radius: 12px; font-family: sans-serif;">\n  <span>02. Flexbox Alignment</span>\n  <span style="opacity: 0.75;">7 min video</span>\n</div>`,
          expectedOutput: '02. Flexbox Alignment',
          nudge: 'Use justify-content: space-between to push items to opposite edges.',
        },
      },
    ],
    notes: [
      {
        heading: 'Preventing Squished Icons in Flex Rows',
        explanation:
          'Give avatars, badges, and buttons flex-shrink: 0 so long lesson titles never squeeze adjacent icons.',
        codeExample: `.icon { flex-shrink: 0; }`,
        watchOut: 'Without shrink-0, SVG icons distort inside narrow mobile containers.',
      },
    ],
    starterCode: `<div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #0b2239; color: white; padding: 16px; border-radius: 12px; font-family: sans-serif;">\n  <strong>Chapters · Videos · Notes</strong>\n  <button style="padding: 6px 14px; border-radius: 999px; border: 0; background: #33a9dc; color: #051320; font-weight: 700;">Start</button>\n</div>`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'css-grid',
    language: 'css',
    indexLabel: '03',
    title: 'CSS Grid & Multi-Column Course Layouts',
    estimatedMinutes: 40,
    whyItMatters:
      'CSS Grid powers two-dimensional layouts—sidebars, chapter directories, and frosted video-plus-notes grids.',
    subTopics: [
      {
        id: 'css-grid-tracks',
        indexLabel: '03.1',
        title: 'Columns, fr Units & Auto-Fit',
        coversSummary: 'grid-template-columns, repeat(), minmax()',
        items: [
          { label: '1fr', detail: 'Divides remaining space proportionally' },
          { label: 'minmax(240px, 1fr)', detail: 'Fluid responsive card columns' },
        ],
        explanation:
          'Grid defines columns and gaps cleanly on the parent container without adding width hacks to every child card.',
        codeExample: `.chapter-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}`,
        watchOut: 'Use auto-fit instead of fixed column counts when items need to reflow cleanly on tablets.',
      },
      {
        id: 'css-grid-overlap',
        indexLabel: '03.2',
        title: 'Editorial Overlap Compositions',
        coversSummary: 'grid-column span, negative margin, z-index',
        items: [
          { label: 'Layered cards', detail: 'Overlap headlines across media & frosted panels' },
          { label: 'backdrop-filter', detail: 'Creates translucent frosted glass depth' },
        ],
        explanation:
          'Layering a title across a visual frame and a frosted backdrop-blur panel creates editorial hierarchy without clutter.',
        codeExample: `.frosted-panel {\n  background: rgba(14, 24, 38, 0.72);\n  backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}`,
        watchOut: 'Always verify at least 4.5:1 text contrast over blurred or semi-transparent surfaces.',
      },
      {
        id: 'css-grid-spans',
        indexLabel: '03.3',
        title: 'Asymmetric Two-Zone Grids',
        coversSummary: '7fr / 5fr splits, align-items: stretch',
        items: [
          { label: 'Video + Deck split', detail: 'Pairs wide media stage with structured controls' },
        ],
        explanation:
          'Asymmetric 60/40 splits highlight primary video content while keeping lessons and quick checks visible beside it.',
        codeExample: `.video-stage {\n  display: grid;\n  grid-template-columns: 7fr 5fr;\n  gap: 24px;\n}`,
        watchOut: 'Collapse multi-column grids down to 1 column below 1024px for comfortable mobile reading.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-css-3',
        title: 'CSS Grid Columns, Gaps & Responsive Grids',
        creator: 'SuperSimpleDev',
        youtubeId: 'G3e-cpL7ofc',
        startSec: 11100,
        endSec: 11520,
        timeRangeLabel: '3:05:00–3:12:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'CSS Grid handles two-dimensional tracks and asymmetric 7fr / 5fr splits cleanly with a single gap property.',
        microTask: {
          id: 'mt-css-3',
          prompt: 'Build a 2-column CSS Grid splitting video preview and lesson summary.',
          starterCode: `<div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 14px; font-family: sans-serif; color: white;">\n  <div style="background: #0b1320; padding: 18px; border-radius: 12px;">Video Stage</div>\n  <div style="background: rgba(19, 44, 72, 0.8); padding: 18px; border-radius: 12px;">Lesson Notes</div>\n</div>`,
          expectedOutput: 'Video Stage',
          nudge: 'Use grid-template-columns with fr units for clean proportions.',
        },
      },
    ],
    notes: [
      {
        heading: 'Flexbox vs CSS Grid',
        explanation:
          'Use Flexbox for 1D toolbars and row lists; use CSS Grid for 2D page structures and multi-column card grids.',
        codeExample: `/* 1D row -> flex | 2D layout -> grid */`,
        watchOut: 'Mixing fixed pixel widths inside fr tracks causes uneven overflow.',
      },
    ],
    starterCode: `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-family: sans-serif; color: #fff;">\n  <div style="background: #0d2b45; padding: 16px; border-radius: 12px;">Chapter 01</div>\n  <div style="background: #0d2b45; padding: 16px; border-radius: 12px;">Chapter 02</div>\n</div>`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'css-responsive',
    language: 'css',
    indexLabel: '04',
    title: 'Responsive Breakpoints & Motion Polish',
    isCapstone: true,
    estimatedMinutes: 35,
    whyItMatters:
      'Production interfaces must adapt gracefully from 375px phones to 1440px monitors with crisp transitions and reduced-motion support.',
    subTopics: [
      {
        id: 'css-media-queries',
        indexLabel: '04.1',
        title: 'Mobile-First Media Queries',
        coversSummary: '@media (min-width: 768px), mobile-first stacking',
        items: [
          { label: 'min-width', detail: 'Start single-column, expand at tablet/desktop' },
          { label: '44px touch targets', detail: 'Comfortable taps on mobile devices' },
        ],
        explanation:
          'Design mobile stacking as the default, then layer desktop multi-column rules inside min-width queries.',
        codeExample: `.grid { display: grid; grid-template-columns: 1fr; gap: 16px; }\n@media (min-width: 1024px) { .grid { grid-template-columns: 1.5fr 1fr; } }`,
        watchOut: 'Never hide horizontal overflow as a band-aid for fixed oversized widths.',
      },
      {
        id: 'css-transitions',
        indexLabel: '04.2',
        title: 'Hardware-Accelerated Transitions',
        coversSummary: 'transform, opacity, prefers-reduced-motion',
        items: [
          { label: 'transform & opacity', detail: 'Smooth 60fps compositor animations' },
          { label: '<= 200ms', detail: 'Snappy feedback on hover and tab switches' },
        ],
        explanation:
          'Animate transform and opacity rather than width or height so hovering cards stays silky smooth.',
        codeExample: `.card { transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1); }\n.card:hover { transform: translateY(-2px); }`,
        watchOut: 'Always disable decorative motion inside @media (prefers-reduced-motion: reduce).',
      },
      {
        id: 'css-capstone-tokens',
        indexLabel: '04.3',
        title: 'CSS Custom Properties',
        coversSummary: '--surface, --accent, consistent design tokens',
        items: [
          { label: ':root variables', detail: 'Single source of truth for palette colors' },
        ],
        explanation:
          'CSS variables keep surfaces, borders, and language accent hues consistent across every view.',
        codeExample: `:root {\n  --surface: #121212;\n  --accent-css: #33a9dc;\n}`,
        watchOut: 'Keep neutral surfaces low-saturation so focal buttons stand out naturally.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-css-4',
        title: 'Responsive Design & Media Queries',
        creator: 'freeCodeCamp',
        youtubeId: 'OXGznpKZ_sA',
        startSec: 21600,
        endSec: 22020,
        timeRangeLabel: '6:00:00–6:07:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Mobile-first CSS scales up cleanly from single-column stacks to wide desktop grids using min-width breakpoints and CSS variables.',
        microTask: {
          id: 'mt-css-4',
          prompt: 'Build a responsive glass card preview with smooth hover scale.',
          starterCode: `<div style="background: linear-gradient(145deg, #0b538a, #0b1320); padding: 20px; border-radius: 16px; color: white; font-family: sans-serif;">\n  <h3 style="margin: 0 0 6px;">Responsive UI Complete</h3>\n  <p style="margin: 0; font-size: 13px; opacity: 0.8;">Adapts across mobile and 1440px desktop.</p>\n</div>`,
          expectedOutput: 'Responsive UI Complete',
          nudge: 'Use linear-gradient and clean spacing for contrast.',
        },
      },
    ],
    notes: [
      {
        heading: '60-30-10 Color Discipline',
        explanation:
          'Reserve 60% for neutral canvas, 30% for structural surfaces, and 10% for active buttons and indicators.',
        codeExample: `/* Neutral canvas + subtle surface + focused accent */`,
        watchOut: 'Too many glowing accents compete for attention.',
      },
    ],
    starterCode: `<div style="background: linear-gradient(135deg, #0b538a, #091828); color: #fff; padding: 24px; border-radius: 16px; font-family: sans-serif;">\n  <h2 style="margin: 0 0 8px;">CSS Mastery Ready</h2>\n  <p style="margin: 0; opacity: 0.85;">Box Model, Flexbox, Grid, and Responsive Media Queries.</p>\n</div>`,
    problems: [],
    externalDrills: [],
  },
];

// ============================================================================
// JAVASCRIPT TRACK (4 CHAPTERS · 12 LESSONS · 4 CURATED VIDEOS)
// ============================================================================

const JS_MODULES: CourseModule[] = [
  {
    id: 'js-variables',
    language: 'javascript',
    indexLabel: '01',
    title: 'Variables, const/let & Template Literals',
    estimatedMinutes: 35,
    whyItMatters:
      'JavaScript runs inside every browser. Mastering const vs let, strict === equality, and backtick strings prevents classic JS bugs.',
    subTopics: [
      {
        id: 'js-var-const',
        indexLabel: '01.1',
        title: 'const, let & Modern Defaults',
        coversSummary: 'const, let, avoiding var',
        items: [
          { label: 'const', detail: 'Default choice when variable binding will not change' },
          { label: 'let', detail: 'Use when counters or totals update over time' },
        ],
        explanation:
          'Start with const for everything, switching to let only for accumulators or loop counters.',
        codeExample: `const track = "JavaScript";\nlet completed = 2;\ncompleted += 1;\nconsole.log(\`\${track}: \${completed} lessons\`);`,
        watchOut: 'Avoid legacy var—it leaks outside if/for blocks.',
      },
      {
        id: 'js-templates',
        indexLabel: '01.2',
        title: 'Template Strings & Coercion',
        coversSummary: '`...${expr}`, === vs ==',
        items: [
          { label: '${expr}', detail: 'Clean interpolation inside backticks' },
          { label: '===', detail: 'Strict equality checks value AND type' },
        ],
        explanation:
          'Always compare with strict === instead of == so "5" == 5 never surprises your logic.',
        codeExample: `console.log(5 === "5"); // false\nconsole.log(Number("5") === 5); // true`,
        watchOut: 'Double equals (==) coerces strings and numbers unexpectedly.',
      },
      {
        id: 'js-console',
        indexLabel: '01.3',
        title: 'Numbers, Math & Inspection',
        coversSummary: 'console.log, Math.round, typeof',
        items: [
          { label: 'typeof', detail: 'Inspects runtime value type quickly' },
          { label: 'Math.round', detail: 'Rounds calculated percentages cleanly' },
        ],
        explanation:
          'Verify types early with typeof and round averages cleanly before rendering UI.',
        codeExample: `const pct = Math.round((3 / 4) * 100);\nconsole.log(\`\${pct}% complete\`);`,
        watchOut: 'Adding a string and number ("10" + 5) produces "105" in JS.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-js-1',
        title: 'JavaScript Variables, const/let & Output',
        creator: 'Bro Code',
        youtubeId: 'lfmg-EJ8gm4',
        startSec: 180,
        endSec: 600,
        timeRangeLabel: '03:00–10:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Use const by default, let for changing counters, backticks for template strings, and === for strict comparisons.',
        microTask: {
          id: 'mt-js-1',
          prompt: 'Update points using let so console.log prints 45.',
          starterCode: `let points = 30;\npoints += 10;\nconsole.log(points);`,
          expectedOutput: '45',
          nudge: 'Add 15 instead of 10 (or add 5 more) so points reaches 45.',
        },
      },
    ],
    notes: [
      {
        heading: 'Strict Equality (===) Always',
        explanation:
          'JS == treats 0 == "" and "5" == 5 as true. Using === guarantees predictable conditions.',
        codeExample: `const input = "5";\nconsole.log(input === 5); // false`,
        watchOut: 'NaN !== NaN in JavaScript—use Number.isNaN(val) to check.',
      },
    ],
    starterCode: `const language = "JavaScript";\nlet completedChapters = 1;\ncompletedChapters += 1;\nconsole.log(\`\${language} · \${completedChapters} chapters done\`);`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'js-functions',
    language: 'javascript',
    indexLabel: '02',
    title: 'Functions, Arrow Syntax & Conditions',
    estimatedMinutes: 35,
    whyItMatters:
      'Interactive UI handlers and API helpers are JavaScript functions—clean return values and arrow callbacks power modern React and Node.js.',
    subTopics: [
      {
        id: 'js-arrow-fn',
        indexLabel: '02.1',
        title: 'Declarations & Arrow Functions',
        coversSummary: 'function, =>, default params',
        items: [
          { label: 'const fn = () =>', detail: 'Concise syntax ideal for callbacks' },
          { label: 'default params', detail: 'Safe fallback values when omitted' },
        ],
        explanation:
          'Arrow functions keep short transforms concise while standard function declarations shine for top-level helpers.',
        codeExample: `const double = (n) => n * 2;\nconsole.log(double(12));`,
        watchOut: 'Multi-line arrow functions with { ... } require an explicit return keyword.',
      },
      {
        id: 'js-guards',
        indexLabel: '02.2',
        title: 'Guard Clauses & Ternary Expressions',
        coversSummary: 'early return, ? :, ?? nullish',
        items: [
          { label: '??', detail: 'Fallback only when null or undefined' },
          { label: 'guard', detail: 'Exit early on invalid inputs' },
        ],
        explanation:
          'Prefer ?? over || for default numbers so valid 0 values do not get overwritten.',
        codeExample: `const getLabel = (score) => (score >= 70 ? "Pass" : "Review");\nconsole.log(getLabel(84));`,
        watchOut: '0 || 10 evaluates to 10; 0 ?? 10 preserves 0.',
      },
      {
        id: 'js-scope',
        indexLabel: '02.3',
        title: 'Block Scope & Pure Helpers',
        coversSummary: 'block scope, pure return values',
        items: [
          { label: 'pure helper', detail: 'Same inputs always produce same output' },
        ],
        explanation:
          'Pure functions without hidden side effects make React components and unit tests predictable.',
        codeExample: `function clamp(val, min, max) {\n  return Math.min(max, Math.max(min, val));\n}\nconsole.log(clamp(120, 0, 100));`,
        watchOut: 'Keep business calculations separate from DOM manipulation.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-js-2',
        title: 'JavaScript Functions & Arrow Functions',
        creator: 'Bro Code',
        youtubeId: 'lfmg-EJ8gm4',
        startSec: 5100,
        endSec: 5520,
        timeRangeLabel: '1:25:00–1:32:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Arrow functions simplify inline callbacks, and block bodies ({ ... }) always require an explicit return.',
        microTask: {
          id: 'mt-js-2',
          prompt: 'Complete doubleScore(x) so console.log prints 40.',
          starterCode: `const doubleScore = (x) => {\n  return x;\n};\nconsole.log(doubleScore(20));`,
          expectedOutput: '40',
          nudge: 'Multiply x by 2 in the return line.',
        },
      },
    ],
    notes: [
      {
        heading: 'Nullish Coalescing (??) vs OR (||)',
        explanation:
          'Use ?? when 0 or "" are valid values and you only want a fallback for null/undefined.',
        codeExample: `const streak = 0;\nconsole.log(streak ?? 1); // 0`,
        watchOut: 'Remember braces { return ...; } in multi-line arrow functions.',
      },
    ],
    starterCode: `const greetLearner = (name = "Coder") => \`Ready to build, \${name}!\`;\nconsole.log(greetLearner("Alex"));`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'js-arrays-objects',
    language: 'javascript',
    indexLabel: '03',
    title: 'Arrays, Objects & .map() / .filter()',
    estimatedMinutes: 45,
    whyItMatters:
      'Every curriculum list, search bar, and dashboard card in modern JavaScript transforms arrays of objects using .filter(), .map(), and .reduce().',
    subTopics: [
      {
        id: 'js-map-filter',
        indexLabel: '03.1',
        title: 'Transforming Data With .map() & .filter()',
        coversSummary: '.filter(), .map(), immutable updates',
        items: [
          { label: '.filter()', detail: 'Keeps items matching a predicate' },
          { label: '.map()', detail: 'Transforms each item into a new shape' },
        ],
        explanation:
          'Chain .filter() and .map() without mutating the original array—this pattern maps 1-to-1 into React UI lists.',
        codeExample: `const scores = [55, 82, 91, 64];\nconst passed = scores.filter((s) => s >= 70);\nconsole.log(passed.length);`,
        watchOut: 'Never mutate arrays in place with .push() or .sort() inside React state.',
      },
      {
        id: 'js-objects',
        indexLabel: '03.2',
        title: 'Objects & Destructuring',
        coversSummary: '{ title, minutes }, spread ...obj',
        items: [
          { label: 'const { title }', detail: 'Extracts object fields cleanly' },
          { label: '{ ...item }', detail: 'Creates shallow copy with updated fields' },
        ],
        explanation:
          'Destructuring keeps component props and API payloads readable.',
        codeExample: `const chapter = { title: "Loops", minutes: 35 };\nconst { title, minutes } = chapter;\nconsole.log(\`\${title} (\${minutes}m)\`);`,
        watchOut: 'Accessing properties on undefined throws TypeError; guard with optional chaining (obj?.title).',
      },
      {
        id: 'js-reduce',
        indexLabel: '03.3',
        title: 'Totals With .reduce()',
        coversSummary: 'arr.reduce((sum, x) => sum + x, 0)',
        items: [
          { label: 'initial value 0', detail: 'Prevents crash on empty arrays' },
        ],
        explanation: 'Always supply an explicit initial accumulator like 0 to .reduce().',
        codeExample: `const mins = [25, 30, 40];\nconst total = mins.reduce((sum, m) => sum + m, 0);\nconsole.log(total);`,
        watchOut: 'Omitting the initial 0 throws a TypeError if the array is empty.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-js-3',
        title: 'Arrays, map(), filter() & Objects',
        creator: 'Bro Code',
        youtubeId: 'lfmg-EJ8gm4',
        startSec: 12000,
        endSec: 12420,
        timeRangeLabel: '3:20:00–3:27:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          '.filter() picks matching items, .map() transforms them cleanly into new arrays, and destructuring unpacks object properties.',
        microTask: {
          id: 'mt-js-3',
          prompt: 'Filter scores >= 80 and log how many passed (expected: 2).',
          starterCode: `const scores = [70, 84, 92, 65];\nconst top = scores.filter((s) => s > 90);\nconsole.log(top.length);`,
          expectedOutput: '2',
          nudge: 'Change s > 90 to s >= 80 so both 84 and 92 pass.',
        },
      },
    ],
    notes: [
      {
        heading: 'Immutable Array Updates',
        explanation:
          'Use [...items, nextItem] or items.filter(...) to produce a fresh array rather than mutating in place.',
        codeExample: `const next = [...[1, 2], 3];`,
        watchOut: '.sort() mutates in place; copy first with [...arr].sort(...).',
      },
    ],
    starterCode: `const chapters = [\n  { title: "Variables", mins: 30 },\n  { title: "Loops", mins: 45 },\n];\nconst total = chapters.reduce((s, c) => s + c.mins, 0);\nconsole.log(\`Total study time: \${total} mins\`);`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'js-dom-async',
    language: 'javascript',
    indexLabel: '04',
    title: 'DOM Events & Async/Await APIs',
    isCapstone: true,
    estimatedMinutes: 45,
    whyItMatters:
      'Connecting user clicks to real state updates and fetching external JSON via async/await is how every modern web app works.',
    subTopics: [
      {
        id: 'js-dom',
        indexLabel: '04.1',
        title: 'Querying & Event Listeners',
        coversSummary: 'querySelector, addEventListener, textContent',
        items: [
          { label: 'textContent', detail: 'Safely updates text without HTML injection' },
          { label: 'addEventListener', detail: 'Responds cleanly to user interactions' },
        ],
        explanation:
          'Prefer textContent over innerHTML for dynamic user text so HTML strings cannot inject scripts.',
        codeExample: `// button.addEventListener("click", () => label.textContent = "Done");\nconsole.log("Event handler ready");`,
        watchOut: 'Never pass untrusted strings into innerHTML.',
      },
      {
        id: 'js-async',
        indexLabel: '04.2',
        title: 'Promises & async/await',
        coversSummary: 'async function, await fetch(), try/catch',
        items: [
          { label: 'await', detail: 'Pauses cleanly until promise resolves' },
          { label: 'try / catch', detail: 'Handles offline or failed HTTP errors gracefully' },
        ],
        explanation:
          'Check response.ok after fetch() because HTTP 404/500 responses do not throw automatically.',
        codeExample: `async function loadLabel() {\n  return "Chapters loaded";\n}\nconsole.log("Async pattern prepared");`,
        watchOut: 'Wrap await calls in try/catch and show clear fallback states on failure.',
      },
      {
        id: 'js-cap-engine',
        indexLabel: '04.3',
        title: 'Capstone: Course Progress Filter',
        coversSummary: 'search + language filter pipeline',
        items: [
          { label: 'normalize query', detail: 'Trim and lowercase once before filtering' },
        ],
        explanation:
          'Combine .filter() and .toLowerCase() to power instant chapter search across courses.',
        codeExample: `const lessons = ["DOM Basics", "Async Fetch", "Variables"];\nconst matches = lessons.filter((t) => t.toLowerCase().includes("async"));\nconsole.log(matches[0]);`,
        watchOut: 'Always trim search queries so trailing spaces never hide matches.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-js-4',
        title: 'DOM Manipulation, Events & Async Fetch',
        creator: 'freeCodeCamp',
        youtubeId: 'PkZNo7MFNFg',
        startSec: 9900,
        endSec: 10320,
        timeRangeLabel: '2:45:00–2:52:00',
        durationLabel: '7 min clip',
        keyTakeaway:
          'Combine addEventListener, safe textContent updates, and async/await with try/catch to build resilient interactive web apps.',
        microTask: {
          id: 'mt-js-4',
          prompt: 'Filter lessons matching "dom" (case-insensitive) and print the title.',
          starterCode: `const lessons = ["Variables", "DOM Events", "Loops"];\nconst match = lessons.find((x) => x.includes("dom"));\nconsole.log(match || "None");`,
          expectedOutput: 'DOM Events',
          nudge: 'Call x.toLowerCase().includes("dom") for case-insensitive matching.',
        },
      },
    ],
    notes: [
      {
        heading: 'Safe DOM Text Updates',
        explanation:
          'Use element.textContent for plain text rather than innerHTML to prevent cross-site scripting.',
        codeExample: `// el.textContent = userInput;`,
        watchOut: 'Check response.ok before parsing await res.json().',
      },
    ],
    starterCode: `const courses = [\n  { lang: "JavaScript", lessons: 12 },\n  { lang: "HTML", lessons: 12 },\n];\nconst total = courses.reduce((acc, c) => acc + c.lessons, 0);\nconsole.log(\`Total lessons indexed: \${total}\`);`,
    problems: [],
    externalDrills: [],
  },
];

// ============================================================================
// SQL, REACT, C++, C TRACKS (4 CHAPTERS EACH · 12 LESSONS · 4 VIDEOS)
// ============================================================================

const SQL_MODULES: CourseModule[] = [
  {
    id: 'sql-select',
    language: 'sql',
    indexLabel: '01',
    title: 'SELECT, WHERE & ORDER BY Queries',
    estimatedMinutes: 30,
    whyItMatters: 'Every backend service reads and filters relational rows with crisp SELECT queries.',
    subTopics: [
      {
        id: 'sql-select-cols',
        indexLabel: '01.1',
        title: 'Selecting Specific Columns',
        coversSummary: 'SELECT, FROM, explicit column lists',
        items: [
          { label: 'Explicit columns', detail: 'Avoids transferring unused data over network' },
        ],
        explanation: 'Pick exact column names (SELECT id, title) rather than SELECT * in production queries.',
        codeExample: `SELECT id, title, minutes\nFROM chapters\nWHERE language = 'sql';`,
        watchOut: 'SQL string literals use single quotes (\'sql\'), not double quotes.',
      },
      {
        id: 'sql-where',
        indexLabel: '01.2',
        title: 'Filtering Rows With WHERE',
        coversSummary: '=, AND, OR, BETWEEN, LIKE',
        items: [
          { label: 'BETWEEN', detail: 'Inclusive numeric or date range filter' },
          { label: 'IS NULL', detail: 'Proper check for missing values' },
        ],
        explanation: 'Always test NULL with IS NULL rather than = NULL.',
        codeExample: `SELECT name FROM learners\nWHERE streak >= 7 AND completed_at IS NOT NULL;`,
        watchOut: 'Comparing col = NULL never returns rows in SQL.',
      },
      {
        id: 'sql-order',
        indexLabel: '01.3',
        title: 'Sorting & Limiting Results',
        coversSummary: 'ORDER BY, DESC, LIMIT',
        items: [
          { label: 'ORDER BY ... DESC', detail: 'Ranks top items first' },
          { label: 'LIMIT', detail: 'Caps returned rows cleanly' },
        ],
        explanation: 'Combine ORDER BY and LIMIT to fetch top-N records efficiently.',
        codeExample: `SELECT title, minutes FROM chapters\nORDER BY minutes DESC\nLIMIT 5;`,
        watchOut: 'Without ORDER BY, SQL row order is never guaranteed.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-sql-1',
        title: 'SELECT, WHERE & Sorting Essentials',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 1800,
        endSec: 2220,
        timeRangeLabel: '30:00–37:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Filter rows with WHERE, sort with ORDER BY, and limit result size with LIMIT.',
        microTask: {
          id: 'mt-sql-1',
          prompt: 'Query active chapters ordered by index ascending.',
          starterCode: `SELECT index_label, title\nFROM chapters\nWHERE language = 'sql'\nORDER BY index_label ASC;`,
          expectedOutput: 'SELECT index_label, title',
          nudge: 'Use ASC or DESC after ORDER BY.',
        },
      },
    ],
    notes: [
      {
        heading: 'SQL Execution Order',
        explanation: 'SQL evaluates FROM -> WHERE -> GROUP BY -> SELECT -> ORDER BY -> LIMIT.',
        codeExample: `SELECT title FROM chapters WHERE minutes <= 40 ORDER BY title;`,
        watchOut: 'Aliases created in SELECT cannot be referenced inside WHERE.',
      },
    ],
    starterCode: `SELECT id, title, estimated_minutes\nFROM chapters\nWHERE estimated_minutes <= 40\nORDER BY id ASC;`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'sql-aggregates',
    language: 'sql',
    indexLabel: '02',
    title: 'Aggregates, GROUP BY & HAVING',
    estimatedMinutes: 35,
    whyItMatters: 'Dashboards summarize progress per language using COUNT, SUM, and GROUP BY.',
    subTopics: [
      {
        id: 'sql-count-sum',
        indexLabel: '02.1',
        title: 'COUNT, SUM & AVG',
        coversSummary: 'COUNT(*), SUM(), ROUND(AVG())',
        items: [
          { label: 'COUNT(*)', detail: 'Counts matching rows per bucket' },
        ],
        explanation: 'Aggregate functions collapse multiple rows into single summary metrics.',
        codeExample: `SELECT COUNT(*) AS total_chapters, SUM(minutes) AS total_mins\nFROM chapters;`,
        watchOut: 'COUNT(col) skips NULLs while COUNT(*) counts every row.',
      },
      {
        id: 'sql-groupby',
        indexLabel: '02.2',
        title: 'Grouping by Category',
        coversSummary: 'GROUP BY language',
        items: [
          { label: 'GROUP BY', detail: 'Computes totals separately per language' },
        ],
        explanation: 'Every non-aggregated column in SELECT must appear in GROUP BY.',
        codeExample: `SELECT language, COUNT(*) AS chapter_count\nFROM chapters\nGROUP BY language;`,
        watchOut: 'Selecting ungrouped columns causes strict SQL mode errors.',
      },
      {
        id: 'sql-having',
        indexLabel: '02.3',
        title: 'Filtering Groups With HAVING',
        coversSummary: 'WHERE vs HAVING',
        items: [
          { label: 'HAVING', detail: 'Filters groups after aggregation' },
        ],
        explanation: 'Use WHERE before grouping and HAVING to filter computed group totals.',
        codeExample: `SELECT language, COUNT(*) AS cnt\nFROM chapters\nGROUP BY language\nHAVING COUNT(*) >= 4;`,
        watchOut: 'Never put aggregate calls like COUNT(*) inside WHERE.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-sql-2',
        title: 'GROUP BY, Aggregates & HAVING',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 5400,
        endSec: 5820,
        timeRangeLabel: '1:30:00–1:37:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'GROUP BY creates summary buckets per key, while HAVING filters those computed buckets.',
        microTask: {
          id: 'mt-sql-2',
          prompt: 'Count how many chapters belong to each language.',
          starterCode: `SELECT language, COUNT(*) AS chapters\nFROM chapters\nGROUP BY language;`,
          expectedOutput: 'GROUP BY language',
          nudge: 'Keep language in both SELECT and GROUP BY.',
        },
      },
    ],
    notes: [
      {
        heading: 'WHERE vs HAVING',
        explanation: 'WHERE filters individual rows early; HAVING filters aggregated groups.',
        codeExample: `SELECT language, SUM(minutes) FROM chapters GROUP BY language HAVING SUM(minutes) > 100;`,
        watchOut: 'Filter early with WHERE whenever possible for speed.',
      },
    ],
    starterCode: `SELECT language, COUNT(*) AS chapter_count, SUM(minutes) AS total_minutes\nFROM chapters\nGROUP BY language;`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'sql-joins',
    language: 'sql',
    indexLabel: '03',
    title: 'Primary Keys, Foreign Keys & JOINs',
    estimatedMinutes: 40,
    whyItMatters: 'Relational databases avoid duplicated data by linking separate tables cleanly with JOINs.',
    subTopics: [
      {
        id: 'sql-keys',
        indexLabel: '03.1',
        title: 'Primary & Foreign Keys',
        coversSummary: 'PRIMARY KEY, REFERENCES, integrity',
        items: [
          { label: 'Foreign Key', detail: 'Links child lessons back to parent chapter' },
        ],
        explanation: 'Foreign keys guarantee no orphan lesson references a deleted chapter.',
        codeExample: `CREATE TABLE lessons (\n  id INT PRIMARY KEY,\n  chapter_id INT REFERENCES chapters(id),\n  title VARCHAR(120) NOT NULL\n);`,
        watchOut: 'Index foreign keys so JOIN lookups remain fast.',
      },
      {
        id: 'sql-inner-left',
        indexLabel: '03.2',
        title: 'INNER JOIN vs LEFT JOIN',
        coversSummary: 'INNER JOIN, LEFT JOIN, ON',
        items: [
          { label: 'INNER JOIN', detail: 'Returns rows matching in both tables' },
          { label: 'LEFT JOIN', detail: 'Keeps all left rows even without matches' },
        ],
        explanation: 'Use LEFT JOIN when listing every chapter alongside optional completed progress.',
        codeExample: `SELECT c.title, l.title AS lesson\nFROM chapters c\nLEFT JOIN lessons l ON l.chapter_id = c.id;`,
        watchOut: 'Putting a right-table filter in WHERE turns a LEFT JOIN into an INNER JOIN.',
      },
      {
        id: 'sql-aliases',
        indexLabel: '03.3',
        title: 'Readable Table Aliases',
        coversSummary: 'c.id, l.chapter_id',
        items: [
          { label: 'Short aliases', detail: 'Qualifies duplicate column names like id' },
        ],
        explanation: 'Prefix shared columns like c.title and l.title so queries stay unambiguous.',
        codeExample: `SELECT c.index_label, c.title, v.duration_sec\nFROM chapters c\nJOIN videos v ON v.chapter_id = c.id;`,
        watchOut: 'Ambiguous column errors occur when both tables define id or title.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-sql-3',
        title: 'INNER JOIN & LEFT JOIN Explained Clearly',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 4200,
        endSec: 4620,
        timeRangeLabel: '1:10:00–1:17:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Match primary keys to foreign keys in ON clauses, picking LEFT JOIN to retain unmatched parent rows.',
        microTask: {
          id: 'mt-sql-3',
          prompt: 'Join chapters with their corresponding video checkpoints.',
          starterCode: `SELECT c.title, v.duration_label\nFROM chapters c\nINNER JOIN videos v ON v.chapter_id = c.id;`,
          expectedOutput: 'INNER JOIN',
          nudge: 'Always qualify shared column names using table aliases.',
        },
      },
    ],
    notes: [
      {
        heading: 'Choosing LEFT vs INNER JOIN',
        explanation: 'Default to INNER JOIN for strict relationships and LEFT JOIN when keeping zero-progress rows.',
        codeExample: `SELECT c.title, COUNT(p.id) FROM chapters c LEFT JOIN progress p ON p.chapter_id = c.id GROUP BY c.id;`,
        watchOut: 'Count p.id rather than * in LEFT JOIN so empty matches count as 0.',
      },
    ],
    starterCode: `SELECT c.index_label, c.title, v.creator\nFROM chapters c\nLEFT JOIN videos v ON v.chapter_id = c.id\nORDER BY c.index_label ASC;`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'sql-capstone',
    language: 'sql',
    indexLabel: '04',
    title: 'Capstone: Multi-Table Learning Analytics',
    isCapstone: true,
    estimatedMinutes: 40,
    whyItMatters: 'Real engineering teams report weekly completion and lesson coverage via normalized SQL.',
    subTopics: [
      {
        id: 'sql-cap-schema',
        indexLabel: '04.1',
        title: 'Normalized Course Schema',
        coversSummary: 'languages -> chapters -> videos',
        items: [{ label: '3NF', detail: 'One source of truth per entity' }],
        explanation: 'Separate languages, chapters, and videos so renaming a language updates everywhere automatically.',
        codeExample: `SELECT l.name, COUNT(v.id) AS videos\nFROM languages l\nJOIN chapters c ON c.language_id = l.id\nJOIN videos v ON v.chapter_id = c.id\nGROUP BY l.name;`,
        watchOut: 'Keep timestamp and duration columns numeric for easy totals.',
      },
      {
        id: 'sql-cap-cte',
        indexLabel: '04.2',
        title: 'Readable CTE Queries',
        coversSummary: 'WITH summary AS (...)',
        items: [{ label: 'WITH CTE', detail: 'Breaks multi-step queries into named blocks' }],
        explanation: 'CTEs read cleanly top-to-bottom instead of nesting deep subqueries.',
        codeExample: `WITH totals AS (\n  SELECT language, COUNT(*) AS chapters FROM chapters GROUP BY language\n)\nSELECT * FROM totals WHERE chapters >= 4;`,
        watchOut: 'Keep CTE names descriptive so teammates scan them easily.',
      },
      {
        id: 'sql-cap-idx',
        indexLabel: '04.3',
        title: 'Index Awareness',
        coversSummary: 'CREATE INDEX, EXPLAIN',
        items: [{ label: 'B-Tree index', detail: 'Speeds up WHERE and JOIN lookups' }],
        explanation: 'Index columns frequently filtered in WHERE or joined in ON.',
        codeExample: `CREATE INDEX idx_chapters_lang ON chapters(language);`,
        watchOut: 'Too many unnecessary indexes slow down INSERT and UPDATE writes.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-sql-4',
        title: 'Indexes, Subqueries & Database Design',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 7200,
        endSec: 7620,
        timeRangeLabel: '2:00:00–2:07:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Normalize relationships cleanly and add targeted indexes on foreign keys and filter columns.',
        microTask: {
          id: 'mt-sql-4',
          prompt: 'Summarize chapters and total duration per language with a CTE.',
          starterCode: `WITH lang_stats AS (\n  SELECT language, COUNT(*) AS chapters, SUM(minutes) AS mins\n  FROM chapters\n  GROUP BY language\n)\nSELECT * FROM lang_stats ORDER BY mins DESC;`,
          expectedOutput: 'lang_stats',
          nudge: 'CTEs start with WITH name AS (...).',
        },
      },
    ],
    notes: [
      {
        heading: 'Designing Clean Course Tables',
        explanation: 'Store parent-child hierarchy via foreign keys rather than comma-separated text lists.',
        codeExample: `-- languages(id) <- chapters(language_id) <- videos(chapter_id)`,
        watchOut: 'Comma-separated IDs inside one column cannot be indexed or joined cleanly.',
      },
    ],
    starterCode: `WITH track_totals AS (\n  SELECT language, COUNT(*) AS total_chapters\n  FROM chapters\n  GROUP BY language\n)\nSELECT * FROM track_totals;`,
    problems: [],
    externalDrills: [],
  },
];

const MYSQL_MODULES: CourseModule[] = [
  {
    id: 'mysql-schemas',
    language: 'mysql',
    indexLabel: '01',
    title: 'Databases, Tables & MySQL Data Types',
    estimatedMinutes: 35,
    whyItMatters: 'Choosing exact INT, VARCHAR, DECIMAL, and TIMESTAMP columns keeps MySQL storage compact and predictable.',
    subTopics: [
      {
        id: 'mysql-create-db',
        indexLabel: '01.1',
        title: 'Creating Schemas & Tables',
        coversSummary: 'CREATE DATABASE, USE, CREATE TABLE',
        items: [
          { label: 'utf8mb4', detail: 'Supports full Unicode text and emojis safely' },
          { label: 'ENGINE=InnoDB', detail: 'Default transactional storage engine in MySQL 8+' },
        ],
        explanation: 'Use descriptive lowercase snake_case names and explicit InnoDB defaults for production tables.',
        codeExample: `CREATE DATABASE IF NOT EXISTS codenapkin;\nUSE codenapkin;\nCREATE TABLE courses (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  slug VARCHAR(64) NOT NULL UNIQUE\n);`,
        watchOut: 'Avoid VARCHAR lengths larger than needed since in-memory sort buffers allocate for max width.',
      },
      {
        id: 'mysql-types',
        indexLabel: '01.2',
        title: 'Numeric, Text & Temporal Types',
        coversSummary: 'INT, DECIMAL(10,2), DATETIME',
        items: [
          { label: 'DECIMAL(10,2)', detail: 'Exact arithmetic for prices and scores' },
          { label: 'TINYINT(1)', detail: 'Boolean flags stored cleanly in 1 byte' },
        ],
        explanation: 'Never store currency or precise percentages in FLOAT/DOUBLE where binary rounding occurs.',
        codeExample: `CREATE TABLE enrollments (\n  user_id BIGINT NOT NULL,\n  fee DECIMAL(8,2) NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);`,
        watchOut: 'TIMESTAMP covers up to year 2038 cleanly in older builds; use DATETIME for arbitrary dates.',
      },
      {
        id: 'mysql-alter',
        indexLabel: '01.3',
        title: 'Safe ALTER TABLE Migrations',
        coversSummary: 'ADD COLUMN, MODIFY COLUMN',
        items: [
          { label: 'Explicit defaults', detail: 'Backfills existing rows cleanly during migration' },
        ],
        explanation: 'Add new non-null columns with a sensible DEFAULT value so inserts never fail.',
        codeExample: `ALTER TABLE courses ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1;`,
        watchOut: 'Always inspect existing table rows before adding NOT NULL constraints.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-mysql-1',
        title: 'MySQL Databases, Tables & Data Types',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 180,
        endSec: 720,
        timeRangeLabel: '03:00–12:00',
        durationLabel: '9 min clip',
        keyTakeaway: 'Model columns with exact MySQL types (INT, DECIMAL, VARCHAR, TIMESTAMP) and InnoDB defaults.',
        microTask: {
          id: 'mt-mysql-1',
          prompt: 'Define a MySQL table with an AUTO_INCREMENT primary key and NOT NULL title.',
          starterCode: `CREATE TABLE tracks (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  title VARCHAR(100) NOT NULL\n);`,
          expectedOutput: 'AUTO_INCREMENT',
          nudge: 'AUTO_INCREMENT must be indexed (typically PRIMARY KEY) in MySQL.',
        },
      },
    ],
    notes: [
      {
        heading: 'Exact Types Save Bugs Later',
        explanation: 'Pick BIGINT/INT for keys, DECIMAL for currency, and utf8mb4 VARCHAR for user text.',
        codeExample: `CREATE TABLE users (id BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(191) UNIQUE);`,
        watchOut: 'Keep indexed VARCHAR keys <= 191 chars for legacy utf8mb4 index compatibility.',
      },
    ],
    starterCode: `CREATE TABLE courses (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  slug VARCHAR(64) NOT NULL UNIQUE,\n  title VARCHAR(120) NOT NULL\n);`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'mysql-constraints',
    language: 'mysql',
    indexLabel: '02',
    title: 'Constraints & Foreign Keys in InnoDB',
    estimatedMinutes: 35,
    whyItMatters: 'Database constraints enforce valid state even if an API bug tries to write corrupt data.',
    subTopics: [
      {
        id: 'mysql-notnull-check',
        indexLabel: '02.1',
        title: 'UNIQUE, DEFAULT & CHECK',
        coversSummary: 'NOT NULL, UNIQUE, CHECK',
        items: [
          { label: 'CHECK (MySQL 8.0.16+)', detail: 'Enforces domain bounds at storage layer' },
        ],
        explanation: 'Combine NOT NULL, UNIQUE, and CHECK constraints so bad data cannot slip past application validation.',
        codeExample: `ALTER TABLE enrollments ADD CONSTRAINT chk_progress CHECK (progress_pct BETWEEN 0 AND 100);`,
        watchOut: 'Older MySQL 5.7 parsed CHECK clauses without enforcing them; MySQL 8+ enforces them strictly.',
      },
      {
        id: 'mysql-fk-cascade',
        indexLabel: '02.2',
        title: 'FOREIGN KEY & ON DELETE Rules',
        coversSummary: 'ON DELETE CASCADE, RESTRICT',
        items: [
          { label: 'CASCADE', detail: 'Removes child rows when parent record is deleted' },
          { label: 'RESTRICT', detail: 'Blocks accidental deletion while child records exist' },
        ],
        explanation: 'Always align exact column types (INT UNSIGNED vs SIGNED) between child foreign key and parent key.',
        codeExample: `CREATE TABLE lessons (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  course_id INT NOT NULL,\n  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE\n);`,
        watchOut: 'Mismatched signedness between INT and INT UNSIGNED throws errno 150 foreign key error.',
      },
      {
        id: 'mysql-autocommit',
        indexLabel: '02.3',
        title: 'Safe Writes & Upserts',
        coversSummary: 'INSERT ... ON DUPLICATE KEY UPDATE',
        items: [
          { label: 'ON DUPLICATE KEY', detail: 'Atomically inserts or updates by UNIQUE key' },
        ],
        explanation: 'MySQL provides ON DUPLICATE KEY UPDATE for clean idempotent counters and settings rows.',
        codeExample: `INSERT INTO learner_streak (user_id, streak) VALUES (42, 1)\nON DUPLICATE KEY UPDATE streak = streak + 1;`,
        watchOut: 'Ensure a PRIMARY or UNIQUE key covers the conflict target column.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-mysql-2',
        title: 'Primary Keys, Foreign Keys & Constraints',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 2700,
        endSec: 3300,
        timeRangeLabel: '45:00–55:00',
        durationLabel: '10 min clip',
        keyTakeaway: 'Use matching types and FOREIGN KEY constraints so MySQL protects referential integrity.',
        microTask: {
          id: 'mt-mysql-2',
          prompt: 'Add a FOREIGN KEY linking lessons.course_id to courses.id.',
          starterCode: `ALTER TABLE lessons\nADD CONSTRAINT fk_course FOREIGN KEY (course_id) REFERENCES courses(id);`,
          expectedOutput: 'FOREIGN KEY',
          nudge: 'Both course_id and courses.id must have matching integer signedness.',
        },
      },
    ],
    notes: [
      {
        heading: 'Matching Key Types Prevent Errno 150',
        explanation: 'Child foreign keys must match parent INT / BIGINT width and UNSIGNED attribute identically.',
        codeExample: `-- INT matches INT; BIGINT UNSIGNED matches BIGINT UNSIGNED`,
        watchOut: 'Never create a foreign key pointing to a non-indexed column.',
      },
    ],
    starterCode: `CREATE TABLE chapters (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  course_id INT NOT NULL,\n  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE\n);`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'mysql-indexes',
    language: 'mysql',
    indexLabel: '03',
    title: 'Indexes, EXPLAIN & Query Speed',
    estimatedMinutes: 40,
    whyItMatters: 'One missing composite index turns a 2ms MySQL query into a 4-second full table scan under load.',
    subTopics: [
      {
        id: 'mysql-btree',
        indexLabel: '03.1',
        title: 'B-Tree Indexes & Leftmost Prefix',
        coversSummary: 'CREATE INDEX, composite column order',
        items: [
          { label: 'Leftmost rule', detail: 'INDEX(a, b) speeds WHERE a=? and WHERE a=? AND b=?' },
        ],
        explanation: 'Order composite index columns from equality filter columns first to range/sort columns last.',
        codeExample: `CREATE INDEX idx_track_chapter ON chapters(language, index_label);`,
        watchOut: 'Querying only the second column b without a cannot use INDEX(a, b) efficiently.',
      },
      {
        id: 'mysql-explain',
        indexLabel: '03.2',
        title: 'Reading EXPLAIN Output',
        coversSummary: 'type=ref vs ALL, rows examined',
        items: [
          { label: 'type: ALL', detail: 'Warning sign: full table scan' },
          { label: 'type: ref / range', detail: 'Index-backed fast lookup' },
        ],
        explanation: 'Prefix slow queries with EXPLAIN to confirm MySQL picks your intended index and scans minimal rows.',
        codeExample: `EXPLAIN SELECT * FROM chapters WHERE language = 'mysql' ORDER BY index_label;`,
        watchOut: 'Wrapping indexed columns in functions like LOWER(email) bypasses the index.',
      },
      {
        id: 'mysql-covering',
        indexLabel: '03.3',
        title: 'Covering Indexes & Pagination',
        coversSummary: 'Keyset cursor pagination vs high OFFSET',
        items: [
          { label: 'Keyset cursor', detail: 'WHERE id > last_id LIMIT 20 stays O(log n)' },
        ],
        explanation: 'Replace deep OFFSET 50000 pagination with keyset WHERE id > cursor for constant speed.',
        codeExample: `SELECT id, title FROM lessons WHERE id > 120 ORDER BY id ASC LIMIT 20;`,
        watchOut: 'High OFFSET forces MySQL to scan and discard thousands of rows every request.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-mysql-3',
        title: 'MySQL Indexes & Query Optimization',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 6300,
        endSec: 6780,
        timeRangeLabel: '1:45:00–1:53:00',
        durationLabel: '8 min clip',
        keyTakeaway: 'Use B-Tree composite indexes cleanly and verify query plans with EXPLAIN.',
        microTask: {
          id: 'mt-mysql-3',
          prompt: 'Inspect a MySQL query execution plan using EXPLAIN.',
          starterCode: `EXPLAIN SELECT id, title\nFROM chapters\nWHERE language = 'mysql';`,
          expectedOutput: 'EXPLAIN',
          nudge: 'Start the statement with EXPLAIN followed by SELECT.',
        },
      },
    ],
    notes: [
      {
        heading: 'Leftmost Prefix Checklist',
        explanation: 'Index (tenant_id, created_at) handles tenant_id filters and sorted timelines together.',
        codeExample: `CREATE INDEX idx_progress_user_date ON progress(user_id, completed_at);`,
        watchOut: 'Never apply functions on indexed WHERE columns inside queries.',
      },
    ],
    starterCode: `CREATE INDEX idx_chapters_lang_order ON chapters(language, index_label);\nEXPLAIN SELECT title FROM chapters WHERE language = 'mysql';`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'mysql-capstone',
    language: 'mysql',
    indexLabel: '04',
    title: 'Capstone: InnoDB Transactions & Views',
    isCapstone: true,
    estimatedMinutes: 40,
    whyItMatters: 'Transactions ensure multi-step writes succeed completely or roll back cleanly on failure.',
    subTopics: [
      {
        id: 'mysql-tx',
        indexLabel: '04.1',
        title: 'START TRANSACTION, COMMIT & ROLLBACK',
        coversSummary: 'ACID atomic multi-statement writes',
        items: [{ label: 'Atomic unit', detail: 'Prevents half-written state after crashes' }],
        explanation: 'Wrap linked balance or enrollment writes inside START TRANSACTION and COMMIT.',
        codeExample: `START TRANSACTION;\nUPDATE wallets SET balance = balance - 10 WHERE user_id = 1;\nINSERT INTO ledger (user_id, amount) VALUES (1, -10);\nCOMMIT;`,
        watchOut: 'Keep external HTTP calls outside database transactions to avoid holding row locks.',
      },
      {
        id: 'mysql-locks',
        indexLabel: '04.2',
        title: 'Row Locking & SELECT ... FOR UPDATE',
        coversSummary: 'FOR UPDATE inside transactions',
        items: [{ label: 'Row locks', detail: 'InnoDB locks rows, not entire tables' }],
        explanation: 'Use SELECT ... FOR UPDATE when two concurrent requests might update the same stock or counter.',
        codeExample: `SELECT seats_left FROM cohorts WHERE id = 3 FOR UPDATE;`,
        watchOut: 'Consistent lock ordering across tables prevents deadlocks.',
      },
      {
        id: 'mysql-views',
        indexLabel: '04.3',
        title: 'Reusable Views & Summaries',
        coversSummary: 'CREATE VIEW, summary reporting',
        items: [{ label: 'Views', detail: 'Named SQL reports without duplicating logic' }],
        explanation: 'Create SQL views for standard read-only dashboards shared across backend endpoints.',
        codeExample: `CREATE OR REPLACE VIEW v_track_counts AS\nSELECT language, COUNT(*) AS chapter_count FROM chapters GROUP BY language;`,
        watchOut: 'Complex aggregated views cannot be updated directly via INSERT/UPDATE.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-mysql-4',
        title: 'MySQL Views & Transactions',
        creator: 'Bro Code',
        youtubeId: '5OdVJbNCSso',
        startSec: 7620,
        endSec: 8160,
        timeRangeLabel: '2:07:00–2:16:00',
        durationLabel: '9 min clip',
        keyTakeaway: 'Group dependent writes in InnoDB transactions and expose clean read reports via Views.',
        microTask: {
          id: 'mt-mysql-4',
          prompt: 'Write an atomic transaction wrapping an update and commit.',
          starterCode: `START TRANSACTION;\nUPDATE learners SET streak = streak + 1 WHERE id = 1;\nCOMMIT;`,
          expectedOutput: 'COMMIT',
          nudge: 'Begin with START TRANSACTION and finish with COMMIT;.',
        },
      },
    ],
    notes: [
      {
        heading: 'Short Transactions Keep MySQL Fast',
        explanation: 'Acquire locks late, update only necessary rows, and commit immediately.',
        codeExample: `START TRANSACTION;\n-- fast indexed writes\nCOMMIT;`,
        watchOut: 'Long uncommitted transactions bloat InnoDB undo logs.',
      },
    ],
    starterCode: `START TRANSACTION;\nINSERT INTO logs (event) VALUES ('mysql_capstone');\nCOMMIT;`,
    problems: [],
    externalDrills: [],
  },
];

const EXCEL_MODULES: CourseModule[] = [
  {
    id: 'excel-formulas',
    language: 'excel',
    indexLabel: '01',
    title: 'Cell References, SUM, IF & Core Formulas',
    estimatedMinutes: 30,
    whyItMatters: 'Every reliable spreadsheet starts with clean relative vs absolute ($) references and error-free totals.',
    subTopics: [
      {
        id: 'excel-refs',
        indexLabel: '01.1',
        title: 'Relative vs Absolute ($A$1) References',
        coversSummary: 'A1, $A$1, $A1, F4 toggle',
        items: [
          { label: 'Relative (A2)', detail: 'Shifts automatically when dragged down rows' },
          { label: 'Absolute ($B$1)', detail: 'Locks fixed tax rate or target cell on fill' },
        ],
        explanation: 'Press F4 in the formula bar to lock columns/rows with $ signs before dragging formulas across rows.',
        codeExample: `=B2 * $E$1   ' Multiply row revenue B2 by locked tax cell E1`,
        watchOut: 'Forgetting $ on lookup rates causes #VALUE! or silent wrong totals on row 2+.',
      },
      {
        id: 'excel-aggregates',
        indexLabel: '01.2',
        title: 'SUM, AVERAGE, COUNT & COUNTA',
        coversSummary: 'SUM(), AVERAGE(), COUNT(), COUNTA()',
        items: [
          { label: 'COUNT vs COUNTA', detail: 'COUNT counts numbers; COUNTA counts all non-empty cells' },
        ],
        explanation: 'Combine structured range formulas instead of typing manual B2+B3+B4 additions.',
        codeExample: `=SUM(D2:D50)\n=AVERAGE(D2:D50)\n=COUNTA(A2:A50)`,
        watchOut: 'Text-formatted numbers look numeric but are skipped by SUM() and COUNT().',
      },
      {
        id: 'excel-ifs',
        indexLabel: '01.3',
        title: 'Conditional Logic With IF, SUMIFS & COUNTIFS',
        coversSummary: 'IF(), SUMIFS(), COUNTIFS()',
        items: [
          { label: 'SUMIFS', detail: 'Notice sum_range comes FIRST in SUMIFS vs last in SUMIF' },
        ],
        explanation: 'Use plural SUMIFS/COUNTIFS consistently so adding a second condition later requires zero rewrite.',
        codeExample: `=IF(C2>=75, "Pass", "Review")\n=SUMIFS(D2:D100, B2:B100, "Java", C2:C100, ">=80")`,
        watchOut: 'Wrap comparison operators inside quotes like ">=80" in SUMIFS/COUNTIFS.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-excel-1',
        title: 'Excel Formulas, References & IF/SUMIFS Essentials',
        creator: 'Kevin Stratvert',
        youtubeId: 'Vl0H-qTclOg',
        startSec: 180,
        endSec: 660,
        timeRangeLabel: '03:00–11:00',
        durationLabel: '8 min clip',
        keyTakeaway: 'Lock fixed cells with $, summarize clean ranges with SUM/AVERAGE, and filter totals via SUMIFS.',
        microTask: {
          id: 'mt-excel-1',
          prompt: 'Write a SUMIFS formula summing D2:D50 where column B equals "Python".',
          starterCode: `=SUMIFS(D2:D50, B2:B50, "Python")`,
          expectedOutput: '=SUMIFS',
          nudge: 'Place the sum_range (D2:D50) as the very first argument.',
        },
      },
    ],
    notes: [
      {
        heading: 'Always Prefer SUMIFS Over SUMIF',
        explanation: 'SUMIFS keeps a consistent sum-range-first signature whether you filter by 1 criterion or 5.',
        codeExample: `=SUMIFS(Sales[Amount], Sales[Region], "West", Sales[Status], "Paid")`,
        watchOut: 'All range arguments in SUMIFS must have the exact same row count.',
      },
    ],
    starterCode: `=IF(C2>=80, "Mastered", "Practice")\n=SUMIFS(D2:D100, B2:B100, "Java")`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'excel-lookup',
    language: 'excel',
    indexLabel: '02',
    title: 'XLOOKUP, VLOOKUP & Data Cleaning',
    estimatedMinutes: 35,
    whyItMatters: 'Lookups join separate sheets together by ID—just like SQL JOINs right inside Excel.',
    subTopics: [
      {
        id: 'excel-xlookup',
        indexLabel: '02.1',
        title: 'Modern XLOOKUP Fundamentals',
        coversSummary: 'XLOOKUP(value, lookup_array, return_array, if_not_found)',
        items: [
          { label: 'Default exact match', detail: 'Safer than VLOOKUP and works left or right' },
          { label: 'Built-in fallback', detail: '4th argument replaces verbose IFERROR wrapping' },
        ],
        explanation: 'XLOOKUP stays unbroken even when someone inserts a new column inside the lookup table.',
        codeExample: `=XLOOKUP(A2, Tracks!$A$2:$A$12, Tracks!$C$2:$C$12, "Missing Track")`,
        watchOut: 'Both lookup_array and return_array must cover matching row bounds.',
      },
      {
        id: 'excel-vlookup',
        indexLabel: '02.2',
        title: 'Legacy VLOOKUP & Column Index Guardrails',
        coversSummary: 'VLOOKUP(val, table, col_idx, FALSE)',
        items: [
          { label: 'FALSE exact mode', detail: 'Never omit FALSE or unsorted keys return wrong rows' },
        ],
        explanation: 'Always pass FALSE (or 0) as the 4th VLOOKUP argument when matching IDs or product SKUs.',
        codeExample: `=IFERROR(VLOOKUP(A2, Catalog!$A$2:$D$50, 3, FALSE), "Not Found")`,
        watchOut: 'VLOOKUP can only return columns to the right of the lookup key column.',
      },
      {
        id: 'excel-clean',
        indexLabel: '02.3',
        title: 'TRIM, UPPER & Clean Text Helpers',
        coversSummary: 'TRIM(), CLEAN(), UPPER(), DATE()',
        items: [
          { label: 'TRIM()', detail: 'Removes trailing spaces that break lookup matches' },
        ],
        explanation: 'Hidden trailing spaces are the #1 cause of unexplained #N/A lookup failures.',
        codeExample: `=TRIM(UPPER(B2))`,
        watchOut: 'Always trim imported CSV text columns before joining on keys.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-excel-2',
        title: 'XLOOKUP & VLOOKUP Explained Clearly',
        creator: 'Kevin Stratvert',
        youtubeId: 'Vl0H-qTclOg',
        startSec: 960,
        endSec: 1440,
        timeRangeLabel: '16:00–24:00',
        durationLabel: '8 min clip',
        keyTakeaway: 'Use XLOOKUP for resilient left/right exact matches with custom Not Found fallbacks.',
        microTask: {
          id: 'mt-excel-2',
          prompt: 'Look up Track Name for ID in A2 from Tracks!A:A returning Tracks!B:B with "Unknown" fallback.',
          starterCode: `=XLOOKUP(A2, Tracks!A:A, Tracks!B:B, "Unknown")`,
          expectedOutput: '=XLOOKUP',
          nudge: 'Pass A2, lookup column, return column, and fallback text.',
        },
      },
    ],
    notes: [
      {
        heading: 'Fixing #N/A Lookup Errors Fast',
        explanation: 'Check for trailing spaces (TRIM), text-vs-number mismatches, and missing $ locks on table ranges.',
        codeExample: `=XLOOKUP(TRIM(A2), Tracks!$A$2:$A$20, Tracks!$B$2:$B$20, "N/A")`,
        watchOut: 'Number "101" stored as text does not match integer 101 in exact lookups.',
      },
    ],
    starterCode: `=XLOOKUP(A2, Tracks!$A$2:$A$20, Tracks!$C$2:$C$20, "Not Found")`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'excel-pivots',
    language: 'excel',
    indexLabel: '03',
    title: 'Excel Tables, Pivot Tables & Slicers',
    estimatedMinutes: 35,
    whyItMatters: 'Pivot Tables turn thousands of messy rows into clean executive summaries in seconds.',
    subTopics: [
      {
        id: 'excel-tables',
        indexLabel: '03.1',
        title: 'Converting Ranges Into Tables (Ctrl+T)',
        coversSummary: 'Auto-expanding structured references',
        items: [
          { label: 'Dynamic growth', detail: 'Charts and Pivots include new pasted rows automatically' },
        ],
        explanation: 'Format clean raw data as an official Excel Table before building any Pivot Table or chart.',
        codeExample: `=SUM(Orders[Revenue])   ' Structured table column reference`,
        watchOut: 'Avoid merged cells or blank summary rows inside raw Excel Tables.',
      },
      {
        id: 'excel-pivot-zones',
        indexLabel: '03.2',
        title: 'Rows, Columns, Values & Filters',
        coversSummary: 'Pivot aggregation, % of Grand Total',
        items: [
          { label: 'Show Values As', detail: 'Switch between Sum, Count, and % of Column Total' },
        ],
        explanation: 'Drag categorical fields to Rows/Columns and numeric metrics to Values; refresh with Alt+F5.',
        codeExample: `Rows: Category | Columns: Quarter | Values: Sum of Revenue`,
        watchOut: 'Remember Pivot Tables cache data until clicked Refresh (Alt+F5).',
      },
      {
        id: 'excel-slicers',
        indexLabel: '03.3',
        title: 'Interactive Slicers & Timeline Filters',
        coversSummary: 'Connecting one Slicer to multiple Pivots',
        items: [
          { label: 'Report Connections', detail: 'Drives every chart on a dashboard sheet together' },
        ],
        explanation: 'Link interactive Year and Track Slicers across Pivot Charts using Report Connections.',
        codeExample: `Insert -> Slicer -> Region -> Report Connections -> Select All Pivots`,
        watchOut: 'Two Pivots only share a Slicer if built from the same underlying Table source.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-excel-3',
        title: 'Pivot Tables, Formatting & Slicers',
        creator: 'Kevin Stratvert',
        youtubeId: 'Vl0H-qTclOg',
        startSec: 1500,
        endSec: 1980,
        timeRangeLabel: '25:00–33:00',
        durationLabel: '8 min clip',
        keyTakeaway: 'Convert data with Ctrl+T first, then summarize cleanly with Pivot Tables and linked Slicers.',
        microTask: {
          id: 'mt-excel-3',
          prompt: 'Write a structured Excel Table SUM formula summing Orders[Profit].',
          starterCode: `=SUM(Orders[Profit])`,
          expectedOutput: 'Orders[Profit]',
          nudge: 'Table structured references use TableName[ColumnName].',
        },
      },
    ],
    notes: [
      {
        heading: 'Tidy Data Rules for Pivot Tables',
        explanation: 'Every column needs a unique header row, zero merged cells, and one metric grain per row.',
        codeExample: `Date | Track | Region | Hours | Completed`,
        watchOut: 'Subtotals mixed inside raw data double-count inside Pivot aggregations.',
      },
    ],
    starterCode: `=SUM(Orders[Profit])\n=COUNTIFS(Orders[Status], "Completed")`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'excel-capstone',
    language: 'excel',
    indexLabel: '04',
    title: 'Capstone: Interactive KPI Dashboard',
    isCapstone: true,
    estimatedMinutes: 40,
    whyItMatters: 'Combining dynamic arrays, conditional formatting, and Pivot Charts delivers clean spreadsheets.',
    subTopics: [
      {
        id: 'excel-dyn-arrays',
        indexLabel: '04.1',
        title: 'UNIQUE, FILTER & SORT Dynamic Arrays',
        coversSummary: 'Spill formulas (#) in modern Excel',
        items: [
          { label: 'FILTER()', detail: 'Auto-updates live matching table rows' },
        ],
        explanation: 'Generate live top-performer or active-task lists that expand and shrink automatically with data.',
        codeExample: `=SORT(FILTER(B2:D50, D2:D50="Completed"), 2, -1)`,
        watchOut: '#SPILL! occurs if anything blocks the empty cells below a dynamic array formula.',
      },
      {
        id: 'excel-cond-fmt',
        indexLabel: '04.2',
        title: 'Conditional Formatting & Data Bars',
        coversSummary: 'Color scales, custom formula rules',
        items: [
          { label: 'Formula rule', detail: 'Highlight overdue deadlines cleanly automatically' },
        ],
        explanation: 'Reserve color gradients and KPI status highlights for exceptions so important numbers pop.',
        codeExample: `Rule: =$D2="Due Today" -> Soft Amber Highlight`,
        watchOut: 'Avoid rainbow conditional formatting across every single cell.',
      },
      {
        id: 'excel-charts',
        indexLabel: '04.3',
        title: 'Clean KPI Cards & Combo Charts',
        coversSummary: 'Sparklines, column + line combo, zero clutter',
        items: [
          { label: 'Chart hygiene', detail: 'Remove duplicate gridlines and 3D chart effects' },
        ],
        explanation: 'Separate Raw Data, Calculations/Pivots, and Dashboard presentation into three clean tabs.',
        codeExample: `Sheets: 01_Raw_Data -> 02_Pivots -> 03_Dashboard`,
        watchOut: 'Never build raw formulas directly on top of final presentation layout cells.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-excel-4',
        title: 'Charts, Conditional Formatting & Dashboard Polish',
        creator: 'Kevin Stratvert',
        youtubeId: 'Vl0H-qTclOg',
        startSec: 2040,
        endSec: 2520,
        timeRangeLabel: '34:00–42:00',
        durationLabel: '8 min clip',
        keyTakeaway: 'Separate raw data, Pivot/Dynamic Array logic, and crisp KPI charts onto clean tabs.',
        microTask: {
          id: 'mt-excel-4',
          prompt: 'Filter B2:C50 where C2:C50 > 0 and wrap with SORT.',
          starterCode: `=SORT(FILTER(B2:C50, C2:C50>0), 2, -1)`,
          expectedOutput: 'FILTER',
          nudge: 'FILTER(range, include_condition) extracts matching rows cleanly.',
        },
      },
    ],
    notes: [
      {
        heading: 'Three-Tab Workbook Architecture',
        explanation: 'Keep Input Data, Calculation/Pivot tables, and Final Charts on separate tabs for zero breakage.',
        codeExample: `=LET(active, FILTER(Tasks, Tasks[Done]=FALSE), ROWS(active))`,
        watchOut: 'Lock formula and calculation ranges before sharing workbooks with teammates.',
      },
    ],
    starterCode: `=UNIQUE(B2:B100)\n=SORT(FILTER(B2:D50, D2:D50>0), 3, -1)`,
    problems: [],
    externalDrills: [],
  },
];

const REACT_MODULES: CourseModule[] = [
  {
    id: 'react-components',
    language: 'react',
    indexLabel: '01',
    title: 'JSX, Components & Typed Props',
    estimatedMinutes: 35,
    whyItMatters: 'React splits complex UIs into small, reusable functions that accept props and return JSX.',
    subTopics: [
      {
        id: 'react-jsx',
        indexLabel: '01.1',
        title: 'PascalCase Components & JSX',
        coversSummary: 'function Card(), className, {expr}',
        items: [
          { label: 'PascalCase', detail: 'Distinguishes custom React components from HTML tags' },
          { label: '{expr}', detail: 'Embeds JavaScript expressions cleanly inside markup' },
        ],
        explanation: 'Return one root wrapper (or <>...</> Fragment) and use className instead of class.',
        codeExample: `export function CourseBadge({ title }: { title: string }) {\n  return <h3 className="text-white font-bold">{title}</h3>;\n}`,
        watchOut: 'Never render raw objects directly inside JSX—render string or number fields.',
      },
      {
        id: 'react-props',
        indexLabel: '01.2',
        title: 'Passing Data Down via Props',
        coversSummary: 'typed interfaces, read-only props',
        items: [{ label: 'Read-only props', detail: 'Child components never mutate incoming props' }],
        explanation: 'Keep components pure by treating props as immutable inputs.',
        codeExample: `interface LessonRowProps {\n  index: string;\n  title: string;\n}\nexport function LessonRow({ index, title }: LessonRowProps) {\n  return <div>{index}. {title}</div>;\n}`,
        watchOut: 'Prop drilling past 3 levels signals it is time to lift or compose children.',
      },
      {
        id: 'react-lists',
        indexLabel: '01.3',
        title: 'Rendering Lists With Stable Keys',
        coversSummary: '.map(), unique key={item.id}',
        items: [{ label: 'key={mod.id}', detail: 'Helps React preserve state when lists filter' }],
        explanation: 'Use stable IDs like mod.id for list keys rather than array indexes.',
        codeExample: `{chapters.map((ch) => (\n  <LessonRow key={ch.id} index={ch.indexLabel} title={ch.title} />\n))}`,
        watchOut: 'Array index keys break animations and input focus when rows reorder.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-react-1',
        title: 'React Components, JSX & Props',
        creator: 'Bro Code',
        youtubeId: 'CgkZ7MvWUAA',
        startSec: 900,
        endSec: 1320,
        timeRangeLabel: '15:00–22:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Components are functions returning JSX; pass data via typed props and give every mapped item a unique id key.',
        microTask: {
          id: 'mt-react-1',
          prompt: 'Inspect a typed LessonCard component with stable list key.',
          starterCode: `function LessonCard({ id, title }: { id: string; title: string }) {\n  return <article key={id}>{title}</article>;\n}`,
          expectedOutput: 'LessonCard',
          nudge: 'Component names always start with an uppercase letter.',
        },
      },
    ],
    notes: [
      {
        heading: 'Why Stable Keys Matter',
        explanation: 'Stable unique IDs let React diff updated lists accurately without remounting DOM nodes.',
        codeExample: `items.map((item) => <Item key={item.id} {...item} />)`,
        watchOut: 'Never generate random Math.random() keys during render.',
      },
    ],
    starterCode: `interface ChapterCardProps {\n  title: string;\n  lessons: number;\n}\nexport function ChapterCard({ title, lessons }: ChapterCardProps) {\n  return (\n    <div>\n      <h3>{title}</h3>\n      <p>{lessons} lessons</p>\n    </div>\n  );\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'react-state',
    language: 'react',
    indexLabel: '02',
    title: 'useState, Events & Controlled Inputs',
    estimatedMinutes: 40,
    whyItMatters: 'Reactive state powers language tabs, chapter expanders, and live search.',
    subTopics: [
      {
        id: 'react-usestate',
        indexLabel: '02.1',
        title: 'Managing State With useState',
        coversSummary: 'const [active, setActive] = useState(...)',
        items: [{ label: 'Updater fn', detail: 'Use setPrev(p => !p) when toggling state' }],
        explanation: 'State updates trigger fresh renders automatically; pass functional updaters when computing from prior state.',
        codeExample: `const [selectedLang, setSelectedLang] = useState('java');`,
        watchOut: 'Never mutate React state arrays or objects directly.',
      },
      {
        id: 'react-events',
        indexLabel: '02.2',
        title: 'Click Handlers & Controlled Inputs',
        coversSummary: 'onClick, value + onChange',
        items: [{ label: 'Single source', detail: 'React state owns input value cleanly' }],
        explanation: 'Controlled inputs sync typed search queries immediately with filtered lists.',
        codeExample: `<input value={query} onChange={(e) => setQuery(e.target.value)} />`,
        watchOut: 'Always pass a function reference onClick={() => fn()} rather than invoking fn() during render.',
      },
      {
        id: 'react-derived',
        indexLabel: '02.3',
        title: 'Derived State Over Extra useState',
        coversSummary: 'compute filtered lists during render',
        items: [{ label: 'No redundant state', detail: 'Derive filtered chapters from query' }],
        explanation: 'Compute filteredChapters directly from state instead of duplicating it in a second useState.',
        codeExample: `const visible = chapters.filter((c) => c.language === selectedLang);`,
        watchOut: 'Mirroring props or filtered lists into duplicate state causes stale UI bugs.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-react-2',
        title: 'React useState Hook & Event Handling',
        creator: 'Bro Code',
        youtubeId: 'CgkZ7MvWUAA',
        startSec: 3600,
        endSec: 4020,
        timeRangeLabel: '1:00:00–1:07:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Store minimal source-of-truth state with useState and derive filtered views directly during render.',
        microTask: {
          id: 'mt-react-2',
          prompt: 'Toggle chapter completion using functional state update.',
          starterCode: `setCompleted((prev) =>\n  prev.includes(id) ? prev : [...prev, id]\n);`,
          expectedOutput: 'setCompleted',
          nudge: 'Return a brand-new array rather than pushing in place.',
        },
      },
    ],
    notes: [
      {
        heading: 'Minimal State Rule',
        explanation: 'Store only what cannot be computed—such as selectedLanguage and searchQuery.',
        codeExample: `const activeChapters = allChapters.filter(c => c.language === lang);`,
        watchOut: 'Avoid syncing derived data inside useEffect.',
      },
    ],
    starterCode: `const [lang, setLang] = useState<'java' | 'python'>('java');\n// Switch tabs cleanly without reloading the page`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'react-effects',
    language: 'react',
    indexLabel: '03',
    title: 'useEffect, Refs & Cleanup Patterns',
    estimatedMinutes: 35,
    whyItMatters: 'Listening to window resize events or syncing video player resets requires clean lifecycle effects.',
    subTopics: [
      {
        id: 'react-effect-deps',
        indexLabel: '03.1',
        title: 'Dependencies & Cleanup',
        coversSummary: 'useEffect, return cleanup, dependency array',
        items: [{ label: 'Cleanup fn', detail: 'Removes listeners and timers on unmount' }],
        explanation: 'Every window listener or setTimeout added in useEffect should return a cleanup function.',
        codeExample: `useEffect(() => {\n  window.addEventListener('resize', onResize);\n  return () => window.removeEventListener('resize', onResize);\n}, [onResize]);`,
        watchOut: 'Missing dependencies cause stale closures.',
      },
      {
        id: 'react-usememo',
        indexLabel: '03.2',
        title: 'useMemo & useRef',
        coversSummary: 'DOM refs, memoized computations',
        items: [{ label: 'useRef', detail: 'Reads DOM scroll positions without re-rendering' }],
        explanation: 'Use useRef for imperative DOM measurements and scroll controls.',
        codeExample: `const containerRef = useRef<HTMLDivElement | null>(null);`,
        watchOut: 'Never read or mutate ref.current directly inside JSX render output.',
      },
      {
        id: 'react-storage',
        indexLabel: '03.3',
        title: 'Client Storage Hydration',
        coversSummary: 'SSR-safe localStorage inside useEffect',
        items: [{ label: 'Hydration safe', detail: 'Avoid window reads during initial SSR' }],
        explanation: 'Read localStorage inside useEffect so server and initial client HTML match identically.',
        codeExample: `useEffect(() => {\n  const saved = window.localStorage.getItem('track');\n}, []);`,
        watchOut: 'Reading window directly in render triggers React hydration mismatches.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-react-3',
        title: 'useEffect & useRef Explained With Examples',
        creator: 'Bro Code',
        youtubeId: 'CgkZ7MvWUAA',
        startSec: 9000,
        endSec: 9420,
        timeRangeLabel: '2:30:00–2:37:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Reserve useEffect for external synchronization (events, timers, storage) and always clean up listeners.',
        microTask: {
          id: 'mt-react-3',
          prompt: 'Reset scroll position cleanly when active language changes.',
          starterCode: `useEffect(() => {\n  scrollRef.current?.scrollTo({ top: 0 });\n}, [selectedLanguage]);`,
          expectedOutput: 'scrollRef',
          nudge: 'Include selectedLanguage in the dependency array.',
        },
      },
    ],
    notes: [
      {
        heading: 'When You Do Not Need useEffect',
        explanation: 'Filtering arrays, formatting labels, and event handlers belong directly in render or click callbacks—not effects.',
        codeExample: `// Compute during render instead of effect + setState`,
        watchOut: 'Unnecessary effects cause double renders.',
      },
    ],
    starterCode: `useEffect(() => {\n  // Sync external listeners and clean up on unmount\n  return () => {};\n}, []);`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'react-capstone',
    language: 'react',
    indexLabel: '04',
    title: 'Capstone: Language-Organized Course Switcher',
    isCapstone: true,
    estimatedMinutes: 45,
    whyItMatters: 'Combine components, typed state, and filtered chapter lists into a smooth multi-language course workspace.',
    subTopics: [
      {
        id: 'react-cap-arch',
        indexLabel: '04.1',
        title: 'Modular Component Split',
        coversSummary: 'Hero, Language Tabs, Chapter List, Video Stage',
        items: [{ label: 'Single responsibility', detail: 'Each file focuses on one UI concern' }],
        explanation: 'Separating data models, chapter views, and video player keeps React files maintainable.',
        codeExample: `<CourseHero track={meta} />\n<ChapterList chapters={modules} />`,
        watchOut: 'Avoid passing massive untyped objects everywhere.',
      },
      {
        id: 'react-cap-nav',
        indexLabel: '04.2',
        title: 'History Stack Navigation',
        coversSummary: 'snapshot stack, back button support',
        items: [{ label: 'LIFO stack', detail: 'Steps cleanly back through visited sections' }],
        explanation: 'Push navigation snapshots on transitions so clicking Back pops cleanly without extra network flicker.',
        codeExample: `setStack((prev) => prev.slice(0, -1));`,
        watchOut: 'Deduplicate identical consecutive snapshots before pushing.',
      },
      {
        id: 'react-cap-a11y',
        indexLabel: '04.3',
        title: 'Keyboard & ARIA Accessibility',
        coversSummary: 'aria-pressed, aria-label, focus-visible',
        items: [{ label: 'Button elements', detail: 'Native <button> supports Enter and Space' }],
        explanation: 'Use semantic buttons and ARIA states on interactive language tabs and chapter accordions.',
        codeExample: `<button type="button" aria-pressed={active}>{lang.name}</button>`,
        watchOut: 'Clickable divs without role/tabIndex lock out keyboard users.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-react-4',
        title: 'Structuring Multi-View React Interfaces',
        creator: 'Bro Code',
        youtubeId: 'CgkZ7MvWUAA',
        startSec: 12900,
        endSec: 13320,
        timeRangeLabel: '3:35:00–3:42:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Clean React apps separate typed state, focused presentational components, and accessible navigation.',
        microTask: {
          id: 'mt-react-4',
          prompt: 'Compose a language-switched course view with accessible buttons.',
          starterCode: `<section aria-label="Course Tracks">\n  {tracks.map((t) => <TrackSection key={t.id} track={t} />)}\n</section>`,
          expectedOutput: 'TrackSection',
          nudge: 'Give every track its own unique key.',
        },
      },
    ],
    notes: [
      {
        heading: 'Accessible Custom Controls',
        explanation: 'Prefer native <button> and <a href> elements over click-bound divs.',
        codeExample: `<button type="button" aria-expanded={open}>Chapter 01</button>`,
        watchOut: 'Always include type="button" outside forms.',
      },
    ],
    starterCode: `export function CourseDirectory({ tracks }: { tracks: string[] }) {\n  return <div>{tracks.map((t) => <section key={t}>{t}</section>)}</div>;\n}`,
    problems: [],
    externalDrills: [],
  },
];

const CPP_MODULES: CourseModule[] = [
  {
    id: 'cpp-basics',
    language: 'cpp',
    indexLabel: '01',
    title: 'Types, Fast I/O & Namespaces',
    estimatedMinutes: 35,
    whyItMatters: 'C++ combines strict compile-time types with lightning-fast console performance.',
    subTopics: [
      {
        id: 'cpp-io',
        indexLabel: '01.1',
        title: 'cin, cout & Fast I/O',
        coversSummary: 'std::cout, ios::sync_with_stdio(false)',
        items: [{ label: '\\n over endl', detail: 'Avoids flushing stdout every line' }],
        explanation: 'Prefer "\\n" over std::endl inside loops to keep contest programs fast.',
        codeExample: `#include <iostream>\nint main() {\n  std::cout << "Hello C++" << "\\n";\n  return 0;\n}`,
        watchOut: 'Always initialize local int variables before reading them.',
      },
      {
        id: 'cpp-types',
        indexLabel: '01.2',
        title: 'int, long long & auto',
        coversSummary: 'long long for 10^18, double, string',
        items: [{ label: 'long long', detail: 'Prevents 32-bit overflow past 2e9' }],
        explanation: 'Reach for long long whenever multiplying large integers.',
        codeExample: `long long total = 100000LL * 100000LL;`,
        watchOut: 'Multiplying two ints overflows BEFORE assigning into a long long unless cast.',
      },
      {
        id: 'cpp-control',
        indexLabel: '01.3',
        title: 'Loops & Conditionals',
        coversSummary: 'for, while, range-based for',
        items: [{ label: 'for (auto x : vec)', detail: 'Clean element iteration' }],
        explanation: 'Range-based for loops eliminate off-by-one indexing bugs.',
        codeExample: `for (int i = 1; i <= 5; i++) std::cout << i << " ";`,
        watchOut: 'Check loop bounds (< n vs <= n) carefully.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-cpp-1',
        title: 'C++ Variables, Types & Console Output',
        creator: 'Bro Code',
        youtubeId: '-TkoO8Z07hI',
        startSec: 420,
        endSec: 840,
        timeRangeLabel: '07:00–14:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Declare explicit types, initialize counters cleanly, and prefer "\\n" with cout.',
        microTask: {
          id: 'mt-cpp-1',
          prompt: 'Review safe long long multiplication in C++.',
          starterCode: `#include <iostream>\nint main() {\n  long long a = 100000;\n  std::cout << a * a << "\\n";\n}`,
          expectedOutput: 'long long',
          nudge: 'Use 1LL * intA * intB to widen types safely.',
        },
      },
    ],
    notes: [
      {
        heading: 'Preventing Integer Overflow',
        explanation: '32-bit int caps near 2.14e9; switch to long long early.',
        codeExample: `long long prod = 1LL * x * y;`,
        watchOut: 'Overflow triggers undefined behavior in signed C++ integers.',
      },
    ],
    starterCode: `#include <iostream>\nint main() {\n  std::cout << "CodeNapkin C++ Track\\n";\n  return 0;\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'cpp-functions-refs',
    language: 'cpp',
    indexLabel: '02',
    title: 'Functions, References & const&',
    estimatedMinutes: 35,
    whyItMatters: 'Passing vectors or strings by reference avoids expensive hidden copies.',
    subTopics: [
      {
        id: 'cpp-pass-ref',
        indexLabel: '02.1',
        title: 'Pass by Value vs Reference (&)',
        coversSummary: 'int& x, in-place mutation',
        items: [{ label: 'T&', detail: 'Refers directly to caller variable without copying' }],
        explanation: 'Use & when a function needs to swap or update caller values cleanly.',
        codeExample: `void addBonus(int& score) { score += 10; }`,
        watchOut: 'Pass large containers as const std::vector<int>& when read-only.',
      },
      {
        id: 'cpp-const-ref',
        indexLabel: '02.2',
        title: 'Read-Only const References',
        coversSummary: 'const std::string&',
        items: [{ label: 'const&', detail: 'Zero-copy read safety' }],
        explanation: 'Read-only parameters gain speed without risking accidental edits.',
        codeExample: `void greet(const std::string& name) { std::cout << name; }`,
        watchOut: 'Always mark unmodified reference parameters const.',
      },
      {
        id: 'cpp-overload',
        indexLabel: '02.3',
        title: 'Helper Decomposition',
        coversSummary: 'clean small helpers above main()',
        items: [{ label: 'declarations', detail: 'Define helpers before main()' }],
        explanation: 'Declare pure helpers above main() so everything compiles in one pass.',
        codeExample: `int clamp(int v, int lo, int hi) { return v < lo ? lo : (v > hi ? hi : v); }`,
        watchOut: 'Ensure non-void helpers return along all code paths.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-cpp-2',
        title: 'C++ Pass by Value vs Pass by Reference',
        creator: 'Bro Code',
        youtubeId: '-TkoO8Z07hI',
        startSec: 9600,
        endSec: 10020,
        timeRangeLabel: '2:40:00–2:47:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Use & references to mutate variables or const& to avoid copying large vectors and strings.',
        microTask: {
          id: 'mt-cpp-2',
          prompt: 'Inspect a zero-copy const reference helper signature.',
          starterCode: `int countDone(const std::vector<int>& arr) {\n  int c = 0;\n  for (int x : arr) if (x > 0) c++;\n  return c;\n}`,
          expectedOutput: 'const',
          nudge: 'const& guarantees arr is never copied or modified.',
        },
      },
    ],
    notes: [
      {
        heading: 'Always Use const& for Strings & Vectors',
        explanation: 'Passing std::vector<int> by value copies every element in O(N).',
        codeExample: `int sum(const std::vector<int>& v);`,
        watchOut: 'Never return a reference to a local variable created inside a function.',
      },
    ],
    starterCode: `#include <iostream>\nvoid increment(int& x) { x += 5; }\nint main() {\n  int score = 20;\n  increment(score);\n  std::cout << score << "\\n";\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'cpp-vectors-stl',
    language: 'cpp',
    indexLabel: '03',
    title: 'std::vector, Pairs & STL Sorting',
    estimatedMinutes: 45,
    whyItMatters: 'Vectors, pairs, and std::sort power nearly every C++ DSA solution.',
    subTopics: [
      {
        id: 'cpp-vector',
        indexLabel: '03.1',
        title: 'Dynamic Arrays With std::vector',
        coversSummary: 'push_back, size(), back()',
        items: [{ label: 'push_back', detail: 'Amortized O(1) append' }],
        explanation: 'Prefer std::vector over raw C arrays for dynamic sizing and bounds safety.',
        codeExample: `std::vector<int> scores = {75, 92, 84};\nscores.push_back(96);`,
        watchOut: 'Check !vec.empty() before calling vec.back() or vec[0].',
      },
      {
        id: 'cpp-sort',
        indexLabel: '03.2',
        title: 'std::sort & Iterators',
        coversSummary: 'sort(v.begin(), v.end())',
        items: [{ label: 'O(N log N)', detail: 'Guaranteed fast sorting' }],
        explanation: 'Include <algorithm> to sort any vector cleanly in ascending or descending order.',
        codeExample: `std::sort(scores.begin(), scores.end());`,
        watchOut: 'Subtracting sizes like (int)v.size() - 1 safely avoids unsigned underflow.',
      },
      {
        id: 'cpp-map-set',
        indexLabel: '03.3',
        title: 'unordered_map & unordered_set',
        coversSummary: 'O(1) frequency counting',
        items: [{ label: 'freq[x]++', detail: 'Counts occurrences cleanly' }],
        explanation: 'Hash maps turn O(N^2) lookups into instant O(N) linear passes.',
        codeExample: `std::unordered_map<int, int> freq;\nfreq[42]++;`,
        watchOut: 'Use .count(key) before reading if you do not want default zero-insertion.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-cpp-3',
        title: 'C++ Vectors, Arrays & STL Patterns',
        creator: 'Bro Code',
        youtubeId: '-TkoO8Z07hI',
        startSec: 7200,
        endSec: 7620,
        timeRangeLabel: '2:00:00–2:07:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'std::vector gives dynamic bounds-aware arrays paired seamlessly with std::sort and hash maps.',
        microTask: {
          id: 'mt-cpp-3',
          prompt: 'Sort a vector of chapter durations ascending.',
          starterCode: `#include <algorithm>\n#include <vector>\nstd::vector<int> mins = {45, 30, 35};\nstd::sort(mins.begin(), mins.end());`,
          expectedOutput: 'std::sort',
          nudge: 'Pass .begin() and .end() iterators to std::sort.',
        },
      },
    ],
    notes: [
      {
        heading: 'Unsigned size() Pitfall',
        explanation: 'vec.size() returns size_t (unsigned). On an empty vector, vec.size() - 1 wraps to a giant number!',
        codeExample: `for (int i = 0; i < (int)v.size() - 1; i++) {}`,
        watchOut: 'Cast size() to int before subtracting.',
      },
    ],
    starterCode: `#include <algorithm>\n#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> v = {40, 20, 35};\n  std::sort(v.begin(), v.end());\n  std::cout << v[0] << "\\n";\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'cpp-capstone',
    language: 'cpp',
    indexLabel: '04',
    title: 'Capstone: Contest Two-Pointer Toolkit',
    isCapstone: true,
    estimatedMinutes: 45,
    whyItMatters: 'Combine sorted vectors, two pointers, and O(1) helpers into clean interview solutions.',
    subTopics: [
      {
        id: 'cpp-two-ptr',
        indexLabel: '04.1',
        title: 'Two-Pointer Technique',
        coversSummary: 'left = 0, right = n - 1',
        items: [{ label: 'O(N) scan', detail: 'Shrinks search window from both ends' }],
        explanation: 'Sorted arrays let left and right pointers find target pairs in linear time.',
        codeExample: `int l = 0, r = (int)v.size() - 1;\nwhile (l < r) { /* step */ l++; r--; }`,
        watchOut: 'Guard empty vectors before setting right = size - 1.',
      },
      {
        id: 'cpp-struct',
        indexLabel: '04.2',
        title: 'Clean Structs',
        coversSummary: 'struct Lesson { string title; int mins; }',
        items: [{ label: 'Custom structs', detail: 'Groups related fields cleanly' }],
        explanation: 'Pair structs with custom lambdas inside std::sort for readable domain logic.',
        codeExample: `struct Chapter { int idx; int mins; };`,
        watchOut: 'Keep struct members simple value types.',
      },
      {
        id: 'cpp-complexity',
        indexLabel: '04.3',
        title: 'Time & Space Checklist',
        coversSummary: '10^8 ops/sec budget',
        items: [{ label: 'N <= 10^5', detail: 'Target O(N) or O(N log N)' }],
        explanation: 'Estimate operations against N constraints before writing nested loops.',
        codeExample: `// Prefer O(N log N) over O(N^2) when N = 100,000`,
        watchOut: 'Always pass vectors by const& inside loops.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-cpp-4',
        title: 'Putting C++ Algorithms & Structs Together',
        creator: 'Bro Code',
        youtubeId: '-TkoO8Z07hI',
        startSec: 16200,
        endSec: 16620,
        timeRangeLabel: '4:30:00–4:37:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Sorted vectors, structs, and two-pointer scans form the core toolkit for competitive programming.',
        microTask: {
          id: 'mt-cpp-4',
          prompt: 'Verify a sorted two-sum pair helper.',
          starterCode: `bool hasPair(const std::vector<int>& a, int target) {\n  int l = 0, r = (int)a.size() - 1;\n  while (l < r) {\n    int s = a[l] + a[r];\n    if (s == target) return true;\n    if (s < target) l++; else r--;\n  }\n  return false;\n}`,
          expectedOutput: 'while (l < r)',
          nudge: 'Array must be sorted first for two pointers to hold.',
        },
      },
    ],
    notes: [
      {
        heading: 'Fast C++ Contest Template',
        explanation: 'Disable stdio sync once at the top of main for crisp I/O throughput.',
        codeExample: `std::ios::sync_with_stdio(false);\nstd::cin.tie(nullptr);`,
        watchOut: 'Do not mix printf with std::cout after unsyncing.',
      },
    ],
    starterCode: `#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> mins = {15, 30, 45};\n  int sum = 0;\n  for (int m : mins) sum += m;\n  std::cout << sum << "\\n";\n}`,
    problems: [],
    externalDrills: [],
  },
];

const C_MODULES: CourseModule[] = [
  {
    id: 'c-basics',
    language: 'c',
    indexLabel: '01',
    title: 'Compilation, printf & Primitive Types',
    estimatedMinutes: 35,
    whyItMatters: 'C teaches how computers actually represent numbers, characters, and memory bytes.',
    subTopics: [
      {
        id: 'c-printf',
        indexLabel: '01.1',
        title: 'Format Specifiers in printf',
        coversSummary: '%d, %lf, %c, %s',
        items: [{ label: '%d / %s', detail: 'Matches integer and string placeholders' }],
        explanation: 'Match every % specifier accurately to the type of argument passed to printf.',
        codeExample: `#include <stdio.h>\nint main(void) {\n  int lessons = 12;\n  printf("C Track: %d lessons\\n", lessons);\n  return 0;\n}`,
        watchOut: 'Mismatched format specifiers trigger undefined output.',
      },
      {
        id: 'c-sizeof',
        indexLabel: '01.2',
        title: 'Memory Sizes With sizeof',
        coversSummary: 'sizeof(int), char 1 byte',
        items: [{ label: 'sizeof', detail: 'Reports exact byte footprint at compile time' }],
        explanation: 'Understanding byte sizes explains array offsets and pointer steps.',
        codeExample: `printf("int bytes: %zu\\n", sizeof(int));`,
        watchOut: 'Use %zu for printing sizeof results.',
      },
      {
        id: 'c-loops',
        indexLabel: '01.3',
        title: 'Control Flow & Loops',
        coversSummary: 'for, while, break',
        items: [{ label: 'clear bounds', detail: 'Check < N strictly on zero-indexed arrays' }],
        explanation: 'Explicit bounds protect C programs from out-of-range memory reads.',
        codeExample: `for (int i = 0; i < 4; i++) printf("%d ", i);`,
        watchOut: 'Every C statement ends with a semicolon (;).',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-c-1',
        title: 'C Format Specifiers, Variables & Memory',
        creator: 'Bro Code',
        youtubeId: '87SH2Cn0s9A',
        startSec: 420,
        endSec: 840,
        timeRangeLabel: '07:00–14:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'C gives direct visibility into memory sizes and strict format specifiers like %d, %f, and %s.',
        microTask: {
          id: 'mt-c-1',
          prompt: 'Inspect printf formatting with an integer and float.',
          starterCode: `#include <stdio.h>\nint main(void) {\n  int chapters = 4;\n  printf("Chapters: %d\\n", chapters);\n  return 0;\n}`,
          expectedOutput: 'printf',
          nudge: 'Match %d with int values.',
        },
      },
    ],
    notes: [
      {
        heading: 'Format Specifier Reference',
        explanation: '%d = int, %lld = long long, %.2f = 2-decimal float/double, %s = char*.',
        codeExample: `printf("%.1f hrs\\n", 3.5);`,
        watchOut: 'Never pass an unvalidated user string directly as the format string to printf(str).',
      },
    ],
    starterCode: `#include <stdio.h>\nint main(void) {\n  printf("CodeNapkin C Track\\n");\n  return 0;\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'c-arrays-strings',
    language: 'c',
    indexLabel: '02',
    title: 'Static Arrays & Null-Terminated Strings',
    estimatedMinutes: 40,
    whyItMatters: 'In C, strings are simply char arrays ending with a sentinel null byte (\\0).',
    subTopics: [
      {
        id: 'c-array-len',
        indexLabel: '02.1',
        title: 'Arrays & Passed Lengths',
        coversSummary: 'int arr[], pass int n separately',
        items: [{ label: 'Explicit n', detail: 'Arrays decay to pointers when passed to functions' }],
        explanation: 'Always pass array length n alongside the array pointer.',
        codeExample: `int sum(const int arr[], int n) {\n  int s = 0; for (int i = 0; i < n; i++) s += arr[i]; return s;\n}`,
        watchOut: 'Never rely on sizeof(arr) inside a helper function parameter—it returns pointer size.',
      },
      {
        id: 'c-null-char',
        indexLabel: '02.2',
        title: 'The Null Terminator (\\0)',
        coversSummary: 'char s[], strlen, buffer + 1',
        items: [{ label: '\\0 byte', detail: 'Marks where string data stops in memory' }],
        explanation: 'Allocate N + 1 bytes when storing an N-character C string.',
        codeExample: `char lang[8] = "C Lang"; // needs space for trailing '\\0'`,
        watchOut: 'Missing the null byte causes string functions to read past buffer bounds.',
      },
      {
        id: 'c-string-h',
        indexLabel: '02.3',
        title: 'Safe String Inspection',
        coversSummary: 'strlen, strcmp == 0',
        items: [{ label: 'strcmp == 0', detail: 'Zero means two strings are identical' }],
        explanation: 'Compare C strings with strcmp(a, b) == 0 instead of ==.',
        codeExample: `if (strcmp(lang, "C") == 0) { /* equal */ }`,
        watchOut: '== compares memory addresses rather than string characters.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-c-2',
        title: 'C Arrays, Strings & Null Terminators',
        creator: 'Bro Code',
        youtubeId: '87SH2Cn0s9A',
        startSec: 5700,
        endSec: 6120,
        timeRangeLabel: '1:35:00–1:42:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'C strings end with \\0 and compare via strcmp(a, b) == 0; always pass array lengths explicitly.',
        microTask: {
          id: 'mt-c-2',
          prompt: 'Check array bounds and explicit length passing.',
          starterCode: `int countPassed(const int s[], int n) {\n  int ok = 0;\n  for (int i = 0; i < n; i++) if (s[i] >= 70) ok++;\n  return ok;\n}`,
          expectedOutput: 'countPassed',
          nudge: 'Loop stops strictly at i < n.',
        },
      },
    ],
    notes: [
      {
        heading: 'Arrays Decay to Pointers',
        explanation: 'Inside a function, int arr[] behaves as int* arr; pass int len every time.',
        codeExample: `void printAll(const int* a, int len);`,
        watchOut: 'Stay inside [0, len - 1] strictly.',
      },
    ],
    starterCode: `#include <stdio.h>\nint main(void) {\n  int mins[] = {30, 40, 35};\n  printf("First chapter: %d mins\\n", mins[0]);\n  return 0;\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'c-pointers',
    language: 'c',
    indexLabel: '03',
    title: 'Addresses (&) & Pointers (*)',
    estimatedMinutes: 45,
    whyItMatters: 'Pointers demystify memory addresses, swap routines, and dynamic data structures.',
    subTopics: [
      {
        id: 'c-addr',
        indexLabel: '03.1',
        title: 'Address-of (&) & Dereference (*)',
        coversSummary: 'int* p = &x, *p',
        items: [{ label: '&x', detail: 'Reads the memory address holding x' }, { label: '*p', detail: 'Reads or updates the value at p' }],
        explanation: 'A pointer stores a memory address; dereferencing *p reads the value stored there.',
        codeExample: `int x = 10;\nint* p = &x;\n*p = 25; // x is now 25`,
        watchOut: 'Initialize every pointer to an address or NULL before dereferencing.',
      },
      {
        id: 'c-swap',
        indexLabel: '03.2',
        title: 'Swapping Values Across Scopes',
        coversSummary: 'swap(int* a, int* b)',
        items: [{ label: 'In-place swap', detail: 'Updates caller stack variables directly' }],
        explanation: 'Passing pointers lets helper functions update multiple variables at once.',
        codeExample: `void swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }`,
        watchOut: 'Guard against NULL pointers before dereferencing.',
      },
      {
        id: 'c-ptr-arith',
        indexLabel: '03.3',
        title: 'Pointer Stepping in Arrays',
        coversSummary: '*(arr + i) == arr[i]',
        items: [{ label: 'Scaled step', detail: 'p + 1 jumps sizeof(*p) bytes automatically' }],
        explanation: 'Incrementing an int* steps by 4 bytes automatically, matching array indexing.',
        codeExample: `int nums[] = {10, 20, 30};\nprintf("%d\\n", *(nums + 2)); // 30`,
        watchOut: 'Never dereference pointers past one-past-the-end of an array.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-c-3',
        title: 'C Memory Addresses & Pointers Visualized',
        creator: 'Bro Code',
        youtubeId: '87SH2Cn0s9A',
        startSec: 11100,
        endSec: 11520,
        timeRangeLabel: '3:05:00–3:12:00',
        durationLabel: '7 min clip',
        keyTakeaway: '& reads an address and * follows a pointer to the underlying value—unlocking swaps and dynamic memory.',
        microTask: {
          id: 'mt-c-3',
          prompt: 'Verify pointer swap logic using temp variable.',
          starterCode: `void swap(int* a, int* b) {\n  int tmp = *a;\n  *a = *b;\n  *b = tmp;\n}`,
          expectedOutput: 'swap',
          nudge: 'Dereference *a and *b inside swap.',
        },
      },
    ],
    notes: [
      {
        heading: 'Always Initialize Pointers',
        explanation: 'Uninitialized wild pointers point to random addresses; set int* p = NULL; if unassigned.',
        codeExample: `int* p = NULL;\nif (p != NULL) { /* safe */ }`,
        watchOut: 'Dereferencing NULL crashes cleanly rather than silently corrupting memory.',
      },
    ],
    starterCode: `#include <stdio.h>\nint main(void) {\n  int val = 42;\n  int* ptr = &val;\n  *ptr += 8;\n  printf("Updated via pointer: %d\\n", val);\n  return 0;\n}`,
    problems: [],
    externalDrills: [],
  },
  {
    id: 'c-capstone',
    language: 'c',
    indexLabel: '04',
    title: 'Capstone: Dynamic Structs & Ledger',
    isCapstone: true,
    estimatedMinutes: 45,
    whyItMatters: 'Structs, malloc/free, and pointers together build real systems programs.',
    subTopics: [
      {
        id: 'c-struct',
        indexLabel: '04.1',
        title: 'typedef struct Records',
        coversSummary: 'struct Lesson, -> arrow operator',
        items: [{ label: 'p->mins', detail: 'Accesses struct fields through a pointer' }],
        explanation: 'Use dot (s.title) on struct values and arrow (p->title) on struct pointers.',
        codeExample: `typedef struct { int id; int mins; } Chapter;\nChapter c = {1, 35};`,
        watchOut: 'Remember the semicolon after a struct definition brace.',
      },
      {
        id: 'c-malloc',
        indexLabel: '04.2',
        title: 'malloc() & free() Discipline',
        coversSummary: 'heap allocation, NULL check, free()',
        items: [{ label: '1-to-1 free', detail: 'Every malloc pairs with exactly one free' }],
        explanation: 'Check malloc != NULL and free allocated blocks when finished.',
        codeExample: `int* buf = malloc(4 * sizeof(int));\nif (buf) { buf[0] = 10; free(buf); }`,
        watchOut: 'Never read or free memory a second time after free(buf).',
      },
      {
        id: 'c-modular',
        indexLabel: '04.3',
        title: 'Header (.h) & Source Split',
        coversSummary: 'include guards, clean prototypes',
        items: [{ label: '#ifndef', detail: 'Prevents duplicate header inclusion' }],
        explanation: 'Expose clean function prototypes in .h files and implementations in .c files.',
        codeExample: `#ifndef COURSE_H\n#define COURSE_H\nint sum_chapters(const int* mins, int n);\n#endif`,
        watchOut: 'Keep static helpers private inside .c files.',
      },
    ],
    videoCheckpoints: [
      {
        id: 'cp-c-4',
        title: 'C Structs, Typedef & Dynamic Memory',
        creator: 'Bro Code',
        youtubeId: '87SH2Cn0s9A',
        startSec: 9300,
        endSec: 9720,
        timeRangeLabel: '2:35:00–2:42:00',
        durationLabel: '7 min clip',
        keyTakeaway: 'Combine typedef struct records with checked malloc/free to manage structured collections cleanly.',
        microTask: {
          id: 'mt-c-4',
          prompt: 'Check safe heap allocation and free pairing.',
          starterCode: `int* items = malloc(3 * sizeof(int));\nif (items != NULL) {\n  items[0] = 35;\n  free(items);\n}`,
          expectedOutput: 'free(items)',
          nudge: 'Always check items != NULL before writing.',
        },
      },
    ],
    notes: [
      {
        heading: 'Zero-Leak Rule',
        explanation: 'Set pointers to NULL right after free(ptr) to avoid dangling pointer bugs.',
        codeExample: `free(ptr);\nptr = NULL;`,
        watchOut: 'Every allocated block needs a clear owner responsible for freeing it.',
      },
    ],
    starterCode: `#include <stdio.h>\ntypedef struct { int ch; int mins; } LessonMeta;\nint main(void) {\n  LessonMeta m = {1, 35};\n  printf("Ch %d: %d mins\\n", m.ch, m.mins);\n  return 0;\n}`,
    problems: [],
    externalDrills: [],
  },
];

export const EXTENDED_MODULES_MAP: Record<
  Exclude<CourseLanguageId, 'java' | 'python'>,
  CourseModule[]
> = {
  html: HTML_MODULES,
  css: CSS_MODULES,
  javascript: JS_MODULES,
  sql: SQL_MODULES,
  mysql: MYSQL_MODULES,
  excel: EXCEL_MODULES,
  react: REACT_MODULES,
  cpp: CPP_MODULES,
  c: C_MODULES,
};

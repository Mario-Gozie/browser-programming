# Lecture 02 – Semantic HTML & Structure

## 1. What I implemented this lecture
- Created a semantic HTML portfolio page with all required sections
- Implemented header with name (h1) and personal information
- Built portfolio section with images, iframe video, and project links
- Created areas of interest section with structured lists
- Added footer with social media links
- Included all accessibility features: skip link, alt text, semantic elements

## 2. Semantic decisions I made (REQUIRED)

### Decision 1
- **Element(s) used:** `<header>`, `<h1>`, `<main>`
- **Where in the page:** Top section containing my name and introduction
- **Why this element is semantically correct:** `<header>` is the correct element for introductory content at the top of a page or section. `<h1>` is used exactly once for the main page title (my name). `<main>` wraps the primary content, helping assistive technologies identify the main content area.

### Decision 2
- **Element(s) used:** `<section>` with nested `<article>` elements
- **Where in the page:** Portfolio section containing multiple projects
- **Why this element is semantically correct:** `<section>` groups thematically related content (all portfolio projects). Each project is an `<article>` because they are independent, self-contained pieces of content that could be distributed separately. This provides a clear document outline.

### Decision 3
- **Element(s) used:** `<figure>` and `<figcaption>`
- **Where in the page:** Around images and iframe video in portfolio
- **Why this element is semantically correct:** `<figure>` is designed for self-contained content like images, videos, or diagrams that are referenced from the main content. `<figcaption>` provides an accessible caption that is programmatically linked to its figure, better than using a regular paragraph for captions.

---

## 3. Accessibility considerations
- **Skip link:** Added `<a href="#main-content">Skip to content</a>` at the very top for keyboard and screen reader users to bypass repetitive content
- **Alt text:** Provided descriptive alt text for all images explaining what they show and their context
- **Heading hierarchy:** Used proper h1 → h2 → h3 structure for logical document outline
- **Semantic landmarks:** Used `<header>`, `<main>`, `<nav>`, `<footer>` for easy navigation by screen readers
- **Iframe title:** Added descriptive title attribute to the embedded YouTube iframe
- **Link attributes:** Used `rel="noopener"` on external links for security and accessibility

**How they improve usability:** These features make the page usable for people with disabilities, improve keyboard navigation, help screen reader users understand content structure, and make the site more navigable for everyone.

---

## 4. What I learned
- The importance of semantic HTML for accessibility and SEO
- How to structure documents with proper heading hierarchy
- When to use specific semantic elements like `<article>` vs `<section>`
- How to make embedded content accessible
- The role of semantic markup in creating a logical document outline
- How to build a complete page without any CSS styling

## 5. What I still need to improve
- Need more practice with complex semantic structures
- Should learn more about ARIA attributes for advanced accessibility
- Need to understand how different screen readers interpret semantic markup
- Should explore more HTML5 semantic elements like `<time>`, `<mark>`, `<details>`
- Need to practice creating accessible forms and tables

## 6. Notes about AI usage (if any)
- **Tool used:** AI assistant for initial structure guidance
- **What I accepted as-is:** Basic semantic structure recommendations and element usage patterns
- **What I modified manually:** 
  - All personal information (name, interests, details)
  - Specific content about my Linux Mint Cinnamon environment
  - Customized project descriptions and interests
  - Adjusted heading hierarchy to match my content
  - Modified all links and references
  - Rewrote the entire README with my specific implementation details
  - Ensured all assignment requirements were met
  - Tested the HTML structure manually
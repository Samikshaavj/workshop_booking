
# Workshop Booking Platform

A high-end, editorial-inspired workshop booking application. This project transforms a standard functional grid into a sophisticated, fashion-forward experience for students, utilizing modern React and Tailwind CSS.

## Design Principles & Improvements

The primary goal was to move away from "utility-first" design toward **"editorial-first" design**. My improvements were guided by the following principles:

* **Sophisticated Visual Hierarchy:** I replaced standard rectangular containers with **arched masks** and asymmetrical layouts. This creates a tactile, magazine-like feel that separates the platform from generic educational tools.
* **High-Contrast Typography:** I utilized a "Serif for Emotion, Sans for Action" approach. Italicized serifs are used for workshop titles to evoke elegance, while bold, wide-tracked sans-serif fonts are used for metadata to ensure legibility.
* **Muted, Natural Palette:** Moving away from digital blues to a palette of **Cream (#F9F6F3)**, **Deep Navy (#1A3A4A)**, and **Terracotta (#C57B57)** to create a premium, calm learning environment.
* **Intentional White Space:** By increasing the "breathing room" between cards and sections, the interface feels curated rather than cluttered.

## Responsiveness Across Devices

Ensuring the "Editorial" look didn't break on smaller screens required a mobile-first fluid strategy:

* **Adaptive Grid Scaling:** I utilized Tailwind’s responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`). On mobile, the arched cards stack vertically to maintain their aspect ratio and legibility.
* **Dynamic Navigation:** The top navigation switches from a wide-tracked horizontal menu to a minimalist brand-centered view on mobile, prioritizing the "Sign In" action.
* **Relative Units:** Using `aspect-ratio` containers for the images ensures that the arched design maintains its specific geometry regardless of the screen width.

## Trade-offs: Design vs. Performance

* **Custom Shapes vs. CSS Complexity:** I used `rounded-t-full` and high-value border-radius properties to achieve the "arch" look instead of importing heavy SVG masks. This keeps the DOM light while achieving the same visual result.
* **Web Font Loading:** To maintain the editorial look, serif fonts are necessary. The trade-off is a slight increase in initial load time, which I mitigated by using system-font fallbacks to prevent Layout Shift (CLS).
* **Animation Weight:** I opted for CSS-based transitions (e.g., `group-hover:translate-x-1`) over heavy JavaScript animation libraries (like Framer Motion) to ensure the site remains snappy on low-end mobile devices.

## Challenges & Approach

**The Challenge:** Making a functional "booking" card feel like a "luxury fashion" card without losing critical information (date, level, location).

**The Approach:**
1.  **Deconstruction:** I analyzed fashion UI references to identify what makes them look "premium" (thin borders, italicized text, floating badges).
2.  **Information Layering:** Instead of a list of details, I "layered" the information. The Date became a glassmorphic overlay on the image, and the "Level" became a high-contrast badge in the top corner.
3.  **Iteration:** I initially used a standard button, but it looked too "app-like." I pivoted to a **minimalist underline link** ("Reserve Spot") with a tracking animation, which felt more aligned with a high-end studio aesthetic.

---

## Tech Stack
* **React** (Functional Components)
* **Tailwind CSS** (Styling & Layout)
* **Lucide React / Heroicons** (Iconography)

## Getting Started
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Start the development server: `npm run dev`.
<img width="1482" height="905" alt="image" src="https://github.com/user-attachments/assets/1aec22b5-d9f2-401b-b1f7-f4b84ef5b908" />
<img width="1433" height="897" alt="image" src="https://github.com/user-attachments/assets/775e7289-b021-421a-84fc-7f694b596d65" />
<img width="1479" height="894" alt="image" src="https://github.com/user-attachments/assets/b4ceb20e-4462-4ff1-bbbf-7e2d371724ec" />

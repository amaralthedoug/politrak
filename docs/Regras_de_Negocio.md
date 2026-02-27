# Business Rules - Central Document - Politrack

This document consolidates the main business rules extracted from the product, design, and engineering specifications of the Politrack platform. It serves as a quick reference guide for the development and product teams.

---

## 1. Interface and Design Guidelines (Global Rules)

*   **Mandatory Responsiveness:** The application must be fully fluid, always ensuring adequate rendering and native/mobile and desktop screen versions.
*   **Visual DNA (Twitter/X Aesthetic):**
    *   **Shapes:** 100% rounded buttons ("Pill-Shape"). Menus, Cards, and Modals have `border-radius: 16px`.
    *   **Icons and Borders:** "Stroke" line style (thin, 1.5px to 2px), not filled by default. Separations made through lines/borders in Light Gray (`#EFF3F4`). Near-total absence of drop shadows, favoring flat design.
    *   **Colors:** White/black background, gray/secondary text. Use **Blue/Black** exclusively for primary Call-to-Actions (CTAs), and **Green/Red** for semantic data categorization (Profit/Expense, Yes/No, Positive/Negative).
    *   **Typography:** Only robust and legible Sans-Serif typography (e.g., Inter/Chirp).
*   **Default Interaction Behavior:** Every button or clickable area must display a `pointer` cursor on _hover_ events.
*   **Mockup Restrictions:** The use of *Lorem Ipsum* in prototypes and development is strictly prohibited. Real-scope or simulated theme-appropriate data must be used (e.g., "PEC 45", "Senator Silva"). The platform is for data consumption (no decorative "noise").

---

## 2. Shell and Navigation (Physical Structure)

*   **Desktop Structure (3 Fixed Columns):** Primary Navigation on the left, Feed/Content Consumption in the center, and Context/Search/Trending on the right.
*   **Mobile Structure:** Top Navigation (Top Bar) with logo and account access, and Bottom Navigation (Bottom Bar) with quick-access icons for main sections.
*   **Layout Immutability:** Users cannot customize menu order, hide columns, or resize the base system structure.

---

## 3. Access and Identity (Authentication and Account)

*   **Authentication Methods:** Access is provided through Classic Credentials (Email/Password) or Social Login (Google, Apple, Meta, X/Twitter).
*   **Session Verification:** The system will require extra security steps ("login challenge") if it detects access from a New (unrecognized) Device.
*   **Profile Data Management:** The user's email is always _Read-Only_ after account creation. Name and Phone can be modified through edit mode.
*   **Continuous Protection:** Destructive or security-sensitive actions, such as Deleting an Account, require entering the current password.

---

## 4. Feed Dynamics and Post Consumption

*   **Read-Only Environment (Citizen):** The platform user is strictly a spectator. The system blocks post creation, replies, and tagging actions to prevent toxic social network dynamics.
*   **Social Isolation:** There are no "Share within the platform" interactions. Users can only Favorite (Save Privately) or Share the Link on Their External Networks.
*   **Allowed Interactions:** Permitted reactions are limited to Like (Positive) and Dislike (Negative) counters. Explicit post feedback can be submitted through the "Report inconsistency" option.
*   **Post Format (Fact Box):** The official post content consists of an Emitter Avatar + Metadata, followed by an AI-generated Summary (in neutral tone) fixed within a "Fact Box" with a categorizing icon (Vote/Expense/Project).
*   **Feed Filtering Structure (Tabs):**
    1.  **All:** The view users see when opening the site, mixing monitored politicians (Following) with *High National Engagement* content (Trending).
    2.  **Following:** Strictly chronological feed, with no curatorial "relevance" algorithm, focused on tracking subscribed politicians.
    3.  **News:** Clipping fed by major political channels. No user curation. 1 Top News and up to 6 secondary items on initial render.

---

## 5. Artificial Intelligence and Accountability

*   **Directed and Neutral AI Analysis:** AI operates in the Feed tab responding to text inputs and document analysis (PDF). The *AI's scope of action is restricted solely and strictly to the political spectrum*. The AI must be neutral (it does not hallucinate opinions or value judgments). It does not issue responses without citing the respective *Official Sources*. Autonomous post creation by the AI on the user's Timeline is prohibited.
*   **Parliamentary Accountability Module:** When clicking share on a post, the system provides a **Tone of Voice Matrix** with `Firm vs. Gentle` and `In Favor vs. Against` axes. The AI generates in real time a draft text adapted to the target social network (using appropriate hashtags/mentions), respecting the matrix configured by the user, ready to be copied/posted externally.

---

## 6. Discovery and Filters (Explore)

*   **Trends (Top 50):** The default/empty search state is not infinite. It loads exactly the TOP 50 hot topics (Trends), prioritizing performance and focus on real trends.
*   **Location (Virtual Geofencing):** In demographic lists (Senator Lists, Deputies, etc.), the platform immediately prioritizes showing results belonging to the logged-in user's **State (UF)**.
*   **Search Scope Separation:** The system never allows mixed global searches displaying Profile and Proposition in the same row. Users search for Entities (in tabs like `Parliamentarians / Caucuses / Parties`) or Issues (`Votes / Bills`).

---

## 7. Alert Box and Notifications

*   **Intelligent Rollout for Multiple Events:** To prevent alert panel pollution caused by concurrent activity (e.g., 5 monitored Parliamentarians voting on the same PEC at the same time), the Platform suppresses the cascade by generating a single aggregating notification: *"5 Monitored Politicians cast a vote on PEC..."*.
*   **Granular Opt-out:** Users have a "Notification Preferences" screen where they can toggle specific alerts on/off, such as Individual Expenses, New Legal Proceedings, System, or Bills -- avoiding mobile push saturation while keeping data safe in the Secondary Feed.

---

## 8. Personal Archive (Saved Items / Following)

*   **Neutral and Private Walls:** To protect the user's own analytical tracking, 'Saved Items' folders created by the user are Non-transferable and do not support an option to be "Made Public". Privacy in curation is the primary rule.
*   **Exclusive Access Lists (Following):** The system does not display "who else follows this parliamentarian" algorithms. A citizen's following list (Favorites) is shielded from any community/social access.
*   **Immutability Rule for Saved Items:** When adding a post to the "Saved Items" tab, the documented content cannot have "extra notes" added or opinionated excerpts by the user. It is stored purely as intact and official digital evidence.

---

## 9. The Comparator (Data Confrontation)

*   **Same-Type Restriction:** The comparator does not allow confronting instances of different types. Deputies are compared with Deputies, not with Parties. The system locks the selection to require identical entities after the first "Add". **Maximum Total Limit of 4 Displayed Profiles.**
*   **Subjective Opinion Exemption (Zero-Base Ranking):** The solution displays a quantitative matrix of factual data (Absenteeism, Costs, Bills, and Side-by-Side Votes). Generating text -- via code or AI -- declaring a "Winner" or issuing a comparative "Better/Worse" score is prohibited.

---
*Generated from the Full Feature Consolidation of the Politrack Project*

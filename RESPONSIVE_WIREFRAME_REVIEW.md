# Responsive Wireframe Review — Low-Fidelity Grayscale Plan

> **Rubric weight:** Low-fidelity wireframing / responsive plan = **25 marks** (25% of total grade).  
> **Scope rule:** Represent Member 2's 4 existing high-fi screens as **3 connected page groups** in **grayscale** — do **not** redesign the high-fi screens during the low-fi phase, and do **not** invent unnecessary extra pages.  
> **Verification note:** Existing Figma high-fi dashboards are historically noted at `1440 × 960`. No low-fi grayscale wireframes (desktop or mobile) exist in this workspace yet.

---

## 1. Breakpoint & Style Rules (Assignment Requirements)

| Layout | Required Breakpoint | Recommended Artboard Width | Style |
|---|---|---|---|
| **Desktop** | `> 1024px` | **`1440px`** (matches existing dashboards) | Grayscale only (`#FFFFFF`, `#F0F0F0`, `#CCCCCC`, `#666666`, `#212121`), boxes & clear labels, **no brand blue/green yet** |
| **Mobile** | `< 768px` | **`390px`** | Grayscale only, single-column stack, full-width tappable buttons (`≥ 44px` height), no horizontal table scrolling |

Clearly print the exact viewport width label above each artboard (e.g., `Desktop — 1440px (>1024px)` and `Mobile — 390px (<768px)`).

---

## 2. Page-Group Coverage & Gap Checklist

| Page Group | Covers Existing Screen(s) | Low-Fi Desktop (`1440px`) | Low-Fi Mobile (`390px`) | Main Gaps / Risks to Check |
|---|---|---|---|---|
| **1. Account Access** | `Sign In` + `Create Account` (two related states) | **Missing** | **Missing** | Must show **both** Sign In and Create Account states (or clearly stacked form blocks); keep visible labels above fields; role cards need clear selected outline/check in grayscale |
| **2. Beneficiary Dashboard** | `Beneficiary Dashboard` | **Missing** | **Missing** | Wide request table must collapse into **stacked request cards** on mobile; keep **education & sports** categories and text status labels visible |
| **3. Volunteer Dashboard** | `Volunteer Dashboard` | **Missing** | **Missing** | Wide activity table must collapse into **stacked activity cards** on mobile; put date/title/status before secondary details; confirm whether `Volunteer hours` card is kept |

**Total minimal low-fi frames needed:** **8 compact grayscale frames** (4 states × 2 viewports: Sign In, Create Account, Beneficiary Dashboard, Volunteer Dashboard — grouped cleanly as 3 page groups), **OR 6 frames** if Account Access shows Sign In and Create Account side-by-side in one wide desktop wireframe group.

---

## 3. Structural Blueprints (Grayscale Layout Reference)

Use these layouts strictly to draw fast, clean grayscale wireframes (in Figma on a separate `Low-Fi Wireframes` page so existing high-fi screens remain untouched).

### Page Group 1 — Account Access (`Sign In` & `Create Account`)

**Desktop (`1440px`, `>1024px`) — Split 2-column:**
```text
+-----------------------------------+----------------------------------------+
| [LOGO PLACEHOLDER]                |  [Sign In]  /  [Create Account]        |
| SULAM Headline                    |  ------------------------------------  |
| Short education & sports summary  |  (Create Account only:)                |
|                                   |  [Role: (x) Beneficiary] [ Volunteer ] |
| [Grayscale media/illustration box |  Label: Full Name*                      |
|  — A2 multimedia/canvas slot]     |  [_______________________________]     |
|                                   |  Label: Email*                         |
|                                   |  [_______________________________]     |
|                                   |  Label: Password*                      |
|                                   |  [_______________________________]     |
|                                   |  [       Primary Action Button       ] |
|                                   |  Switch link: Sign in / Register       |
+-----------------------------------+----------------------------------------+
```

**Mobile (`390px`, `<768px`) — Stacked 1-column:**
```text
+---------------------------+
| [LOGO]  SULAM Title       |
| 1-line summary            |
+---------------------------+
| Sign In / Create Account  |
| [Role: Beneficiary]       |
| [Role: Volunteer  ]       |
| Label: Full Name*         |
| [_______________________] |
| Label: Email*             |
| [_______________________] |
| Label: Password*          |
| [_______________________] |
| [  Primary Action (full) ]|
| Switch link below         |
+---------------------------+
```

---

### Page Group 2 — Beneficiary Dashboard

**Desktop (`1440px`, `>1024px`):**
```text
+----------------------------------------------------------------------------+
| [LOGO]   Home   Requests   Volunteer   Impact   Profile (active)          |
+----------------+-----------------------------------------------------------+
| Sidebar        | Heading: Welcome back, [Beneficiary Name]                 |
| - Dashboard    | +---------------+ +---------------+ +---------------+     |
| - Requests     | | Submitted: X  | | Under Rev.: X | | Approved: X   |     |
| - Submit Req.  | +---------------+ +---------------+ +---------------+     |
| - Profile      | [ Education & Sports Assistance Requests — HTML5 Table ]  |
|                | | Title (illustrative) | Category | Date | Status text |  |
|                | |----------------------|----------|------|-------------|  |
|                | | Learning materials   | Education| ...  | Under Review|  |
|                | | Sports equipment     | Sports   | ...  | Pending     |  |
|                | [Button: Browse Requests]   [Button: Submit New Request]  |
|                | [Profile Summary Box]  [A2 Canvas / Summary Visual Slot]  |
+----------------+-----------------------------------------------------------+
```

**Mobile (`390px`, `<768px`):**
```text
+---------------------------+
| [LOGO]          [= Menu]  |
+---------------------------+
| Welcome, [Name]           |
| [Submitted: X][Review: X] |
| [Approved: X]             |
| Requests (stacked cards)  |
| +-----------------------+ |
| | Learning materials    | |
| | Education · Date      | |
| | Status: Under Review  | |
| +-----------------------+ |
| +-----------------------+ |
| | Sports equipment      | |
| | Sports · Date         | |
| | Status: Pending       | |
| +-----------------------+ |
| [ Browse Requests (full) ]|
| [ Submit Request (full)  ]|
| [ Profile Summary Box    ]|
+---------------------------+
```

---

### Page Group 3 — Volunteer Dashboard

**Desktop (`1440px`, `>1024px`):**
```text
+----------------------------------------------------------------------------+
| [LOGO]   Home   Requests   Volunteer (active)   Impact   Profile          |
+----------------+-----------------------------------------------------------+
| Sidebar        | Heading: Welcome back, [Volunteer Name]                   |
| - Dashboard    | +---------------+ +---------------+ +---------------+     |
| - Activities   | | Upcoming: X   | | Completed: X  | | Hours*: X     |     |
| - Opportunities| +---------------+ +---------------+ +---------------+     |
| - Profile      | [ Education & Sports Activities — HTML5 Table ]           |
|                | | Activity (illustrative)| Focus    | Date | Status    |  |
|                | |------------------------|----------|------|-----------|  |
|                | | Education support sess.| Education| ...  | Upcoming  |  |
|                | | Community sports day   | Sports   | ...  | Completed |  |
|                | [Button: View Opportunities]  [Link: Activity Detail]     |
|                | [Profile Summary Box]  [A2 Canvas / Hours Visual Slot*]   |
+----------------+-----------------------------------------------------------+
```

**Mobile (`390px`, `<768px`):**
```text
+---------------------------+
| [LOGO]          [= Menu]  |
+---------------------------+
| Welcome, [Name]           |
| [Upcoming: X][Done: X]    |
| [Hours*: X] (if kept)     |
| Activities (stacked cards)|
| +-----------------------+ |
| | Education support     | |
| | Date · Upcoming       | |
| | [ View Detail ]       | |
| +-----------------------+ |
| [ View Opportunities     ]|
| [ Profile Summary Box    ]|
+---------------------------+
```

*\*Include Volunteer Hours only if confirmed by the group.*

---

## 4. Verification Rules Before Exporting to Report

- [ ] Placed on a **separate** Figma page named `Low-Fi Wireframes` (existing high-fi screens remain untouched).
- [ ] Strictly **grayscale** — no `#1E88E5` or `#4CAF50` applied to low-fi frames.
- [ ] Desktop widths clearly labelled `>1024px` (e.g., `1440px`); mobile widths labelled `<768px` (e.g., `390px`).
- [ ] All sample rows reflect **Education support** and **Sports support** (marked *illustrative*).
- [ ] **Assignment 2 placeholders** clearly labelled inside wireframes:
  - Accessible form (`Account Access`)
  - Structured HTML5 table (`Beneficiary` & `Volunteer` dashboards on desktop; cards on mobile)
  - Multimedia / `<canvas>` slot (e.g., branding overview box or dashboard summary chart box)
- [ ] Consistent global navigation (`Logo | Home | Requests | Volunteer | Impact | Profile`).
- [ ] No horizontal overflow or tiny unread labels when exported into the A1 PDF.

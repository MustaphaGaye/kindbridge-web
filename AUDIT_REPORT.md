# Audit Report — CDE2223 Assignment 1 (Member 2)

> **Audit date/time:** 29 December 2026, 18:48 MYT (`10:48 UTC`)  
> **Course / Assignment:** AIU CDE2223 — Web Design and Development, Assignment 1 (100 marks, 10% weight)  
> **Project:** Community Service and Assistance Management System (SULAM) — **Member 2 Module**  
> **Figma file (unverified live):** [`web_assistance`](https://www.figma.com/design/FXcn1hmGUh4loQN0mvOHoG/web_assistance?node-id=0-1&t=ML0qDDQWn0iCdkl0-1) (key: `FXcn1hmGUh4loQN0mvOHoG`)  
> **Deadline status:** Stated due date was **29 December 2026, 6:00 PM MYT**. This audit is **48 minutes past** that stated deadline. Check Moodle and contact the lecturer immediately; do not assume late submission will be accepted.

---

## 1. Scope & Verification Boundary

- **Verified directly in this workspace:** All 22 markdown handoff files inside `antigravity_cde2223_handoff/` (`README_FIRST.md`, `00`–`09`, and `agents/`). No other files (logo, brief PDF, report template, screenshots, exports, usability notes, or final PDF) were present in the workspace.
- **Not verified live:** The Figma file `web_assistance` could **not** be inspected because no Figma plugin/MCP integration is installed or signed in. All frame IDs, screen contents, and prototype interactions cited from `00_MASTER_CONTEXT.md` and `03_EXISTING_FIGMA_SCREENS.md` are treated as **historical notes (Unclear / Unverified)** until inspected directly or via exported screenshots.
- **Preservation commitment:** Existing four Figma screens (Sign In, Create Account, Volunteer Dashboard, Beneficiary Dashboard), the approved group style guide, and working prototype interactions are preserved. No redesign or deletion is performed here.
- **AI policy note:** Generative AI must not produce more than **30%** of screen designs or written content. Review, adapt, and own all text and design artifacts before final submission.

---

## 2. Requirements & Deliverables Audit Table

| Requirement (Rubric Area & Marks) | Evidence Found | Status | Next Action |
|---|---|---|---|
| **Module overview** (UCD / UX Architecture — 20 marks) | Member 2 scope and group integration documented in `02_PROJECT_AND_ROLE.md`; drafted into `MODULE_OVERVIEW.md` | **Verified** *(draft ready; needs student review for report)* | Review and adapt wording for final PDF |
| **Group style guide summary** (High-Fi UI — 25 marks) | Tokens (`#1E88E5`, `#4CAF50`, `#F4F6F8`, `#212121`, Inter/Open Sans) and global nav (`Logo \| Home \| Requests \| Volunteer \| Impact \| Profile`) in `04_GROUP_STYLE_GUIDE.md` | **Unclear** *(official logo asset missing)* | Add official logo from Pictures folder; verify consistent use in live Figma |
| **Primary user persona** (UCD — 20 marks) | Draft fictional persona `Amir Hassan` in `02_PROJECT_AND_ROLE.md` (provisional, not from real interviews) | **Unclear** *(name differs from `Amir Hakim` on Beneficiary Dashboard)* | Label as provisional; reconcile name with Beneficiary Dashboard |
| **Module sitemap** (UCD — 20 marks) | Historical note said drafted, but no diagram file existed; now drafted in `SITEMAP.md` | **Verified** *(draft diagram ready; verify routes with group)* | Confirm navigation labels/targets with Members 1, 3, and 4 |
| **Step-by-step user flow** (UCD — 20 marks) | Historical note said drafted, but no diagram file existed; now drafted in `USER_FLOW.md` | **Verified** *(draft diagram ready; align with live prototype)* | Cross-check flow arrows against live Figma once accessible |
| **Low-fi grayscale wireframes — Desktop (`>1024px`)** (Responsive — 25 marks) | Spec existed in `09_RESPONSIVE_WIREFRAME_SPEC.md`; gap review & structural blueprint now in `RESPONSIVE_WIREFRAME_REVIEW.md` | **Missing** *(actual grayscale wireframe frames/exports not yet created)* | Produce grayscale desktop wireframes (e.g., `1440px`) for all 3 page groups |
| **Low-fi grayscale wireframes — Mobile (`<768px`)** (Responsive — 25 marks) | Spec existed in `09_RESPONSIVE_WIREFRAME_SPEC.md`; gap review & structural blueprint now in `RESPONSIVE_WIREFRAME_REVIEW.md` | **Missing** *(actual grayscale wireframe frames/exports not yet created)* | Produce grayscale mobile wireframes (e.g., `390px`) for all 3 page groups |
| **High-fi UI mockups (4 existing screens + duplicate)** (High-Fi UI — 25 marks) | Historical notes list `2:2` Sign In, `2:5` Create Account, `2:8` Volunteer Dashboard, `2:13` Beneficiary Dashboard (`1440 × 960`), plus unverified duplicate `Create Account - Beneficiary Selected`. Sample items currently include unrelated topics (food packing, food essentials, clean-up, clinic transport). | **Unclear** *(not live-verified; known content mismatch vs. Education/Sports focus)* | Inspect live Figma; preserve layout; update illustrative sample items to Education & Sports support; inspect/resolve duplicate frame |
| **Assignment 2 placeholders** (High-Fi UI — 25 marks) | Accessible form and structured table noted on existing screens; **multimedia/canvas placeholder not documented or verified** | **Missing / Unclear** | Verify form/table semantics and add a labelled multimedia/canvas placeholder (e.g., SULAM intro/activity overview banner or hours chart canvas) |
| **UX annotations (≥ 3 principles + contrast check)** (High-Fi UI — 25 marks) | Guide in `07_UX_ANNOTATION_GUIDE.md`; no annotations or WCAG contrast verification yet | **Missing** | Verify real colour contrast ratios in live Figma; place 3–4 short numbered callouts referencing visible UI evidence only |
| **Clickable prototype & interactions** (Prototyping — 20 marks) | Historical notes list `15:2`, `9:2`, `2:679`–`2:682`, `9:3`. Potential anomalies: `2:118` had both `ON_CLICK` and `ON_DRAG`; `2:4` jumps to `2:13`; `2:108` jumps to `2:8`. Form fields do not accept real text input (expected in Figma). | **Unclear** *(not live-verified)* | Inspect live interactions in Present mode; fix only broken/confusing links; document simulated vs. real behaviour accurately |
| **Public prototype link (`Anyone with link`)** (Prototyping — 20 marks) | URL present in handoff; sharing permission not tested | **Unclear** | Confirm link is set to *Anyone with the link can view* and test in an incognito window |
| **Peer usability testing (≥ 2 peers outside group)** (Prototyping — 20 marks) | Confirmed not done in `00_MASTER_CONTEXT.md` and `05_REQUIRED_DELIVERABLES_AND_GAPS.md`; blank test kit now created in `USABILITY_TEST_KIT.md` | **Missing** *(must be real; do not fabricate)* | Conduct 2 real peer tests outside the group using `USABILITY_TEST_KIT.md` |
| **≥ 1 concrete refinement + before/after screenshots** (Prototyping — 20 marks) | Not done | **Missing** | After real testing, make 1 evidence-based refinement and capture labelled Before/After screenshots |
| **Final PDF (`MatricNo_FullName_A1.pdf`)** (Documentation — 10 marks) | Not assembled; student full name, matric number, and official template not supplied | **Missing** | Assemble from verified assets following `06_REPORT_STRUCTURE.md` (or lecturer template) |
| **Moodle submission** (Documentation — 10 marks) | Not confirmed; stated deadline passed 48 min ago | **Missing / Overdue** | Check Moodle immediately and contact lecturer regarding late-submission status |

---

## 3. Historical Figma Details Requiring Live Verification

Do **not** treat these IDs or triggers as current until confirmed in the live `web_assistance` file:

- **Frames:** `2:2` (Sign In), `2:5` (Create Account), `2:8` (Volunteer Dashboard), `2:13` (Beneficiary Dashboard), plus duplicate frame `Create Account - Beneficiary Selected` (styling and wiring unknown).
- **Interactions:**
  - `2:2` (`15:2`, *01 · Sign in*): `ON_CLICK` → `2:5` (Create Account) — *verify trigger target matches label*.
  - `2:4` (`9:2`, *Account access*): `ON_CLICK` → `2:13` (Beneficiary Dashboard) — *verify whether intentional*.
  - `2:87` (`2:679`, *Go to registration*): `ON_CLICK` → `SET_VARIABLE` ×4; `NAVIGATE_TO` `2:5`.
  - `2:108` (`2:680`, *Submit sign in*): `ON_CLICK` → `2:8` (Volunteer Dashboard) — *verify role routing explanation*.
  - `2:116` (`2:681`, *Preview volunteer*): `ON_CLICK` → `2:8`.
  - `2:118` (`2:682`, *Preview beneficiary*): `ON_CLICK` → `2:13`.
  - `2:118` (`9:3`, *Preview beneficiary*): `ON_DRAG` → `2:13` — *likely accidental duplicate trigger*.

---

## 4. Five Highest-Impact Gaps

1. **Overdue Moodle deadline (48 min past 6:00 PM MYT)** — confirm whether submission is still open or requires lecturer approval before spending time polishing.
2. **No live Figma access** — cannot verify the 4 existing screens, duplicate `Create Account - Beneficiary Selected` frame, contrast ratios, prototype interactions, or public sharing settings.
3. **Missing low-fidelity grayscale wireframes (Desktop `>1024px` & Mobile `<768px`)** — worth **25% of the total grade**.
4. **Missing real peer usability testing (2 peers outside group) + before/after refinement** — mandatory evidence inside the **20-mark** prototyping/usability rubric block; cannot be fabricated.
5. **Missing UX annotations, A2 multimedia/canvas placeholder, official logo, and final PDF (`MatricNo_FullName_A1.pdf`)** — needed to complete high-fi and documentation marks (35 marks combined with style consistency).

---

## 5. Recovery Plan (Sorted by Impact vs. Effort)

| Priority | Action | Effort | Rubric Impact | Owner |
|---|---|---|---|---|
| **P0** | Check Moodle portal status & contact lecturer if closed/late | Low (5 min) | Submission gate | Student |
| **P0** | Connect Antigravity **Figma plugin** and sign in (or export PNG screenshots of all frames + prototype wiring if Starter-plan limit applies) | Low (5 min) | Unblocks all Figma verification | Student |
| **P1** | Inspect live `web_assistance` file; verify 4 screens, duplicate frame, contrast, and interaction anomalies (`9:3` `ON_DRAG`, routing labels); preserve existing structure | Medium | High-Fi (25) + Prototyping (20) | Coordinator + Student |
| **P1** | Replace unrelated sample items (food/clean-up/clinic transport) with **illustrative** Education & Sports support examples; reconcile `Amir Hassan` vs `Amir Hakim`; confirm volunteer hours tracking; place logo & A2 multimedia/canvas placeholder | Low–Medium | High-Fi (25) + Group readiness (10) | Student (guided) |
| **P2** | Create grayscale low-fi Desktop (`1440px`) and Mobile (`390px`) wireframes for the 3 page groups using `RESPONSIVE_WIREFRAME_REVIEW.md` | Medium–High | Low-Fi / Responsive (**25**) | Student (with blueprint) |
| **P2** | Add 3–4 short UX principle annotations on high-fi screens (only after checking contrast & actual visible UI) | Low | High-Fi (25) | Coordinator drafts, Student reviews |
| **P3** | Run **2 real peer tests** outside the group using `USABILITY_TEST_KIT.md`; apply **1 concrete refinement** and capture Before/After screenshots | Medium | Prototyping / Usability (**20**) | Student |
| **P4** | Verify public Figma URL (`Anyone with link`), review/personalise report prose (≤30% AI policy), export `MatricNo_FullName_A1.pdf`, run Final QA, and submit | Medium | Documentation (10) + overall | Student + Coordinator |

---

## 6. Exact Assets & Decisions Still Needed From You

*(Nothing already inside `antigravity_cde2223_handoff/` is re-requested.)*

1. **Moodle status** (open / closed / lecturer response).
2. **Figma plugin connection** (or PNG exports of all existing frames + `Create Account - Beneficiary Selected` + Prototype view).
3. **Official organisation logo file** (currently in your local Pictures folder).
4. **Original 3-page assignment brief PDF** and **official report template** (if provided by the lecturer).
5. **Your Full Name and Matric Number** (for the cover page and `MatricNo_FullName_A1.pdf`).
6. **Group confirmation on volunteer hours** — keep or remove volunteer hours on the Volunteer Dashboard?
7. **Persona/sample name choice** — align both persona and Beneficiary Dashboard to `Amir Hassan` or `Amir Hakim`?
8. *(After P3)* **Raw observation notes from 2 real peers outside your group** + before/after screenshots.

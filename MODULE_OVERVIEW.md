# Module Overview — Member 2 (SULAM)

> **Project:** Community Service and Assistance Management System (SULAM)  
> **Course:** AIU CDE2223 — Web Design and Development, Assignment 1 (2026/2027, Semester 1)  
> **Status:** Draft prepared from project handoff docs. **Review and adapt wording** before including in `MatricNo_FullName_A1.pdf` to comply with the assignment's **30% AI-generated content limit**.

---

## 1. System Context & Confirmed Focus Areas

SULAM supports an organisation coordinating community assistance requests and volunteer participation.

- **Confirmed organisational focus areas:**
  1. **Education support**
  2. **Sports support**
- *Note on illustrative content:* Specific examples such as learning materials, tutoring sessions, sports equipment, or community sports activities are **illustrative placeholders only**, unless confirmed by the partner organisation. Unrelated primary examples (such as food essentials, food packing, neighbourhood clean-up, or clinic transport) should be replaced so the module accurately reflects the organisation's scope.

---

## 2. Member 2 Module Scope

Member 2 owns **account entry, role selection, profile access, and role-specific dashboards**, structured into **3 logical page groups** (represented across the 4 existing Figma frames):

| Page Group | Existing Figma Screen(s) *(unverified live)* | Purpose | Key Elements |
|---|---|---|---|
| **1. Account Access** | `Sign In` (`2:2`) & `Create Account` (`2:5`) *(+ unverified duplicate `Create Account - Beneficiary Selected`)* | Let community members sign in or register and choose a role (`Beneficiary` or `Volunteer`) | Branding panel, visible-label form fields, role selector cards, primary CTA, switch links (`Sign In ↔ Create Account`), feedback/validation state *(simulated in Figma)* |
| **2. Beneficiary Dashboard** | `Beneficiary Dashboard` (`2:13`) | Provide beneficiaries with profile access, education/sports support categories, and request progress | Profile summary, status summary cards (`Pending`, `Under Review`, `Approved`, `Completed` — *pending group confirmation*), structured request table, links to Member 3 catalog & Member 4 request form |
| **3. Volunteer Dashboard** | `Volunteer Dashboard` (`2:8`) | Provide volunteers with profile access, upcoming/completed commitments, and links to opportunities | Profile summary, summary cards (`Upcoming`, `Completed`, *`Volunteer hours` only if group tracks it*), structured activity table, links to Member 3 opportunities/details |

> **Prototype honesty note:** Figma simulates navigation, selected states, and visual confirmation feedback. It does **not** perform real authentication, credential validation, database storage, or live form input processing.

---

## 3. Integration With Other Group Members

Global navigation agreed by the group:  
`Logo | Home | Requests | Volunteer | Impact | Profile`

| Group Member | Module Scope | Connection From/To Member 2 |
|---|---|---|
| **Member 1** | Community Landing / Homepage; About Us & SULAM Impact Overview | Entry CTA (`Sign In / Register` → Member 2 Account Access); global nav links back to `Home` and `Impact` |
| **Member 2 (this module)** | Registration & Login (role choice); User Profile; Volunteer & Beneficiary Dashboards | Routes users into role-appropriate dashboards and exposes `Profile` across global nav |
| **Member 3** | Assistance Requests Catalog (category/location/urgency filters); Request Detail Page (specs, schedule table, volunteer commitment button); Beneficiary Feedback Form | Beneficiary Dashboard links to `Requests` catalog & request details; Volunteer Dashboard links to education/sports opportunities & activity details; post-completion feedback link |
| **Member 4** | Beneficiary Request Submission Form; Admin Request Management & Volunteer Assignment Dashboard | Beneficiary Dashboard provides a clear action to submit a new request; Admin dashboard manages approvals & volunteer assignments surfaced back as status updates *(illustrative workflow)* |

---

## 4. Provisional Primary User Persona

> **Assumption label:** The persona below is a **provisional, fictional design assumption** created to guide UX decisions—it is **not** derived from a real interview participant.

- **Name:** Amir Hassan *(fictional; note: existing Beneficiary Dashboard handoff notes list sample user `Amir Hakim` — reconcile one consistent name across the final report and Figma screens)*
- **Role:** Potential Beneficiary
- **Context:** A community member seeking to understand what **education support** and **sports support** assistance may be available and to track request progress without confusion.
- **Goals:**
  - Register quickly without confusion.
  - Select the correct account role (`Beneficiary` vs. `Volunteer`).
  - Find relevant education and sports assistance categories.
  - Understand current request status at a glance.
  - Access and update profile details easily.
- **Pain Points:**
  - Unclear distinction between Beneficiary and Volunteer accounts.
  - Complicated or unlabelled forms.
  - Uncertainty about whether a request was submitted or what its status means.
  - Difficulty finding profile settings and request summaries.
- **Design Responses:**
  - Separate, clearly labelled role choice cards with a visible selected state (not colour alone).
  - Persistent visible field labels, clear required indicators, and readable validation/confirmation feedback *(where implemented)*.
  - Role-specific dashboard landing after account access, showing text + colour status badges.
  - Consistent `Profile` access via the global navigation bar and sidebar/profile summary.

---

## 5. Approved Group Style Guide Summary

| Token | Approved Value | Usage |
|---|---|---|
| Primary | `#1E88E5` | Primary CTAs, active navigation state, links |
| Secondary / Accent | `#4CAF50` | Secondary accent only (not primary action colour) |
| Background | `#F4F6F8` | Page canvas background |
| Main Text | `#212121` | Primary readable text |
| Typography | `Inter` or `Open Sans` | Headings, body copy, labels, tables |
| Global Nav | `Logo \| Home \| Requests \| Volunteer \| Impact \| Profile` | White top bar across integrated modules |
| Logo | Official organisation logo *(pending upload from Pictures folder)* | Use labelled placeholder until supplied; do not invent an official logo |

---

## 6. Assignment 2 Readiness (HTML5 / CSS3 / JavaScript Blueprint)

To ensure a smooth handoff into Assignment 2, the Member 2 UI blueprint should clearly reserve placeholders for:
1. **Accessible HTML5 form:** Sign In & Create Account forms with explicit `<label>`, `required`, `aria-describedby`, role `<fieldset>`/`<legend>`, and inline error/confirmation containers.
2. **Structured HTML5 table:** Beneficiary Requests table and Volunteer Activities table using `<thead>`, `<tbody>`, `<th scope="col">`, and clear text status badges (converting to stacked cards on mobile `<768px`).
3. **Multimedia / `<canvas>` placeholder:** *Currently missing/unverified on existing screens.* Recommended placement (preserving existing layout): a small **canvas summary chart** (e.g., request statuses or activity breakdown) or **introductory SULAM overview banner/media slot** on the dashboard/account branding panel. Confirm before editing Figma.

---

## 7. Items Still Requiring Verification

- [ ] Confirm partner organisation wording for status labels (`Pending`, `Under Review`, `Approved`, `Completed`).
- [ ] Confirm whether the group tracks **volunteer hours** on the Volunteer Dashboard.
- [ ] Reconcile persona name (`Amir Hassan`) vs. Beneficiary Dashboard sample user (`Amir Hakim`).
- [ ] Confirm actual sample items in the live Figma file and update unrelated examples to **illustrative** Education/Sports items.
- [ ] Insert official organisation logo once supplied.

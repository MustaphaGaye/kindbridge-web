# Module Sitemap — Member 2 Integration Into SULAM

> **Status:** Draft IA diagram based on `02_PROJECT_AND_ROLE.md` and `04_GROUP_STYLE_GUIDE.md`.  
> **Verification note:** Confirm exact cross-module page names and routes with Members 1, 3, and 4 before final PDF export. Existing Figma frame IDs cited below are historical notes and must be verified live.

---

## 1. Global Navigation Bar (Group-Agreed)

`Logo` | `Home` | `Requests` | `Volunteer` | `Impact` | `Profile`

- **White top navigation bar**; `#1E88E5` indicates the active route.
- Member 2 owns `Profile` and the **Account Access** gateway (`Sign In` / `Create Account`), plus the role-specific **Beneficiary Dashboard** and **Volunteer Dashboard**.

---

## 2. Integrated Sitemap Diagram

```mermaid
flowchart TD
    Root["SULAM Web System (Global Nav)"]

    subgraph M1["Member 1 — Public Entry & Impact"]
        Home["Home / Community Landing"]
        About["About Us & SULAM Impact Overview"]
    end

    subgraph M2["Member 2 — Account Access, Profile & Dashboards (This Module)"]
        Access["Account Access (Page Group 1)"]
        SignIn["Sign In State (Figma 2:2*)"]
        Register["Create Account State (Figma 2:5*)"]
        RoleSel["Role Selection: Beneficiary / Volunteer"]
        BenDash["Beneficiary Dashboard (Page Group 2 · Figma 2:13*)"]
        VolDash["Volunteer Dashboard (Page Group 3 · Figma 2:8*)"]
        Profile["User Profile Summary / Edit (Section or View)"]
    end

    subgraph M3["Member 3 — Requests & Feedback"]
        Catalog["Assistance Requests Catalog (Education & Sports filters)"]
        ReqDetail["Request / Activity Detail Page (Schedule & Commit)"]
        Feedback["Beneficiary Feedback Submission Form"]
    end

    subgraph M4["Member 4 — Submission & Admin"]
        SubmitReq["Beneficiary Request Submission Form"]
        AdminDash["Admin Request Management & Volunteer Assignment"]
    end

    Root --> Home
    Root --> Catalog
    Root --> VolDash
    Root --> About
    Root --> Profile

    Home --> Access
    Access --> SignIn
    Access --> Register
    Register --> RoleSel
    RoleSel -->|"Beneficiary"| BenDash
    RoleSel -->|"Volunteer"| VolDash
    SignIn -->|"Beneficiary (or preview*)"| BenDash
    SignIn -->|"Volunteer (or preview*)"| VolDash

    BenDash --> Profile
    BenDash --> Catalog
    BenDash --> SubmitReq
    BenDash --> ReqDetail
    BenDash --> Feedback

    VolDash --> Profile
    VolDash --> Catalog
    VolDash --> ReqDetail

    AdminDash -.->|"Status updates & assignments (illustrative)"| BenDash
    AdminDash -.->|"Assigned activities (illustrative)"| VolDash
```

*\*Asterisk indicates historical Figma frame identifiers (`2:2`, `2:5`, `2:8`, `2:13`) and preview behaviour — verify in live Figma.*

---

## 3. Member 2 Page-Group Mapping (Keeping Scope to 2–3 Pages)

| Global Nav Item | Primary Owner | Member 2 Touchpoint | Focus-Area Content (Illustrative Only) |
|---|---|---|---|
| `Logo` / `Home` | Member 1 | Branding panel link back to Home; CTA enters Account Access | SULAM overview |
| `Requests` | Member 3 (Catalog/Detail) & Member 4 (Submit) | Linked from Beneficiary Dashboard ("Browse requests", "Submit request") and Volunteer Dashboard ("View opportunities") | **Education support** & **Sports support** categories |
| `Volunteer` | Member 2 (Dashboard) & Member 3 (Commit) | Volunteer Dashboard (upcoming/completed activities, optional hours) | Illustrative education/sports volunteer sessions |
| `Impact` | Member 1 | Global nav return link | SULAM impact overview |
| `Profile` | Member 2 | Profile card/section accessible from both Beneficiary & Volunteer dashboards | User identity, role badge, contact details |

---

## 4. UX & Navigation Notes to Verify

1. **Duplicate/unclear labels to check in live Figma:**
   - Sign In screen historically had a link `01 · Sign in` (`15:2`) pointing to `Create Account` (`2:5`) — confirm the label clearly says *Create Account* / *Register* so users are not confused.
   - Confirm whether `Profile` in the top navigation opens an inline profile section/drawer, modal, or dedicated view for both roles.
2. **Role clarity:**
   - Keep **Beneficiary** (someone seeking **education or sports support**) distinct from **Volunteer** (someone offering time/skills to support activities) using short descriptive text alongside labels.
3. **Unconfirmed business processes:**
   - Do **not** add unconfirmed workflows (e.g., payments, live chat, complex multi-stage approvals, or non-education/sports categories) as confirmed features.
4. **Admin boundary:**
   - Admin management belongs to **Member 4**; Member 2 only surfaces status outputs (`Pending`, `Under Review`, `Approved`, `Completed` — *pending group confirmation*) on the dashboards.

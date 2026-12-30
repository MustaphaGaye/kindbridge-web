# Step-by-Step User Flow — Member 2 (SULAM)

> **Status:** Draft user flow aligned with `08_PROTOTYPE_INTERACTION_SPEC.md` and `02_PROJECT_AND_ROLE.md`.  
> **Important:** Dashed or annotated steps labelled *(simulated)* represent prototype states in Figma—**not** real backend authentication, database storage, or live input validation.

---

## 1. Visual User Flow Diagram

```mermaid
flowchart TD
    Start(["User arrives from Home / Global Nav"]) --> SignIn["1. Sign In Screen (Page Group 1)"]

    SignIn -->|"New user: clicks Create Account"| Register["2. Create Account Screen"]
    SignIn -->|"Existing user: clicks Sign In"| SignInCheck{"Simulated validation / role check"}
    SignIn -->|"Uses clearly labelled preview link"| PreviewChoice{"Preview role"}

    PreviewChoice -->|"Preview Beneficiary"| BenDash
    PreviewChoice -->|"Preview Volunteer"| VolDash

    Register --> RoleSelect["3. Choose Role Card: Beneficiary or Volunteer"]
    RoleSelect -->|"Visible selected state"| FormFill["4. Fill Name, Email, Password (visual/simulated in Figma)"]
    FormFill --> RegSubmit{"5. Click Create Account"}

    RegSubmit -->|"Validation feedback (if state added)"| Register
    RegSubmit -->|"Simulated success confirmation"| RouteRole{"Selected role?"}

    SignInCheck -->|"Error feedback (optional state)"| SignIn
    SignInCheck -->|"Beneficiary account"| BenDash
    SignInCheck -->|"Volunteer account"| VolDash

    RouteRole -->|"Beneficiary"| BenDash["6A. Beneficiary Dashboard (Page Group 2)"]
    RouteRole -->|"Volunteer"| VolDash["6B. Volunteer Dashboard (Page Group 3)"]

    BenDash --> BenTasks["View Education & Sports summary cards / request table"]
    BenTasks --> BenDetail["Open sample request detail (or Member 3 Catalog)"]
    BenTasks --> BenSubmit["Go to Member 4 Request Submission Form"]
    BenTasks --> BenProfile["View Profile card / section"]
    BenDetail -->|"Back"| BenDash

    VolDash --> VolTasks["View Upcoming / Completed activities (*hours optional*)"]
    VolTasks --> VolDetail["Open sample activity detail (or Member 3 Opportunities)"]
    VolTasks --> VolProfile["View Profile card / section"]
    VolDetail -->|"Back"| VolDash

    BenProfile -->|"Sign out / switch"| SignIn
    VolProfile -->|"Sign out / switch"| SignIn
```

---

## 2. Core Journeys (Step-by-Step)

### Journey A — Registration & Role Selection
1. User lands on **Sign In** and selects **Create Account**.
2. User chooses a role card: **Beneficiary** (seeking education/sports support) or **Volunteer** (joining support activities).
3. Selected role displays a **clear visible selected state** (border/icon/text cue, not colour alone).
4. User completes fields (Full Name, Email, Password — *visual placeholders only in Figma prototype*).
5. User clicks **Create Account**.
6. Prototype shows a **simulated confirmation** (or routes directly if keeping minimal viable flow) to the matching role dashboard:
   - Beneficiary → **Beneficiary Dashboard**
   - Volunteer → **Volunteer Dashboard**

### Journey B — Sign In
1. User starts on **Sign In**.
2. User clicks **Sign In** (prototype simulates confirmation/routing; real credential checks belong in Assignment 2/backend).
3. Because Figma has no real authentication, role-specific preview buttons (if retained) **must be clearly labelled as previews** (e.g., *Preview Beneficiary Dashboard*, *Preview Volunteer Dashboard*).

### Journey C — Beneficiary Dashboard Tasks
1. Beneficiary views welcome header, profile summary, and status summary cards.
2. Beneficiary inspects the **illustrative** education and sports request table (status shown as text + colour, e.g., `Pending`, `Under Review`, `Approved`, `Completed` — *confirm labels with group*).
3. User opens a sample request detail state *(or navigates to Member 3 Catalog / Member 4 Submission Form)*.
4. User can return cleanly to **Beneficiary Dashboard**.
5. **Profile** access remains visible at all times.

### Journey D — Volunteer Dashboard Tasks
1. Volunteer views welcome header, profile summary, and activity summary cards (`Upcoming`, `Completed`, plus `Volunteer hours` *only if group tracks it*).
2. Volunteer inspects the **illustrative** education and sports activity table.
3. User opens a sample activity detail state *(or navigates to Member 3 Opportunities)*.
4. User can return cleanly to **Volunteer Dashboard**.
5. **Profile** access remains visible at all times.

---

## 3. Simulated vs. Real Functionality (Honesty Matrix)

| Capability | Figma Prototype (Assignment 1) | Production Web App (Assignment 2 / Final) |
|---|---|---|
| Screen-to-screen navigation | Supported (real click/back transitions) | Real HTML links & JS routing |
| Role card selected state | Simulated (frame/variant swap) | Accessible radio/fieldset state |
| Typing real values into inputs | **Not supported** (visual placeholders only) | Real `<input>` elements |
| Password / email validation | Simulated error/success overlay or frame | Client-side JS + backend validation |
| Persistent accounts & database | **Not supported** | Backend/database (beyond A1 scope) |
| Request / activity assignments | Static illustrative sample rows | Live records managed via Member 4 |

---

## 4. Minimum Viable Prototype Checklist (Verify in Live Figma)

- [ ] `Sign In` ↔ `Create Account` navigation works both ways with clear link text.
- [ ] `Create Account` role choice (`Beneficiary` / `Volunteer`) visibly distinguishes selected vs. unselected states (check duplicate frame `Create Account - Beneficiary Selected`).
- [ ] Choosing/submitting routes cleanly to the matching dashboard (Beneficiary → `2:13*`, Volunteer → `2:8*`).
- [ ] Remove/fix any accidental duplicate trigger (historically `2:118` had both `ON_CLICK` and `ON_DRAG`).
- [ ] Each dashboard offers at least **one meaningful detail/action path** and a **return link** back to the dashboard.
- [ ] `Profile` access is visible and understandable on both dashboards.
- [ ] Prototype sharing is set to **Anyone with the link can view** and tested in a logged-out/incognito tab.

*\*Historical IDs — re-verify in live `web_assistance` file.*

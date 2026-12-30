# Existing Figma Screens — Inspection Notes

## Current file
`web_assistance`
https://www.figma.com/design/FXcn1hmGUh4loQN0mvOHoG/web_assistance?node-id=0-1&t=ML0qDDQWn0iCdkl0-1

## Screen 1: Sign In
- Split two-column layout.
- Left branding panel with generated SULAM mark, message “Stronger together.” and abstract blue/green graphic tiles.
- Right sign-in form with email and password fields and Sign In button.
- Small preview links for Volunteer and Beneficiary dashboards.
- Registration link.

## Screen 2: Create Account
- Same split branding panel.
- Right-side registration form.
- Role choice: Beneficiary / Volunteer.
- Full name, email, password fields.
- Create Account button.

## Screen 3: Volunteer Dashboard
- Left sidebar and top-right profile identity.
- Sample user: Nur Aina Rahman / Volunteer.
- Welcome message: “Welcome back, Aina”.
- Summary cards: upcoming commitments, completed activities, volunteer hours.
- Activity table examples:
  - Community food packing
  - Weekend tutoring
  - Neighbourhood clean-up
- Profile card.

Important content refinement: align the sample activities with the organisation's confirmed education and sports focus. For example, use clearly labelled illustrative examples such as “Education support session” or “Community sports activity”, only if presented as examples rather than confirmed live opportunities.

## Screen 4: Beneficiary Dashboard
- Similar sidebar and top profile area.
- Sample user: Amir Hakim / Beneficiary.
- Welcome message: “Welcome back, Amir”.
- Summary cards: submitted requests, under review, approved.
- Request table examples:
  - Food essentials
  - School supplies
  - Transport to clinic
- Profile card.

Important content refinement: replace unrelated example requests with education and sports support examples, such as “Learning materials request” and “Sports equipment support request”, clearly marked as illustrative sample content.

## Layout size
Dashboard frames were 1440 × 960.

## Known prototype limitations
- Basic screen-to-screen navigation was present in the previously inspected prototype.
- User reported that form fields do not accept real input values in prototype mode.
- A Figma prototype does not provide real account creation, credential validation, database storage, or live form processing.
- Simulate only the most important interactions:
  1. Role choice selected state.
  2. Sign-in / registration success or validation feedback.
  3. Route to the role-appropriate dashboard.
  4. Open a profile, request, or activity detail state if feasible.
- Do not overbuild. A clear and testable flow is more valuable than many disconnected frames.

## Duplicated frame note
The student duplicated the Create Account frame and renamed the duplicate:
`Create Account - Beneficiary Selected`.
The duplicate may not be fully styled or connected. Inspect it before relying on it. The user became confused during the duplication process; avoid asking for many manual layer edits unless necessary.

## Design preservation rule
Keep the four existing screens as the foundation. Inspect the current state and identify gaps before proposing edits. Do not claim changes are completed until verified in the actual Figma file.

# Prototype Interaction Specification

Goal: demonstrate a coherent user journey in Figma without pretending to build real authentication or a backend.

## Core journey A — Registration
1. Sign In screen → Create Account.
2. User selects Beneficiary or Volunteer.
3. Selected role has a visible selected state.
4. User clicks Create Account.
5. Prototype displays a simulated success/confirmation state.
6. User is routed to the matching dashboard.

## Core journey B — Sign in
1. User enters the Sign In screen.
2. User clicks Sign In.
3. Prototype may show a simulated confirmation state.
4. Provide a role-specific destination, or clearly label dashboard preview buttons as previews.

## Core journey C — Beneficiary dashboard
1. Beneficiary opens dashboard.
2. User sees education and sports assistance summary.
3. User opens a sample request detail or request catalogue destination.
4. User can return to dashboard.
5. Profile access is visible.

## Core journey D — Volunteer dashboard
1. Volunteer opens dashboard.
2. User sees upcoming and completed activities.
3. User opens a sample activity detail.
4. User can return to dashboard.
5. Profile access is visible.

## Simulated vs real functionality
Figma can simulate:
- Navigation between frames
- Selected/hover/pressed states
- Overlay dialogs
- Confirmation and error messages
- Interactive components and variants (where set up)

Figma does not itself provide:
- Real account creation
- Credential verification
- Database persistence
- Actual form processing
- Real-time activity assignment

## Minimum viable prototype
If time or tool limits prevent a complete flow, prioritise:
1. Sign In ↔ Create Account
2. Role choice → correct dashboard
3. Dashboard navigation to one meaningful detail state
4. Return navigation

Do not create dozens of frames. Avoid duplicate frames unless they serve a clear interaction state.

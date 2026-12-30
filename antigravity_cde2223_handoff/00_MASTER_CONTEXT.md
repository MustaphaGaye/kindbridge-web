# Master Context: CDE2223 Assignment 1

## Student / institution context
- Institution: Albukhary International University (AIU)
- School: School of Computing and Informatics
- Course: CDE2223 — Web Design and Development
- Academic session: 2026/2027, Semester 1
- Assignment: Assignment 1, individual, 100 marks, worth 10%
- Topic: Chapter 4 — Web Design Basics & Wireframes
- Stated due date/time: 29 December 2026, 6:00 PM (Malaysia time)
- Submission route: Moodle
- The assignment is intended to prepare the blueprint for Assignment 2 (HTML5/CSS3/JavaScript) and the final group system.

## Project
Community Service and Assistance Management System (SULAM).

The system supports an organisation coordinating community assistance requests and volunteers. The partner organisation's identified focus areas are:
1. Education support
2. Sports support

Do not present unverified services as confirmed offerings. Examples such as tutoring, school supplies, learning materials, sports equipment, and coaching are illustrative examples only unless confirmed by the organisation.

## User's assigned module
Member 2:
- User Registration & Login, including role choice: Beneficiary or Volunteer
- User Profile
- Volunteer Activity Dashboard

The design work also includes a beneficiary dashboard as the role-specific destination after account access, to support the two account roles.

## Current state known from prior work
- The student has a Figma account and an existing Figma design file called `web_assistance`.
- Four frames/screens already exist: Sign In, Create Account, Volunteer Dashboard, Beneficiary Dashboard.
- Basic navigation connections were previously identified in the file, but deeper interactions and form input behaviour were not fully verified.
- The user reports that they can see the Sign In screen and the Volunteer and Beneficiary dashboards, but cannot enter actual values into form fields. This is expected for a visual Figma prototype unless input-like interactions are simulated; Figma is not a real backend/authentication system.
- The user duplicated the Create Account frame once and renamed the duplicate `Create Account - Beneficiary Selected`. The user became confused during manual duplication steps. Do not assume this duplicate is correctly styled or linked; inspect the file.
- The user has not yet conducted usability testing with two peers outside the group.
- The user has not confirmed that the final PDF is assembled or submitted.

## Figma file
https://www.figma.com/design/FXcn1hmGUh4loQN0mvOHoG/web_assistance?node-id=0-1&t=ML0qDDQWn0iCdkl0-1

File key: `FXcn1hmGUh4loQN0mvOHoG`

## Existing frame identifiers (from earlier Figma inspection)
- Sign In: `2:2`
- Create Account: `2:5`
- Volunteer Dashboard: `2:8`
- Beneficiary Dashboard: `2:13`

These identifiers may change if the file is edited. Re-inspect before using them.

## Existing interactions previously identified
- Sign In screen node `2:2`, interaction `15:2`, label `01 · Sign in`, ON_CLICK → NAVIGATE_TO `2:5` (Create Account)
- Node `2:4`, interaction `9:2`, label `Account access`, ON_CLICK → NAVIGATE_TO `2:13` (Beneficiary Dashboard)
- Node `2:87`, interaction `2:679`, label `Go to registration`, ON_CLICK → SET_VARIABLE x4; NAVIGATE_TO `2:5`
- Node `2:108`, interaction `2:680`, label `Submit sign in`, ON_CLICK → NAVIGATE_TO `2:8` (Volunteer Dashboard)
- Node `2:116`, interaction `2:681`, label `Preview volunteer`, ON_CLICK → NAVIGATE_TO `2:8`
- Node `2:118`, interaction `2:682`, label `Preview beneficiary`, ON_CLICK → NAVIGATE_TO `2:13`
- Node `2:118`, interaction `9:3`, label `Preview beneficiary`, ON_DRAG → NAVIGATE_TO `2:13`

These are historical inspection notes, not a guarantee that each interaction still exists or works. Verify in current Figma.

## Collaboration context
Group of four students. The group has an approved style guide and an official logo. The logo is saved in the student's local Pictures folder but was not uploaded into this chat. Use a temporary logo placeholder until the student supplies the actual logo.

## Working principles for the next agent
- Be calm, direct, and supportive.
- The student prefers AI assistance and clear practical steps, but became overwhelmed by long manual Figma instructions. Avoid asking the student to perform many small operations unaided.
- Inspect before editing. Preserve existing structure and prototype interactions unless there is a clear, documented reason to change them.
- Prioritise the lecturer's rubric and the deliverables that are missing, not decorative polishing.
- Be transparent about what can and cannot be edited directly in the connected design tool.
- Do not repeatedly ask the student to upload the same information if it is already in this package.

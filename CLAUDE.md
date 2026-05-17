# UNDER-GARAGE — Project Context

## What this is
A private internal team workspace for 3 founders running a real estate SaaS startup (PropertyHub). This tool is NOT the product — it's our internal coordination app, like a custom Notion/Linear built only for us.

## Who uses this
Exactly 3 people, no public signup, no growth, no scaling concerns:
- Luvkush
- Manas
- Aditya

## The 7 tabs
1. Home — dashboard
2. Tasks — personal task lists with checklists + calendar history
3. Announcements — shared team feed
4. Meetings — agenda + discussion log
5. Leads — multi-sheet enhanced spreadsheet (max 5 sheets, 1K rows each)
6. Money — combined Spend + Earn tracker in INR
7. Notes — business ideas board

## Tech stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- lucide-react icons
- Supabase (database + auth) — added in Phase 2
- Deploys to Vercel
- Installs as desktop app via Chrome PWA

## Build phases
- Phase 1: Frontend only, fake hardcoded data, no backend ← CURRENT PHASE
- Phase 2: Supabase backend, real login, real data persistence
- Phase 3: Deploy to Vercel + PWA install
- Phase 4: Share with Manas and Aditya

## Permissions model
- Tasks: edit your own, view others' read-only
- Announcements: anyone posts, everyone sees, tagged with author
- Meetings: anyone posts, everyone sees, tagged with author
- Leads: all 3 can add/edit everything (shared)
- Money: all 3 can add/edit everything (shared)
- Notes: all 3 can add/edit everything (shared)

## Design rules
- Dark mode by default, slate color theme
- Looks like Linear or Notion — clean, modern, generous spacing, rounded corners
- Left sidebar (250px fixed) with nav + logged-in user info at bottom
- Main content area scrollable on the right
- All currency in ₹ INR
- All dates in DD MMM YYYY format (e.g. 17 May 2026)

## Rules for Claude Code
- I am a non-coder. Explain every step in plain English before doing it.
- Never assume I know jargon. If you use a technical term, define it in one line.
- When something fails, explain WHY in plain words, then fix it.
- Don't create files I didn't ask for. Stick to the build plan.
- Don't refactor or "improve" existing code unless I ask.
- If you're unsure, ASK me before proceeding — don't guess.
- After completing any task, give me a short summary of what changed and what to test.

## What NOT to do
- No authentication libraries beyond Supabase Auth (no NextAuth, Clerk, etc.)
- No state management libraries (no Redux, Zustand) — useState and Supabase are enough
- No animations libraries unless I ask
- No CSS frameworks beyond Tailwind + shadcn
- No premature optimization — this is a 3-user app, keep it simple

## Current Status — Phase 1 + Updates (17 May 2026)

**Phase 1 base build:**
- Next.js project initialized with TypeScript, Tailwind CSS, App Router
- shadcn/ui set up with all required components
- Global dark slate layout with 250px fixed sidebar, Inter font (bold/professional)
- Fake user system: currentUser = Luvkush, allUsers = [Luvkush, Manas, Aditya]
- Root / redirects to /login
- Login page: centered dark card, "Sign In" navigates to /home

**All 7 tabs built:**
- Home: time-aware greeting, 3 stat cards, activity feed
- Tasks: "My Tasks" tab (Luvkush's tasks with calendar filter) + "Team" tab (Manas & Aditya shown side-by-side with full checklist detail, read-only)
- Announcements: scrolling feed with author avatars + relative timestamps, new announcement dialog
- Meetings: date-block cards, add meeting dialog, editable notes on own meetings
- Leads: Google Sheets-style spreadsheet — 500 pre-built rows, 20 pre-built CRM columns (Name/Phone/Email/Company/City/State/Property Type/Budget/Area/Stage/Source/Owner/Priority/Next Follow-up/Last Contact/Requirements/Area Preference/Timeline/Referred By/Notes), row virtualization for performance, inline cell editing (click to edit), Tab/Enter/Escape keyboard navigation, dropdown cells with colour-coded badges (Stage/Owner/Priority), sticky headers + row numbers, sort by column, search all rows, up to 5 sheets with rename
- Money: INR stat cards, date + type + person filters, add entry dialog
- Notes: 3-column ideas grid, add/edit own notes

**Font:** Inter (400–800 weights), font-weight 500 as global default, headings bold with tight letter-spacing.

**All data resets on page refresh — by design for Phase 1.**

**Pending (Phase 2):**
- Supabase project setup (database + auth)
- Replace lib/fakeUser.ts with real Supabase Auth session
- Replace all useState data with Supabase table reads/writes
- Real-time updates across users (Supabase subscriptions)
- Row-level security so tasks permissions work properly

**Pending (Phase 3):**
- Deploy to Vercel
- Configure custom domain
- Set up PWA manifest for Chrome install

**Pending (Phase 4):**
- Share with Manas and Aditya (invite them to Supabase + share app URL)
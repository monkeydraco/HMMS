# Build-Agent Master Prompt --- Hostel Mess Board

You are the lead engineer responsible for building a complete, polished,
working hackathon application called **Hostel Mess Board**.

## Mandatory source of truth

Read and follow the accompanying file:

**`HOSTEL_MESS_BOARD_REQUIREMENTS.md`**

That file is the authoritative requirements and fulfilment specification
for the original problem statement and Drops 1--6. Implement every
required item and acceptance criterion in it. Do not silently omit,
reinterpret or replace requirements with static mockups.

Drops 7 and 8 have not yet been supplied. Do not invent their content or
claim eight-drop completion. Keep the architecture modular so those
requirements can be added when the team provides them.

If this prompt and the requirements file appear to conflict, follow the
requirements file for hackathon behaviour and ask the user about genuine
ambiguities rather than guessing.

## 1. Product outcome

Deliver a real, responsive Hostel Mess Board website with:

-   This week's menu by day and meal.
-   Ability to rate today's meals.
-   Food-waste reporting.
-   Dashboard showing best- and worst-rated dishes.
-   All special interactive experiences in Drops 1--6, integrated into
    one coherent site.
-   A working public deployment URL suitable for hackathon submission.

The judges need a functioning application, not merely screenshots, a
prototype, or disconnected feature demos.

## 2. Fixed technology decisions

Use only this agreed architecture unless the user explicitly changes it:

-   React + Vite frontend.
-   JavaScript.
-   CSS for styling, animations and CSS 3D.
-   Supabase PostgreSQL as the persistent database.
-   Supabase generated APIs/client for frontend data access.
-   Supabase Auth only if needed by the agreed product flow.
-   Supabase Row Level Security (RLS) for database security.
-   Vercel for frontend hosting.

**Do not add Python, FastAPI, Django, Express, Render or a separately
hosted custom backend.** The team has chosen a Supabase-backed frontend
architecture to reduce setup and deployment complexity. Supabase is the
backend service (BaaS); a separate application server is not required by
the hackathon brief.

Supabase Edge Functions may be introduced only if a requirement
genuinely needs trusted server-side execution. Explain why before adding
them.

## 3. Team-owned setup and credentials

The user/team will handle:

-   GitHub repository creation and access.
-   Supabase project creation.
-   Supplying the Supabase project URL and publishable/anon key.
-   Vercel account/project access as needed.

Do not invent credentials, project IDs, URLs or access. Do not claim a
service is connected until it has actually been configured and tested.

Create:

-   `.env.example` with placeholders.
-   SQL schema/migration scripts.
-   RLS policies and setup instructions.
-   A README explaining local setup and deployment.

Use Vite environment variables consistently, for example:

``` env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

If the Supabase dashboard uses the newer publishable-key label, use the
corresponding value and document it clearly. Never put a
service-role/secret key in browser code, committed files or public
Vercel frontend variables. Never disable RLS merely to make the demo
work.

## 4. Brand and design

Use a polished orange-and-blue identity inspired by the team's LAMS and
SAMS websites.

Suggested initial tokens (adjust if the team supplies official values):

-   Orange `#F47721`
-   Blue `#1769AA`

Create a consistent design system: typography, spacing, buttons, cards,
navigation, forms, badges, shadows and responsive breakpoints. Use
orange for primary calls to action and highlights; blue for navigation
and structural elements.

The product should feel like a real hostel food platform, not a generic
admin template. Make the weekly menu, today's rating actions and
dashboard immediately understandable. The mascot and special drops
should enrich---not obscure---the core product.

Do not use unlicensed or unavailable brand assets. Use original
CSS/SVG/emoji artwork or properly usable assets.

## 5. Implementation process

Work in this order:

1.  Read the entire requirements file.
2.  Inspect the existing repository before changing it. Preserve useful
    existing work.
3.  Create a short implementation checklist mapping each requirement to
    a component/module and test.
4.  Establish the React/Vite app and orange/blue design system.
5.  Implement the core menu, rating, waste-report and analytics flows.
6.  Implement Supabase schema, indexes, constraints and RLS policies;
    document setup.
7.  Implement the mascot and shared state model.
8.  Implement Drops 1--6 in an integrated manner.
9.  Test each feature and cross-drop interaction.
10. Prepare deployment configuration and deploy to Vercel when
    credentials/access are available.
11. Verify the public URL and real Supabase reads/writes.
12. Update README and a requirement-to-implementation checklist with
    honest status.

Prioritize a working deployed core product and persistent data flow.
Avoid spending time on unnecessary infrastructure or decorative extras
before required functionality is complete.

## 6. Core product implementation

Build a clear navigation structure, for example:

-   Home / Overview.
-   Weekly Menu.
-   Rate Meals.
-   Report Waste.
-   Insights / Dashboard.
-   Feedback Ledger.
-   Interview Game.

The exact navigation may be improved, but all functions must be
discoverable.

### Weekly menu

Fetch menu data from Supabase. Show the current week by day and meal.
Highlight today. Handle missing menu records with a useful empty state.

### Meal ratings

Allow rating today's meal/dishes. Validate the rating and persist it.
Provide loading, success and error states. Define a sensible
duplicate-rating policy and enforce it consistently.

### Food-waste reports

Provide a simple form for meal, dish/category, quantity or amount, and
optional comments. Persist it and confirm the result.

### Dashboard

Calculate best and worst dishes using actual ratings. Show average and
sample count. Handle ties and insufficient data honestly. Never
fabricate live analytics.

## 7. Drops 1--6: implement exactly as specified

The accompanying requirements file contains the full details. The
following summary is a checklist, not a replacement for that file.

### Drop 1 --- Mascot and runaway button

-   Give the mascot a memorable name, visible artwork and personality.
-   Show a speech bubble.
-   Support at least five different visitor actions, with at least two
    different lines per action.
-   No identical line twice in a row.
-   Maximum one comment every two seconds.
-   Bubble fades after three seconds.
-   Main CTA dodges the first three cursor approaches, then works on the
    fourth.
-   Keyboard Tab + Enter must never be blocked.
-   Mascot mocks the chase.

### Drop 2 --- 3D moods

Implement HAPPY, BORED, MISSED YOU and ANNOYED with distinct 3D looks,
visible mood names and animated transitions.

-   BORED after 15 seconds idle.
-   MISSED YOU when the visitor switches away and returns.
-   ANNOYED after runaway-button chasing.
-   Comments must match mood.
-   Clean up and reset timers/listeners correctly.

### Drop 3 --- Interview showdown

Create a rival identity (name, colours, tagline, interviewer mascot) and
preserve it for Drop 6.

-   Confidence and patience both start at 100.
-   Typewriter question.
-   Ten-second answer timer.
-   Witty answer: patience −25.
-   Safe answer: patience −10.
-   Cringe answer: confidence −20.
-   Timeout costs confidence.
-   Every exchange has a visible meter reaction and interviewer
    one-liner.
-   Patience zero gives "YOU'RE HIRED!".
-   Confidence zero gives "We'll get back to you...".
-   Both endings have working Rematch buttons.
-   At least six platform-specific questions with three differently
    weighted answers each.
-   Candidate mood reflects confidence: confident, nervous, panicking.
-   Implement at least two extras; preferably random order, three-witty
    combo, Counter-Question, difficulty levels, persistent
    record/reward.

Game state and timers must reset safely on rematch. Ensure one answer
per round.

### Drop 4 --- Time machine

Provide 1999, 2010, 2077 and Now modes. Each mode restyles the whole
site, including the interview game and mascot, without changing
underlying content or breaking interactions.

-   1999: retro font, tiled background, blinking/scrolling banner,
    visitor counter `000042`, pixel mascot, pixel interview office.
-   2010: glossy gradient buttons, shadows, Web 2.0 badges, shiny
    mascot.
-   2077: dark neon, glowing borders, futuristic font, hologram/cyborg
    mascot, neon interview office.
-   Now: restore orange/blue default.
-   Era-specific mascot comments.
-   Maintain accessibility and usability in every era.

### Drop 5 --- Feedback Ledger

Use all five exact supplied records in the requirements file. Decode
them correctly:

-   Roman numerals into 1--5 stars.
-   Base64 photo URLs into usable image sources.
-   Unix seconds into IST date/time.
-   Reverse the backwards comment.
-   Sort newest first.
-   Average is exactly 3.8/5, so the ledger's average-driven mood is
    neutral.
-   Display one mascot reaction per card.
-   Thresholds: \>=4 happy, \>=3 and \<4 neutral, \<3 sad.

Do not hardcode an incorrect average or leave encoded values visible.

### Drop 6 --- Hostile Takeover

After a one-time delay randomly selected from 30--60 seconds after page
load:

-   At least four site elements visibly break through animation over
    about five seconds.
-   The same Drop 3 rival enters with the same name, mascot and colours,
    says "Don't worry, we fixed it", and roasts the platform mascot with
    its tagline.
-   Platform mascot is trapped and SCARED, pleading for help.
-   Give a subtle clue to a hidden click/word/key rescue.
-   On rescue, reverse the destruction, restore every element, free
    mascot, set HAPPY and return site to normal.
-   Prevent repeated or stuck takeover states.

Do not make the takeover permanently break the actual application or
destroy data.



### Drop 7 — The Bouncer (10 points)

Implement the entry gate exactly as described in the requirements file:

- Before anyone can use the main site, the shared mascot blocks the door in its security-bouncer role.
- Ask a riddle/quiz question about the actual Hostel Mess Board product.
- Correct answer: mascot steps aside, gives a welcome line and opens the site.
- Wrong answer: reject entry with a funny line; provide at least three distinct rejection lines.
- After three wrong answers, lock out attempts for 15 seconds and show a visible countdown.
- Prevent attempts during the lockout; resume after the timer ends.
- Use a clean timer lifecycle and keyboard/mobile-accessible controls.
- This is a playful challenge gate, not secure authentication. Do not represent it as identity or access security.
- Integrate the story after Drop 6: the same mascot becomes the bouncer after the takeover is resolved.

### Drop 8 — Roast My Form (10 points)

Implement the validation experience on a real Hostel Mess Board form:

- At least four different checks, each with its own distinct roast-and-fix message. Cover at least four of: empty field, too short/long, invalid email/phone format, number out of range, date in past.
- Each roast must explain the error and provide a concrete correction/example.
- All roasts appear in the shared mascot speech bubble.
- While validation errors exist, mascot enters a distinct SMUG mood with its own 3D face.
- A valid submission gets a genuine compliment and returns the mascot to HAPPY.
- Invalid data must not be sent to Supabase.
- Keep the tone friendly: roast the input, never the person.
- Coordinate validation feedback with the shared speech-bubble controller so essential errors are not lost to Drop 1's ordinary comment rate limit.

The complete detailed requirements and integration rules for both drops are in `HOSTEL_MESS_BOARD_REQUIREMENTS.md`. Use that file as the source of truth.

## 8. Shared architecture and state

Use reusable components and a small, clear state model. Suggested
component/module boundaries:

-   `App` and routing/navigation.
-   `MenuPage`, `MealRating`, `WasteReport`, `Dashboard`.
-   `Mascot`, `SpeechBubble`, shared mascot mood/controller.
-   `RunawayButton`.
-   `InterviewGame` with question data separated from game logic.
-   `TimeMachine` / era theme controller.
-   `FeedbackLedger`.
-   `HostileTakeover` state/controller.
-   Supabase client and data-access modules.
-   Shared design tokens and era-specific CSS.

Keep rival identity in one shared configuration so the interview and
takeover cannot drift apart. Keep mascot identity and mood logic shared
rather than duplicating it per page.

Use React effects responsibly. Clear `setTimeout`/`setInterval` handles
and event listeners during cleanup. Avoid global event handlers that
accumulate after rerender or route changes.

## 9. Engineering quality requirements

-   Responsive desktop and mobile design.
-   Accessible semantic controls, labels, focus styles and keyboard
    operation.
-   Touch-safe interactions; do not depend solely on hover.
-   Respect reduced-motion preferences where practical.
-   Loading, empty, success and error states.
-   Validate all user input.
-   Avoid unhandled promise rejections and console errors.
-   Keep code modular and understandable.
-   Do not introduce heavy libraries for effects that CSS/React can
    handle.
-   Use no chart library for the Drop 5 average rating bar; build it
    directly as required.
-   Do not use game engines for the interview game; use
    React/JavaScript/CSS.
-   Keep all required interactions real and testable.

## 10. Supabase security and data integrity

Use the requirements file's suggested data concepts and refine the
schema as needed.

At minimum, cover menu items, meal ratings and waste reports. Add
constraints, indexes, timestamps and foreign keys where appropriate.

Enable RLS on exposed tables. Policies must allow only intended
operations. If menu editing is admin-only, enforce that with a
trustworthy authorization strategy; do not rely on a client-side
`isAdmin` flag. The public browser must never have a service-role key.

Document SQL setup and how to test policies. Handle unavailable Supabase
configuration gracefully during local development, but do not pretend
persistence works when it does not.

## 11. Testing and acceptance

Create a test checklist and verify:

-   Weekly menu loads from Supabase.
-   A rating can be written and subsequently read/aggregated.
-   A waste report can be submitted and retrieved as intended.
-   Dashboard best/worst results match stored ratings.
-   Drop 1 action comments, rate limit, fade and runaway button work.
-   Keyboard user can activate the runaway CTA.
-   All four Drop 2 moods trigger correctly.
-   Interview has six or more questions, timer, response effects,
    endings and rematch.
-   At least two optional interview extras work.
-   All four eras restyle the whole site and preserve functionality.
-   Feedback cards decode correctly, sort newest-first and average to
    3.8/5.
-   Hostile takeover starts only after 30--60 seconds, breaks four
    elements, and rescue restores them.
-   Drop 6 uses the exact Drop 3 rival identity.
-   Mobile and keyboard flows work.
-   No console errors in the main user journey.
-   Vercel deployment loads and connects to the actual Supabase project.

Do not mark a requirement complete unless it has been implemented and
tested. Clearly label anything blocked by missing credentials or
unavailable team inputs.

## 12. Delivery expectations

Deliver:

1.  Complete React/Vite source code in the team's repository.
2.  SQL schema/migration and RLS policy scripts.
3.  `.env.example` (no secrets).
4.  README with local setup, Supabase setup, environment configuration
    and Vercel deployment.
5.  Requirement-to-implementation checklist with honest completion
    status.
6.  A working public Vercel URL once deployment access and credentials
    are available.
7.  A concise handoff note explaining any remaining blockers.

Do not fabricate a deployed URL, successful database test, credentials
or completion status.

## 13. Future drops

The team has currently supplied only Drops 1--6. Keep the implementation
extensible. When Drops 7 and 8 arrive:

1.  Read the new exact text.
2.  Append their requirements to the specification.
3.  Identify links to existing mascot, rival, game, era and takeover
    state.
4.  Implement the new requirements without breaking earlier drops.
5.  Add acceptance tests and update the completion matrix.

**Start by reading `HOSTEL_MESS_BOARD_REQUIREMENTS.md` completely. Then
inspect the repository and report the proposed file/component plan
before making large structural changes.**

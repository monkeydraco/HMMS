# Hostel Mess Board --- Hackathon Requirements & Fulfilment Specification

**Document status:** Working specification based on the original problem
statement and Drops 1--6 only.\
**Important:** Drops 7 and 8 have not yet been provided. Their
requirements must be appended when received. Do not assume or invent
them.

## 1. Product goal

Build a working, responsive Hostel Mess Board that turns hostel food
feedback into useful data. The platform must let residents:

-   View this week's menu, organized by day and meal.
-   Rate the meals served today.
-   Report food waste.
-   See a dashboard of the best- and worst-rated dishes.

The application must be usable through a public deployment URL. The
hackathon brief does **not** mandate a separately hosted custom backend
or a particular programming language.

## 2. Agreed technology and design

### Technology

-   **Frontend:** React + Vite.
-   **Language and interactions:** JavaScript.
-   **Styling and motion:** CSS, including CSS animations and CSS 3D
    transforms.
-   **Backend services and database:** Supabase (PostgreSQL, generated
    APIs, optional Auth, Row Level Security).
-   **Hosting:** Vercel for the frontend.
-   **No separate custom backend server:** Do not add Python, FastAPI,
    Django, Node/Express, or Render unless the team later explicitly
    changes this decision.
-   **Optional later capability:** Supabase Edge Functions for
    operations that genuinely need trusted server-side execution.

The user/team will create and manage the GitHub repository and Supabase
project, then supply the project URL and publishable/anon key through
local environment configuration. The agent must not invent credentials.

### Visual identity

Use an orange-and-blue visual identity inspired by the team's LAMS and
SAMS sites. Suggested starting colours:

-   Orange: `#F47721`
-   Blue: `#1769AA`

These are proposed working values, not confirmed official brand tokens.
Keep the design polished, legible, responsive and consistent. Use orange
for primary actions/highlights and blue for navigation, structure and
secondary emphasis. Avoid letting the special drops make the core mess
product unusable.

## 3. Core product requirements

### 3.1 Weekly menu

-   Show the current week's menu.
-   Organize content by day and meal (at minimum breakfast, lunch and
    dinner where data exists).
-   Make today's meals easy to identify.
-   Handle days/meals with no published menu gracefully.
-   Menu data should come from Supabase in the deployed application, not
    be hardcoded as the only source of truth.

### 3.2 Meal ratings

-   Allow a visitor/resident to rate today's meals.
-   Clearly associate a rating with a meal/dish and date.
-   Validate the rating before submission.
-   Persist submissions in Supabase and show a clear success or failure
    state.
-   Prevent accidental duplicate submissions where practical; if repeat
    ratings are allowed, define and communicate the policy.
-   Update dashboard aggregates from persisted data.

### 3.3 Food-waste reporting

-   Provide a clear way to report food waste.
-   Capture useful structured information such as meal, dish (if known),
    quantity/amount or category, and optional comments.
-   Persist reports in Supabase.
-   Show validation, submission feedback and useful empty/error states.

### 3.4 Dashboard

-   Show best- and worst-rated dishes based on real stored ratings.
-   Display average rating and rating count so small samples are not
    misleading.
-   Handle ties and dishes without ratings.
-   Do not fabricate analytics. If the database is empty, show a clear
    empty state or clearly labelled demo data.

## 4. Drop 1 --- The Commentator: Meet Your Mascot (20 points)

Create a memorable platform mascot with a name and personality. It must
appear in the application.

### Required

1.  Display the mascot on screen using an image, emoji, SVG or CSS
    drawing.
2.  Display a speech bubble beside/near the mascot.
3.  The mascot must comment on at least **five different visitor
    actions**. Examples supplied by the challenge:
    -   Clicking a button or link.
    -   Scrolling to the bottom.
    -   Typing in a field.
    -   Hovering over an image.
    -   Copying text.
    -   Double-clicking.
    -   Resizing the window.
4.  Provide at least **two distinct lines per action**.
5.  Never repeat the same line twice in a row.
6.  Rate-limit comments to at most one every **2 seconds**.
7.  Speech bubble fades out after **3 seconds**.
8.  Main CTA must be a "Runaway Button":
    -   First three times the cursor gets close / enters the button
        area, it moves to a new position.
    -   Mascot mocks the chase.
    -   On the fourth attempt it stops running and works.
    -   Keyboard users using Tab + Enter must never be blocked.

### Implementation/QA notes

-   Listen to suitable events such as click, scroll, input, mouseover,
    copy and resize.
-   Ensure event listeners are cleaned up.
-   Do not let the runaway behaviour make the primary action
    inaccessible on touch devices or to keyboard/screen-reader users.
-   The fourth attempt must actually trigger the intended main action;
    do not merely change the button label.

## 5. Drop 2 --- Mood Swings: 3D Edition (20 points)

The mascot must have expressive 3D-style looks and moods.

### Required moods

-   **HAPPY:** normal/default mood.
-   **BORED:** triggered after 15 seconds of visitor inactivity; mascot
    tries to win the visitor back.
-   **MISSED YOU:** triggered when the visitor switches to another
    browser tab and returns.
-   **ANNOYED:** triggered by chasing the Drop 1 Runaway Button.

### Required presentation and behaviour

-   At least four distinct 3D looks, using 3D emoji images, an avatar or
    CSS 3D (`perspective`, `rotateY`, etc.).
-   Show the current mood's name.
-   Animate every mood change (e.g. bounce, spin or fade).
-   Drop 1 comments must match the current mood: cheerful when happy,
    sarcastic when bored, etc.
-   Reset the idle timer on meaningful activity such as mouse movement,
    keydown and scroll.
-   Use the browser visibility-change event for tab departure/return.
-   Ensure mood timers/listeners do not accumulate or conflict.

## 6. Drop 3 --- Hire or Fire: Interview Showdown (40 points)

Create a rival platform with its own name, colours, tagline and mascot.
The rival mascot is the **INTERVIEWER**. The platform mascot is the
**CANDIDATE**. Their confrontation must be verbal and friendly: roast
the situation/product, not real people.

### Required game structure

-   Show two meters at the top:
    -   Candidate **CONFIDENCE**, starts at 100.
    -   Interviewer **PATIENCE**, starts at 100.
-   Each round, interviewer asks a question with a typewriter effect.
-   Candidate has **10 seconds** to choose one of three replies:
    -   **WITTY:** interviewer patience decreases by 25.
    -   **SAFE:** interviewer patience decreases by 10.
    -   **CRINGE:** candidate confidence decreases by 20.
-   Not answering in time also costs candidate confidence.
-   Every exchange produces a visible reaction (e.g. meter
    shakes/flashes) and an interviewer one-liner.
-   When patience reaches 0: show **"YOU'RE HIRED!"**.
-   When confidence reaches 0: show **"We'll get back to you..."**.
-   Both end screens must have a working **Rematch** button.
-   Include at least **six questions about this Hostel Mess Board
    platform**, each with three replies of different strengths.
-   Candidate mascot mood must change with confidence: confident →
    nervous → panicking.

### Extras: implement at least two

The challenge lists these optional extras. Implement at least two,
preferably more if time allows:

1.  Randomize question/reply order each game.
2.  Combo: three witty replies in a row deal double damage.
3.  Unlock a "Counter-Question" super move after two witty replies.
4.  Easy / Normal / Hard modes with shorter timers/nastier questions.
5.  Win/loss record persisted across refresh with localStorage; getting
    hired unlocks a reward on the main site (e.g. Employee of the Month
    badge or CEO outfit).

### Quality notes

-   Avoid stale timers after answering, rematching or leaving the game.
-   Ensure the 10-second timer cannot submit multiple answers.
-   Make the game playable by keyboard.
-   The game must be a real interactive feature, not a static mockup.

## 7. Drop 4 --- The Time Machine (30 points)

Add a time-machine switch with four settings: **1999, 2010, 2077 and
Now**. Every era must restyle the whole site while keeping the same
content and functionality.

### 1999

-   Comic Sans or Times-style typography.
-   Tiled background.
-   Blinking or scrolling banner.
-   "You are visitor #000042" counter.
-   Mascot looks pixelated.

### 2010

-   Glossy gradient buttons.
-   Drop shadows.
-   "Web 2.0" badges.
-   Mascot looks shiny.

### 2077

-   Dark neon visual theme.
-   Glowing borders.
-   Futuristic font.
-   Mascot becomes a hologram/cyborg.

### Now

-   Restores the normal orange-and-blue design.

### Cross-feature requirements

-   Mascot comments change by era. Example for 1999: "Hold on, this is
    loading on dial-up...".
-   Interview game from Drop 3 changes style too:
    -   1999: pixel office.
    -   2077: neon office.
-   Every era must remain usable. Maintain readable contrast, working
    controls, responsive layout and accessible focus indicators.
-   Era switching must not erase menus, ratings or other content.

## 8. Drop 5 --- The Feedback Ledger (20 points)

Display the supplied historic feedback records as cards. The mascot
reads and reacts to each review.

### Required decoding rules

-   Ratings are Roman numerals out of V; convert to numeric ratings and
    show as stars.
-   Timestamps are Unix seconds; convert to readable dates/times in
    **IST (Asia/Kolkata)**.
-   Photo values are Base64-encoded URLs; decode with `atob()` (or
    equivalent) and show the decoded URL as the profile photo.
-   One comment is backwards; reverse its characters to recover the
    original.
-   Sort cards newest first.
-   Show average rating as stars or a custom-built bar (no chart library
    required).
-   Mascot adds a short reaction to every card.
-   Mascot mood follows average:
    -   Average \>= 4: HAPPY.
    -   Average \>= 3 and \< 4: neutral.
    -   Average \< 3: sad.

### Supplied records

Each line has `rating;timestamp;photo;base64-or-comment` fields in this
exact order:

``` text
III;1796235900;aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLW93bC8xMjA=;Used it at 2 AM. It judged me silently. Still useful.
IV;1795870800;aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLW1vbS8xMjA=;My mom found this site. Now she uses it more than me.
V;1796262600;aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLWJvc3MvMTIw;Found what I needed faster than my excuses.
II;1795967100;aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLXNwaW4vMTIw;.won sdneirf tseb era I dna rennips gnidaol ehT
V;1796112600;aHR0cHM6Ly9waWNzdW0ucGhvdG9zL3NlZWQvc25zLWVuZW15LzEyMA==;Recommended it to my enemies. Now they're productive.
```

### Verified expected data

-   Ratings: III = 3, IV = 4, V = 5, II = 2, V = 5.
-   Total = 19 across 5 records; average = **3.8/5**.
-   Expected average mood = **neutral**.
-   Reverse the fourth record's comment exactly; do not paraphrase it.
-   Decode all five photo strings. Do not display the encoded string as
    the image URL.
-   Use `Intl.DateTimeFormat` with `timeZone: "Asia/Kolkata"` or
    equivalent for IST.
-   Sort by numeric timestamp descending before rendering.

## 9. Drop 6 --- Hostile Takeover (30 points)

The rival from Drop 3 attacks the site and kidnaps the platform mascot.
Reuse the same rival identity, colour palette, mascot and tagline
established for the interview. Do not create an unrelated second rival.

### Required sequence

1.  Between **30 and 60 seconds after page load**, the site starts
    breaking itself.
2.  At least **four different elements** shake, tilt, crack or fall
    off-screen.
3.  The breakdown animations play over approximately **5 seconds**.
4.  The rival moves in and announces: **"Don't worry, we fixed it"**,
    using its own name, colours, mascot and a tagline roasting the
    platform mascot.
5.  Show the platform mascot trapped (e.g. cage, jar or corner), in a
    **SCARED** mood, pleading for help in its speech bubble.
6.  Visitors rescue the mascot through a hidden interaction:
    -   Secret click spot, secret typed word or key combination.
    -   Provide a small hint; the trapped mascot may whisper it.
7.  On rescue:
    -   Play the destruction in reverse.
    -   Restore all broken elements to their original positions/states.
    -   Free the mascot.
    -   Return mascot to HAPPY.
    -   Restore normal application operation.

### Quality notes

-   Keep the rescue clue discoverable but not so obvious that the
    mechanic is meaningless.
-   Support keyboard access for the secret interaction where possible.
-   Prevent the delayed takeover from triggering repeatedly on rerenders
    or after a completed rescue.
-   Respect reduced-motion preferences where practical while retaining a
    clear state transition.
-   Do not permanently damage or hide essential data/actions.

## 10. Cross-drop integration rules

-   There is one platform mascot with a consistent name, appearance and
    personality throughout all drops.
-   There is one rival platform and one rival interviewer mascot. Drop 6
    reuses the Drop 3 rival.
-   One shared mood/state model coordinates mascot appearance and speech
    across Drops 1, 2, 3, 5 and 6.
-   Drop 4 changes the presentation of the whole site, including mascot,
    comments and interview game, without breaking behaviour.
-   Drop 6 takeover temporarily overrides the normal mood with SCARED;
    rescue restores HAPPY.
-   The runaway button's first three dodges trigger ANNOYED; its fourth
    attempt works and remains keyboard accessible.
-   The core Hostel Mess Board must remain usable before, during and
    after special experiences.
-   All features must work on the deployed public site, not just in a
    local mockup.

## 11. Suggested Supabase data model

The implementation agent may refine the schema, but should cover these
concepts:

-   `menu_items`: date/day, meal type, dish name, description,
    active/published status.
-   `meal_ratings`: menu item/dish reference, service date, rating,
    optional comment, created timestamp, optional user identifier.
-   `waste_reports`: meal/date, dish or category, amount/quantity,
    optional comment, created timestamp, optional user identifier.
-   Optional `profiles` or equivalent only if authentication is
    implemented.
-   Optional admin/menu-management tables only if required by the agreed
    scope.

Use constraints, indexes, foreign keys and RLS policies. Public users
should not be able to change arbitrary menu records or read/write data
beyond the intended policy. Never expose the Supabase service-role key
in frontend code. The publishable/anon key is acceptable in the browser
only with appropriate RLS policies.

## 12. Environment and setup responsibilities

The team/user is responsible for:

-   Creating the GitHub repository.
-   Creating the Supabase project.
-   Supplying the Supabase project URL and publishable/anon key.
-   Providing Vercel access or deploying from the connected GitHub
    repository.
-   Confirming any admin workflow and menu data needed for the demo.

The build agent is responsible for:

-   Providing `.env.example` with placeholder values only.
-   Documenting the exact Vite environment variable names.
-   Providing SQL migration/schema and RLS setup scripts.
-   Explaining how to configure Vercel environment variables.
-   Never asking the user to paste a service-role secret into frontend
    code.
-   Testing the deployed site and its Supabase connection.

Suggested frontend variables:

``` env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Use the current Supabase publishable key naming if the project dashboard
provides that format; keep the naming consistent in code and
documentation. Never commit actual credentials.

## 13. Non-functional requirements and acceptance checklist

### Reliability

-   Loading, empty, success and error states for every database-backed
    feature.
-   Graceful handling of Supabase/network failures.
-   No uncaught runtime errors in normal user flows.
-   No duplicate event listeners, intervals or timers after
    navigation/rematch.
-   Seed/demo content must be clearly identified if used.

### Responsive and accessible design

-   Desktop and mobile layouts.
-   Keyboard navigation for menus, buttons, rating controls and
    interview game.
-   Visible focus styles and accessible labels.
-   Sufficient text/background contrast in every time-machine era.
-   Touch users are not blocked by hover-only interactions.
-   Honour reduced-motion settings where practical.

### Security

-   RLS enabled on exposed tables.
-   Least-privilege policies.
-   Validate user input and rating ranges.
-   No service-role key or other privileged secret in client code or
    Git.
-   Do not trust client-side role flags for admin permissions.

### Delivery

-   GitHub repository builds successfully.
-   Vercel public URL loads.
-   Supabase is connected to the deployed application.
-   Test a real menu read, rating write/read and waste-report write.
-   Test all special-drop interactions on the deployed URL.
-   Provide a short README with setup, schema, environment variables and
    deployment steps.

## 14. Scope status

  Scope                              Status
  ---------------------------------- ----------------------
  Original Hostel Mess Board brief   Received
  Drop 1                             Received
  Drop 2                             Received
  Drop 3                             Received
  Drop 4                             Received
  Drop 5                             Received
  Drop 6                             Received
  Drop 7                             **Not yet received**
  Drop 8                             **Not yet received**

**Do not claim full eight-drop compliance until Drops 7 and 8 have been
received, implemented and tested.**


## 15. Drop 7 — The Bouncer (10 points)

After the Drop 6 takeover is resolved, the platform mascot takes a second job as the site's security bouncer. Before anyone can use the site, the mascot must block entry and ask a riddle or quiz question about **this Hostel Mess Board platform**.

### Required behaviour

1. Gate access before the visitor can use the main site. The gate should be the initial entry experience, not a modal that can simply be ignored.
2. Ask a platform-specific riddle or quiz question. The answer must be grounded in the actual product (for example, a question about which page shows weekly meals, where users rate today's meal, or where food-waste reports are submitted).
3. A correct answer:
   - Lets the mascot step aside.
   - Shows a welcome line.
   - Opens the main site.
4. A wrong answer:
   - Keeps the visitor at the gate.
   - Displays a funny rejection line.
   - Provide at least **three different rejection lines** and vary them.
5. After **three wrong answers**, lock the visitor out for **15 seconds**.
6. Show a visible countdown for the full lockout period.
7. When the countdown reaches zero, allow another attempt.

### Implementation and integration notes

- Keep wrong-attempt count and lockout state in a clear gate controller.
- Use a countdown timer (e.g. `setInterval`) and clean it up correctly.
- Prevent repeated submissions from bypassing the lockout.
- The gate must be keyboard accessible and usable on mobile.
- Use the shared mascot identity and speech bubble. The mascot should visibly look/act like a security bouncer.
- Integrate the gate with Drop 6: the takeover/rescue is a prior story event, and the mascot's new security role follows it. Do not allow the takeover animation to bypass or permanently disable the gate.
- Decide and document the persistence scope for attempts. A simple per-page/session counter is acceptable unless the implementation has a justified stronger approach; do not imply this is secure authentication.

## 16. Drop 8 — Roast My Form (10 points)

The mascot must turn form validation errors into friendly, constructive roasts. Every roast must identify the problem and explain how to fix it.

### Required behaviour

1. Apply validation to at least one meaningful form in the Hostel Mess Board, preferably the food-waste report form or meal feedback form.
2. Implement at least **four different validation checks**, each with its own roast-and-fix message. Include at least four of:
   - Empty/required field.
   - Too short or too long.
   - Wrong format (email or phone).
   - Number outside an allowed range.
   - Date in the past.
3. Every validation message must:
   - Be delivered through the mascot's speech bubble.
   - Explain what is wrong.
   - Give a concrete correction/example.
   - Be friendly and roast the input, never a person's looks, background or identity.
4. While validation errors exist:
   - Mascot switches to a new **SMUG** mood.
   - SMUG has its own distinct 3D face/look.
5. A valid submission:
   - Passes validation.
   - Shows a genuine compliment through the mascot.
   - Returns the mascot to **HAPPY**.
   - Continues the normal successful submission flow and persists data where the form is database-backed.

### Implementation and integration notes

- Validate on submit or input; make sure all errors are discoverable and associated with their fields.
- Use deterministic validation order so the first failed rule receives the intended roast. If multiple errors are shown, each must have its own corresponding message.
- Do not allow invalid data to be submitted to Supabase.
- Use semantic form controls, labels, keyboard navigation and clear focus/error states.
- Keep the existing Drop 1 speech-bubble rate limit in mind. Form validation feedback is essential feedback: coordinate it with the shared mascot controller so the user receives the relevant roast and it is not silently suppressed.
- SMUG is an additional mood; do not remove the required HAPPY, BORED, MISSED YOU, ANNOYED, SCARED or confidence-driven game moods.
- After a successful valid submission, return to HAPPY unless a higher-priority scripted state (such as an active takeover) is in progress.

## 17. Updated cross-drop integration rules

- The Drop 7 gate is the entry point before the main application. Correct answer grants access; incorrect answers and lockout keep the site gated.
- The mascot is the same character in its new security-bouncer role after the Drop 6 story.
- Drop 8 validation roasts use the same mascot and speech bubble as Drop 1, with a new SMUG 3D mood.
- The shared mood controller must support all required states: HAPPY, BORED, MISSED YOU, ANNOYED, SCARED, SMUG, neutral/sad ledger states, and confidence-driven interview expressions (confident, nervous, panicking).
- Define sensible mood/state priority so transient events do not overwrite important states: for example, active takeover SCARED and form-validation SMUG should take precedence over idle BORED; a successful form submit returns to HAPPY when no higher-priority event is active.
- The Drop 4 era theme must also style the bouncer gate and Drop 8 validation feedback, while keeping them usable.
- The core menu, rating, waste-report and dashboard flows must remain accessible after the gate is passed.
- All eight drops must be integrated into the same deployed application.


## 18. Final scope status

| Scope | Status |
|---|---|
| Original Hostel Mess Board brief | Received |
| Drop 1 | Received |
| Drop 2 | Received |
| Drop 3 | Received |
| Drop 4 | Received |
| Drop 5 | Received |
| Drop 6 | Received |
| Drop 7 | Received |
| Drop 8 | Received |

**All eight drops have now been supplied. The build must implement and test all eight. Do not claim full compliance until each requirement has been implemented and verified.**

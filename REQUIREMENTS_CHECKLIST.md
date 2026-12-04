# Requirement-to-implementation checklist

| Area | Implementation | Status |
| --- | --- | --- |
| Weekly menu | `MenuPage` + `fetchMenu()` + Supabase `menu_items` | Implemented; real Supabase read requires team credentials/data |
| Ratings | `RatePage` + validation + duplicate local policy + Supabase insert | Implemented |
| Waste | `WastePage` + structured form + Supabase insert | Implemented |
| Dashboard | `InsightsPage` aggregates stored ratings with sample counts | Implemented |
| Drop 1 | `Mascot`, action comments, rate limit/fade, accessible runaway CTA | Implemented |
| Drop 2 | shared mood state, idle/visibility listeners, CSS 3D moods | Implemented |
| Drop 3 | `InterviewGame`, 6 questions, timer, endings, combo/counter/modes/record | Implemented |
| Drop 4 | Now/1999/2010/2077 site themes and interview styling | Implemented |
| Drop 5 | exact five records, Roman/base64/IST/reverse decoding and sorting | Implemented |
| Drop 6 | delayed takeover, four broken elements, rival reuse, keyboard rescue | Implemented; timer is 30–60 seconds after page load |
| Deployment | Vercel-ready Vite app | Blocked until team supplies Vercel access and Supabase credentials |
| Drops 7–8 | Not supplied | Not in scope |

Before hackathon submission, seed the production `menu_items` table, configure Vercel variables, and test a real menu read plus rating and waste writes against the project.

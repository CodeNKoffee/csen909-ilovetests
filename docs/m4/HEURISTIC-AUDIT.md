# Design A vs Design B: heuristic audit

Design A is the Milestone 3 prototype (branch `design-a`, tag `design-a-m3`, plus a study switch that hides the demo guide). Design B is the enhanced prototype (branch `design-b`). Rules come from the CSEN 909 lectures: Nielsen's ten heuristics (L3), colour (L4), Gestalt (L6) and Fitts's law (L8).

| # | Rule | Source | Problem in Design A | Change in Design B | Role |
|---|---|---|---|---|---|
| F1 | H1 Visibility of system status | L3 | Check text and Grade listed every pupil, including “Not handed in” cards with no action. Nothing showed where we were in Check, Grade, Release. | A three-step bar (Check text, Grade, Release) with live counts on all three screens. The queues show only work that is ready. Waiting pupils appear in one line. An empty queue says why and links to the next step. | Teacher |
| F2 | H1 Status and H9 Help users recover from errors | L3 | “Confirm all grades” and “Save correction” were greyed out with no reason. | A short line next to each disabled button says what is missing (for example “Confirm 2 more answers first”). | Teacher |
| F3 | H5 Error prevention | L3 | “Release” was one click and could not be undone. It notified pupils and parents at once. | Release opens a confirmation that names the results and the audience. “Yes, release now” and “Cancel” are both on screen. | Teacher |
| F4 | H3 User control and freedom | L3 | A confirmed answer could not be reopened. Only changing a mark reset it. | A confirmed or drafted answer has “Undo: reopen this answer”. The audit trail records it. | Teacher |
| F5 | H4 Consistency and standards | L3 | “Year 4B ▾” looked like a menu but did nothing. Queue actions mixed plain links and buttons. On the hand-in screen, selecting the work also moved to the next step. | The class label is plain text. All queue actions use the same button. Selecting the work only selects it. “Next” moves on. | Teacher, Student |
| F6 | H6 Recognition rather than recall | L3 | The role switch read “Signed in as: Mrs Rasha / Hatem”. Nothing said who is the teacher and who is the assistant. | “Working as” with the role under each name (Teacher, Teaching assistant) and a one-line rule. | Teacher |
| F7 | H2 Match between system and the real world | L3 | The release preview always said “What Nour and her family will get”, even when releasing Lina’s result. | The preview and the confirmation use the names of the results being released. | Teacher |
| F8 | H7 Efficiency of use and Fitts’s law (target size) | L3, L8 | “Needs your attention” was plain text. The user had to find the right menu item. | Each line is a 44 px row with a count that opens the right screen. | Teacher |
| F9 | H10 Help and documentation | L3 | “Draft”, “Confirmed” and “Needs your decision” were never explained. | A “What do these mean?” panel on the grading screen, closed by default. | Teacher |
| F10 | Fitts’s law: target size | L8 | 92 controls smaller than 44 px (counted per screen, 13 screens). Examples: role buttons 90×30 px, “Reset demo” 62×16 px, tabs 36 px high. | 0 controls smaller than 44 px in height on the same 13 screens. | All |
| F11 | Legibility of text | L4 | 89 pieces of text under 12 px (labels, badges, notes). | None under 12 px. | All |
| F12 | Colour choices: contrast and saturated colour | L4 | Azure used as text colour: 3.4:1 on white. Grey body text: 5.5:1. | Azure for text is a darker blue: 5.6:1 on white. Grey text: 7.4:1. Azure stays for fills only. | All |
| F13 | Gestalt: proximity and similarity. Do not rely on colour alone | L6, L4 | The parent chart labelled two bars “Oct”. Only the selected bar showed its value. The quiz tracker told stages apart by bar colour. | Bars have short names and months. Every bar shows its value. Each stage says “Done”, “Happening now” or “Not yet” in words. | Parent, Student |
| F14 | H3 User control and freedom | L3 | The photo step of hand-in had no Back button. | A Back button on the photo step. | Student |

## How the counts were made

A Playwright script opened all 13 screens at 1280×800 and measured every link, button and input (height under 44 px) and every text node (font size under 12 px). Run it against each design. Contrast ratios were calculated from the colour values.

## Study switches (no visual change)

- `?study=1` hides the demo guide for the tab session, so it cannot give the tasks away.
- `?reset=1` clears the saved demo state, so every participant starts from the same screen.

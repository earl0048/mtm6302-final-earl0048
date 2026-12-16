# StudyTime — Final Testing Record

**Test date:** December 15, 2026
**Application version:** Final JavaScript with early-stop tracking, deletion of selected sessions, Local Storage and sound effects.

## Test Methods

- Automated support checks: ChatGPT executed the latest script with Node.js using simulated DOM elements, simulated Local Storage, a controllable clock and mocked browser audio. JavaScript syntax validation also passed.
- These checks verify application logic and simulated state changes. They are not a substitute for testing the actual browser interface, actual audio playback, responsive layout, keyboard behaviour, or the published site.
- The original Milestone 2 test IDs are retained. T13 and T15 have revised expected outcomes because Stop and Clear Selection were changed during development. T18–T20 cover optional audio and additional edge cases.

## Acceptance Tests

| Test / feature | Starting conditions | Action | Expected result | Actual simulated result | Simulated outcome | Actual browser result / outcome |
| --- | --- | --- | --- | --- | --- | --- |
| T1 / F1 | Ready, blank history | Enter JavaScript, choose 30 minutes, start. | One timer starts; setup locks and status shows Studying. | Valid input starts one running timer and locks setup. | Pass (simulated) | Pending — fill in after testing |
| T2 / F1 | Ready | Submit a blank subject, spaces-only subject and a subject longer than 60 characters. | Invalid input is rejected; timer/history unchanged. HTML maxlength prevents normal over-limit typing. | Blank, spaces-only and 61-character input rejected. | Pass (simulated) | Pending — fill in after testing |
| T3 / F1 | Ready, valid input | Press Start twice quickly; cancel Stop dialog if shown. | Only one interval runs; timer continues at normal speed. | Repeated Start opens Stop confirmation rather than another interval; cancelling leaves one timer. | Pass (simulated) | Pending — fill in after testing |
| T4 / F2 | Running | Pause, wait, resume. | Timer freezes while paused and resumes from the same remaining time. | Time freezes while paused and resumes from same value. | Pass (simulated) | Pending — fill in after testing |
| T5 / F2 | Running | Click Reset, cancel; reopen and confirm. | Cancel preserves progress. Confirm returns to ready and retains subject; no record created. | Cancel preserves session; confirmed reset retains subject and saves no record. | Pass (simulated) | Pending — fill in after testing |
| T6 / F2 | Running | Switch tabs for about 25 seconds, return. | Remaining time reflects elapsed clock time. | Simulated 25-second delay reconciles to wall-clock time. Actual tab switching still requires browser test. | Pass (simulated) | Pending — fill in after testing |
| T7 / F3 | Ready with empty history | Complete 15- and 30-minute sessions (accelerate countdown using console for testing). | Exactly two records, newest first; 45 mins total; timer shows 00:00. | Two records, newest first, total 45 mins, no duplicate record. | Pass (simulated) | Pending — fill in after testing |
| T8 / F3 | History containing complete and early-stopped records | Choose 45 mins, start another session, refresh. | History and 45-minute preference restored; unfinished timer and subject reset. | Full and partial records and 45-minute preference restored; unfinished timer not restored. | Pass (simulated) | Pending — fill in after testing |
| T9 / F3 | History present; timer running | Clear Study History, cancel, confirm, then refresh. | Cancel preserves history. Confirm clears only history and does not interrupt the running timer or remove duration preference. | Cancel preserves data, confirmed clear removes history only and leaves active timer and preference intact. | Pass (simulated) | Pending — fill in after testing |
| T10 / Storage | Storage failure or invalid saved data | Simulate a failed Local Storage write and malformed history. | Timer remains usable; record stays visible if write fails; useful warning appears; invalid data safely handled. | Save failure retains visible record and warning; malformed saved history safely falls back. | Pass (simulated) | Pending — fill in after testing |
| T11 / Accessibility & responsiveness | Ready, desktop and 320px layout | Navigate all controls by keyboard; check focus, dialog Tab/Escape and horizontal overflow. | Controls remain usable and labelled; visible focus; dialog cancel works; no horizontal scrolling. | Not simulated: requires a real browser. | Pending | Pending — fill in after testing |
| T12 / F1 | Ready | Select 15, 30, 45 and 60 mins; refresh. | Correct timer values; last selected duration restored. | Every duration renders correctly; 60-minute preference restored. | Pass (simulated) | Pending — fill in after testing |
| T13 / F2 (revised) | Running 15-minute session | Study 5 mins, pause 2 mins, Stop and cancel, then confirm. | Cancel preserves paused session. Confirm saves 5 mins actual study time, clears subject, returns to ready. | Revised Stop saves 5 mins studied, excludes 2 mins paused, clears subject, and unlocks setup. | Pass (simulated) | Pending — fill in after testing |
| T14 / F3 | Two history records, 15 and 30 mins | Select both, then deselect one. | Selected totals update; total remains 45 mins; selected row highlights. | Selected totals change without affecting overall total; visual highlight needs browser check. | Pass (simulated) | Pending — fill in after testing |
| T15 / F3 (revised) | 15- and 30-minute history records | Select 15-minute record, click Clear Selection; cancel then confirm; refresh. | Cancel preserves both. Confirm deletes only 15-minute record, selected total becomes zero and remaining record persists. | Revised Clear Selection deletes checked Math only after confirmation and remaining English record persists. | Pass (simulated) | Pending — fill in after testing |
| T16 / F3 | Saved history selected | Refresh page. | History persists; checkboxes and selected total reset. | Refresh restores history but not temporary checkbox selections. | Pass (simulated) | Pending — fill in after testing |
| T17 / F3 | Two saved records, one selected | Confirm Clear Study History. | All entries disappear regardless of selection, both totals zero, empty message shown. | Clear Study History removes all records regardless of checked selection. | Pass (simulated) | Pending — fill in after testing |
| T18 / Optional audio | Ready, audio enabled | Start, pause, resume, confirm stop/reset, finish timer and delete history. | Correct click, ding or clear sound plays for successful actions; cancellation is silent; sound failure does not block application. | Mocked audio calls occur in expected order; actual audible playback must be checked. | Pass (simulated) | Pending — fill in after testing |
| T19 / F2 edge case | Running, one second remaining | Open Stop dialog, wait until timer ends, then confirm. | Exactly one completed record, no duplicate early-stop record. | Timer completing while Stop dialog is open records once as completed. | Pass (simulated) | Pending — fill in after testing |
| T20 / F3 storage edge case | Multiple records; one selected | Simulate Local Storage write failure, confirm Clear Selection. | Existing records remain and storage error is displayed. | Failed selected-deletion write retains existing records and shows a warning. | Pass (simulated) | Pending — fill in after testing |

## Quick Manual Testing Procedure

1. Use Live Server or the published site. Start with empty StudyTime history and test both widths (320 px and desktop).
2. Try submitting an empty subject. Then enter a valid subject, change duration, and try Pause, Resume, Reset, Cancel and Stop.
3. For an accelerated completion test, start a valid session and run this in the browser console:

   ```js
   endTime = Date.now() + 2000;
   ```

   This changes the test session's simulated deadline without editing source code. For a normal early-stop test, start a session, wait for several seconds and confirm Stop.
4. Complete or stop two sessions. Check history order and both totals; select one record and confirm Clear Selection. Check that the other record persists after refresh.
5. Confirm Clear Study History and refresh. Verify both totals are zero and the preferred duration is retained.
6. Test sounds with audio enabled and check keyboard focus, narrow layout and confirmation dialogs. Record actual results in the table. Do not mark untested behaviour as passed.

## Fixes and Retests

| Issue or revision | Fix | Retest result |
| --- | --- | --- |
| Original Clear Selection only deselected history entries; final requested behaviour deletes checked records. | Changed the function to confirm deletion, save the remaining records, update both totals, and play the clear sound. | Simulated selective deletion, cancellation, failed deletion write and refresh persistence passed (T15, T20). Actual browser retest pending. |
| Stopping originally discarded elapsed time. | Record actual whole seconds; freeze remaining time while paused. | Simulated early stop, pause exclusion and completion during confirmation passed (T13, T19). Actual browser retest pending. |
| Storage and audio errors must not interrupt required behaviours. | Added storage error handling and audio playback error handling. | Simulated storage failure and mocked audio sequencing passed (T10, T18). Actual browser checks pending. |

## Published Site Smoke Test

Published URL: https://earl0048.github.io/mtm6302-final-earl0048/

Repository: https://github.com/earl0048/mtm6302-final-earl0048

| Starting condition | Action | Expected result | Actual result / outcome |
| --- | --- | --- | --- |
| Latest changes pushed | Open published URL in a browser or private window. | Page loads with SVG assets, no missing script, and latest implementation. | Pending |
| Published app ready | Start a session and confirm Stop after a few seconds. | Session appears with actual elapsed time and sound. | Pending |
| Published history populated | Refresh; select and delete one record; clear remaining history. | Data persists across refresh, deletions work and both totals update. | Pending |
| Published app on narrow layout and keyboard | Test around 320 px and use keyboard only. | Interface remains usable, focus visible and dialogs accessible. | Pending |
| Repository link accessible | Open the repository and verify source, docs and latest commit. | Source and documentation accessible to instructor. | Pending |

## Client Feedback / Acceptance

Final client feedback and outreach had not been documented when this record was prepared. No client approval is claimed. Record actual outreach and feedback in the communication log if received.

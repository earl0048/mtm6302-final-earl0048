# Technical Summary – StudyTime

StudyTime was developed using HTML, CSS and vanilla JavaScript. The application interface is organized in index.html, the responsive styling is contained in style.css, and the application functionality is implemented in script.js.

## Required JavaScript Concepts

| Requirement | Implementation |
| --- | --- |
| Variables | `let` is used to store and update application information, including `subject`, `selectedDuration`, `remainingMs`, `status` and `studyHistory`. `const` is used for DOM references, available durations, sound effects and Local Storage keys. |
| Objects | The `recordSession()` function creates a session object containing a unique ID, study subject, duration in seconds, session result and completion date. These objects are stored in the `studyHistory` array. |
| Functions | Functions such as `startSession()`, `pauseSession()`, `resumeSession()`, `renderTimer()` and `renderHistory()` organize the application into reusable sections of functionality. |
| Logic | Conditional statements and comparisons are used to validate user input, determine the current timer state, prevent duplicate session records and control when buttons are enabled or disabled. |
| Updating the DOM | `renderTimer()` updates the countdown, stopwatch illustration, status and available controls. `renderHistory()` creates study history entries and updates the total study time. |
| DOM Events | `addEventListener()` is used to respond to form submissions, button clicks, changes to duration options, checkbox selections and confirmation dialogs. |
| Local Storage | `saveHistory()` uses `JSON.stringify()` to store study session objects. `loadSavedData()` checks for saved information before using `JSON.parse()`. `savePreferences()` saves the preferred duration, while `removeSavedHistory()` removes only the application's history key. |

## Additional Functionality

The application uses `Date.now()` to calculate the remaining study time based on an end time rather than subtracting a fixed amount every second. This helps maintain countdown accuracy when switching browser tabs.

The study history includes both completed sessions and sessions stopped early. Actual study time is recorded in seconds, excluding time spent paused.

Users can select individual sessions to calculate their combined study time. Clear Selection removes selected sessions after confirmation, while Clear Study History removes all saved study sessions.

Optional sound effects sourced from Pixabay were implemented using the browser's Audio API. The `playSound()` and `playStopSounds()` functions provide audio feedback without interfering with the application's required functionality if audio playback fails.

## Data Persistence

StudyTime uses the following project-specific Local Storage keys:

- `mtm6302-studytime-history`
- `mtm6302-studytime-duration`

Completed and early-stopped study sessions and the preferred duration are restored after refreshing the page. Unfinished sessions and temporary checkbox selections are not restored.

The application includes error handling for unavailable Local Storage and invalid saved data. Clearing study history does not affect other applications' saved information.

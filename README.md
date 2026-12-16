# StudyTime — MTM6302 Final Project

**Course:** 26F_MTM6302_020 Web Development with JavaScript  
**Institution:** Algonquin College  
**Developer:** Ashlee Earle  
**Repository:** mtm6302-final-earl0048

## Project Overview

StudyTime is a responsive study timer designed for college students who want to stay focused while studying, completing assignments, or preparing for exams. It allows users to set up timed study sessions and review the time they have spent studying.

StudyTime is the project assigned to me in my role as the **developer**, based on another student's Milestone 1 client brief. It is separate from the original application idea I submitted in my role as a **client** during Milestone 1.

## Application Links

- [StudyTime — GitHub Pages](https://earl0048.github.io/mtm6302-final-earl0048/)
- [GitHub Repository](https://github.com/earl0048/mtm6302-final-earl0048)

## Application Features

### F1 – Set Up a Study Session

- Enter a study subject and choose a duration of 15, 30, 45 or 60 minutes.
- The default duration is 30 minutes.
- Start a study session after the subject and duration are validated.
- Receive feedback for invalid or missing input.

### F2 – Control the Study Timer

- View the digital countdown, current subject and timer status.
- Pause and resume a session without losing elapsed time.
- Reset a session to the full duration while retaining the subject. Resetting does not record study time.
- Stop a session after confirmation. StudyTime records the actual time studied, excluding any time spent paused. Sessions shorter than one second are not recorded.
- Complete a session automatically when the countdown reaches zero.
- View the running or stopped stopwatch illustration and hear optional sound effects for timer controls and completion.

### F3 – Review and Manage Study History

- View completed and early-stopped sessions from newest to oldest.
- View total study time, including minutes and seconds.
- Select sessions using checkboxes to calculate their combined duration.
- Use Clear Selection to delete only selected sessions after confirmation.
- Use Clear Study History to delete all sessions after confirmation, regardless of selection.
- Restore study history and the preferred duration after refreshing.

The final implementation changes the originally planned Stop Timer and Clear Selection behaviours. These decisions and the reason for them are documented in the communication log; client or instructor approval of those changes has not been documented.

## Technologies

- Semantic HTML5
- CSS3, CSS Grid, Flexbox, CSS custom properties and SVG masks
- Vanilla JavaScript
- Local Storage
- Git, GitHub and GitHub Pages

No framework, external API, backend or account is required.

## Running the Project Locally

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or serve the project through another local static web server.
4. Open the page in a modern browser.

Keep the `assets` folder in the same directory as `index.html`. The SVG illustrations and MP3 sound effects use relative file paths.

## How to Use StudyTime

1. Enter a study subject (up to 60 characters).
2. Select a duration and click **Start Study Session**.
3. Use **Pause** and **Resume** as needed.
4. Allow the session to finish, or click **Stop Timer** and confirm to record the time already studied.
5. Review the Study History panel. Check sessions to see their combined study time.
6. Use **Clear Selection** to delete checked sessions or **Clear Study History** to delete all sessions. Confirm the action in the dialog.

## Data Sources and Local Storage

All session data comes from user input and the browser clock. StudyTime does not request data from any external API.

The application stores information in two project-specific Local Storage keys:

| Key | Data stored |
| --- | --- |
| `mtm6302-studytime-history` | A JSON array of session objects containing an ID, subject, actual study duration in seconds, result (completed or stopped), and completion date/time. |
| `mtm6302-studytime-duration` | The preferred duration in minutes. |

A history record is saved after a complete or early-stopped session. The history is validated and restored on page load, while the selected duration is restored to the radio buttons and initial countdown.

Temporary selections, the current subject and unfinished countdowns are not restored. Reset does not create a record. Clear Selection rewrites the history without the selected records; Clear Study History removes only the StudyTime history key. The preferred duration remains saved and can be set back to 30 minutes by selecting that option. Other applications' storage keys are not modified.

Storage access is wrapped in error handling. If saving fails, the record remains visible in the current session and a warning explains that it may be lost after refreshing. If deletion fails, visible records are retained.

## Project Documentation

- [Assigned Client Project Brief](docs/mtm6302-milestone-1-keho0041.pdf)
- [Application Plan and Architecture](docs/mtm6302-milestone-2-application-plan-earl0048.pdf)
- [Narrow Screen Wireframe](docs/studytime-wireframe-narrow.png)
- [Wide Screen Wireframe](docs/studytime-wireframe-wide.png)
- [Milestone 3 Progress Report](docs/milestone-3-progress.md)
- [Communication and Decision Log](docs/communication-log.md)
- [Testing Record](docs/testing-record.md)
- [Technical Summary](docs/technical-summary.md)

## Asset Credits

### Stopwatch Illustrations

Source: [Magnific – Original Stopwatch Vector](https://www.magnific.com/fr/vecteurs-libre/chronometre-couleur-noire_263631900.htm)

The original stopwatch vector was imported into Adobe Illustrator and customized for StudyTime. The clock hands and tick marks were removed, space was created for the digital countdown, and the top button was modified to create running and stopped states.

- `assets/Stop-Watch-Started.svg`
- `assets/Stop-Watch-Stopped.svg`

CSS masks apply the accent colour and align the two illustrations.

### Stack of Books Illustration

Source: [SVG Repo – Books Stack of Three](https://www.svgrepo.com/svg/94674/books-stack-of-three)

- `assets/books-stack-of-three.svg`

The illustration was recoloured with a CSS filter to match the turquoise accent colour.

### Header Book Icon

- `assets/book.svg`

Custom SVG icon generated with assistance from ChatGPT.

### Sound Effects

All three sound effects were sourced from [Pixabay Sound Effects](https://pixabay.com/sound-effects/) and renamed for the project:

| Project file | Original source / creator | Use |
| --- | --- | --- |
| `assets/click.mp3` | Universfield — Mouse Click (original filename: `universfield-mouse-click-351398.mp3`) | Start, pause, resume, confirmed reset and confirmed stop |
| `assets/ding.mp3` | Alexis Gaming Cam — Timer Terminer (original filename: `alexis_gaming_cam-timer-terminer-342934.mp3`) | Automatic completion and after the stop click |
| `assets/clear.mp3` | Pixabay — newspaper sound (creator not recorded) | Successful selected-session deletion and full history clearing |

## Known Limitations

- Local Storage is specific to the browser, device and website origin. Data is not synchronized across devices.
- Refreshing or closing the page ends an unfinished session without recording it.
- Elapsed study duration is tracked to whole seconds; sessions shorter than one second are not recorded.
- Sound effects depend on browser audio policies and device settings. The timer and history continue working if audio playback is unavailable.
- No user accounts or server-side storage are provided.
- The client was invited by email to test the application on December 15. Feedback and approval of the final scope changes had not been received at the time of submission. See the communication log and testing record for status.

## AI Assistance

ChatGPT was used as a development support tool for interface prototyping, HTML and CSS development, JavaScript planning and implementation, code organization, troubleshooting, simulated logic testing and documentation drafting. I installed and reviewed the project updates in my own repository.

## Final Project Reflection

Throughout this project, I had the opportunity to experience both the client and developer side of web development. As a client, I learned the importance of communicating an idea clearly and providing enough information for someone else to develop the application. I did not receive any questions or requests for clarification from my assigned developer during the planning stages, so my involvement was primarily focused on creating the original project brief.

As a developer, I really enjoyed working on StudyTime, especially developing the visual identity, customizing the stopwatch illustrations in Adobe Illustrator and creating a responsive layout.

JavaScript was definitely the more challenging part of this project. Breaking the development process into smaller steps helped me better understand how everything worked together. As I was testing the application, I identified a few changes that I felt would improve its functionality, such as allowing users to stop a study session early while still recording the time they had already studied.

I also decided to implement the optional sound effects using audio files sourced from Pixabay. I felt that the additional audio feedback made the application more interactive and improved the overall user experience.

If there is one thing I would have done differently, it would have been to give myself more time to complete the JavaScript functionality, conduct testing and communicate with my client. Reaching out earlier would have provided more time to receive feedback and make any necessary adjustments before the deadline.

Overall, I am happy with how StudyTime turned out. This project helped me better understand how HTML, CSS and JavaScript work together, as well as the importance of planning, troubleshooting, testing and committing changes regularly throughout the development process.

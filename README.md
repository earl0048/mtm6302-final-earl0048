# mtm6302-final-earl0048

Final Project – 26F_MTM6302_020 Web Development with JavaScript  
Algonquin College  
Developer: Ashlee Earle  
Milestone 3: Interface Prototype and JavaScript Plan Due: December 1 at 8:00pm  
Final Project Due: December 15 at 8:00pm

# StudyTime

## Project Overview

StudyTime is a responsive study timer application designed for college students who want to stay focused while studying, completing assignments, or preparing for exams.

The application is designed to allow users to enter a study subject, select a session duration, control a countdown timer, and track completed study sessions through a saved study history.

## Developer and Client

- Developer: Ashlee Earle
- Client: Kouseila Kehoul
- Course: MTM6302 – Web Development with JavaScript
- Institution: Algonquin College

## Live Application

- [StudyTime – GitHub Pages](https://earl0048.github.io/mtm6302-final-earl0048/)
- [GitHub Repository](https://github.com/earl0048/mtm6302-final-earl0048)

## Project Status

**Current Milestone: Milestone 3 – Interface Prototype**

The responsive HTML and CSS interface has been developed based on the client brief, application plan and low-fidelity wireframes.

The current prototype includes representative sample data and visual interface states. JavaScript pseudocode has been prepared to guide the implementation of the application's functionality during the final milestone.

The countdown timer, dynamic study history and Local Storage functionality are not yet implemented.

## Planned Application Features

### F1 – Set Up a Study Session

- Enter a study subject.
- Select a duration of 15, 30, 45 or 60 minutes.
- Use a default duration of 30 minutes.
- Start a study session.
- Display validation feedback for invalid input.

### F2 – Control the Study Timer

- Display a digital countdown timer.
- Display the current study subject and timer status.
- Pause, resume or reset the timer.
- Change Start Study Session to Stop Timer during an active session.
- Confirm before resetting or stopping an unfinished session.
- Display different stopwatch illustrations for running and
  stopped timer states.

### F3 – Review and Manage Study History

- Record completed study sessions.
- Display completed sessions from newest to oldest.
- Calculate total completed study time.
- Select individual sessions using checkboxes.
- Calculate the combined duration of selected sessions.
- Clear selections without deleting saved history.
- Clear study history after confirmation.
- Save completed sessions using Local Storage.

## Milestone 3 – Interface Prototype

The following interface components have been developed:

- Responsive narrow-screen and wide-screen layouts.
- Dark blue colour palette with turquoise accents.
- Study subject input and duration selection controls.
- Customized SVG stopwatch illustrations.
- Digital countdown display.
- Timer control buttons and disabled states.
- Selected and pressed button styling.
- Representative study history with sample sessions.
- Total and selected study time displays.
- Validation, completion and storage error message placeholders.
- Empty study history state.
- Reusable confirmation dialog.
- Keyboard focus indicators.
- JavaScript implementation plan and pseudocode.

The prototype uses static sample data to demonstrate the intended appearance of the completed application.

## Technologies

- HTML5
- CSS3
- CSS Grid
- CSS Flexbox
- CSS custom properties
- CSS masks and filters
- SVG illustrations
- JavaScript
- Local Storage (planned)
- Git and GitHub
- GitHub Pages

## Project Documentation

### Milestone 1 – Client Brief

- [Original Client Project Brief](docs/mtm6302-milestone-1-keho0041.pdf)

### Milestone 2 – Application Plan and Architecture

- [Application Plan and Architecture](docs/mtm6302-milestone-2-application-plan-earl0048.pdf)
- [Narrow Screen Wireframe](docs/studytime-wireframe-narrow.png)
- [Wide Screen Wireframe](docs/studytime-wireframe-wide.png)

### Milestone 3 – Interface Prototype

- [Milestone 3 Progress Report](docs/milestone-3-progress.md)
- [HTML Interface](index.html)
- [CSS Stylesheet](style.css)
- [JavaScript Implementation Plan](script.js)

### Client Communication

- [Communication and Decision Log](docs/communication-log.md)

## Running the Project Locally

1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html using the Live Server extension.
4. Use browser developer tools to preview the responsive layouts.

No additional packages, frameworks or external APIs are required.

## Asset Credits

### Stopwatch Illustrations

Source: [Magnific – Original Stopwatch Vector](https://www.magnific.com/fr/vecteurs-libre/chronometre-couleur-noire_263631900.htm)

The original stopwatch vector was imported into Adobe Illustrator and customized for the StudyTime application.

Modifications include:

- Removal of the original clock hands and tick marks.
- Creation of space for the digital countdown display.
- Modification of the top button to represent pressed and unpressed states.
- Exporting two separate SVG illustrations.

Files:

- assets/Stop-Watch-Started.svg
- assets/Stop-Watch-Stopped.svg

CSS masks are used to apply the application's accent colour and maintain consistent sizing and positioning.

### Stack of Books Illustration

Source: [SVG Repo – Books Stack of Three](https://www.svgrepo.com/svg/94674/books-stack-of-three)

File: assets/books-stack-of-three.svg

The illustration is recoloured using a CSS filter to match the application's turquoise accent colour.

### Header Book Icon

File: assets/book.svg

Custom SVG icon generated with assistance from ChatGPT for the StudyTime header.

## AI Assistance

ChatGPT was used as a development support tool for interface prototyping, HTML and CSS development, code organization, JavaScript pseudocode, troubleshooting and documentation.

## Next Steps – Final Milestone

- Implement study session validation.
- Implement countdown timer functionality.
- Implement pause, resume, reset and stop functionality.
- Update timer illustrations based on application state.
- Record completed sessions without creating duplicates.
- Implement dynamic study history and time calculations.
- Implement history selection and clearing functionality.
- Implement Local Storage and error handling.
- Complete functional, responsive and accessibility testing.
- Publish and verify the completed application.

## Final Project Reflection
Throughout this project, I had the opportunity to experience both the client and developer side of web development. As a client, I learned the importance of communicating an idea clearly and providing enough information for someone else to develop the application. I did not receive any questions or requests for clarification from my assigned developer during the planning stages, so my involvement was primarily focused on creating the original project brief.

As a developer, I really enjoyed working on StudyTime, especially developing the visual identity, customizing the stopwatch illustrations in Adobe Illustrator and creating a responsive layout.

JavaScript was definitely the more challenging part of this project. Breaking the development process into smaller steps helped me better understand how everything worked together. As I was testing the application, I identified a few changes that I felt would improve its functionality, such as allowing users to stop a study session early while still recording the time they had already studied.

I also decided to implement the optional sound effects using audio files sourced from Pixabay. I felt that the additional audio feedback made the application more interactive and improved the overall user experience.

If there is one thing I would have done differently, it would have been to give myself more time to complete the JavaScript functionality, conduct testing and communicate with my client. Reaching out earlier would have provided more time to receive feedback and make any necessary adjustments before the deadline.

Overall, I am happy with how StudyTime turned out. This project helped me better understand how HTML, CSS and JavaScript work together, as well as the importance of planning, troubleshooting, testing and committing changes regularly throughout the development process.

## Project Doumentation
[Technical Summary](docs/technical-summary.md)

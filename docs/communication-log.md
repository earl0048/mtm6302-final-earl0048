# Communication and Decision Log

## Milestone 2 – Application Plan and Architecture

During the application planning and low-fidelity wireframing process, I reviewed the original client brief and identified several opportunities to improve the usability and functionality of StudyTime.

### Professor Consultation – November 24, 2026

I consulted with Professor Abhay Sharma during class on November 24 to discuss assignment expectations and review my proposed application design.

The original client brief was clear and straightforward, so I did not have many questions regarding the application's requirements. However, I wanted to clarify certain assignment expectations and discuss my design approach with the professor.

Topics discussed included:

- Assignment requirements and expectations.
- Proposed low-fidelity wireframes.
- Alternative button designs and control options.
- Overall application layout and organization.
- Reasoning behind my design and usability decisions.

### Design and Development Decisions

- Revised the study duration options from 15, 25 and 45 minutes to 15, 30, 45 and 60 minutes, with 30 minutes selected by default. These options provide consistent 15-minute increments and accommodate both shorter and longer study sessions.
- Introduced a Stop Timer option to allow users to intentionally end an unfinished study session.
- Established separate behaviours for stopping and resetting the timer. Resetting allows users to restart their session while retaining the current study subject.
- Added checkboxes to the study history to allow users to select individual sessions and calculate their combined study time.
- Designed the history selection feature to provide greater flexibility when reviewing study progress without modifying or deleting saved sessions.
- Developed a narrow-screen layout with vertically stacked sections to accommodate mobile devices.
- Developed a wide-screen layout that places the study timer and study history side by side to make better use of the available screen space.

These proposed refinements were incorporated into the application plan and low-fidelity wireframes to improve the overall user experience while maintaining the primary objectives of the original client brief.

### Participation as a Client

As part of my role as a client for another student's project, I submitted my original project brief during Milestone 1.

During Milestone 2, I did not receive any emails or other communication from the assigned developer requesting clarification, confirming the project scope or discussing the proposed application design.

## Milestone 3 – Interface Prototype

During the development of the interface prototype, I made several refinements to the original low-fidelity designs.

### Design and Development Decisions

- Developed a dark blue and turquoise colour palette based on the original client brief.
- Customized the stopwatch illustration in Adobe Illustrator to create running and stopped states.
- Increased the stopwatch size to improve the readability of the digital countdown.
- Adjusted the SVG positioning to maintain visual consistency between timer states.
- Increased button text sizes and font weights to improve readability and visual feedback.
- Recoloured the books illustration to match the application's accent colour.
- Organized the CSS into clearly labelled sections.
- Consolidated duplicate CSS declarations to improve code readability and maintainability.
- Refined the responsive styling of the timer controls and decorative illustrations.
- Prepared detailed JavaScript pseudocode for the final implementation stage.
- Updated the project documentation and included source credits for the SVG assets.

### Client Feedback

Client feedback and any requested revisions will be documented here following communication with the client.

### Participation as a Client

Any communication, project updates or requests for feedback received in my role as a client during Milestone 3 will be documented here.

## Final Milestone – December 15, 2026

### Development Decisions

| Decision | Original plan | Final implementation and reason |
| --- | --- | --- |
| Stop Timer | Discard unfinished study sessions. | Record the actual elapsed study time when Stop is confirmed, excluding paused time. This supports users who finish studying before the selected duration ends. |
| History duration | Record completed durations in minutes. | Store actual duration in whole seconds to accurately show short and partial study sessions. |
| Clear Selection | Uncheck selected sessions without deleting records. | Delete only the checked sessions after confirmation. Clear Study History still deletes every session regardless of selection. Users can manually uncheck a session without deleting it. |
| Sound effects | Optional completion sound. | Add Pixabay click, ding and newspaper sounds for timer controls, completion and successful history deletion. Sounds supplement, rather than replace, visible interface feedback. |

The Stop Timer and Clear Selection changes alter documented requirements. No client or instructor approval of these final changes has been documented.

### Final Client Testing and Feedback – December 15, 2026

I reached out to my client by email to share the completed StudyTime application and request feedback on its functionality and overall design. I also communicated the additional features and changes I made throughout development, including early-stop study tracking, selected history deletion and optional sounds.

I understood that there might not be enough time for my client to review the application and provide feedback before submission because the invitation was close to the deadline. At the time of submission, no feedback had been received. No client approval is claimed.

I completed acceptance testing of the application with support from simulated logic tests. The testing record identifies the completed checks and any browser or published-site checks still pending.

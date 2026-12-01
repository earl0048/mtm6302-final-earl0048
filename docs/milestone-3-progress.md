# Milestone 3 – Interface Prototype

**Project:** StudyTime  
**Developer:** Ashlee Earle  
**Course:** MTM6302 – Web Development with JavaScript

## 1. Milestone Overview

During Milestone 3, I developed the responsive interface prototype for StudyTime using the original client brief, application plan and low-fidelity wireframes created during the previous milestones.

The objective was to establish the application's visual appearance, responsive layout and interface states before implementing the complete JavaScript functionality.

## 2. Completed Work

### HTML Interface

I developed the HTML structure for the application, including:

- Application header and branding.
- Study subject input.
- Duration selection controls.
- Start Study Session button.
- Digital countdown display.
- Resume, Pause and Reset controls.
- Study history section.
- Individual history selection checkboxes.
- Total and selected study time displays.
- Clear Selection and Clear Study History buttons.
- Confirmation dialog.
- Validation and feedback messages.
- Empty history message.

Representative sample data was included to demonstrate the intended appearance of the completed application.

### CSS Styling

I developed a dark blue colour palette with turquoise accents and light-coloured text, following the visual direction provided in the client brief.

CSS custom properties were used to maintain consistency throughout the interface.

I also organized the stylesheet into clearly labelled sections and consolidated duplicate stopwatch styling to improve readability and maintainability.

Button typography was increased to improve readability and make better use of the available space. Selected and pressed button states use heavier font weights to provide additional visual feedback.

### Responsive Design

The interface was developed using a mobile-first approach.

The narrow-screen layout stacks the study timer and study history vertically.

At screen widths of 800 pixels and above, the layout changes to two columns, allowing the timer and study history to appear side by side.

CSS Grid and Flexbox are used to organize the layout and its individual components.

## 3. SVG Assets and Customization

### Stopwatch Illustrations

The original stopwatch vector was sourced from Magnific and imported into Adobe Illustrator for customization.

I removed the original clock hands and tick marks to accommodate a digital countdown display.

I also modified the top button to create pressed and unpressed states and exported two separate SVG files for the running and stopped timer states.

The original SVG files were retained, with CSS masks used to control their colour, scale and positioning.

Individual mask adjustments were made to account for differences in the exported SVG dimensions.

### Books Illustrations

The stack of books illustration was sourced from SVG Repo.

A CSS filter was applied to match the turquoise accent colour used throughout the application.

The smaller header book icon was generated with assistance from ChatGPT.

The SVG format was retained for all illustrations to maintain image quality when resized.

Asset sources and customization details are documented in the CSS stylesheet and README.

## 4. Interface States

The interface has been prepared to support the following states during the final milestone:

- Ready to Study.
- Active study session.
- Paused study session.
- Completed study session.
- Invalid study subject.
- Selected and unselected study history entries.
- Empty study history.
- Confirmation before stopping or resetting a session.
- Confirmation before deleting study history.
- Local Storage error feedback.

The default prototype displays the Ready to Study state and representative study history entries.

The additional states will be controlled dynamically through JavaScript during the final milestone.

## 5. JavaScript Implementation Plan

Detailed pseudocode has been added to script.js to prepare for the implementation of the application's functionality.

The implementation plan covers:

- Application variables and data structures.
- DOM element selection.
- Application initialization.
- Event listeners.
- Study subject validation.
- Duration selection.
- Countdown timer accuracy.
- Pause, resume, reset and stop functionality.
- Dynamic interface updates.
- Session completion.
- Study history rendering.
- History selection and total calculations.
- Confirmation dialogs.
- Local Storage.
- Error handling.
- Functional testing.

The only implemented JavaScript at this stage prevents the prototype form from submitting and refreshing the page.

## 6. Testing

The following interface tests will be completed before the Milestone 3 submission.

- 1  [ DONE ] Verify the application using Live Server.
- 2  [ DONE ] Verify the narrow-screen layout at 320 pixels.
- 3  [ DONE ] Verify the layout at typical mobile screen widths.
- 4  [ DONE ] Verify the wide-screen layout.
- 5  [ DONE ] Verify the layout around the 800-pixel breakpoint.
- 6  [ DONE ] Verify the stopwatch text fits within the illustration.
- 7  [ DONE ] Preview both stopwatch SVG states.
- 8  [ DONE ] Verify selected and pressed button styling.
- 9  [ DONE ] Verify disabled button styling.
- 10 [ DONE ] Verify keyboard navigation and focus indicators.
- 11 [ DONE ] Verify the sample history and displayed totals.
- 12 [ DONE ] Preview validation and empty history states.
- 13 [ DONE ] Preview the confirmation dialog.
- 14 [ DONE ] Check the browser console for errors.
- 15 [ DONE ] Verify all SVG assets load correctly.
- 16 [ DONE ] Publish the prototype using GitHub Pages.
- 17 [ DONE ] Verify the published interface and asset paths.

Full functional testing will be completed during the final milestone after JavaScript has been implemented.

## 7. Client Communication

Project decisions and client communication are documented in the communication log.

Any additional feedback received during the interface prototype stage will be recorded and considered before implementing the final application.

## 8. Remaining Work

The following functionality remains to be implemented during the final milestone:

- Functional countdown timer.
- Dynamic timer controls and visual states.
- Study session validation.
- Automatic recording of completed sessions.
- Dynamic study history.
- Total and selected study time calculations.
- Confirmation dialog functionality.
- Local Storage persistence.
- Error handling.
- Complete functional and accessibility testing.

## 9. Conclusion

Milestone 3 establishes the visual and structural foundation of StudyTime.

The responsive interface and JavaScript implementation plan provide a foundation for completing the application during the final milestone.
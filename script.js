/* ==================================================
   STUDYTIME
   Final Project - JavaScript
   ================================================== */

/* --------------------------------------------------
   1. VARIABLES AND APPLICATION DATA
   -------------------------------------------------- */

// Timer state
let subject = "";
let selectedDuration = 30;
let status = "ready";
let remainingMs = selectedDuration * 60 * 1000;
let endTime = null;
let intervalId = null;
let activeSessionId = null;

// Study history
let history = [];
let selectedHistoryIds = [];

// Available study durations
const allowedDurations = [15, 30, 45, 60];

// Local Storage keys
const HISTORY_KEY = "mtm6302-studytime-history";
const DURATION_KEY = "mtm6302-studytime-duration";

// Confirmation dialog state
let pendingAction = null;
let previousFocus = null;

/* --------------------------------------------------
   2. DOM ELEMENT SELECTION
   -------------------------------------------------- */

// Session setup
const sessionForm = document.querySelector("#session-form");
const subjectInput = document.querySelector("#subject");
const subjectError = document.querySelector("#subject-error");
const durationInputs = document.querySelectorAll('input[name="duration"]');
const startStopButton = document.querySelector("#start-stop");

// Timer and controls
const countdown = document.querySelector("#countdown");
const statusText = document.querySelector("#status");
const activeSubject = document.querySelector("#active-subject");
const resumeButton = document.querySelector("#resume");
const pauseButton = document.querySelector("#pause");
const resetButton = document.querySelector("#reset");
const timerMessage = document.querySelector("#timer-message");
const watch = document.querySelector(".watch");

// Study history
const historyList = document.querySelector("#history-list");
const emptyHistory = document.querySelector("#empty-history");
const total = document.querySelector("#total");
const selectedTotal = document.querySelector("#selected-total");
const clearSelectionButton = document.querySelector("#clear-selection");
const clearHistoryButton = document.querySelector("#clear-history");
const historyMessage = document.querySelector("#history-message");
const storageError = document.querySelector("#storage-error");

// Confirmation dialog
const confirmation = document.querySelector("#confirmation");
const confirmTitle = document.querySelector("#confirm-title");
const confirmMessage = document.querySelector("#confirm-message");
const confirmAction = document.querySelector("#confirm-action");

// Prototype content
const demoNote = document.querySelector("#demo-note");

/* --------------------------------------------------
   3. TIMER FUNCTIONS
   -------------------------------------------------- */

// Convert milliseconds into minutes and seconds
function formatTime(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return (
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0")
  );
}

// Update the timer interface based on its current state
function renderTimer() {
  countdown.textContent = formatTime(remainingMs);
  watch.dataset.state = status;

  // Update the timer status
  if (status === "ready") {
    statusText.textContent = "Ready to Study";
  } else if (status === "running") {
    statusText.textContent = "Studying";
  } else if (status === "paused") {
    statusText.textContent = "Paused";
  }

  // Display the active subject
  activeSubject.textContent = subject;
  activeSubject.hidden = status === "ready";

  // Enable or disable session setup
  subjectInput.disabled = status !== "ready";

  durationInputs.forEach((input) => {
    input.disabled = status !== "ready";
  });

  // Update the main button
  if (status === "ready") {
    startStopButton.textContent = "Start Study Session";
  } else {
    startStopButton.textContent = "Stop Study Session";
  }

  // Update timer controls
  pauseButton.disabled = status !== "running";
  resumeButton.disabled = status !== "paused";
  resetButton.disabled = status === "ready";
}

// Update the selected study duration
function changeDuration(event) {
  const duration = Number(event.target.value);

  if (status === "ready" && allowedDurations.includes(duration)) {
    selectedDuration = duration;
    remainingMs = selectedDuration * 60 * 1000;

    renderTimer();
  }
}

// Clear subject validation feedback
function clearSubjectError() {
  subjectError.hidden = true;
  subjectInput.removeAttribute("aria-invalid");
}

// Display subject validation feedback
function showSubjectError(message) {
  subjectError.textContent = message;
  subjectError.hidden = false;
  subjectInput.setAttribute("aria-invalid", "true");
  subjectInput.focus();
}

// Start a new study session
function startSession(event) {
  event.preventDefault();

  // Prevent starting another active session
  if (status !== "ready" || intervalId !== null) {
    return;
  }

  const enteredSubject = subjectInput.value.trim();

  // Validate the subject
  if (enteredSubject === "") {
    showSubjectError("Please enter a study subject.");
    return;
  }

  if (enteredSubject.length > 60) {
    showSubjectError("Please enter 60 characters or fewer.");
    return;
  }

  // Validate the duration
  if (!allowedDurations.includes(selectedDuration)) {
    return;
  }

  clearSubjectError();

  // Set up the new session
  subject = enteredSubject;
  activeSessionId = Date.now().toString();
  remainingMs = selectedDuration * 60 * 1000;
  endTime = Date.now() + remainingMs;
  status = "running";

  timerMessage.hidden = true;

  renderTimer();
  startInterval();
}

// Stop the countdown interval
function stopInterval() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

// Update the remaining study time
function updateCountdown() {
  if (status !== "running") {
    return;
  }

  remainingMs = Math.max(0, endTime - Date.now());

  if (remainingMs === 0) {
    completeSession();
    return;
  }

  renderTimer();
}

// Start the countdown interval
function startInterval() {
  stopInterval();

  intervalId = setInterval(updateCountdown, 250);
}

// Complete the current study session
function completeSession() {
  if (status !== "running" || remainingMs !== 0) {
    return;
  }

  if (activeSessionId === null) {
    return;
  }

  // Create a completed session object
  const completedSession = {
    id: activeSessionId,
    subject: subject,
    durationMinutes: selectedDuration,
    completedAt: endTime,
  };

  // Stop the timer and clear active session data
  stopInterval();

  endTime = null;
  activeSessionId = null;

  // Add the session to history
  history.push(completedSession);

  // Return the timer to its ready state
  status = "ready";
  subject = "";

  timerMessage.textContent = "Session completed!";
  timerMessage.hidden = false;

  renderTimer();
}

// Pause the current study session
function pauseSession() {
  if (status !== "running") {
    return;
  }

  // Calculate the exact remaining time
  remainingMs = Math.max(0, endTime - Date.now());

  if (remainingMs === 0) {
    completeSession();
    return;
  }

  stopInterval();

  endTime = null;
  status = "paused";

  renderTimer();
}

// Resume a paused study session
function resumeSession() {
  if (status !== "paused") {
    return;
  }

  endTime = Date.now() + remainingMs;
  status = "running";

  renderTimer();
  startInterval();
}

// Reset the current study session
function resetSession() {
  if (status === "ready") {
    return;
  }

  stopInterval();

  remainingMs = selectedDuration * 60 * 1000;
  endTime = null;
  activeSessionId = null;
  subject = "";
  status = "ready";

  timerMessage.textContent = "Session reset.";
  timerMessage.hidden = false;

  renderTimer();
}

// Stop the current study session
function stopSession() {
  if (status === "ready") {
    return;
  }

  stopInterval();

  subject = "";
  activeSessionId = null;
  endTime = null;
  remainingMs = selectedDuration * 60 * 1000;
  status = "ready";

  timerMessage.textContent = "Session stopped.";
  timerMessage.hidden = false;

  renderTimer();
}

// Handle the Start and Stop Study Session button
function handleSessionSubmit(event) {
  event.preventDefault();

  if (confirmation.open) {
    return;
  }

  if (status === "ready") {
    startSession(event);
  } else {
    requestStop();
  }
}

// Open a reusable confirmation dialog
function openConfirmation(title, message, buttonText, action) {
  if (confirmation.open) {
    return;
  }

  pendingAction = action;
  previousFocus = document.activeElement;

  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  confirmAction.textContent = buttonText;

  confirmation.returnValue = "cancel";
  confirmation.showModal();

  confirmation.querySelector('[value="cancel"]').focus();
}

// Handle the confirmation dialog closing
function handleConfirmationClose() {
  const action = pendingAction;

  pendingAction = null;

  if (confirmation.returnValue === "confirm" && action !== null) {
    action();
  }

  if (previousFocus !== null && !previousFocus.disabled) {
    previousFocus.focus();
  } else {
    startStopButton.focus();
  }

  previousFocus = null;
}

// Request confirmation before resetting
function requestReset() {
  if (status === "ready") {
    return;
  }

  const sessionId = activeSessionId;

  openConfirmation(
    "Reset this session?",
    "Your progress will not be saved.",
    "Reset",
    () => {
      updateCountdown();

      if (activeSessionId === sessionId && status !== "ready") {
        resetSession();
      }
    },
  );
}

// Request confirmation before stopping
function requestStop() {
  if (status === "ready") {
    return;
  }

  const sessionId = activeSessionId;

  openConfirmation(
    "Stop this session?",
    "Your progress will not be saved.",
    "Stop",
    () => {
      updateCountdown();

      if (activeSessionId === sessionId && status !== "ready") {
        stopSession();
      }
    },
  );
}

/* --------------------------------------------------
   4. DOM EVENT LISTENERS
   -------------------------------------------------- */

// Listen for changes to the duration radio buttons
durationInputs.forEach((input) => {
  input.addEventListener("change", changeDuration);
});

// Listen for session form submission
sessionForm.addEventListener("submit", handleSessionSubmit);

// Clear validation feedback when the user types
subjectInput.addEventListener("input", clearSubjectError);

// Listen for timer control actions
pauseButton.addEventListener("click", pauseSession);
resumeButton.addEventListener("click", resumeSession);
resetButton.addEventListener("click", requestReset);

// Listen for confirmation dialog closing
confirmation.addEventListener("close", handleConfirmationClose);

// Update the countdown when returning to the browser tab
document.addEventListener("visibilitychange", updateCountdown);

// Display the initial timer value
renderTimer();

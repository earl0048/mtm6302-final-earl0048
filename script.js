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
let studyHistory = [];
let selectedHistoryIds = [];

// Available study durations
const allowedDurations = [15, 30, 45, 60];

// Local Storage keys
const HISTORY_KEY = "mtm6302-studytime-history";
const DURATION_KEY = "mtm6302-studytime-duration";

// Keep history and duration storage feedback independent
const storageWarnings = {
  history: "",
  duration: "",
};

let hasSavedHistory = false;

// Sound effects
const clickSound = new Audio("assets/click.mp3");
const stopClickSound = new Audio("assets/click.mp3");
const dingSound = new Audio("assets/ding.mp3");
const clearSound = new Audio("assets/clear.mp3");

// Keep the sound effects at a comfortable volume
clickSound.volume = 0.5;
stopClickSound.volume = 0.5;
dingSound.volume = 0.65;
clearSound.volume = 0.5;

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

/* --------------------------------------------------
   3. TIMER FUNCTIONS
   -------------------------------------------------- */

// Replay a sound without interrupting the application if playback fails
async function playSound(sound) {
  try {
    sound.currentTime = 0;
    await sound.play();
    return true;
  } catch (error) {
    // The browser may block audio playback
    return false;
  }
}

// Play a click followed by the completion ding when stopping
function playStopSounds() {
  // The separate stop click lets the sounds finish in sequence
  playSound(stopClickSound).then((played) => {
    if (!played) {
      playSound(dingSound);
    }
  });
}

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
    startStopButton.textContent = "Stop Timer";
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
    timerMessage.hidden = true;

    renderTimer();
    savePreferences();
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
  playSound(clickSound);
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

  // Only update the countdown while the timer is running
  countdown.textContent = formatTime(remainingMs);
}

// Start the countdown interval
function startInterval() {
  stopInterval();
  intervalId = setInterval(updateCountdown, 250);
}

// Complete the current study session
function completeSession() {
  if (status !== "running" || remainingMs !== 0 || activeSessionId === null) {
    return;
  }

  // Record the full study duration
  recordSession(selectedDuration * 60, "completed", endTime);

  // Stop the timer and clear active session data
  stopInterval();
  endTime = null;
  activeSessionId = null;

  // Return the timer to its ready state
  status = "ready";
  subject = "";

  timerMessage.textContent = "Session completed!";
  timerMessage.hidden = false;

  renderTimer();
  renderHistory();
  playSound(dingSound);
}

// Pause the current study session
function pauseSession() {
  if (status !== "running") {
    return;
  }

  updateCountdown();

  if (status !== "running") {
    return;
  }

  stopInterval();
  endTime = null;
  status = "paused";

  renderTimer();
  playSound(clickSound);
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
  playSound(clickSound);
}

// Reset the timer while retaining the subject in the input field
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
  playSound(clickSound);
}

// Stop the current study session and record the time studied
function stopSession() {
  // Reconcile the countdown before saving an early stop
  updateCountdown();

  if (status === "ready") {
    return;
  }

  // Paused time is excluded because remainingMs is frozen while paused
  const elapsedMs = Math.max(0, selectedDuration * 60 * 1000 - remainingMs);
  const elapsedSeconds = Math.floor(elapsedMs / 1000);

  const recorded = recordSession(elapsedSeconds, "stopped", Date.now());

  stopInterval();

  subject = "";
  subjectInput.value = "";
  activeSessionId = null;
  endTime = null;
  remainingMs = selectedDuration * 60 * 1000;
  status = "ready";

  if (recorded) {
    timerMessage.textContent =
      "Session stopped. " + formatStudyDuration(elapsedSeconds) + " recorded.";
  } else {
    timerMessage.textContent = "Session stopped. No study time recorded.";
  }
  timerMessage.hidden = false;

  renderTimer();
  renderHistory();
  playStopSounds();
}

// Handle the Start and Stop button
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

/* --------------------------------------------------
   4. CONFIRMATION DIALOG FUNCTIONS
   -------------------------------------------------- */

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
    "The time you have already studied will be recorded.",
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
   5. STUDY HISTORY FUNCTIONS
   -------------------------------------------------- */

// Record a completed or early-stopped study session
function recordSession(durationSeconds, result, completedAt) {
  // Ignore sessions shorter than one second and prevent duplicate records
  if (activeSessionId === null || durationSeconds < 1) {
    return false;
  }

  const alreadySaved = studyHistory.some((session) => {
    return session.id === activeSessionId;
  });

  if (alreadySaved) {
    return false;
  }

  const session = {
    id: activeSessionId,
    subject: subject,
    durationSeconds: durationSeconds,
    result: result,
    completedAt: new Date(completedAt).toISOString(),
  };

  studyHistory.push(session);
  historyMessage.hidden = true;

  saveHistory();

  return true;
}

// Format actual study time in minutes and seconds
function formatStudyDuration(durationSeconds) {
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = durationSeconds % 60;

  if (minutes === 0 && seconds > 0) {
    return seconds + (seconds === 1 ? " sec" : " secs");
  }

  if (seconds === 0) {
    return minutes + (minutes === 1 ? " min" : " mins");
  }

  return (
    minutes +
    (minutes === 1 ? " min " : " mins ") +
    seconds +
    (seconds === 1 ? " sec" : " secs")
  );
}

// Display completed and early-stopped study sessions
function renderHistory() {
  // Display the newest sessions first
  studyHistory.sort((a, b) => {
    return new Date(b.completedAt) - new Date(a.completedAt);
  });

  // Clear existing rows to prevent duplicates
  historyList.replaceChildren();

  studyHistory.forEach((session) => {
    const item = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    const subjectName = document.createElement("span");
    const duration = document.createElement("span");
    const date = document.createElement("time");

    // Set up the selection checkbox
    checkbox.type = "checkbox";
    checkbox.dataset.id = session.id;
    checkbox.checked = selectedHistoryIds.includes(session.id);

    // Display session information
    subjectName.textContent = session.subject;

    if (session.result === "stopped") {
      subjectName.textContent += " (stopped early)";
    }

    duration.textContent = formatStudyDuration(session.durationSeconds);

    const completedDate = new Date(session.completedAt);
    date.dateTime = completedDate.toISOString();

    date.textContent = new Intl.DateTimeFormat("en-CA", {
      month: "short",
      day: "2-digit",
      hour: "numeric",
      minute: "2-digit",
    }).format(completedDate);

    // Assemble the history row
    label.append(checkbox, subjectName, duration, date);
    item.append(label);
    historyList.append(item);
  });

  // Calculate total study time
  const totalSeconds = studyHistory.reduce((sum, session) => {
    return sum + session.durationSeconds;
  }, 0);

  total.textContent = formatStudyDuration(totalSeconds);

  calculateSelectedTotal();

  // Update the empty state and controls
  emptyHistory.hidden = studyHistory.length !== 0;
  clearHistoryButton.disabled = studyHistory.length === 0 && !hasSavedHistory;
}

// Calculate the total duration of selected sessions
function calculateSelectedTotal() {
  const selectedSeconds = studyHistory
    .filter((session) => selectedHistoryIds.includes(session.id))
    .reduce((sum, session) => sum + session.durationSeconds, 0);

  selectedTotal.textContent = formatStudyDuration(selectedSeconds);
  clearSelectionButton.disabled = selectedHistoryIds.length === 0;
}

// Update the selected history sessions
function updateHistorySelection(id, checked) {
  const sessionExists = studyHistory.some((session) => {
    return session.id === id;
  });

  if (!sessionExists) {
    return;
  }

  if (checked) {
    if (!selectedHistoryIds.includes(id)) {
      selectedHistoryIds.push(id);
    }
  } else {
    selectedHistoryIds = selectedHistoryIds.filter((selectedId) => {
      return selectedId !== id;
    });
  }

  calculateSelectedTotal();
}

// Handle changes to history checkboxes
function handleHistoryChange(event) {
  if (event.target.matches('input[type="checkbox"]')) {
    updateHistorySelection(event.target.dataset.id, event.target.checked);
  }
}

// Delete only the selected study sessions
function clearSelection() {
  if (selectedHistoryIds.length === 0) {
    return;
  }

  // Keep the selected IDs unchanged while the dialog is open
  const idsToDelete = [...selectedHistoryIds];

  openConfirmation(
    "Delete selected study sessions?",
    "Only the selected sessions will be removed. This cannot be undone.",
    "Delete Selected",
    () => {
      const remainingHistory = studyHistory.filter((session) => {
        return !idsToDelete.includes(session.id);
      });

      // Update saved history before removing visible records
      let deleted;

      if (remainingHistory.length === 0) {
        deleted = removeSavedHistory();
      } else {
        deleted = saveHistory(
          remainingHistory,
          "Selected study sessions could not be deleted. Please try again.",
        );
      }

      if (!deleted) {
        return;
      }

      studyHistory = remainingHistory;
      selectedHistoryIds = [];

      renderHistory();

      historyMessage.textContent = "Selected study sessions deleted.";
      historyMessage.hidden = false;
      playSound(clearSound);
    },
  );
}

// Request confirmation before clearing study history
function clearHistory() {
  if (studyHistory.length === 0 && !hasSavedHistory) {
    return;
  }

  openConfirmation(
    "Delete all study sessions?",
    "This cannot be undone.",
    "Delete All",
    () => {
      // Remove only the history key. Keep the duration preference.
      if (!removeSavedHistory()) {
        return;
      }

      studyHistory = [];
      selectedHistoryIds = [];

      renderHistory();

      historyMessage.textContent = "Study history cleared.";
      historyMessage.hidden = false;
      playSound(clearSound);
    },
  );
}

/* --------------------------------------------------
   6. LOCAL STORAGE FUNCTIONS
   -------------------------------------------------- */

// Display storage feedback without hiding warnings for the other key
function showStorageWarning(type, message) {
  storageWarnings[type] = message;

  const messages = Object.values(storageWarnings).filter((warning) => {
    return warning !== "";
  });

  storageError.textContent = messages.join(" ");
  storageError.hidden = messages.length === 0;
}

// Check that a restored history record contains valid application data
function isValidSession(session) {
  if (session === null || typeof session !== "object") {
    return false;
  }

  const validDuration =
    Number.isInteger(session.durationSeconds) &&
    session.durationSeconds > 0 &&
    session.durationSeconds <= 60 * 60;

  const validResult =
    (session.result === "completed" &&
      allowedDurations.includes(session.durationSeconds / 60)) ||
    session.result === "stopped";

  return (
    typeof session.id === "string" &&
    session.id.trim() !== "" &&
    typeof session.subject === "string" &&
    session.subject.trim() !== "" &&
    session.subject.length <= 60 &&
    validDuration &&
    validResult &&
    typeof session.completedAt === "string" &&
    Number.isFinite(Date.parse(session.completedAt))
  );
}

// Restore saved preferences and study history independently
function loadSavedData() {
  // Load the preferred duration
  try {
    const savedDuration = localStorage.getItem(DURATION_KEY);

    if (savedDuration !== null) {
      const duration = Number(savedDuration);

      if (allowedDurations.includes(duration)) {
        selectedDuration = duration;
      } else {
        showStorageWarning(
          "duration",
          "Your saved duration was invalid. Using 30 minutes instead.",
        );
      }
    }
  } catch (error) {
    showStorageWarning(
      "duration",
      "Your preferred duration could not be loaded. Using 30 minutes instead.",
    );
  }

  // Load completed and early-stopped study sessions
  try {
    const savedHistory = localStorage.getItem(HISTORY_KEY);

    if (savedHistory !== null) {
      hasSavedHistory = true;
      const parsedHistory = JSON.parse(savedHistory);

      if (!Array.isArray(parsedHistory)) {
        throw new Error("Invalid study history");
      }

      // Restore valid records and ignore invalid or duplicate entries
      parsedHistory.forEach((session) => {
        if (isValidSession(session)) {
          const duplicate = studyHistory.some((savedSession) => {
            return savedSession.id === session.id;
          });

          if (!duplicate) {
            studyHistory.push(session);
          }
        }
      });

      if (studyHistory.length !== parsedHistory.length) {
        showStorageWarning(
          "history",
          "Some saved study records were invalid or duplicated and could not be restored.",
        );
      }
    }
  } catch (error) {
    studyHistory = [];

    showStorageWarning(
      "history",
      "Study history could not be loaded. You can still use the timer.",
    );
  }

  // Restore the chosen duration in both the data and the interface
  remainingMs = selectedDuration * 60 * 1000;

  durationInputs.forEach((input) => {
    input.checked = Number(input.value) === selectedDuration;
  });

  // Do not restore unfinished sessions or history selections
  subjectInput.value = "";
  selectedHistoryIds = [];
}

// Store the user's preferred study duration
function savePreferences() {
  try {
    localStorage.setItem(DURATION_KEY, String(selectedDuration));
    showStorageWarning("duration", "");
  } catch (error) {
    showStorageWarning(
      "duration",
      "Your preferred duration could not be saved. It may reset after refreshing.",
    );
  }
}

// Store the history array as a JSON string
function saveHistory(
  records = studyHistory,
  failureMessage = "Your study history could not be saved. Recent sessions may be lost after refreshing.",
) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(records));
    hasSavedHistory = true;
    showStorageWarning("history", "");
    return true;
  } catch (error) {
    // Keep the visible sessions if the storage operation fails
    showStorageWarning("history", failureMessage);
    return false;
  }
}

// Remove only this application's saved history
function removeSavedHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
    hasSavedHistory = false;
    showStorageWarning("history", "");
    return true;
  } catch (error) {
    // Do not remove the visible records if the saved data could not be cleared
    showStorageWarning(
      "history",
      "Study history could not be cleared. Please try again.",
    );
    return false;
  }
}

/* --------------------------------------------------
   7. DOM EVENT LISTENERS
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

// Listen for history selection changes
historyList.addEventListener("change", handleHistoryChange);

// Listen for history control actions
clearSelectionButton.addEventListener("click", clearSelection);
clearHistoryButton.addEventListener("click", clearHistory);

// Play the ding after the Stop click has finished
stopClickSound.addEventListener("ended", () => {
  playSound(dingSound);
});

// Restore saved data before displaying the initial application state
loadSavedData();
renderTimer();
renderHistory();

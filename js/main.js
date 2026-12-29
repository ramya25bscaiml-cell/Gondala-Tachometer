"use strict";

const scene = document.querySelector(".mountain-scene");
const cabin = document.querySelector(".gondola-main");
const cable = document.querySelector(".cable-front");
const status = document.querySelector("#ride-status");
const pauseButton = document.querySelector(".pause-button");
const moveButtons = document.querySelectorAll(".control-button[data-move]");
const flywheelSpeedReadouts = document.querySelectorAll(".flywheel-speed");
const redlineMeter = document.querySelector("#redline-meter");
const redlineMeterFill = document.querySelector("#redline-meter-fill");
const redlineLimitReadout = document.querySelector("#redline-limit");
const redlineInput = document.querySelector("#redline-setting");
const flywheelStatus = document.querySelector("#flywheel-status");
const governorModeInput = document.querySelector("#governor-mode");
const governorStateReadout = document.querySelector("#governor-state");
const governorTargetReadout = document.querySelector("#governor-target");
const manualSpeedInput = document.querySelector("#manual-speed");
const manualSpeedReadout = document.querySelector("#manual-speed-value");
const objectiveProgress = document.querySelector("#objective-progress");
const objectiveProgressFill = document.querySelector("#objective-progress-fill");
const objectiveStatus = document.querySelector("#objective-status");

if (
  !scene ||
  !cabin ||
  !cable ||
  !status ||
  !pauseButton ||
  moveButtons.length !== 2 ||
  flywheelSpeedReadouts.length !== 2 ||
  !redlineMeter ||
  !redlineMeterFill ||
  !redlineLimitReadout ||
  !redlineInput ||
  !flywheelStatus ||
  !governorModeInput ||
  !governorStateReadout ||
  !governorTargetReadout ||
  !manualSpeedInput ||
  !manualSpeedReadout ||
  !objectiveProgress ||
  !objectiveProgressFill ||
  !objectiveStatus
) {
  throw new Error("Gondola controls could not be initialized.");
}

const minimumPosition = Number(cabin.getAttribute("aria-valuemin"));
const maximumPosition = Number(cabin.getAttribute("aria-valuemax"));
const cabinAnchorOffset = 66;
const movementStep = 4;
const flywheelRpmPerPositionPercentPerSecond = 40;
const automaticGovernorRatio = 0.75;
const objectiveMinimumRpm = 400;
const objectiveMaximumRpm = 600;
const objectiveDurationMs = 1000;
const cableSlope = Math.tan((-8 * Math.PI) / 180);

let position = (cabin.offsetLeft / scene.clientWidth) * 100;
let flywheelRedlineRpm = Number(redlineInput.value);
let governingMode = governorModeInput.value;
let manualSpeedRpm = Number(manualSpeedInput.value);
let direction = 0;
let animationFrame = 0;
let previousFrameTime = 0;
let isPaused = false;
let activePointerId = null;
let objectiveProgressMs = 0;
let objectiveComplete = false;

function getRequestedFlywheelRpm() {
  return governingMode === "automatic"
    ? flywheelRedlineRpm * automaticGovernorRatio
    : manualSpeedRpm;
}

function getGovernedFlywheelRpm() {
  return Math.min(getRequestedFlywheelRpm(), flywheelRedlineRpm);
}

function updateGovernorReadout() {
  const requestedRpm = Math.round(getRequestedFlywheelRpm());
  const governedRpm = Math.round(getGovernedFlywheelRpm());

  governorTargetReadout.textContent = String(governedRpm);
  governorStateReadout.textContent = governingMode === "automatic"
    ? "AUTO TARGET"
    : requestedRpm > governedRpm
      ? "MANUAL SETPOINT CAPPED AT"
      : "MANUAL TARGET";
  manualSpeedInput.disabled = governingMode === "automatic";
}

function updateFlywheelMonitor(isMoving) {
  const rpm = Math.round(isMoving ? getGovernedFlywheelRpm() : 0);
  const redlineRatio = rpm / flywheelRedlineRpm;
  const isNearRedline = redlineRatio >= 0.9;
  const isAtRedline = rpm >= flywheelRedlineRpm;
  const isOverRedline = rpm > flywheelRedlineRpm;

  flywheelSpeedReadouts.forEach((readout) => {
    readout.textContent = String(rpm);
  });
  redlineMeter.setAttribute("aria-valuenow", String(Math.min(rpm, flywheelRedlineRpm)));
  redlineMeterFill.style.width = `${Math.min(redlineRatio, 1) * 100}%`;
  redlineMeterFill.classList.toggle("is-near-redline", isNearRedline);
  redlineMeterFill.classList.toggle("is-over-redline", isOverRedline);
  flywheelStatus.textContent = isOverRedline
    ? "REDLINE EXCEEDED"
    : isAtRedline
      ? "REDLINE LIMITING SPEED"
    : isNearRedline
      ? "APPROACHING REDLINE"
      : "WITHIN LIMIT";
  flywheelStatus.classList.toggle("is-redline-warning", isNearRedline);
  flywheelStatus.setAttribute("aria-live", isNearRedline ? "assertive" : "polite");
}

function updateLevelObjective(elapsed = 0) {
  if (objectiveComplete) {
    return;
  }

  const rpm = Math.round(getGovernedFlywheelRpm());
  const isInTargetRange = governingMode === "manual" &&
    rpm >= objectiveMinimumRpm &&
    rpm <= objectiveMaximumRpm;
  const isHoldingTargetSpeed = direction !== 0 && isInTargetRange && !isPaused;

  objectiveProgressMs = isHoldingTargetSpeed
    ? Math.min(objectiveDurationMs, objectiveProgressMs + elapsed)
    : 0;

  const progress = Math.round((objectiveProgressMs / objectiveDurationMs) * 100);
  objectiveProgress.setAttribute("aria-valuenow", String(progress));
  objectiveProgressFill.style.width = `${progress}%`;

  if (progress >= 100) {
    objectiveComplete = true;
    objectiveProgressFill.classList.add("is-complete");
    objectiveStatus.textContent = "OBJECTIVE COMPLETE";
    objectiveStatus.classList.add("is-complete");
  } else if (isHoldingTargetSpeed) {
    objectiveStatus.textContent = "HOLDING SPEED";
  } else if (governingMode !== "manual") {
    objectiveStatus.textContent = "SELECT MANUAL";
  } else if (!isInTargetRange) {
    objectiveStatus.textContent = "SET 400–600 RPM";
  } else if (isPaused) {
    objectiveStatus.textContent = "RIDE PAUSED";
  } else {
    objectiveStatus.textContent = "HOLD ARROWS / A–D";
  }
}

function updatePosition(nextPosition) {
  position = Math.min(maximumPosition, Math.max(minimumPosition, nextPosition));

  const cableCenterX = cable.offsetLeft + cable.offsetWidth / 2;
  const cableCenterY = cable.offsetTop + cable.offsetHeight / 2;
  const cabinScale = cabin.getBoundingClientRect().width / cabin.offsetWidth;
  const cabinAnchorX = (position / 100) * scene.clientWidth + cabinAnchorOffset * cabinScale;
  const cableY = cableCenterY + cableSlope * (cabinAnchorX - cableCenterX);

  cabin.style.left = `${position}%`;
  cabin.style.top = `${(cableY / scene.clientHeight) * 100}%`;
  cabin.setAttribute("aria-valuenow", String(Math.round(position)));
  cabin.setAttribute("aria-valuetext", `${Math.round(position)} percent along the cable`);
}

function stopMovement() {
  direction = 0;
  previousFrameTime = 0;

  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  scene.classList.remove("is-controlling");
  updateFlywheelMonitor(false);
  updateLevelObjective();

  if (!isPaused && activePointerId === null) {
    status.textContent = "READY";
  }
}

function animateMovement(timestamp) {
  if (direction === 0 || isPaused) {
    animationFrame = 0;
    previousFrameTime = 0;
    return;
  }

  if (previousFrameTime !== 0) {
    const elapsed = Math.min(timestamp - previousFrameTime, 50);
    const movementSpeed = getGovernedFlywheelRpm() / flywheelRpmPerPositionPercentPerSecond;
    updatePosition(position + direction * movementSpeed * (elapsed / 1000));
    updateLevelObjective(elapsed);

    if (
      (position === minimumPosition && direction < 0) ||
      (position === maximumPosition && direction > 0)
    ) {
      stopMovement();
      return;
    }
  }

  previousFrameTime = timestamp;
  animationFrame = requestAnimationFrame(animateMovement);
}

function startMovement(nextDirection) {
  if (isPaused) {
    return;
  }

  direction = nextDirection;
  scene.classList.add("is-controlling");
  status.textContent = nextDirection < 0 ? "MOVING LEFT" : "MOVING RIGHT";
  updateFlywheelMonitor(true);
  updateLevelObjective();

  if (!animationFrame) {
    animationFrame = requestAnimationFrame(animateMovement);
  }
}

function togglePause() {
  isPaused = !isPaused;
  stopMovement();

  if (isPaused) {
    stopDragging();
  }

  scene.classList.toggle("is-paused", isPaused);
  pauseButton.setAttribute("aria-pressed", String(isPaused));
  pauseButton.setAttribute("aria-label", isPaused ? "Resume ride" : "Pause ride");
  pauseButton.querySelector(".control-symbol").textContent = isPaused ? "▶" : "Ⅱ";
  status.textContent = isPaused ? "PAUSED" : "READY";
}

function stopDragging() {
  if (activePointerId === null) {
    return;
  }

  activePointerId = null;
  scene.classList.remove("is-controlling");
  updateFlywheelMonitor(false);

  if (!isPaused) {
    status.textContent = "READY";
  }
}

updatePosition(position);
redlineLimitReadout.textContent = flywheelRedlineRpm.toLocaleString();
redlineMeter.setAttribute("aria-valuemax", String(flywheelRedlineRpm));
manualSpeedReadout.textContent = manualSpeedRpm.toLocaleString();
updateGovernorReadout();
updateFlywheelMonitor(false);
updateLevelObjective();

redlineInput.addEventListener("input", () => {
  flywheelRedlineRpm = Number(redlineInput.value);
  redlineLimitReadout.textContent = flywheelRedlineRpm.toLocaleString();
  redlineMeter.setAttribute("aria-valuemax", String(flywheelRedlineRpm));
  updateGovernorReadout();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateLevelObjective();
});

governorModeInput.addEventListener("change", () => {
  governingMode = governorModeInput.value;
  updateGovernorReadout();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateLevelObjective();
});

manualSpeedInput.addEventListener("input", () => {
  manualSpeedRpm = Number(manualSpeedInput.value);
  manualSpeedReadout.textContent = manualSpeedRpm.toLocaleString();
  updateGovernorReadout();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateLevelObjective();
});

moveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!isPaused) {
      updatePosition(position + Number(button.dataset.move) * movementStep);
      status.textContent = "READY";
    }
  });
});

pauseButton.addEventListener("click", togglePause);

cabin.addEventListener("pointerdown", (event) => {
  if (isPaused || (event.pointerType === "mouse" && event.button !== 0)) {
    return;
  }

  event.preventDefault();
  stopMovement();
  activePointerId = event.pointerId;
  cabin.setPointerCapture(event.pointerId);
  cabin.focus({ preventScroll: true });
  scene.classList.add("is-controlling");
  status.textContent = "POSITIONING";
  updateFlywheelMonitor(true);
});

cabin.addEventListener("pointermove", (event) => {
  if (event.pointerId !== activePointerId) {
    return;
  }

  const sceneBounds = scene.getBoundingClientRect();
  const cabinScale = cabin.getBoundingClientRect().width / cabin.offsetWidth;
  const cabinLeft = event.clientX - sceneBounds.left - cabinAnchorOffset * cabinScale;
  updatePosition((cabinLeft / scene.clientWidth) * 100);
});

cabin.addEventListener("pointerup", stopDragging);
cabin.addEventListener("pointercancel", stopDragging);

document.addEventListener("keydown", (event) => {
  const isFormControlFocused =
    event.target instanceof Element && event.target.closest("button, input, select, textarea");

  if (event.code === "Space" && !isFormControlFocused) {
    event.preventDefault();

    if (!event.repeat) {
      togglePause();
    }
    return;
  }

  if (isFormControlFocused) {
    return;
  }

  const key = event.key.toLowerCase();

  if (key === "arrowleft" || key === "a") {
    event.preventDefault();
    startMovement(-1);
  } else if (key === "arrowright" || key === "d") {
    event.preventDefault();
    startMovement(1);
  } else if (key === "home" || key === "end") {
    event.preventDefault();

    if (!isPaused) {
      stopMovement();
      updatePosition(key === "home" ? minimumPosition : maximumPosition);
    }
  }
});

document.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  const releasedDirection = key === "arrowleft" || key === "a"
    ? -1
    : key === "arrowright" || key === "d"
      ? 1
      : 0;

  if (releasedDirection !== 0 && releasedDirection === direction) {
    stopMovement();
  }
});

window.addEventListener("blur", stopMovement);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopMovement();
  }
});

window.addEventListener("resize", () => updatePosition(position));

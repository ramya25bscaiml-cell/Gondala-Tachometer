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
  !flywheelStatus
) {
  throw new Error("Gondola controls could not be initialized.");
}

const minimumPosition = Number(cabin.getAttribute("aria-valuemin"));
const maximumPosition = Number(cabin.getAttribute("aria-valuemax"));
const cabinAnchorOffset = 66;
const movementSpeed = 20;
const movementStep = 4;
const flywheelRpmPerPositionPercentPerSecond = 40;
const cableSlope = Math.tan((-8 * Math.PI) / 180);

let position = (cabin.offsetLeft / scene.clientWidth) * 100;
let flywheelRedlineRpm = Number(redlineInput.value);
let direction = 0;
let animationFrame = 0;
let previousFrameTime = 0;
let isPaused = false;
let activePointerId = null;

function updateFlywheelMonitor(isMoving) {
  const rpm = Math.round(isMoving ? movementSpeed * flywheelRpmPerPositionPercentPerSecond : 0);
  const redlineRatio = rpm / flywheelRedlineRpm;
  const isNearRedline = redlineRatio >= 0.9;
  const isOverRedline = rpm >= flywheelRedlineRpm;

  flywheelSpeedReadouts.forEach((readout) => {
    readout.textContent = String(rpm);
  });
  redlineMeter.setAttribute("aria-valuenow", String(Math.min(rpm, flywheelRedlineRpm)));
  redlineMeterFill.style.width = `${Math.min(redlineRatio, 1) * 100}%`;
  redlineMeterFill.classList.toggle("is-near-redline", isNearRedline);
  redlineMeterFill.classList.toggle("is-over-redline", isOverRedline);
  flywheelStatus.textContent = isOverRedline
    ? "REDLINE EXCEEDED"
    : isNearRedline
      ? "APPROACHING REDLINE"
      : "WITHIN LIMIT";
  flywheelStatus.classList.toggle("is-redline-warning", isNearRedline);
  flywheelStatus.setAttribute("aria-live", isNearRedline ? "assertive" : "polite");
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
    updatePosition(position + direction * movementSpeed * (elapsed / 1000));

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
updateFlywheelMonitor(false);

redlineInput.addEventListener("input", () => {
  flywheelRedlineRpm = Number(redlineInput.value);
  redlineLimitReadout.textContent = flywheelRedlineRpm.toLocaleString();
  redlineMeter.setAttribute("aria-valuemax", String(flywheelRedlineRpm));
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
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
  const isButtonFocused = event.target instanceof Element && event.target.closest("button");

  if (event.code === "Space" && !isButtonFocused) {
    event.preventDefault();

    if (!event.repeat) {
      togglePause();
    }
    return;
  }

  if (isButtonFocused) {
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

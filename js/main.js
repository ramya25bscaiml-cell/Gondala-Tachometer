"use strict";

const scene = document.querySelector(".mountain-scene");
const stageNumberReadout = document.querySelector("#stage-number");
const soundToggle = document.querySelector("#sound-toggle");
const systemNotification = document.querySelector("#system-notification");
const gameOverlay = document.querySelector("#game-overlay");
const gameOverlayKicker = document.querySelector("#game-overlay-kicker");
const gameOverlayTitle = document.querySelector("#game-overlay-title");
const gameOverlayCopy = document.querySelector("#game-overlay-copy");
const gameOverlayAction = document.querySelector("#game-overlay-action");
const operatorConsole = document.querySelector("#operator-console");
const operatorConsoleReadout = document.querySelector("#operator-console-readout");
const hubSpeedIndicator = document.querySelector("#hub-speed-indicator");
const hubSpeedValue = document.querySelector("#hub-speed-value");
const hubSpeedMeter = document.querySelector("#hub-speed-meter");
const hubSpeedFill = document.querySelector("#hub-speed-fill");
const hubWaterIndicator = document.querySelector("#hub-water-indicator");
const hubWaterValue = document.querySelector("#hub-water-value");
const hubWaterCaption = document.querySelector("#hub-water-caption");
const hubWaterMeter = document.querySelector("#hub-water-meter");
const hubWaterFill = document.querySelector("#hub-water-fill");
const hubStabilityIndicator = document.querySelector("#hub-stability-indicator");
const hubStabilityValue = document.querySelector("#hub-stability-value");
const hubStabilityCaption = document.querySelector("#hub-stability-caption");
const cabin = document.querySelector(".gondola-main");
const returnCabin = document.querySelector(".gondola-far");
const relayAssembly = document.querySelector("#relay-assembly");
const stationPole = document.querySelector(".station-pole");
const stationHouse = document.querySelector(".station-house");
const cable = document.querySelector(".cable-front");
const cableStrand = document.querySelector("#cable-strand");
const status = document.querySelector("#ride-status");
const pauseButton = document.querySelector(".pause-button");
const collisionAlert = document.querySelector("#collision-alert");
const moveButtons = document.querySelectorAll(".control-button[data-move]");
const flywheelSpeedReadouts = document.querySelectorAll(".flywheel-speed");
const redlineMeter = document.querySelector("#redline-meter");
const redlineMeterFill = document.querySelector("#redline-meter-fill");
const redlineLimitReadout = document.querySelector("#redline-limit");
const redlineInput = document.querySelector("#redline-setting");
const flywheelStatus = document.querySelector("#flywheel-status");
const governorModeSwitch = document.querySelector("#governor-mode-switch");
const governorStateReadout = document.querySelector("#governor-state");
const governorTargetReadout = document.querySelector("#governor-target");
const driveLeverControl = document.querySelector(".governor-speed-setting");
const manualSpeedInput = document.querySelector("#manual-speed");
const manualSpeedReadout = document.querySelector("#manual-speed-value");
const leverSubmersionCover = document.querySelector("#lever-submersion");
const returnSpeedInput = document.querySelector("#return-node-speed");
const returnSpeedReadout = document.querySelector("#return-node-speed-value");
const relaySpeedInput = document.querySelector("#relay-node-speed");
const relaySpeedReadout = document.querySelector("#relay-node-speed-value");
const objectiveProgress = document.querySelector("#objective-progress");
const objectiveProgressFill = document.querySelector("#objective-progress-fill");
const objectiveStatus = document.querySelector("#objective-status");
const levelTwoObjective = document.querySelector("#level-two-objective");
const levelTwoProgress = document.querySelector("#level-two-progress");
const levelTwoProgressFill = document.querySelector("#level-two-progress-fill");
const levelTwoStatus = document.querySelector("#level-two-status");
const waterLayer = document.querySelector("#water-layer");
const waterMeter = document.querySelector("#water-meter");
const waterMeterFill = document.querySelector("#water-meter-fill");
const waterLevelReadout = document.querySelector("#water-level-value");
const waterLevelStatus = document.querySelector("#water-level-status");
const waterPumpSwitch = document.querySelector("#water-pump-switch");
const waterPumpLabel = document.querySelector("#water-pump-label");
const windMeter = document.querySelector("#wind-meter");
const windMeterFill = document.querySelector("#wind-meter-fill");
const windSpeedReadout = document.querySelector("#wind-speed-value");
const windDirectionReadout = document.querySelector("#wind-direction-value");
const windGustStatus = document.querySelector("#wind-gust-status");

if (
  !scene ||
  !stageNumberReadout ||
  !soundToggle ||
  !systemNotification ||
  !gameOverlay ||
  !gameOverlayKicker ||
  !gameOverlayTitle ||
  !gameOverlayCopy ||
  !gameOverlayAction ||
  !operatorConsole ||
  !operatorConsoleReadout ||
  !hubSpeedIndicator ||
  !hubSpeedValue ||
  !hubSpeedMeter ||
  !hubSpeedFill ||
  !hubWaterIndicator ||
  !hubWaterValue ||
  !hubWaterCaption ||
  !hubWaterMeter ||
  !hubWaterFill ||
  !hubStabilityIndicator ||
  !hubStabilityValue ||
  !hubStabilityCaption ||
  !cabin ||
  !returnCabin ||
  !relayAssembly ||
  !stationPole ||
  !stationHouse ||
  !cable ||
  !cableStrand ||
  !status ||
  !pauseButton ||
  !collisionAlert ||
  moveButtons.length !== 2 ||
  flywheelSpeedReadouts.length !== 3 ||
  !redlineMeter ||
  !redlineMeterFill ||
  !redlineLimitReadout ||
  !redlineInput ||
  !flywheelStatus ||
  !governorModeSwitch ||
  !governorStateReadout ||
  !governorTargetReadout ||
  !driveLeverControl ||
  !manualSpeedInput ||
  !manualSpeedReadout ||
  !leverSubmersionCover ||
  !returnSpeedInput ||
  !returnSpeedReadout ||
  !relaySpeedInput ||
  !relaySpeedReadout ||
  !objectiveProgress ||
  !objectiveProgressFill ||
  !objectiveStatus ||
  !levelTwoObjective ||
  !levelTwoProgress ||
  !levelTwoProgressFill ||
  !levelTwoStatus ||
  !waterLayer ||
  !waterMeter ||
  !waterMeterFill ||
  !waterLevelReadout ||
  !waterLevelStatus ||
  !waterPumpSwitch ||
  !waterPumpLabel ||
  !windMeter ||
  !windMeterFill ||
  !windSpeedReadout ||
  !windDirectionReadout ||
  !windGustStatus
) {
  throw new Error("Gondola controls could not be initialized.");
}

const assemblyWheels = [cabin, returnCabin, relayAssembly].map((assembly) =>
  Array.from(assembly.querySelectorAll(".sheave-wheel, .node-flywheel"))
);
const minimumPosition = Number(cabin.getAttribute("aria-valuemin"));
const maximumPosition = Number(cabin.getAttribute("aria-valuemax"));
const returnMinimumPosition = 10;
const returnMaximumPosition = 90;
const cabinAnchorOffset = 66;
const movementStep = 4;
const flywheelRpmPerPositionPercentPerSecond = 40;
const automaticGovernorRatio = 0.75;
const objectiveMinimumRpm = 400;
const objectiveMaximumRpm = 600;
const objectiveDurationMs = 1000;
const nodeSyncToleranceRpm = 100;
const nodeSyncDurationMs = 1000;
const cableRestSagPixels = 6;
const maximumCableSwayPixels = 5;
const initialWaterLevel = 5;
const maximumWaterLevel = 45;
const waterRiseRatePerSecond = 0.6;
const waterPumpRatePerSecond = 1.4;
const leverSubmersionThreshold = 15;
const leverSubmersionCycleMs = 12000;
const leverSubmersionDurationMs = 3000;
const windCycleDurationMs = 20000;
const minimumWindSpeedKph = 8;
const maximumWindSpeedKph = 30;
const maximumWindSwayPixels = 12;
const maximumWindSpeedReduction = 0.25;
const environmentRenderIntervalMs = 33;
const waterDisplayIntervalMs = 100;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cableSlope = Math.tan((-8 * Math.PI) / 180);

let position = (cabin.offsetLeft / scene.clientWidth) * 100;
let returnPosition = (returnCabin.offsetLeft / scene.clientWidth) * 100;
const initialPosition = position;
const initialReturnPosition = returnPosition;
const pairedPositionTotal = position + returnPosition;
let flywheelRedlineRpm = Number(redlineInput.value);
let governingMode = governorModeSwitch.getAttribute("aria-checked") === "true"
  ? "automatic"
  : "manual";
let manualSpeedRpm = Number(manualSpeedInput.value);
let returnSpeedRpm = Number(returnSpeedInput.value);
let relaySpeedRpm = Number(relaySpeedInput.value);
let direction = 0;
let animationFrame = 0;
let previousFrameTime = 0;
let isPaused = false;
let activePointerId = null;
let activeCollision = null;
let objectiveProgressMs = 0;
let objectiveComplete = false;
let levelTwoProgressMs = 0;
let levelTwoComplete = false;
let gameStage = "level1";
let waterLevel = initialWaterLevel;
let previousWaterFrameTime = 0;
let lastEnvironmentRenderTime = 0;
let lastWaterDisplayTime = 0;
let waterCycleElapsedMs = 0;
let isLeverSubmerged = false;
let isWaterPumpOn = false;
let windCycleElapsedMs = 0;
let windForce = 0;
let windSpeedKph = minimumWindSpeedKph;
let windDirection = "EASTERLY";
let isCompactConsole = window.matchMedia("(max-width: 1100px)").matches;
let redlineWarningState = "normal";
let waterWarningState = "normal";
let notificationTimeout = 0;
let audioContext = null;
let audioNodes = null;
let isAudioEnabled = false;

function showSystemNotification(message, state) {
  window.clearTimeout(notificationTimeout);
  systemNotification.textContent = message;
  systemNotification.dataset.state = state;
  systemNotification.hidden = false;
  notificationTimeout = window.setTimeout(() => {
    systemNotification.hidden = true;
    systemNotification.textContent = "";
  }, 6000);
}

function updateRedlineWarning(highestRpm) {
  const nextState = highestRpm >= flywheelRedlineRpm
    ? "danger"
    : highestRpm >= flywheelRedlineRpm * 0.9
      ? "caution"
      : "normal";

  if (nextState !== redlineWarningState && nextState !== "normal") {
    showSystemNotification(
      nextState === "danger"
        ? "REDLINE REACHED — reduce the speed setpoint."
        : "APPROACHING REDLINE — flywheel speed is above 90% of the limit.",
      nextState
    );
  }
  redlineWarningState = nextState;
}

function updateWaterWarning() {
  const nextState = waterLevel >= 40
    ? "danger"
    : waterLevel >= 30
      ? "caution"
      : "normal";

  if (nextState !== waterWarningState && nextState !== "normal") {
    showSystemNotification(
      nextState === "danger"
        ? "CRITICAL WATER — run the drain pump before the level reaches 45%."
        : "HIGH WATER — activate the drain pump to lower the level.",
      nextState
    );
  }
  waterWarningState = nextState;
}

function createNoiseBuffer(context) {
  const buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const samples = buffer.getChannelData(0);

  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }
  return buffer;
}

function initializeAudioEngine() {
  if (!window.AudioContext) {
    throw new Error("Web Audio is not supported by this browser.");
  }

  audioContext = new window.AudioContext();
  const masterGain = audioContext.createGain();
  masterGain.gain.value = 0.35;
  masterGain.connect(audioContext.destination);

  const motor = audioContext.createOscillator();
  const motorFilter = audioContext.createBiquadFilter();
  const motorGain = audioContext.createGain();
  motor.type = "sawtooth";
  motor.frequency.value = 50;
  motorFilter.type = "lowpass";
  motorFilter.frequency.value = 260;
  motorGain.gain.value = 0;
  motor.connect(motorFilter);
  motorFilter.connect(motorGain);
  motorGain.connect(masterGain);
  motor.start();

  const noiseBuffer = createNoiseBuffer(audioContext);
  const windSource = audioContext.createBufferSource();
  const windFilter = audioContext.createBiquadFilter();
  const windGain = audioContext.createGain();
  windSource.buffer = noiseBuffer;
  windSource.loop = true;
  windFilter.type = "lowpass";
  windFilter.frequency.value = 850;
  windGain.gain.value = 0;
  windSource.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(masterGain);
  windSource.start();

  const waterSource = audioContext.createBufferSource();
  const waterFilter = audioContext.createBiquadFilter();
  const waterGain = audioContext.createGain();
  waterSource.buffer = noiseBuffer;
  waterSource.loop = true;
  waterFilter.type = "lowpass";
  waterFilter.frequency.value = 300;
  waterGain.gain.value = 0;
  waterSource.connect(waterFilter);
  waterFilter.connect(waterGain);
  waterGain.connect(masterGain);
  waterSource.start();

  audioNodes = { motor, motorGain, windGain, waterGain };
}

function updateAudioMix() {
  if (!isAudioEnabled || !audioContext || !audioNodes || audioContext.state !== "running") {
    return;
  }

  const now = audioContext.currentTime;
  const isEnvironmentActive = isPaused ? 0 : 1;
  const movingGain = direction !== 0 && !isPaused ? 0.12 : 0;
  audioNodes.motor.frequency.setTargetAtTime(
    45 + getGovernedFlywheelRpm() * 0.12,
    now,
    0.08
  );
  audioNodes.motorGain.gain.setTargetAtTime(movingGain, now, 0.08);
  audioNodes.windGain.gain.setTargetAtTime(
    isEnvironmentActive * (0.025 + (windSpeedKph / maximumWindSpeedKph) * 0.04),
    now,
    0.2
  );
  audioNodes.waterGain.gain.setTargetAtTime(
    isEnvironmentActive * (waterLevel / maximumWaterLevel) * 0.035,
    now,
    0.25
  );
}

async function setAudioEnabled(isEnabled) {
  if (isEnabled) {
    if (!audioContext) {
      initializeAudioEngine();
    }
    await audioContext.resume();
    isAudioEnabled = true;
  } else {
    isAudioEnabled = false;
    if (audioContext && audioContext.state === "running") {
      await audioContext.suspend();
    }
  }

  soundToggle.setAttribute("aria-pressed", String(isAudioEnabled));
  soundToggle.setAttribute("aria-label", isAudioEnabled ? "Disable sounds" : "Enable sounds");
  soundToggle.textContent = isAudioEnabled ? "SOUND ON" : "SOUND OFF";
  updateAudioMix();
}

function getHubStabilityStatus() {
  const nodeRpms = [
    getGovernedFlywheelRpm(),
    getGovernedReturnRpm(),
    getGovernedRelayRpm()
  ];
  const rpmSpread = Math.max(...nodeRpms) - Math.min(...nodeRpms);

  if (activeCollision) {
    return { state: "danger", value: "UNSTABLE", caption: "COLLISION DETECTED" };
  }
  if (waterLevel >= 40) {
    return { state: "danger", value: "UNSTABLE", caption: "CRITICAL WATER" };
  }
  if (windSpeedKph >= 24) {
    return { state: "caution", value: "CAUTION", caption: "HIGH CROSSWIND" };
  }
  if (waterLevel >= 30) {
    return { state: "caution", value: "CAUTION", caption: "HIGH WATER" };
  }
  if (isLeverSubmerged) {
    return { state: "caution", value: "CAUTION", caption: "LEVER SUBMERGED" };
  }
  if (rpmSpread > nodeSyncToleranceRpm) {
    return { state: "caution", value: "CAUTION", caption: `NODE SPREAD ${rpmSpread} RPM` };
  }

  return { state: "normal", value: "STABLE", caption: "NODES BALANCED" };
}

function updateHubInterface(stability = getHubStabilityStatus()) {
  const nodeRpms = Array.from(flywheelSpeedReadouts).map((readout) =>
    Number(readout.textContent)
  );
  const averageRpm = Math.round(
    nodeRpms.reduce((total, rpm) => total + rpm, 0) / nodeRpms.length
  );
  const speedState = averageRpm >= flywheelRedlineRpm
    ? "danger"
    : averageRpm >= flywheelRedlineRpm * 0.9
      ? "caution"
      : "normal";

  hubSpeedValue.textContent = averageRpm.toLocaleString();
  hubSpeedMeter.setAttribute("aria-valuemax", String(flywheelRedlineRpm));
  hubSpeedMeter.setAttribute("aria-valuenow", String(Math.min(averageRpm, flywheelRedlineRpm)));
  hubSpeedFill.style.width = `${Math.min(averageRpm / flywheelRedlineRpm, 1) * 100}%`;
  hubSpeedIndicator.dataset.state = speedState;

  hubWaterValue.textContent = `${waterLevel.toFixed(1)}%`;
  hubWaterCaption.textContent = waterLevelStatus.textContent;
  hubWaterMeter.setAttribute("aria-valuenow", waterLevel.toFixed(1));
  hubWaterFill.style.width = `${(waterLevel / maximumWaterLevel) * 100}%`;
  hubWaterIndicator.dataset.state = waterLevel >= 40
    ? "danger"
    : waterLevel >= 30
      ? "caution"
      : "normal";

  hubStabilityValue.textContent = stability.value;
  hubStabilityCaption.textContent = stability.caption;
  hubStabilityIndicator.dataset.state = stability.state;
}

function updateOperatorConsoleSummary() {
  const stability = getHubStabilityStatus();
  const summary =
    `MODE ${governingMode.toUpperCase()} · DRIVE ${flywheelSpeedReadouts[0].textContent} · ` +
    `RETURN ${flywheelSpeedReadouts[1].textContent} · RELAY ${flywheelSpeedReadouts[2].textContent} · ` +
    `WATER ${waterLevel.toFixed(1)}% · ` +
    `${isLeverSubmerged ? "LEVER SUBMERGED" : isWaterPumpOn ? "PUMP ON" : "PUMP OFF"} · ` +
    `WIND ${windSpeedKph} KM/H ${windDirection} · HUB ${stability.value}`;

  if (operatorConsoleReadout.textContent !== summary) {
    operatorConsoleReadout.textContent = summary;
  }
  updateHubInterface(stability);
}

function getRequestedFlywheelRpm() {
  return governingMode === "automatic"
    ? flywheelRedlineRpm * automaticGovernorRatio
    : manualSpeedRpm;
}

function getGovernedFlywheelRpm() {
  return Math.min(getRequestedFlywheelRpm(), flywheelRedlineRpm);
}

function getGovernedReturnRpm() {
  return Math.min(returnSpeedRpm, flywheelRedlineRpm);
}

function getGovernedRelayRpm() {
  return Math.min(relaySpeedRpm, flywheelRedlineRpm);
}

function updateAssemblySheaveSpeed(wheels, rpm) {
  const duration = rpm > 0 ? Math.max(0.15, 280 / rpm) : 1.4;
  const playState = rpm > 0 && !isPaused && !prefersReducedMotion ? "running" : "paused";

  wheels.forEach((wheel) => {
    wheel.style.animationDuration = `${duration.toFixed(2)}s`;
    wheel.style.animationPlayState = playState;
  });
}

function updateGovernorReadout() {
  const requestedRpm = Math.round(getRequestedFlywheelRpm());
  const governedRpm = Math.round(getGovernedFlywheelRpm());
  const isAutomatic = governingMode === "automatic";

  governorTargetReadout.textContent = String(governedRpm);
  governorStateReadout.textContent = isAutomatic
    ? "AUTO TARGET"
    : requestedRpm > governedRpm
      ? "MANUAL SETPOINT CAPPED AT"
      : "MANUAL TARGET";
  governorModeSwitch.setAttribute("aria-checked", String(isAutomatic));
  governorModeSwitch.setAttribute(
    "aria-label",
    isAutomatic ? "Automatic speed governor" : "Manual speed governor"
  );
  governorModeSwitch.querySelector("span").textContent = isAutomatic ? "AUTO" : "MANUAL";
  manualSpeedInput.disabled = isAutomatic || isLeverSubmerged;
  updateOperatorConsoleSummary();
}

function updateFlywheelMonitor(isMoving) {
  const driveRpm = Math.round(isMoving ? getGovernedFlywheelRpm() : 0);
  const returnRpm = Math.round(isMoving ? getGovernedReturnRpm() : 0);
  const relayRpm = Math.round(isMoving ? getGovernedRelayRpm() : 0);
  const highestRpm = Math.max(driveRpm, returnRpm, relayRpm);
  const redlineRatio = highestRpm / flywheelRedlineRpm;
  const isNearRedline = redlineRatio >= 0.9;
  const isAtRedline = highestRpm >= flywheelRedlineRpm;
  const isOverRedline = highestRpm > flywheelRedlineRpm;

  flywheelSpeedReadouts[0].textContent = String(driveRpm);
  flywheelSpeedReadouts[1].textContent = String(returnRpm);
  flywheelSpeedReadouts[2].textContent = String(relayRpm);
  updateAssemblySheaveSpeed(assemblyWheels[0], driveRpm);
  updateAssemblySheaveSpeed(assemblyWheels[1], returnRpm);
  updateAssemblySheaveSpeed(assemblyWheels[2], relayRpm);
  redlineMeter.setAttribute("aria-valuenow", String(Math.min(highestRpm, flywheelRedlineRpm)));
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
  updateRedlineWarning(highestRpm);
  updateAudioMix();
  updateOperatorConsoleSummary();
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
    completeLevelOne();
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

function updateLevelTwoObjective(elapsed = 0) {
  if (!objectiveComplete) {
    levelTwoProgressMs = 0;
    levelTwoProgress.setAttribute("aria-valuenow", "0");
    levelTwoProgressFill.style.width = "0%";
    levelTwoStatus.textContent = "LOCKED · COMPLETE LEVEL 1";
    levelTwoObjective.classList.add("is-locked");
    levelTwoObjective.setAttribute("aria-disabled", "true");
    return;
  }

  levelTwoObjective.classList.remove("is-locked");
  levelTwoObjective.setAttribute("aria-disabled", "false");

  if (levelTwoComplete) {
    return;
  }

  const nodeRpms = [
    Math.round(getGovernedFlywheelRpm()),
    Math.round(getGovernedReturnRpm()),
    Math.round(getGovernedRelayRpm())
  ];
  const isSynchronized =
    Math.max(...nodeRpms) - Math.min(...nodeRpms) <= nodeSyncToleranceRpm;
  const isHoldingSynchronization =
    direction !== 0 && !isPaused && nodeRpms.every((rpm) => rpm > 0) && isSynchronized;

  levelTwoProgressMs = isHoldingSynchronization
    ? Math.min(nodeSyncDurationMs, levelTwoProgressMs + elapsed)
    : 0;

  const progress = Math.round((levelTwoProgressMs / nodeSyncDurationMs) * 100);
  levelTwoProgress.setAttribute("aria-valuenow", String(progress));
  levelTwoProgressFill.style.width = `${progress}%`;

  if (progress >= 100) {
    levelTwoComplete = true;
    levelTwoProgressFill.classList.add("is-complete");
    levelTwoStatus.textContent = "NODES SYNCHRONIZED";
    levelTwoStatus.classList.add("is-complete");
    completeLevelTwo();
  } else if (isHoldingSynchronization) {
    levelTwoStatus.textContent = "HOLDING SYNCHRONIZATION";
  } else if (!isSynchronized) {
    levelTwoStatus.textContent = "ADJUST NODE SETPOINTS";
  } else if (isPaused) {
    levelTwoStatus.textContent = "RIDE PAUSED";
  } else {
    levelTwoStatus.textContent = "HOLD ARROWS / A–D";
  }
}

function updateObjectives(elapsed = 0) {
  updateLevelObjective(elapsed);
  updateLevelTwoObjective(elapsed);
}

function updatePauseControl() {
  scene.classList.toggle("is-paused", isPaused);
  pauseButton.setAttribute("aria-pressed", String(isPaused));
  pauseButton.setAttribute("aria-label", isPaused ? "Resume ride" : "Pause ride");
  pauseButton.querySelector(".control-symbol").textContent = isPaused ? "▶" : "Ⅱ";
}

function showGameOverlay(kicker, title, copy, actionLabel) {
  gameOverlayKicker.textContent = kicker;
  gameOverlayTitle.textContent = title;
  gameOverlayCopy.textContent = copy;
  gameOverlayAction.textContent = actionLabel;
  if (!gameOverlay.open) {
    gameOverlay.showModal();
  }
  gameOverlayAction.focus();
}

function completeLevelOne() {
  if (gameStage !== "level1") {
    return;
  }

  gameStage = "level1complete";
  togglePause();
  status.textContent = "LEVEL 1 COMPLETE";
  showGameOverlay(
    "STAGE 1 COMPLETE",
    "A steady hand.",
    "Manual speed control mastered. The three-node synchronization stage is ready.",
    "START LEVEL 2"
  );
}

function completeLevelTwo() {
  if (gameStage !== "level2") {
    return;
  }

  gameStage = "won";
  togglePause();
  status.textContent = "SUMMIT REACHED";
  showGameOverlay(
    "ALL STAGES COMPLETE",
    "Summit reached.",
    "All three assemblies held synchronization. You completed the mountain route.",
    "PLAY AGAIN"
  );
}

function endGame() {
  if (gameStage !== "level1" && gameStage !== "level2") {
    return;
  }

  gameStage = "lost";
  togglePause();
  status.textContent = "GAME OVER";
  showSystemNotification("GAME OVER — critical water level reached.", "danger");
  showGameOverlay(
    "RUN ENDED",
    "The water rose too high.",
    "The flood reached the 45% limit. Restart the route and use the drain pump earlier.",
    "RESTART GAME"
  );
}

function restoreStartingPositions() {
  position = initialPosition;
  returnPosition = initialReturnPosition;
  updateCabinPosition(cabin, position);
  updateCabinPosition(returnCabin, returnPosition);
  updateRelayAssemblyPosition();
  cabin.setAttribute("aria-valuenow", String(Math.round(position)));
  cabin.setAttribute("aria-valuetext", `${Math.round(position)} percent along the cable`);
  updateCollisionState(null);
}

function startLevelTwo() {
  gameOverlay.close();
  gameStage = "level2";
  stageNumberReadout.textContent = "02";
  isPaused = false;
  updatePauseControl();
  status.textContent = "LEVEL 2 READY";

  waterLevel = initialWaterLevel;
  waterCycleElapsedMs = 0;
  windCycleElapsedMs = 0;
  windForce = 0;
  previousWaterFrameTime = 0;
  lastEnvironmentRenderTime = 0;
  lastWaterDisplayTime = 0;
  isLeverSubmerged = false;
  driveLeverControl.classList.remove("is-submerged");
  isWaterPumpOn = false;
  waterPumpSwitch.setAttribute("aria-checked", "false");
  waterPumpLabel.textContent = "PUMP OFF";
  governingMode = "automatic";
  governorModeSwitch.setAttribute("aria-checked", "true");
  flywheelRedlineRpm = 600;
  redlineInput.value = "600";
  redlineLimitReadout.textContent = "600";
  redlineMeter.setAttribute("aria-valuemax", "600");
  manualSpeedRpm = Number(manualSpeedInput.value);
  returnSpeedRpm = 900;
  relaySpeedRpm = 900;
  returnSpeedInput.value = String(returnSpeedRpm);
  relaySpeedInput.value = String(relaySpeedRpm);
  returnSpeedReadout.textContent = String(returnSpeedRpm);
  relaySpeedReadout.textContent = String(relaySpeedRpm);
  levelTwoProgressMs = 0;
  redlineWarningState = "normal";
  waterWarningState = "normal";
  window.clearTimeout(notificationTimeout);
  systemNotification.hidden = true;
  systemNotification.textContent = "";
  levelTwoProgress.setAttribute("aria-valuenow", "0");
  levelTwoProgressFill.style.width = "0%";
  levelTwoProgressFill.classList.remove("is-complete");
  levelTwoStatus.classList.remove("is-complete");
  restoreStartingPositions();
  updateGovernorReadout();
  updateFlywheelMonitor(false);
  updateWaterLevelDisplay();
  updateWindEffects();
  updateObjectives();
}

function resetGame() {
  if (gameOverlay.open) {
    gameOverlay.close();
  }
  window.clearTimeout(notificationTimeout);
  systemNotification.hidden = true;
  systemNotification.textContent = "";
  gameStage = "level1";
  stageNumberReadout.textContent = "01";
  isPaused = false;
  direction = 0;
  activePointerId = null;
  objectiveProgressMs = 0;
  objectiveComplete = false;
  levelTwoProgressMs = 0;
  levelTwoComplete = false;
  waterLevel = initialWaterLevel;
  previousWaterFrameTime = 0;
  lastEnvironmentRenderTime = 0;
  lastWaterDisplayTime = 0;
  waterCycleElapsedMs = 0;
  windCycleElapsedMs = 0;
  isLeverSubmerged = false;
  driveLeverControl.classList.remove("is-submerged");
  isWaterPumpOn = false;
  waterPumpSwitch.setAttribute("aria-checked", "false");
  waterPumpLabel.textContent = "PUMP OFF";
  windForce = 0;
  redlineWarningState = "normal";
  waterWarningState = "normal";
  flywheelRedlineRpm = 1200;
  redlineInput.value = "1200";
  redlineLimitReadout.textContent = "1,200";
  redlineMeter.setAttribute("aria-valuemax", "1200");
  manualSpeedRpm = 800;
  manualSpeedInput.value = "800";
  governingMode = "automatic";
  governorModeSwitch.setAttribute("aria-checked", "true");
  returnSpeedRpm = 200;
  returnSpeedInput.value = "200";
  relaySpeedRpm = 900;
  relaySpeedInput.value = "900";
  manualSpeedReadout.textContent = "800";
  returnSpeedReadout.textContent = "900";
  relaySpeedReadout.textContent = "900";
  objectiveProgress.setAttribute("aria-valuenow", "0");
  objectiveProgressFill.style.width = "0%";
  objectiveProgressFill.classList.remove("is-complete");
  objectiveStatus.textContent = "SELECT MANUAL";
  objectiveStatus.classList.remove("is-complete");
  levelTwoProgress.setAttribute("aria-valuenow", "0");
  levelTwoProgressFill.style.width = "0%";
  levelTwoProgressFill.classList.remove("is-complete");
  levelTwoStatus.textContent = "LOCKED · COMPLETE LEVEL 1";
  levelTwoStatus.classList.remove("is-complete");
  levelTwoObjective.classList.add("is-locked");
  levelTwoObjective.setAttribute("aria-disabled", "true");
  updatePauseControl();
  stopMovement();
  restoreStartingPositions();
  updateGovernorReadout();
  updateFlywheelMonitor(false);
  updateObjectives();
  updateWaterLevelDisplay();
  updateWindEffects();
  status.textContent = "READY";
  updateAudioMix();
}

function updateWaterLevelDisplay() {
  const waterPercent = waterLevel.toFixed(1);
  const waterStatus = isPaused
    ? "PAUSED"
    : isLeverSubmerged
      ? "LEVER SUBMERGED"
    : isWaterPumpOn && waterLevel === 0
      ? "DRAINED"
      : isWaterPumpOn
        ? "PUMPING"
    : waterLevel >= 40
      ? "CRITICAL"
      : waterLevel >= 30
        ? "HIGH"
        : waterLevel >= 15
          ? "CAUTION"
          : "RISING";

  waterLayer.style.height = `${waterLevel}%`;
  waterMeter.setAttribute("aria-valuenow", waterPercent);
  waterMeterFill.style.width = `${(waterLevel / maximumWaterLevel) * 100}%`;
  waterLevelReadout.textContent = `${waterPercent}%`;
  waterLevelStatus.textContent = waterStatus;
  waterLevelStatus.classList.toggle(
    "is-water-warning",
    isLeverSubmerged || waterLevel >= 30
  );
  updateWaterWarning();
  updateAudioMix();
  updateOperatorConsoleSummary();
}

function updateWindEffects() {
  const cyclePosition = windCycleElapsedMs / windCycleDurationMs;
  windForce = Math.sin(cyclePosition * Math.PI * 2);
  windSpeedKph = Math.round(
    minimumWindSpeedKph +
    (maximumWindSpeedKph - minimumWindSpeedKph) * Math.abs(windForce)
  );
  windDirection = windForce < 0 ? "WESTERLY" : "EASTERLY";

  const visualWindForce = prefersReducedMotion ? 0 : windForce;
  const sway = visualWindForce * maximumWindSwayPixels;
  const tilt = visualWindForce * 2;
  const cableControlY =
    25 + (cableRestSagPixels + visualWindForce * maximumCableSwayPixels) / 0.75;

  cableStrand.setAttribute(
    "d",
    `M 0 25 C 333 ${cableControlY.toFixed(2)} 667 ${cableControlY.toFixed(2)} 1000 25`
  );
  [cabin, returnCabin].forEach((gondola) => {
    gondola.style.translate = `${sway.toFixed(2)}px 0`;
    gondola.style.rotate = `${tilt.toFixed(2)}deg`;
  });
  updateCabinPosition(cabin, position);
  updateCabinPosition(returnCabin, returnPosition);
  updateRelayAssemblyPosition();

  windSpeedReadout.textContent = String(windSpeedKph);
  windDirectionReadout.textContent = windDirection;
  windGustStatus.textContent = windSpeedKph >= 24 ? "GUSTING" : "CROSSWIND";
  windMeter.setAttribute("aria-valuenow", String(windSpeedKph));
  windMeterFill.style.width = `${(windSpeedKph / maximumWindSpeedKph) * 100}%`;
  windMeterFill.classList.toggle("is-gusting", windSpeedKph >= 24);
  updateAudioMix();
  updateOperatorConsoleSummary();
}

function updateLeverSubmersion() {
  const isWithinSubmersionWindow =
    waterCycleElapsedMs % leverSubmersionCycleMs < leverSubmersionDurationMs;
  const shouldSubmerge = waterLevel >= leverSubmersionThreshold && isWithinSubmersionWindow;

  if (shouldSubmerge === isLeverSubmerged) {
    return false;
  }

  isLeverSubmerged = shouldSubmerge;
  driveLeverControl.classList.toggle("is-submerged", isLeverSubmerged);
  updateGovernorReadout();
  return true;
}

function animateWaterLevel(timestamp) {
  const canRise = !isWaterPumpOn && waterLevel < maximumWaterLevel;
  const canDrain = isWaterPumpOn && waterLevel > 0;
  let submersionChanged = false;

  if (previousWaterFrameTime !== 0 && !isPaused) {
    const elapsed = Math.min(timestamp - previousWaterFrameTime, 100);
    waterCycleElapsedMs = (waterCycleElapsedMs + elapsed) % leverSubmersionCycleMs;
    windCycleElapsedMs = (windCycleElapsedMs + elapsed) % windCycleDurationMs;

    if (
      lastEnvironmentRenderTime === 0 ||
      timestamp - lastEnvironmentRenderTime >= environmentRenderIntervalMs
    ) {
      updateWindEffects();
      lastEnvironmentRenderTime = timestamp;
    }

    if (canRise || canDrain) {
      const netWaterRate = isWaterPumpOn
        ? waterRiseRatePerSecond - waterPumpRatePerSecond
        : waterRiseRatePerSecond;
      waterLevel = Math.max(
        0,
        Math.min(maximumWaterLevel, waterLevel + netWaterRate * (elapsed / 1000))
      );
    }

    submersionChanged = updateLeverSubmersion();

    if (
      submersionChanged ||
      waterLevel >= maximumWaterLevel ||
      ((canRise || canDrain) && timestamp - lastWaterDisplayTime >= waterDisplayIntervalMs)
    ) {
      updateWaterLevelDisplay();
      lastWaterDisplayTime = timestamp;
    }

    if (waterLevel >= maximumWaterLevel) {
      endGame();
    }
  }

  previousWaterFrameTime = timestamp;
  requestAnimationFrame(animateWaterLevel);
}

function getCableYAtPosition(cableAnchorX) {
  const cableCenterX = cable.offsetLeft + cable.offsetWidth / 2;
  const cableCenterY = cable.offsetTop + cable.offsetHeight / 2;
  const cablePosition = Math.min(
    1,
    Math.max(0, (cableAnchorX - cable.offsetLeft) / cable.offsetWidth)
  );
  const inversePosition = 1 - cablePosition;
  const visualWindForce = prefersReducedMotion ? 0 : windForce;
  const controlOffset =
    (cableRestSagPixels + visualWindForce * maximumCableSwayPixels) / 0.75;
  const cableDeflection =
    3 * inversePosition * inversePosition * cablePosition * controlOffset +
    3 * inversePosition * cablePosition * cablePosition * controlOffset;
  return cableCenterY + cableSlope * (cableAnchorX - cableCenterX) + cableDeflection;
}

function updateCabinPosition(targetCabin, cabinPosition) {
  const cabinScale = targetCabin.getBoundingClientRect().width / targetCabin.offsetWidth;
  const cabinAnchorX = (cabinPosition / 100) * scene.clientWidth + cabinAnchorOffset * cabinScale;

  targetCabin.style.left = `${cabinPosition}%`;
  targetCabin.style.top = `${(getCableYAtPosition(cabinAnchorX) / scene.clientHeight) * 100}%`;
}

function updateRelayAssemblyPosition() {
  const assemblyCenterX = relayAssembly.offsetLeft + relayAssembly.offsetWidth / 2;
  const wheelRadius = relayAssembly.querySelector(".sheave-wheel").offsetHeight / 2;
  const assemblyTop = getCableYAtPosition(assemblyCenterX) - wheelRadius;

  relayAssembly.style.top = `${(assemblyTop / scene.clientHeight) * 100}%`;
}

function getElementBounds(element) {
  const bounds = element.getBoundingClientRect();
  return {
    left: bounds.left,
    right: bounds.right,
    top: bounds.top,
    bottom: bounds.bottom
  };
}

function getSweptBounds(start, end) {
  return {
    left: Math.min(start.left, end.left),
    right: Math.max(start.right, end.right),
    top: Math.min(start.top, end.top),
    bottom: Math.max(start.bottom, end.bottom)
  };
}

function rectanglesOverlap(first, second) {
  return (
    first.left < second.right &&
    first.right > second.left &&
    first.top < second.bottom &&
    first.bottom > second.top
  );
}

function findCollision(previousBounds) {
  const driveBounds = getSweptBounds(
    previousBounds.cabin,
    getElementBounds(cabin)
  );
  const returnBounds = getSweptBounds(
    previousBounds.returnCabin,
    getElementBounds(returnCabin)
  );

  if (rectanglesOverlap(driveBounds, returnBounds)) {
    return {
      message: "DRIVE AND RETURN GONDOLAS",
      elements: [cabin, returnCabin]
    };
  }

  const gondolas = [
    { element: cabin, name: "DRIVE GONDOLA" },
    { element: returnCabin, name: "RETURN GONDOLA" }
  ];
  const obstacles = [
    { element: relayAssembly, name: "RELAY SHEAVE ASSEMBLY" },
    { element: stationPole, name: "STATION TOWER" },
    { element: stationHouse, name: "STATION HOUSE" }
  ];

  for (const gondola of gondolas) {
    const gondolaBounds = gondola.element === cabin ? driveBounds : returnBounds;

    for (const obstacle of obstacles) {
      if (rectanglesOverlap(gondolaBounds, getElementBounds(obstacle.element))) {
        return {
          message: `${gondola.name} AND ${obstacle.name}`,
          elements: [gondola.element, obstacle.element]
        };
      }
    }
  }

  return null;
}

function updateCollisionState(collision) {
  const previousCollision = activeCollision;

  if (previousCollision) {
    previousCollision.elements.forEach((element) => {
      element.classList.remove("is-collision-warning");
    });
  }

  activeCollision = collision;
  collisionAlert.hidden = !collision;

  if (collision) {
    collision.elements.forEach((element) => {
      element.classList.add("is-collision-warning");
    });
    collisionAlert.textContent =
      `COLLISION DETECTED: ${collision.message}. Reposition to clear.`;
    status.textContent = "COLLISION DETECTED";
    updateOperatorConsoleSummary();
  } else if (previousCollision) {
    collisionAlert.textContent = "";
    status.textContent = isPaused
      ? "PAUSED"
      : direction !== 0
        ? direction < 0 ? "MOVING LEFT" : "MOVING RIGHT"
        : activePointerId !== null
          ? "POSITIONING"
          : "COLLISION CLEARED";
    updateOperatorConsoleSummary();
  }
}

function updatePosition(nextPosition, nextReturnPosition = pairedPositionTotal - nextPosition) {
  const previousPosition = position;
  const previousReturnPosition = returnPosition;
  scene.classList.add("is-collision-checking");
  const previousBounds = {
    cabin: getElementBounds(cabin),
    returnCabin: getElementBounds(returnCabin)
  };
  position = Math.min(maximumPosition, Math.max(minimumPosition, nextPosition));
  returnPosition = Math.min(
    returnMaximumPosition,
    Math.max(returnMinimumPosition, nextReturnPosition)
  );

  updateCabinPosition(cabin, position);
  updateCabinPosition(returnCabin, returnPosition);
  updateRelayAssemblyPosition();
  const collision = findCollision(previousBounds);
  scene.classList.remove("is-collision-checking");

  if (collision) {
    position = previousPosition;
    returnPosition = previousReturnPosition;
    updateCabinPosition(cabin, position);
    updateCabinPosition(returnCabin, returnPosition);
    updateRelayAssemblyPosition();
    updateCollisionState(collision);
    return false;
  }

  updateCollisionState(null);
  cabin.setAttribute("aria-valuenow", String(Math.round(position)));
  cabin.setAttribute("aria-valuetext", `${Math.round(position)} percent along the cable`);
  return true;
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
  updateObjectives();

  if (!isPaused && activePointerId === null) {
    status.textContent = activeCollision ? "COLLISION DETECTED" : "READY";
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
    const windMovementFactor = 1 - Math.abs(windForce) * maximumWindSpeedReduction;
    const driveMovementSpeed =
      (Math.min(getGovernedFlywheelRpm(), getGovernedRelayRpm()) /
        flywheelRpmPerPositionPercentPerSecond) * windMovementFactor;
    const returnMovementSpeed =
      (Math.min(getGovernedReturnRpm(), getGovernedRelayRpm()) /
        flywheelRpmPerPositionPercentPerSecond) * windMovementFactor;
    const elapsedSeconds = elapsed / 1000;
    const positionIsSafe = updatePosition(
      position + direction * driveMovementSpeed * elapsedSeconds,
      returnPosition - direction * returnMovementSpeed * elapsedSeconds
    );

    if (!positionIsSafe) {
      stopMovement();
      return;
    }

    updateObjectives(elapsed);

    if (
      (position === minimumPosition && direction < 0) ||
      (position === maximumPosition && direction > 0) ||
      (returnPosition === returnMinimumPosition && direction > 0) ||
      (returnPosition === returnMaximumPosition && direction < 0)
    ) {
      stopMovement();
      return;
    }
  }

  previousFrameTime = timestamp;
  animationFrame = requestAnimationFrame(animateMovement);
}

function startMovement(nextDirection) {
  if (isPaused || (gameStage !== "level1" && gameStage !== "level2")) {
    return;
  }

  direction = nextDirection;
  scene.classList.add("is-controlling");
  status.textContent = nextDirection < 0 ? "MOVING LEFT" : "MOVING RIGHT";
  updateFlywheelMonitor(true);
  updateObjectives();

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

  updatePauseControl();
  status.textContent = isPaused
    ? "PAUSED"
    : activeCollision
      ? "COLLISION DETECTED"
      : "READY";
  updateWaterLevelDisplay();
  updateAudioMix();
}

function stopDragging() {
  if (activePointerId === null) {
    return;
  }

  activePointerId = null;
  scene.classList.remove("is-controlling");
  updateFlywheelMonitor(false);

  if (!isPaused) {
    status.textContent = activeCollision ? "COLLISION DETECTED" : "READY";
  }
}

updatePosition(position);
operatorConsole.open = !isCompactConsole;
redlineLimitReadout.textContent = flywheelRedlineRpm.toLocaleString();
redlineMeter.setAttribute("aria-valuemax", String(flywheelRedlineRpm));
manualSpeedReadout.textContent = manualSpeedRpm.toLocaleString();
returnSpeedReadout.textContent = returnSpeedRpm.toLocaleString();
relaySpeedReadout.textContent = relaySpeedRpm.toLocaleString();
updateGovernorReadout();
updateFlywheelMonitor(false);
updateObjectives();
updateWaterLevelDisplay();
updateWindEffects();
requestAnimationFrame(animateWaterLevel);

soundToggle.addEventListener("click", () => {
  setAudioEnabled(!isAudioEnabled).catch((error) => {
    isAudioEnabled = false;
    soundToggle.setAttribute("aria-pressed", "false");
    soundToggle.setAttribute("aria-label", "Enable sounds");
    soundToggle.textContent = "SOUND OFF";
    showSystemNotification(`SOUND UNAVAILABLE — ${error.message}`, "caution");
  });
});

gameOverlayAction.addEventListener("click", () => {
  if (gameStage === "level1complete") {
    startLevelTwo();
  } else {
    resetGame();
  }
});

gameOverlay.addEventListener("cancel", (event) => {
  event.preventDefault();
});

redlineInput.addEventListener("input", () => {
  flywheelRedlineRpm = Number(redlineInput.value);
  redlineLimitReadout.textContent = flywheelRedlineRpm.toLocaleString();
  redlineMeter.setAttribute("aria-valuemax", String(flywheelRedlineRpm));
  updateGovernorReadout();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateObjectives();
});

governorModeSwitch.addEventListener("click", () => {
  governingMode = governingMode === "automatic" ? "manual" : "automatic";
  updateGovernorReadout();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateObjectives();
});

manualSpeedInput.addEventListener("input", () => {
  manualSpeedRpm = Number(manualSpeedInput.value);
  manualSpeedReadout.textContent = manualSpeedRpm.toLocaleString();
  updateGovernorReadout();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateObjectives();
});

returnSpeedInput.addEventListener("input", () => {
  returnSpeedRpm = Number(returnSpeedInput.value);
  returnSpeedReadout.textContent = returnSpeedRpm.toLocaleString();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateObjectives();
});

relaySpeedInput.addEventListener("input", () => {
  relaySpeedRpm = Number(relaySpeedInput.value);
  relaySpeedReadout.textContent = relaySpeedRpm.toLocaleString();
  updateFlywheelMonitor(scene.classList.contains("is-controlling"));
  updateObjectives();
});

waterPumpSwitch.addEventListener("click", () => {
  isWaterPumpOn = !isWaterPumpOn;
  waterPumpSwitch.setAttribute("aria-checked", String(isWaterPumpOn));
  waterPumpLabel.textContent = isWaterPumpOn ? "PUMP ON" : "PUMP OFF";
  updateWaterLevelDisplay();
});

moveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!isPaused && (gameStage === "level1" || gameStage === "level2")) {
      const hadCollision = Boolean(activeCollision);
      const positionIsSafe = updatePosition(
        position + Number(button.dataset.move) * movementStep
      );

      if (!positionIsSafe) {
        stopMovement();
      } else if (!hadCollision && !activeCollision) {
        status.textContent = "READY";
      }
    }
  });
});

pauseButton.addEventListener("click", togglePause);

cabin.addEventListener("pointerdown", (event) => {
  if (
    isPaused ||
    (gameStage !== "level1" && gameStage !== "level2") ||
    (event.pointerType === "mouse" && event.button !== 0)
  ) {
    return;
  }

  event.preventDefault();
  stopMovement();
  activePointerId = event.pointerId;
  cabin.setPointerCapture(event.pointerId);
  cabin.focus({ preventScroll: true });
  scene.classList.add("is-controlling");
  status.textContent = activeCollision ? "COLLISION DETECTED" : "POSITIONING";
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

    if (!isPaused && (gameStage === "level1" || gameStage === "level2")) {
      stopMovement();
      const hadCollision = Boolean(activeCollision);
      const positionIsSafe = updatePosition(key === "home" ? minimumPosition : maximumPosition);

      if (positionIsSafe && !hadCollision && !activeCollision) {
        status.textContent = "READY";
      }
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

window.addEventListener("resize", () => {
  if (!updatePosition(position, returnPosition)) {
    stopMovement();
  }

  const isNowCompact = window.matchMedia("(max-width: 1100px)").matches;

  if (isNowCompact !== isCompactConsole) {
    operatorConsole.open = !isNowCompact;
    isCompactConsole = isNowCompact;
  }
});

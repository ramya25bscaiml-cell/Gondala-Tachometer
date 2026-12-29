# Gondala-Tachometer

An interactive mountain tramway simulator with keyboard, button, and drag controls.

The flywheel monitor displays simulated drive, return, and relay RPM while the gondola is moving. Adjust its shared redline limit (600–1,800 RPM) to see approaching-redline and limit-reached warnings. The governor caps speed at the configured redline; these readings are illustrative and are not connected to physical sensors or equipment.

The speed governor can run in AUTO mode, targeting 75% of the redline, or MANUAL mode, where the operator chooses a 200–1,800 RPM setpoint. The configured redline caps either mode.

Level 1 teaches manual speed control: set MANUAL to 400–600 RPM and Node 2 to 200 RPM, then move right for one second to complete the objective. The starting node speed and direction keep the introductory challenge clear of the relay assembly.

Completing Level 1 unlocks a three-node stage. The redline is lowered for this challenge; set Nodes 2 and 3 to 500 RPM so all three governed speeds are within 100 RPM, then move right for one second. The relay node limits cable travel speed when it runs slower than either cabin assembly.

The scene starts with a 5% water level that rises by 0.6 percentage points per second while the simulation is unpaused, reaching a 45% cap. Water warnings escalate as the level rises; all readings are simulated.

The operator console includes a manual drive lever, AUTO/MANUAL governor switch, and drain-pump switch. The pump drains water while enabled and pauses with the simulation.

When water reaches 15%, the drive lever periodically submerges for three seconds in each twelve-second cycle. It cannot be adjusted while underwater; lowering the water with the drain pump clears the hazard.

Crosswinds cycle between easterly and westerly gusts, sway both gondolas, and reduce travel speed by up to 25%. Wind values are simulated.

The cable flexes with the gust cycle and keeps both gondolas positioned along its changing curve.

The flywheel monitor tracks drive, return, and relay assemblies against one redline. Each assembly has independently simulated RPM and sheave rotation; these values are illustrative and are not connected to physical equipment.

Collision checks cover gondola-to-gondola, gondola-to-relay, and gondola-to-station overlaps. Unsafe position changes are rejected, the involved objects and alert are highlighted, and operators can reposition with the controls to clear the warning.

The HUB status panel summarizes average simulated node RPM, water level, and stability. Its stability state reflects node-speed spread, crosswind, water warnings, lever submersion, and collisions; it is an illustrative dashboard, not a physical safety instrument.

## Stages and alerts

Complete the Level 1 manual-speed objective to unlock Level 2. Synchronizing all three nodes in Level 2 completes the route; reaching 45% water ends the run. Use the drain pump before the critical water warning. Redline and water thresholds display live notifications, while collisions remain recoverable.

## Sound and motion

Sound is off until enabled with the SOUND button. Mechanical drive, crosswind, and rising-water sounds are synthesized locally with the Web Audio API; no audio files or external services are required. The scene uses responsive HTML/CSS and an SVG cable, and honors reduced-motion preferences.

## Run and publish

Open `html/index.html` locally, or serve the repository root to use the redirecting `index.html`. The GitHub Actions workflow assembles and deploys the static site to GitHub Pages on pushes to `main` and on manual runs. In the repository settings, choose **Pages → Build and deployment → GitHub Actions** to enable deployment.
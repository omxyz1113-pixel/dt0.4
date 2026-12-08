# Dragonfall Temple
Browser 3D boss-fight game (Three.js r128 bundled; bow: hold right-click or F, no build step, no external assets).
## Run locally
`npx serve .`  (or `python3 -m http.server`) then open the shown address. Opening index.html directly also works in most browsers.
## Deploy on Vercel
1. Unzip this folder.  2. Go to vercel.com/new and drag the folder in (or run `npx vercel` inside it).
Framework preset: Other. Build command: none. Output directory: .
## Files
js/config.js quality · js/audio.js sound · js/world.js gorge, temple, sky, post-processing · js/dragon.js boss body and AI · js/effects.js fire, sparks, ambience · js/player.js hero, input, combat · js/ui.js HUD · js/main.js game loop

## Tested
Loaded in headless Chromium (software WebGL): no console errors; 3 minutes of simulated combat ran with no NaN or crashes (boss states, fire, shockwave, arrows, death). Real frame rate depends on your GPU.
## Controls
PC: WASD move · drag mouse to look · click (repeat for 3-hit combo, last hit is a heavy lunge) · F or right-click hold = bow · Space dodge · Shift block (tap just before a hit = PARRY: no damage, full stamina, charges the wave) · Q sword wave when the gold bar is full.
Phone: left thumb moves, right side looks, SLASH / DODGE / BLOCK / BOW / WAVE buttons.

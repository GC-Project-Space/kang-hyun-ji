# Deep Sea Diary · App UI Kit

The mobile app — the only product surface in this system. Pixel-perfect React (JSX) recreations of the core screens described in the requirements brief.

## Screens

1. **Ocean view** (`OceanView`) — main view; submarine HUD, depth slider, drifting eggs and fish.
2. **Composer** (`Composer.jsx`) — diary input on translucent sub interior.
3. **Collection** (`Collection.jsx`) — "심해 도감", grouped by depth zone; silhouette state for undiscovered.
4. **Random Recall** (in `Modals.jsx`) — treasure chest rises, reveals a past entry.
5. **Diary detail** (in `Modals.jsx`) — opens when a fish is tapped.
6. **NPC encounter** (in `Modals.jsx`) — appears at milestones.

## Files

- `index.html` — interactive click-thru of all screens
- `app.css` — kit-local styles built on `colors_and_type.css`
- `zones.js` — depth → zone interpolation helpers
- `components-world.jsx` — Particles, SunShafts, Egg, Fish, DepthHUD, DepthSlider, ActionBar
- `Composer.jsx`, `Collection.jsx`, `Modals.jsx` — the modal screens
- `ios-frame.jsx` — device shell

## Notes

- Drag the depth slider on the right edge of the device to descend; background and accent color rebind continuously.
- All world objects bob; eggs and fish glow.
- This is a recreation, not production code — interactions are cosmetic stubs (no real persistence).

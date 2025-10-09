# Human Testing Script - Feature-1

**Application:** 3D Solar System Explorer  
**Feature:** Feature-1 - Basic Solar System Visualization  
**Version:** 1.0  
**Test Date:** _____________  
**Tester Name:** _____________  

---

## Prerequisites

- [ ] Application is running at http://localhost:5173/
- [ ] Browser: Modern browser (Chrome, Firefox, Edge, Safari)
- [ ] Mouse with scroll wheel available
- [ ] Screen resolution: At least 1024x768

---

## Test Suite 1: Initial Load & Rendering

### Test Case 1.1: Application Loads Successfully
**Objective:** Verify the application loads without errors

**Steps:**
1. Open browser
2. Navigate to http://localhost:5173/
3. Wait for application to load

**Expected Results:**
- [ ] Page loads within 3 seconds
- [ ] No console errors visible (press F12 to check)
- [ ] 3D canvas fills the entire viewport
- [ ] Black space background is visible

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 1.2: Sun Visibility
**Objective:** Verify the Sun renders correctly

**Steps:**
1. Look at the center of the screen
2. Observe the Sun

**Expected Results:**
- [ ] Large golden/yellow sphere visible at center
- [ ] Sun has a glowing appearance
- [ ] Sun appears luminous (not flat)
- [ ] Sun is significantly larger than planets

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 1.3: Planet Visibility
**Objective:** Verify all four inner planets are visible

**Steps:**
1. Look around the Sun
2. Count visible spherical objects (excluding Sun)
3. Note their colors

**Expected Results:**
- [ ] Exactly 4 planets visible
- [ ] Mercury: Small, gray/brown planet closest to Sun
- [ ] Venus: Medium, pale yellow planet
- [ ] Earth: Medium, blue planet
- [ ] Mars: Medium-small, red planet farthest from Sun
- [ ] Planets are at different distances from Sun

**Actual Results:**  
Pass ☐ / Fail ☐  
**Planets Seen:** ___ / 4  
**Notes:** _______________________________________________

---

### Test Case 1.4: Orbit Paths Visibility
**Objective:** Verify elliptical orbit paths are visible

**Steps:**
1. Look for semi-transparent colored lines around the Sun
2. Count the number of orbit paths

**Expected Results:**
- [ ] 4 elliptical orbit paths visible
- [ ] Each path is a different color matching its planet
- [ ] Paths are semi-transparent
- [ ] Paths form closed ellipses

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

## Test Suite 2: Camera Controls (Free-Flying)

### Test Case 2.1: Pointer Lock & Mouse Look
**Objective:** Verify first-person camera rotation works

**Steps:**
1. Click anywhere on the 3D canvas
2. Notice the mouse cursor disappears (pointer lock engaged)
3. Move mouse left and right
4. Move mouse up and down
5. Press ESC to release pointer lock

**Expected Results:**
- [ ] Clicking canvas activates pointer lock (cursor disappears)
- [ ] Moving mouse left/right rotates camera horizontally
- [ ] Moving mouse up/down rotates camera vertically
- [ ] Can look in full 360 degrees in all directions
- [ ] Camera rotation is smooth with no lag
- [ ] Pressing ESC releases pointer lock and returns cursor

**Actual Results:**  
Pass ☐ / Fail ☐  
**Smoothness Rating (1-5):** ___  
**Notes:** _______________________________________________

---

### Test Case 2.2: WASD Movement
**Objective:** Verify keyboard-based camera movement

**Steps:**
1. Click canvas to activate pointer lock
2. Press W key (move forward)
3. Press S key (move backward)
4. Press A key (strafe left)
5. Press D key (strafe right)
6. Try combining keys (W+A, W+D, S+A, S+D)

**Expected Results:**
- [ ] W key moves camera forward in the direction you're looking
- [ ] S key moves camera backward
- [ ] A key moves camera left (strafe, not turn)
- [ ] D key moves camera right (strafe, not turn)
- [ ] Movement is smooth and continuous while key is held
- [ ] Diagonal movement works with key combinations
- [ ] Movement speed feels natural

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 2.3: Vertical Movement
**Objective:** Verify camera can move up and down

**Steps:**
1. Click canvas to activate pointer lock
2. Press and hold Space bar
3. Press and hold Shift key
4. Try combining with WASD keys

**Expected Results:**
- [ ] Space bar moves camera upward
- [ ] Shift key moves camera downward
- [ ] Vertical movement is smooth
- [ ] Can combine vertical movement with WASD (e.g., W+Space to fly forward and up)
- [ ] Movement continues while key is held

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 2.4: Camera Boundaries
**Objective:** Verify camera stays within reasonable bounds

**Steps:**
1. Fly very close to the Sun
2. Try to fly through the Sun
3. Fly as far away as possible from the solar system
4. Check if there's a distance limit

**Expected Results:**
- [ ] Camera is bounded within a reasonable sphere (500 units radius)
- [ ] Cannot fly infinitely far from the solar system
- [ ] Boundary feels natural (no sudden stops or jarring effects)
- [ ] Can still see the solar system from the boundary

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 2.5: Controls Help Panel
**Objective:** Verify help panel is visible and accurate

**Steps:**
1. Look at the top-right corner of the screen
2. Read the controls help panel
3. Try each control listed
4. Verify instructions are accurate

**Expected Results:**
- [ ] Help panel is visible at top-right
- [ ] Instructions include: Click to lock pointer, WASD to move, Mouse to look, Space/Shift for up/down
- [ ] Panel has semi-transparent background
- [ ] Text is readable (white on dark background)
- [ ] All listed controls work as described

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

## Test Suite 3: Orbital Animation

### Test Case 3.1: Planet Motion (Default Speed)
**Objective:** Verify planets orbit the Sun

**Steps:**
1. Focus on one planet (e.g., Mercury)
2. Observe its motion for 10 seconds
3. Repeat for other planets

**Expected Results:**
- [ ] Planets are visibly moving along their orbits
- [ ] Motion is smooth (no jumping or teleporting)
- [ ] Mercury moves fastest (innermost planet)
- [ ] Mars moves slowest (outermost planet)
- [ ] Planets follow their elliptical orbit paths

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 3.2: Relative Orbital Speeds
**Objective:** Verify orbital periods are proportionally correct

**Steps:**
1. Watch Mercury and Earth simultaneously
2. Observe their relative speeds
3. Note that Mercury should appear to orbit faster

**Expected Results:**
- [ ] Mercury completes its orbit much faster than Earth
- [ ] Inner planets (Mercury, Venus) orbit faster than outer planets (Earth, Mars)
- [ ] Motion appears proportionally accurate

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

## Test Suite 4: UI Controls

### Test Case 4.1: Play/Pause Button
**Objective:** Verify simulation can be paused and resumed

**Steps:**
1. Locate control panel at bottom-left corner
2. Observe planets moving
3. Click the pause button (⏸ icon)
4. Wait 5 seconds
5. Click the play button (▶ icon)

**Expected Results:**
- [ ] Control panel is visible at bottom-left
- [ ] Clicking pause button stops all planet motion
- [ ] Pause button changes to play button (▶)
- [ ] Clicking play button resumes motion
- [ ] Planets resume from where they stopped (no jumping)

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 4.2: Speed Slider
**Objective:** Verify simulation speed can be adjusted

**Steps:**
1. Note current speed display (should show "365.0x")
2. Move speed slider to the left (slower)
3. Observe planet motion
4. Move speed slider to the right (faster)
5. Observe planet motion
6. Return slider to middle position

**Expected Results:**
- [ ] Speed display shows current multiplier
- [ ] Moving slider left slows down orbital motion
- [ ] Moving slider right speeds up orbital motion
- [ ] Speed change is smooth and responsive
- [ ] Speed display updates to reflect slider position
- [ ] Planets continue moving smoothly at new speed

**Actual Results:**  
Pass ☐ / Fail ☐  
**Tested Speeds:** ___ x (slow), ___ x (fast)  
**Notes:** _______________________________________________

---

### Test Case 4.3: Orbit Toggle Button
**Objective:** Verify orbit paths can be toggled on/off

**Steps:**
1. Verify orbit paths are currently visible
2. Note the "Orbits: ON" button
3. Click the orbits toggle button
4. Wait 1 second
5. Click the button again

**Expected Results:**
- [ ] Button initially shows "Orbits: ON"
- [ ] Clicking button hides all orbit paths
- [ ] Button text changes to "Orbits: OFF"
- [ ] Planets remain visible and continue moving
- [ ] Clicking button again shows orbit paths
- [ ] Button text changes back to "Orbits: ON"

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

## Test Suite 5: Planet Interactions

### Test Case 5.1: Planet Hover Effect
**Objective:** Verify planets respond to mouse hover

**Steps:**
1. Move mouse cursor over Mercury (without clicking)
2. Observe visual changes
3. Move cursor away
4. Repeat for Venus, Earth, and Mars

**Expected Results:**
- [ ] Planet emits a slight glow when hovered
- [ ] Planet name appears in tooltip above planet
- [ ] Glow disappears when cursor moves away
- [ ] Tooltip disappears when cursor moves away
- [ ] Effect works for all 4 planets

**Actual Results:**  
Pass ☐ / Fail ☐  
**Tested Planets:** Mercury ☐ Venus ☐ Earth ☐ Mars ☐  
**Notes:** _______________________________________________

---

### Test Case 5.2: Planet Click (Selection)
**Objective:** Verify planets can be clicked

**Steps:**
1. Click on Earth
2. Observe any visual changes
3. Click on Mars
4. Click somewhere else in space (not on a planet)

**Expected Results:**
- [ ] Clicking on a planet selects it (store state changes)
- [ ] No errors in console when clicking planets
- [ ] System handles clicks gracefully

**Note:** Visual selection feedback may be implemented in a future feature.

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

## Test Suite 6: Performance & Stability

### Test Case 6.1: Frame Rate
**Objective:** Verify application maintains good frame rate

**Steps:**
1. Open browser developer tools (F12)
2. Look for FPS counter (may need to enable in browser settings)
3. Observe application for 30 seconds at normal speed
4. Increase speed to maximum
5. Rotate camera while planets are moving

**Expected Results:**
- [ ] Frame rate is consistently above 30 FPS at normal speed
- [ ] Frame rate remains smooth at high speeds
- [ ] Camera rotation doesn't cause significant FPS drops
- [ ] No visible stuttering or lag

**Actual Results:**  
Pass ☐ / Fail ☐  
**FPS Observed:** ___ (normal), ___ (max speed)  
**Notes:** _______________________________________________

---

### Test Case 6.2: Extended Run Test
**Objective:** Verify application stability over time

**Steps:**
1. Set speed to medium (around 100x)
2. Let application run for 5 minutes
3. Perform various actions (rotate, zoom, toggle controls)
4. Check for any issues

**Expected Results:**
- [ ] No memory leaks (performance doesn't degrade)
- [ ] No visual artifacts or glitches
- [ ] Controls remain responsive
- [ ] Planets continue orbiting smoothly
- [ ] No console errors after extended run

**Actual Results:**  
Pass ☐ / Fail ☐  
**Run Duration:** _____ minutes  
**Notes:** _______________________________________________

---

## Test Suite 7: Edge Cases & Error Handling

### Test Case 7.1: Extreme Zoom Levels
**Objective:** Test zoom limits

**Steps:**
1. Zoom in as close as possible to the Sun
2. Zoom out as far as possible

**Expected Results:**
- [ ] Cannot zoom inside the Sun
- [ ] Cannot zoom infinitely far away
- [ ] Zoom limits feel natural
- [ ] No camera glitches at extreme distances

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 7.2: Extreme Speed Settings
**Objective:** Test at minimum and maximum speeds

**Steps:**
1. Set speed slider to minimum (0.1x)
2. Observe motion for 10 seconds
3. Set speed slider to maximum (1000x)
4. Observe motion for 10 seconds

**Expected Results:**
- [ ] At 0.1x: Planets move very slowly but visibly
- [ ] At 1000x: Planets orbit rapidly but smoothly
- [ ] No crashes or freezing at extreme speeds
- [ ] Application remains responsive

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

### Test Case 7.3: Rapid Control Changes
**Objective:** Test UI responsiveness under rapid input

**Steps:**
1. Rapidly click pause/play button 10 times
2. Rapidly move speed slider back and forth
3. Rapidly toggle orbits on/off 5 times

**Expected Results:**
- [ ] Application handles rapid input without crashing
- [ ] Controls remain synchronized with actual state
- [ ] No visual glitches or artifacts
- [ ] Performance remains smooth

**Actual Results:**  
Pass ☐ / Fail ☐  
**Notes:** _______________________________________________

---

## Test Suite 8: Visual Quality

### Test Case 8.1: Overall Aesthetics
**Objective:** Subjective evaluation of visual quality

**Evaluation Criteria:**
- [ ] Sun looks luminous and sun-like (4/5 or better)
- [ ] Planet colors are distinct and recognizable (4/5 or better)
- [ ] Orbit paths are clear but not distracting (4/5 or better)
- [ ] Space background looks appropriate (4/5 or better)
- [ ] Overall scene is visually appealing (4/5 or better)

**Ratings (1-5):**
- Sun appearance: ___/5
- Planet appearance: ___/5
- Orbit paths: ___/5
- Background: ___/5
- Overall aesthetics: ___/5

**Comments:** _______________________________________________

---

### Test Case 8.2: Educational Value
**Objective:** Assess educational effectiveness

**Questions:**
- [ ] Can you easily identify which planet is which?
- [ ] Does the relative motion help understand orbital mechanics?
- [ ] Are the orbit paths helpful for understanding trajectories?
- [ ] Would this be useful for teaching/learning about the solar system?

**Ratings (1-5):**
- Clarity: ___/5
- Educational value: ___/5

**Comments:** _______________________________________________

---

## Summary

**Total Test Cases:** 23  
**Passed:** ___  
**Failed:** ___  
**Pass Rate:** ___%  

**Critical Issues Found:** _______________________________________________

**Non-Critical Issues Found:** _______________________________________________

**Overall Assessment:**
☐ Approve for production  
☐ Approve with minor fixes  
☐ Requires significant work  

**Tester Signature:** _______________  
**Date:** _______________  

**Additional Comments:**
_______________________________________________
_______________________________________________
_______________________________________________

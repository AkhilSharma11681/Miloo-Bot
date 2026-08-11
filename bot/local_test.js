let matchCounter = 1;
let activeTimer = null;

// Random delay helper (between min and max ms)
function getRandomDelay(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function runAdvancedLocalTest() {
  const matchId = `USER_SESSION_00${matchCounter}`;
  const delayMs = getRandomDelay(4000, 7000); // 4 to 7 seconds dynamic delay
  const delaySec = (delayMs / 1000).toFixed(1);

  console.log(`[CONNECTED] Connected to match: ${matchId}`);
  console.log(`[MESSAGE SENT] "Hello! Testing dynamic timeout sequence."`);
  console.log(`[TIMER STARTED] Auto-skipping in ${delaySec} seconds...`);

  // Clear existing timer if any
  if (activeTimer) clearTimeout(activeTimer);

  // Set new dynamic timer
  activeTimer = setTimeout(() => {
    console.log(`[AUTO-SKIP] ${delaySec}s completed. Ending: ${matchId}`);
    console.log(`[SEARCHING] Searching for next match...\n`);
    
    activeTimer = null;
    matchCounter++;

    if (matchCounter <= 5) {
      runAdvancedLocalTest();
    } else {
      console.log(`[TEST COMPLETE] All 5 dynamic sessions executed cleanly.`);
    }
  }, delayMs);
}

runAdvancedLocalTest();

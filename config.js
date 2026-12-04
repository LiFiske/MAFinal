/* =========================================================================
   Leaderboard configuration.
   Default is a per-device board (works instantly, no setup).
   To make the board SHARED across everyone:
     1. Open setup-leaderboard.html once, click "Create shared leaderboard".
     2. Copy the ID it gives you into jsonblobId below.
     3. Change mode to "jsonblob", commit, and push.
   ========================================================================= */
window.EXAM_CONFIG = {
  leaderboard: {
    mode: "local",      // "local" (per-device) or "jsonblob" (shared)
    jsonblobId: ""      // paste the shared-store ID here, then set mode to "jsonblob"
  }
};

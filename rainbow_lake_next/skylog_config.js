/* Sky Log in the game: where the cloud tool is, and the invite this map uses (a test student).
   Change only these lines. */
window.SKYLOG_GAME = {
  server: 'https://skylog.tail399189.ts.net',   // the Sky Log service (no slash at the end)
  invite: 'D6D927ZY',                           // the invite code for this map's test student
  // Leave '' so each browser makes its own id once and keeps it. The service binds an invite to the first id that uses it,
  // so with '' only the first browser that opens Sky Log in this map can use the cloud tool. Put a fixed id here
  // (16+ letters or digits) to let every browser use the one test-student invite.
  deviceId: '',
  timeoutMs: 25000,                             // give up on the cloud tool after this long
  unsureBelow: 0.30                             // below this, say the tool is not sure
}

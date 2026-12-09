// BUNGLE scoreboard - Firebase settings.
// Paste the Firebase web app setup snippet (the code block that contains
// "const firebaseConfig = { ... }") in place of the PASTE line below, then commit.
window.BUNGLE_FIREBASE = (function (s) {
  var m = s.match(/firebaseConfig\s*=\s*(\{[\s\S]*?\})\s*;?/);
  if (!m) return null;
  var c = Function('return ' + m[1])();
  if (c && !c.databaseURL && c.projectId) c.databaseURL = 'https://' + c.projectId + '-default-rtdb.firebaseio.com';
  return c;
})(String.raw`
PASTE THE FIREBASE SNIPPET HERE
`);

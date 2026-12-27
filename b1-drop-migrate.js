/* One-time migration for the B1 rebuild.
   The four original B1 lessons were removed when units 1 to 4 landed. This runs before app.js reads
   the progress record, so nobody is left with a tick for a page that no longer exists.
   - A completed old lesson moves to the unit 1 lesson of the same skill.
   - Quiz records for the old lessons are dropped: their question numbers belong to questions that
     are gone, and carrying them over would mark questions in the new lessons as already answered.
   - Idempotent: the flag key stops it running twice. */
(function () {
  var KEY = 'english-zero-progress-v1', FLAG = 'english-zero-mig-b1drop-v1';
  var MAP = { 'b1-listen': 'b1u1-listen', 'b1-read': 'b1u1-read', 'b1-write': 'b1u1-write', 'b1-speak': 'b1u1-speak' };
  try { if (localStorage.getItem(FLAG)) return; } catch (e) { return; }
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var p = JSON.parse(raw) || {};
      if (p.done) {
        Object.keys(MAP).forEach(function (old) {
          if (p.done[old]) { if (!p.done[MAP[old]]) p.done[MAP[old]] = true; delete p.done[old]; }
        });
      }
      if (p.answers) {
        Object.keys(p.answers).forEach(function (k) {
          var lid = String(k).split(':')[0];
          if (MAP[lid]) delete p.answers[k];
        });
      }
      localStorage.setItem(KEY, JSON.stringify(p));
    }
    localStorage.setItem(FLAG, '1');
  } catch (e) {}
})();

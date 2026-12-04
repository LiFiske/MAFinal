/* =========================================================================
   Leaderboard store — local (per-device) or shared (jsonblob).
   Scores are kept per exam length: full / half / quarter.
   ========================================================================= */
(function () {
  "use strict";
  var LS = "cc.leaderboard.v1";

  function empty() { return { full: [], half: [], quarter: [] }; }
  function normalize(b) { b = b || {}; return { full: b.full || [], half: b.half || [], quarter: b.quarter || [] }; }
  function loadLocal() { try { return normalize(JSON.parse(localStorage.getItem(LS))); } catch (e) { return empty(); } }
  function saveLocal(b) { try { localStorage.setItem(LS, JSON.stringify(b)); } catch (e) {} }
  function cfg() { return (window.EXAM_CONFIG && window.EXAM_CONFIG.leaderboard) || { mode: "local" }; }
  function shared() { return cfg().mode === "jsonblob" && !!cfg().jsonblobId; }
  function url() { return "https://jsonblob.com/api/jsonBlob/" + cfg().jsonblobId; }
  function rank(list) {
    return list.slice().sort(function (a, b) {
      return (b.score - a.score) || (b.pct - a.pct) || (new Date(a.date) - new Date(b.date));
    });
  }

  function remoteGet() {
    return fetch(url(), { headers: { Accept: "application/json" } }).then(function (r) {
      if (!r.ok) throw new Error("GET " + r.status);
      return r.json();
    }).then(normalize);
  }
  function remotePut(board) {
    return fetch(url(), {
      method: "PUT",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(board)
    }).then(function (r) { if (!r.ok) throw new Error("PUT " + r.status); });
  }

  window.Leaderboard = {
    isShared: shared,

    get: function () {
      if (shared()) {
        return remoteGet().then(function (b) { return { board: b, shared: true, offline: false }; })
          .catch(function () { return { board: loadLocal(), shared: true, offline: true }; });
      }
      return Promise.resolve({ board: loadLocal(), shared: false, offline: false });
    },

    submit: function (mode, entry) {
      if (shared()) {
        return remoteGet().then(function (b) {
          b[mode] = rank((b[mode] || []).concat([entry])).slice(0, 200);
          return remotePut(b).then(function () {
            return { ok: true, shared: true, offline: false, board: b };
          });
        }).catch(function () {
          var lb = loadLocal(); lb[mode] = rank((lb[mode] || []).concat([entry])).slice(0, 200); saveLocal(lb);
          return { ok: true, shared: true, offline: true, board: lb };
        });
      }
      var l = loadLocal(); l[mode] = rank((l[mode] || []).concat([entry])).slice(0, 200); saveLocal(l);
      return Promise.resolve({ ok: true, shared: false, offline: false, board: l });
    },

    rank: rank
  };
})();

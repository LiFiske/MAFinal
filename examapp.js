/* =========================================================================
   Cone & Confetti Practice Exam — main app
   ========================================================================= */
(function () {
  "use strict";
  var EXAM = window.EXAM;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ----------------------------- state ----------------------------- */
  var S = {};
  function resetState(mode) {
    S = {
      mode: mode, cfg: EXAM.modes[mode],
      mcList: EXAM.modes[mode].mc.map(function (i) { return EXAM.mc[i]; }),
      probList: EXAM.modes[mode].problems.map(function (i) { return EXAM.problems[i]; }),
      part: null, idx: 0,
      answersMC: {}, sheetData: {}, probAnswers: {}, grades: {},
      activeElapsed: 0, reminderMark: 0,
      timer: null, remaining: 0, audioPlayed: false,
      currentSheet: null, lastScore: null, myEntryId: null
    };
  }

  /* ----------------------------- helpers ----------------------------- */
  function fmtTime(s) {
    s = Math.max(0, Math.round(s));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    var mm = (h ? String(m).padStart(2, "0") : String(m));
    return (h ? h + ":" : "") + mm + ":" + String(ss).padStart(2, "0");
  }
  function humanDuration(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (h && m) return h + " hr " + m + " min";
    if (h) return h + " hr";
    return m + " min";
  }
  function letter(i) { return "ABCDE".charAt(i); }

  /* ----------------------------- router ----------------------------- */
  function showScreen(id) {
    Array.prototype.forEach.call(document.querySelectorAll(".screen"), function (s) {
      s.classList.toggle("active", s.id === id);
    });
    // calculator availability
    var calcOn = (id === "screen-exam" || id === "screen-selfgrade" || id === "screen-review");
    $("calcToggle").hidden = !calcOn;
    if (!calcOn) window.Calc.toggle(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ----------------------------- toasts ----------------------------- */
  function toast(html, ms) {
    var t = el("div", "toast", html);
    $("toasts").appendChild(t);
    setTimeout(function () {
      t.style.transition = "opacity .4s"; t.style.opacity = "0";
      setTimeout(function () { t.remove(); }, 400);
    }, ms || 5000);
  }

  /* ----------------------------- audio ----------------------------- */
  function unlockAudio() {
    var a = $("endAudio");
    try { a.muted = true; var p = a.play(); if (p && p.then) p.then(function () { a.pause(); a.currentTime = 0; a.muted = false; }).catch(function () { a.muted = false; }); } catch (e) { a.muted = false; }
  }
  function playEndSound() {
    var a = $("endAudio");
    try { a.currentTime = 0; a.play().catch(function () {}); } catch (e) {}
  }

  /* ----------------------------- timer ----------------------------- */
  function stopTimer() { if (S.timer) { clearInterval(S.timer); S.timer = null; } }
  function runTimer(seconds, displayEl, counts, onEnd) {
    stopTimer();
    S.remaining = seconds; S.audioPlayed = false;
    paintTimer(displayEl);
    S.timer = setInterval(function () {
      S.remaining--;
      if (counts) { S.activeElapsed++; checkReminder(); }
      paintTimer(displayEl);
      if (counts && S.remaining <= 10 && S.remaining > 0 && !S.audioPlayed) { playEndSound(); S.audioPlayed = true; }
      if (S.remaining <= 0) { stopTimer(); onEnd(); }
    }, 1000);
  }
  function paintTimer(displayEl) {
    displayEl.textContent = fmtTime(S.remaining);
    if (displayEl.id === "timer") {
      displayEl.classList.toggle("warn", S.remaining <= 60 && S.remaining > 10);
      displayEl.classList.toggle("crit", S.remaining <= 10);
    }
  }
  function checkReminder() {
    var mark = Math.floor(S.activeElapsed / 1800); // every 30 min
    if (mark > 0 && mark > S.reminderMark) {
      S.reminderMark = mark;
      toast("⏱ Time check — <span class='big'>" + fmtTime(S.remaining) + "</span> left this section", 5000);
    }
  }

  /* ============================= HOME ============================= */
  function initHome() {
    $("homePidge").innerHTML = window.Pigeon.svg();
    window.Pigeon.bubble("#homeBubble",
      "Hi, I'm <b>Pidge</b>! Pick an exam length and I'll time you. Meet me at the review. 🐦");
    ["full", "half", "quarter"].forEach(function (m) {
      var mode = EXAM.modes[m];
      var total = mode.mcMin + mode.breakMin + mode.probMin;
      document.querySelector('[data-time="' + m + '"]').textContent = humanDuration(total);
      document.querySelector('[data-detail="' + m + '"]').textContent =
        mode.mc.length + " MC + " + mode.problems.length + " problem" + (mode.problems.length > 1 ? "s" : "");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".mode-card"), function (b) {
      b.addEventListener("click", function () { chooseMode(b.getAttribute("data-mode")); });
    });
    $("homeLeaderboardBtn").addEventListener("click", function () { openLeaderboard("full", null); });
    $("readyBackBtn").addEventListener("click", function () { showScreen("screen-home"); });
    $("startExamBtn").addEventListener("click", startPartI);
  }

  function chooseMode(mode) {
    resetState(mode);
    var m = S.cfg;
    $("readyTitle").textContent = m.label + " — ready?";
    var pts = S.mcList.reduce(function (a, q) { return a + q.points; }, 0) +
              S.probList.reduce(function (a, q) { return a + q.points; }, 0);
    $("readyBody").innerHTML =
      "<p>Two parts, with a short break between — just like the real exam.</p>" +
      "<ul class='ready-list'>" +
      "<li>📝 <span>Part I — Multiple choice (" + S.mcList.length + " questions)</span> <b>" + m.mcMin + " min</b></li>" +
      "<li>☕ <span>Break</span> <b>" + m.breakMin + " min</b></li>" +
      "<li>🧾 <span>Part II — Problems (" + S.probList.length + ")</span> <b>" + m.probMin + " min</b></li>" +
      "</ul>" +
      "<p class='note'>Total " + pts + " points. A 🧮 calculator (bottom-right) and a spreadsheet are available. " +
      "You'll self-grade the problems against the solution at the end. A 10-second sound warns you before each section ends.</p>";
    showScreen("screen-ready");
  }

  /* ============================= EXAM: PART I (MC) ============================= */
  function startPartI() {
    unlockAudio();
    S.part = "mc"; S.idx = 0;
    $("partLabel").textContent = "Part I — Multiple Choice";
    showScreen("screen-exam");
    renderExam();
    runTimer(S.cfg.mcMin * 60, $("timer"), true, endPartI);
  }
  function endPartI() {
    if (S.probList.length) startBreak();
    else finishExam();
  }

  function startBreak() {
    S.part = null;
    showScreen("screen-break");
    $("breakPidge").innerHTML = window.Pigeon.svg();
    runTimer(S.cfg.breakMin * 60, $("breakTimer"), false, startPartII);
  }

  /* ============================= EXAM: PART II (Problems) ============================= */
  function startPartII() {
    stopTimer();
    S.part = "problems"; S.idx = 0;
    $("partLabel").textContent = "Part II — Problems";
    showScreen("screen-exam");
    renderExam();
    runTimer(S.cfg.probMin * 60, $("timer"), true, finishExam);
  }

  /* ----------------------------- render exam ----------------------------- */
  function renderExam() {
    renderPalette();
    if (S.part === "mc") renderMC(); else renderProblem();
    var list = S.part === "mc" ? S.mcList : S.probList;
    $("examProgress").textContent = (S.idx + 1) + " of " + list.length;
    $("prevBtn").disabled = S.idx === 0;
    $("nextBtn").disabled = S.idx === list.length - 1;
  }
  function renderPalette() {
    var list = S.part === "mc" ? S.mcList : S.probList;
    var pal = $("palette"); pal.innerHTML = "";
    list.forEach(function (q, i) {
      var b = el("button", "pal" + (S.part === "problems" ? " prob" : ""), (S.part === "mc" ? (i + 1) : "P" + q.num));
      if (i === S.idx) b.classList.add("current");
      var answered = S.part === "mc" ? (S.answersMC[q.id] != null)
        : ((S.probAnswers[q.id] && S.probAnswers[q.id].trim()) || (S.sheetData[q.id] && Object.keys(S.sheetData[q.id]).length));
      if (answered) b.classList.add("answered");
      b.addEventListener("click", function () { goTo(i); });
      pal.appendChild(b);
    });
  }
  function renderMC() {
    var q = S.mcList[S.idx];
    var h = '<div class="qcard"><div class="q-meta"><span class="q-badge">Question ' + (S.idx + 1) +
      '</span><span class="q-pts">' + q.points + ' pts &middot; ' + q.topic + '</span></div>' +
      '<div class="q-stem">' + q.stem + '</div><div class="opts" id="opts"></div></div>';
    $("examBody").innerHTML = h;
    var opts = $("opts");
    q.options.forEach(function (text, i) {
      var b = el("button", "opt" + (S.answersMC[q.id] === i ? " chosen" : ""),
        '<span class="letter">' + letter(i) + "</span><span>" + text + "</span>");
      b.addEventListener("click", function () {
        S.answersMC[q.id] = i;
        Array.prototype.forEach.call(opts.children, function (c, ci) { c.classList.toggle("chosen", ci === i); });
        renderPalette();
      });
      opts.appendChild(b);
    });
  }
  function renderProblem() {
    var p = S.problems_ = S.probList[S.idx];
    var h = '<div class="qcard"><div class="q-meta"><span class="q-badge">Problem ' + p.num +
      '</span><span class="q-pts">' + p.points + ' pts</span></div>' +
      '<h3 style="margin:.1em 0 .4em">' + p.title + '</h3>' +
      '<div class="q-stem">' + p.prompt + '</div>' +
      '<div class="work-wrap"><div class="work-head"><h4>Your workspace</h4>' +
      '<span class="sheet-tools">Spreadsheet — try <code>=SUM(B2:B5)</code>, <code>=B2*$C$1</code>. Enter/↑/↓ to move.</span></div>' +
      '<div class="sheet-scroll" id="sheetHost"></div>' +
      '<div class="answer-box"><label for="probAnswer">Final answer(s)</label>' +
      '<textarea id="probAnswer" placeholder="e.g. a) 78,750 units  b) $645,313"></textarea>' +
      '<div class="hint">Put your final numbers here — this is what you\'ll compare to the solution when grading.</div>' +
      '</div></div></div>';
    $("examBody").innerHTML = h;
    S.currentSheet = window.Spreadsheet.create($("sheetHost"), { rows: 16 });
    if (S.sheetData[p.id]) S.currentSheet.load(S.sheetData[p.id]);
    var ta = $("probAnswer");
    ta.value = S.probAnswers[p.id] || "";
    ta.addEventListener("input", function () { S.probAnswers[p.id] = ta.value; renderPalette(); });
  }

  function saveCurrentWork() {
    if (S.part === "problems" && S.currentSheet) {
      var p = S.probList[S.idx];
      S.sheetData[p.id] = S.currentSheet.serialize();
      var ta = $("probAnswer"); if (ta) S.probAnswers[p.id] = ta.value;
    }
  }
  function goTo(i) { saveCurrentWork(); S.idx = i; renderExam(); }
  function nav(d) {
    var list = S.part === "mc" ? S.mcList : S.probList;
    var n = S.idx + d; if (n < 0 || n >= list.length) return;
    goTo(n);
  }

  /* ============================= FINISH / SELF-GRADE ============================= */
  function finishExam() {
    stopTimer();
    saveCurrentWork();
    if (S.probList.length) renderSelfGrade();
    else { computeScore(); renderScore(); }
  }

  function renderSelfGrade() {
    var host = $("selfgradeBody"); host.innerHTML = "";
    S.probList.forEach(function (p) {
      var item = el("div", "sg-item");
      item.innerHTML =
        '<div class="sg-top"><h3>Problem ' + p.num + " — " + p.title + '</h3>' +
        '<span class="sg-pts">' + p.points + ' pts</span></div>' +
        '<div class="rd-block"><h5>Your final answer</h5><div class="sg-answer">' +
        (S.probAnswers[p.id] ? escapeHtml(S.probAnswers[p.id]) : "") + '</div></div>' +
        '<button class="sol-toggle">▸ Show solution</button>' +
        '<div class="solution" hidden>' + p.solution + '</div>' +
        '<div class="sg-grade">' +
        '<button data-g="full">Full credit (' + p.points + ')</button>' +
        '<button data-g="partial">Partial (' + Math.round(p.points / 2) + ')</button>' +
        '<button data-g="none">No credit (0)</button></div>';
      var tog = item.querySelector(".sol-toggle");
      var sol = item.querySelector(".solution");
      tog.addEventListener("click", function () {
        sol.hidden = !sol.hidden; tog.textContent = (sol.hidden ? "▸ Show solution" : "▾ Hide solution");
      });
      var btns = item.querySelectorAll(".sg-grade button");
      Array.prototype.forEach.call(btns, function (b) {
        if (S.grades[p.id] === b.getAttribute("data-g")) b.classList.add("on");
        b.addEventListener("click", function () {
          S.grades[p.id] = b.getAttribute("data-g");
          Array.prototype.forEach.call(btns, function (x) { x.classList.toggle("on", x === b); });
        });
      });
      host.appendChild(item);
    });
    showScreen("screen-selfgrade");
  }

  function computeScore() {
    var mcEarned = 0, mcMax = 0, mcRight = 0;
    S.mcList.forEach(function (q) {
      mcMax += q.points;
      if (S.answersMC[q.id] === q.answer) { mcEarned += q.points; mcRight++; }
    });
    var probEarned = 0, probMax = 0;
    S.probList.forEach(function (p) {
      probMax += p.points;
      var g = S.grades[p.id];
      if (g === "full") probEarned += p.points;
      else if (g === "partial") probEarned += Math.round(p.points / 2);
    });
    var total = mcEarned + probEarned, max = mcMax + probMax;
    S.lastScore = {
      total: total, max: max, pct: Math.round((total / max) * 100),
      mcEarned: mcEarned, mcMax: mcMax, mcRight: mcRight, mcCount: S.mcList.length,
      probEarned: probEarned, probMax: probMax
    };
  }

  /* ============================= SCORE ============================= */
  function renderScore() {
    var s = S.lastScore;
    $("scorePidge").innerHTML = window.Pigeon.svg();
    var msg = s.pct >= 90 ? "Spectacular! You're exam-ready. 🎉"
      : s.pct >= 75 ? "Nice work! A little polish and you're golden."
      : s.pct >= 60 ? "Solid — let's shore up a few spots in review."
      : "Good effort. I'll show you exactly where to focus.";
    window.Pigeon.bubble("#scorePigeonBubble", msg);
    $("scoreBig").innerHTML = s.total + " <small>/ " + s.max + " &nbsp;(" + s.pct + "%)</small>";
    $("scoreBreakdown").innerHTML =
      '<div class="score-stat"><div class="n">' + s.mcEarned + " / " + s.mcMax + '</div><div class="l">Multiple choice</div></div>' +
      '<div class="score-stat"><div class="n">' + s.mcRight + " / " + s.mcCount + '</div><div class="l">MC correct</div></div>' +
      '<div class="score-stat"><div class="n">' + s.probEarned + " / " + s.probMax + '</div><div class="l">Problems</div></div>';
    showScreen("screen-score");
  }

  /* ============================= LEADERBOARD ENTRY ============================= */
  function renderLbEntry() {
    var s = S.lastScore;
    $("lbentryScore").textContent = s.total + " / " + s.max + " (" + s.pct + "%) · " + S.cfg.label;
    var inp = $("initialsInput"); inp.value = ""; $("lbentryStatus").textContent = "";
    showScreen("screen-lbentry");
    setTimeout(function () { inp.focus(); }, 60);
    inp.oninput = function () { inp.value = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5); };
    inp.onkeydown = function (e) { if (e.key === "Enter") submitScore(); };
  }
  function submitScore() {
    var inp = $("initialsInput");
    var ini = (inp.value || "").trim();
    if (ini.length < 1) { ini = "???"; }
    var s = S.lastScore;
    S.myEntryId = "e" + Date.now() + Math.floor(Math.random() * 1000);
    var entry = { id: S.myEntryId, initials: ini, score: s.total, max: s.max, pct: s.pct,
      mode: S.mode, date: new Date().toISOString() };
    $("lbentryStatus").textContent = "Saving…";
    window.Leaderboard.submit(S.mode, entry).then(function (res) {
      var note = res.shared ? (res.offline ? "Saved on this device (couldn't reach the shared board)." : "Posted to the shared board!") : "Saved to this device's board.";
      openLeaderboard(S.mode, S.myEntryId, note, res.board, res.shared, res.offline);
    });
  }

  /* ============================= LEADERBOARD VIEW ============================= */
  var lbCache = null, lbShared = false, lbOffline = false;
  function openLeaderboard(tab, highlightId, note, preBoard, preShared, preOffline) {
    showScreen("screen-leaderboard");
    $("lbStatus").textContent = note || "Loading…";
    Array.prototype.forEach.call($("lbTabs").children, function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === tab);
    });
    function paint() {
      renderLbList(tab, highlightId);
      if (!note) $("lbStatus").textContent = statusLine();
    }
    if (preBoard) {               // use the board returned from submit (robust if storage is blocked)
      lbCache = preBoard; lbShared = preShared; lbOffline = preOffline; paint();
    } else {
      window.Leaderboard.get().then(function (res) {
        lbCache = res.board; lbShared = res.shared; lbOffline = res.offline; paint();
      });
    }
    $("lbReviewBtn").hidden = !S.lastScore;
    $("lbReviewBtn").onclick = renderReview;
    $("lbHomeBtn").onclick = function () { showScreen("screen-home"); };
  }
  function renderLbList(tab, highlightId) {
    Array.prototype.forEach.call($("lbTabs").children, function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === tab);
      b.onclick = function () { renderLbList(b.getAttribute("data-tab"), highlightId); $("lbStatus").textContent = statusLine(); };
    });
    var list = window.Leaderboard.rank((lbCache && lbCache[tab]) || []);
    var ol = $("lbList"); ol.innerHTML = "";
    if (!list.length) { ol.innerHTML = '<div class="lb-empty">No scores yet — be the first!</div>'; return; }
    list.slice(0, 50).forEach(function (e, i) {
      var li = el("li", (i === 0 ? "top1 " : "") + (e.id && e.id === highlightId ? "me" : ""));
      li.innerHTML = '<span class="rk">' + (i === 0 ? "👑" : (i + 1)) + '</span>' +
        '<span class="ini">' + escapeHtml(e.initials || "???") + '</span>' +
        '<span class="sc">' + e.score + "/" + e.max + " · " + e.pct + "%</span>";
      ol.appendChild(li);
    });
  }
  function statusLine() {
    return lbShared ? (lbOffline ? "Shared board unreachable — showing this device's scores." : "🌐 Shared board")
      : "📱 This device only — see the setup note to share with classmates.";
  }

  /* ============================= REVIEW ============================= */
  function renderReview() {
    if (!S.lastScore) return;
    $("reviewPidge").innerHTML = window.Pigeon.svg();
    // weak areas
    var missedTopics = [];
    S.mcList.forEach(function (q) { if (S.answersMC[q.id] !== q.answer) missedTopics.push(q.topic); });
    S.probList.forEach(function (p) { if (S.grades[p.id] !== "full") missedTopics.push(p.title); });
    var uniq = missedTopics.filter(function (t, i) { return missedTopics.indexOf(t) === i; }).slice(0, 4);
    var pct = S.lastScore.pct;
    var lead = pct >= 90 ? "Fantastic work! 🎉" : pct >= 75 ? "Good job overall!" : pct >= 60 ? "Nice effort!" : "Let's turn this around.";
    var msg = lead + (uniq.length ? " Let's work on: <b>" + uniq.join("</b>, <b>") + "</b>." : " You nailed everything — review anything you want.");
    window.Pigeon.bubble("#reviewBubble", msg);

    var grid = $("reviewGrid"); grid.innerHTML = "";
    S.mcList.forEach(function (q, i) {
      var ok = S.answersMC[q.id] === q.answer;
      var t = el("button", "rv " + (ok ? "ok" : "bad"), "Q" + (i + 1) + "<small>" + (ok ? "✓" : "✗") + "</small>");
      t.addEventListener("click", function () { selectReview("mc", i, t); });
      grid.appendChild(t);
    });
    S.probList.forEach(function (p, i) {
      var g = S.grades[p.id];
      var cls = g === "full" ? "ok" : g === "partial" ? "part" : "bad";
      var mark = g === "full" ? "✓" : g === "partial" ? "~" : "✗";
      var t = el("button", "rv " + cls, "P" + p.num + "<small>" + mark + "</small>");
      t.addEventListener("click", function () { selectReview("prob", i, t); });
      grid.appendChild(t);
    });
    $("reviewDetail").innerHTML = '<p class="muted">Select a question above to review it.</p>';
    $("reviewHomeBtn").onclick = function () { showScreen("screen-home"); };
    showScreen("screen-review");
  }
  function selectReview(kind, i, tile) {
    Array.prototype.forEach.call($("reviewGrid").children, function (c) { c.classList.remove("current"); });
    tile.classList.add("current");
    var d = $("reviewDetail");
    if (kind === "mc") {
      var q = S.mcList[i], chosen = S.answersMC[q.id], ok = chosen === q.answer;
      d.innerHTML =
        '<div class="rd-verdict ' + (ok ? "ok" : "bad") + '">' + (ok ? "✓ Correct" : "✗ Incorrect") + ' · ' + q.topic + '</div>' +
        '<div class="q-stem">' + q.stem + '</div>' +
        '<div class="rd-block"><h5>Your answer</h5><div class="rd-your">' +
        (chosen != null ? letter(chosen) + ". " + q.options[chosen] : "<em>(left blank)</em>") + '</div></div>' +
        '<div class="rd-block"><h5>Correct answer</h5><div class="rd-sol">' + letter(q.answer) + ". " + q.options[q.answer] +
        '<div style="margin-top:8px">' + q.explanation + '</div></div></div>';
    } else {
      var p = S.probList[i], g = S.grades[p.id];
      var vcls = g === "full" ? "ok" : g === "partial" ? "part" : "bad";
      var vtxt = g === "full" ? "✓ Full credit" : g === "partial" ? "~ Partial credit" : "✗ No credit";
      d.innerHTML =
        '<div class="rd-verdict ' + vcls + '">' + vtxt + ' · Problem ' + p.num + " — " + p.title + '</div>' +
        '<div class="q-stem">' + p.prompt + '</div>' +
        '<div class="rd-block"><h5>Your final answer</h5><div class="rd-your">' +
        (S.probAnswers[p.id] ? escapeHtml(S.probAnswers[p.id]) : "<em>(no answer entered)</em>") + '</div></div>' +
        '<div class="rd-block"><h5>Solution</h5><div class="rd-sol">' + p.solution + '</div></div>';
    }
    window.scrollTo({ top: d.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
  }

  /* ----------------------------- misc ----------------------------- */
  function escapeHtml(s) { return String(s).replace(/[&<>]/g, function (c) { return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"; }); }

  /* ----------------------------- wiring ----------------------------- */
  function wire() {
    $("finishPartBtn").addEventListener("click", function () {
      var what = S.part === "mc" ? "Part I" : "the exam";
      if (confirm("Finish " + what + " now? You can't return to these questions.")) {
        if (S.part === "mc") endPartI(); else finishExam();
      }
    });
    $("prevBtn").addEventListener("click", function () { nav(-1); });
    $("nextBtn").addEventListener("click", function () { nav(1); });
    $("skipBreakBtn").addEventListener("click", function () { stopTimer(); startPartII(); });
    $("selfgradeContinue").addEventListener("click", function () { computeScore(); renderScore(); });
    $("toLeaderboardBtn").addEventListener("click", renderLbEntry);
    $("scoreReviewBtn").addEventListener("click", renderReview);
    $("submitScoreBtn").addEventListener("click", submitScore);
    $("calcToggle").addEventListener("click", function () { window.Calc.toggle(); });
    document.addEventListener("keydown", function (e) {
      if ($("screen-exam").classList.contains("active")) {
        if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
        if (e.key === "ArrowRight") nav(1);
        else if (e.key === "ArrowLeft") nav(-1);
      }
    });
  }

  // boot
  initHome();
  wire();
  $("calcToggle").hidden = true;
})();

let appData = JSON.parse(localStorage.getItem("studybee_data")) || [
  {
    name: "Physics", emoji: "🌿",
    chapters: [{
      title: "Ch 1: Gradient of a Scalar (∇φ)", hasSim: true,
      notes: [
        "1. A scalar field gives one number at every spot in space (like room temperature or hill height).",
        "2. The gradient (∇φ) points in the direction where the scalar rises fastest.",
        "3. Constant Surface: Walking along a ring of equal warmth around a fire gives 0°C change.",
        "4. Why 90° Matters: Turning 90° straight toward the fire wastes zero sideways movement!",
        "5. Bike Wheel Rule: As you walk around a circle, the curve rotates with the arrow so it stays at 90°.",
        "6. Steepness vs Speed: Speed is change per second (m/s); Gradient is steepness per meter (°C/m)."
      ],
      quiz: [
        { q: "1. Walking along a constant-temperature ring changes warmth by:", opts: ["Increases fast", "Zero change (0°C)", "Drops to zero"], ans: 1 },
        { q: "2. Why does the gradient point at 90° to a constant surface?", opts: ["To waste zero sideways motion", "Circles only have 90°", "Heat moves in circles"], ans: 0 },
        { q: "3. Gradient measures change over:", opts: ["Time (seconds)", "Distance (space)", "Weight"], ans: 1 }
      ]
    }]
  }
];
const save = () => localStorage.setItem("studybee_data", JSON.stringify(appData));

const cheers = [
  { g: "BTS", m: "Jungkook", s: "Euphoria", l: "You nailed it! You're the euphoria of study time—keep shining!" },
  { g: "BTS", m: "RM", s: "Trivia 承 : Love", l: "Pure brainpower! Your focus right now is legendary." },
  { g: "Stray Kids", m: "Bang Chan", s: "MIROH", l: "Oi! Well done, mate! Crushing every question like a boss!" },
  { g: "Stray Kids", m: "Felix", s: "Sunshine", l: "Five-star Michelin answer! Keep glowing like sunshine!" },
  { g: "ENHYPEN", m: "Heeseung", s: "Polaroid Love", l: "Sweet perfection! That answer deserves a Polaroid snapshot!" },
  { g: "ENHYPEN", m: "Sunoo", s: "Sweet Venom", l: "So bright and smart! You make studying look effortless!" },
  { g: "Cortis", m: "Cortis", s: "Spring Bloom", l: "Amazing work! Your study streak is blooming just like spring!" },
  { g: "Lngshot", m: "Lngshot", s: "Bullseye", l: "Direct hit! Bullseye on that answer—keep going!" }
];

const beeLines = [
  "No slacking! One more line and we're closer to genius level! 🤓📚",
  "Did you check the 90° angle on the campfire? Move the slider! 🔥🐝",
  "Take a deep spring breath, then finish all quiz questions! 🌸✨",
  "Look at you studying so hard! Your future self is cheering! 🌿💛"
];
function pokeBee() { document.getElementById("beeSpeech").innerText = beeLines[Math.floor(Math.random() * beeLines.length)]; }

["🌸","🐝","🌿","🌼","🍃"].forEach((ic, idx) => {
  for (let i = 0; i < 2; i++) {
    const d = document.createElement("div"); d.className = "float-item"; d.innerText = ic;
    d.style.left = Math.random() * 95 + "%"; d.style.animationDelay = (idx * 2 + i * 3) + "s";
    document.getElementById("springBg").appendChild(d);
  }
});

function burst(x, y) {
  ["✨","🌸","💛","🐝","⭐"].forEach((ic) => {
    for (let k = 0; k < 3; k++) {
      const s = document.createElement("div"); s.className = "sparkle"; s.innerText = ic;
      s.style.left = x + "px"; s.style.top = y + "px";
      const a = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 80;
      s.style.setProperty("--dx", Math.cos(a) * dist + "px");
      s.style.setProperty("--dy", Math.sin(a) * dist + "px");
      document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
    }
  });
}

function renderHome() {
  let h = `<h2>🌳 Choose a Subject Box</h2><div class="subject-grid">`;
  appData.forEach((s, i) => {
    h += `<div class="subject-box" onclick="renderSubj(${i})"><span class="emoji">${s.emoji}</span><h3>${s.name}</h3><small>${s.chapters.length} chapter(s)</small></div>`;
  });
  h += `</div><div style="margin-top:20px;background:rgba(255,255,255,0.85);padding:14px;border-radius:20px;border:2px dashed #74C69D;">
    <b>➕ Add New Subject Box</b><input type="text" id="sName" placeholder="e.g., Chemistry, Math..." />
    <button class="btn btn-green" onclick="addSubj()">Create Light-Green Box 🌿</button></div>`;
  document.getElementById("app").innerHTML = h;
}
function addSubj() {
  const n = document.getElementById("sName").value.trim(); if (!n) return;
  appData.push({ name: n, emoji: "🌱", chapters: [] }); save(); renderHome();
}

function renderSubj(si) {
  const s = appData[si];
  let h = `<button class="btn" onclick="renderHome()">⬅ Back</button><h2>${s.emoji} ${s.name} Chapters</h2>`;
  s.chapters.forEach((c, ci) => { h += `<div class="chapter-tube" onclick="renderChap(${si},${ci})"><span>🪵 ${c.title}</span><span>▶</span></div>`; });
  h += `<div style="margin-top:18px;background:rgba(255,255,255,0.85);padding:14px;border-radius:20px;border:2px dashed #B08968;">
    <b>➕ Add New Chapter Tube</b><input type="text" id="cName" placeholder="e.g., Ch 2: Divergence" />
    <button class="btn" onclick="addChap(${si})">Add Brown Tube 🪵</button></div>`;
  document.getElementById("app").innerHTML = h;
}
function addChap(si) {
  const t = document.getElementById("cName").value.trim(); if (!t) return;
  appData[si].chapters.push({ title: t, hasSim: false, notes: [], quiz: [] }); save(); renderSubj(si);
}

let animId = null, ang = 0, walk = true;
function renderChap(si, ci) {
  if (animId) cancelAnimationFrame(animId);
  const c = appData[si].chapters[ci];
  let h = `<button class="btn" onclick="renderSubj(${si})">⬅ Back</button><h2>🪵 ${c.title}</h2>`;
  c.notes.forEach(n => { h += `<div class="note-line">🌸 ${n}</div>`; });
  h += `<div style="background:rgba(255,255,255,0.85);padding:12px;border-radius:18px;border:2px dashed #74C69D;margin:12px 0;">
    <b>✏️ Add Note Line</b><textarea id="nTxt" rows="2" placeholder="Write note..."></textarea>
    <button class="btn btn-green" onclick="addNote(${si},${ci})">Save Line 🌸</button></div>`;
  if (c.hasSim) {
    h += `<div class="sim-card"><h3 style="margin:0 0 8px;color:#D94E70;">🔥 Interactive 90° Campfire</h3>
      <canvas id="fc" width="280" height="280"></canvas>
      <div><label>Distance: <span id="dv">85</span>px</label><input type="range" id="ds" min="45" max="120" value="85" style="width:100%" /></div>
      <button class="btn" onclick="walk=!walk">⏯ Play / Pause</button></div>`;
  }
  h += `<div class="quiz-card"><h3 style="margin-top:0;color:#D94E70;">🎮 Sparkle Quiz!</h3><div id="kb"></div>`;
  c.quiz.forEach((q, qi) => {
    h += `<p style="font-weight:700">${q.q}</p>`;
    q.opts.forEach((o, oi) => { h += `<button class="quiz-opt" id="q_${qi}_${oi}" onclick="ansQ(event,${si},${ci},${qi},${oi})">${o}</button>`; });
  });
  h += `<hr style="border:1px dashed #FFB3C6;margin:14px 0"><b>➕ Add Question</b>
    <input type="text" id="nq" placeholder="Question"><input type="text" id="o0" placeholder="Option A">
    <input type="text" id="o1" placeholder="Option B"><input type="text" id="o2" placeholder="Option C">
    <input type="text" id="ca" placeholder="Correct (A, B, or C)">
    <button class="btn" onclick="addQ(${si},${ci})">Add Question ✨</button></div>`;
  document.getElementById("app").innerHTML = h;
  if (c.hasSim) runSim();
}
function addNote(si, ci) {
  const t = document.getElementById("nTxt").value.trim(); if (!t) return;
  appData[si].chapters[ci].notes.push(t); save(); renderChap(si, ci);
}
function addQ(si, ci) {
  const q = document.getElementById("nq").value.trim(), o0 = document.getElementById("o0").value.trim(), o1 = document.getElementById("o1").value.trim(), o2 = document.getElementById("o2").value.trim();
  const l = document.getElementById("ca").value.trim().toUpperCase();
  if (!q || !o0 || !o1) return;
  appData[si].chapters[ci].quiz.push({ q, opts: [o0, o1, o2 || "None"], ans: l === "B" ? 1 : l === "C" ? 2 : 0 });
  save(); renderChap(si, ci);
}
function ansQ(ev, si, ci, qi, oi) {
  const q = appData[si].chapters[ci].quiz[qi], b = document.getElementById(`q_${qi}_${oi}`);
  if (oi === q.ans) {
    b.classList.add("correct"); burst(ev.clientX, ev.clientY);
    const ch = cheers[Math.floor(Math.random() * cheers.length)];
    document.getElementById("kb").innerHTML = `<div class="kpop-cheer"><b>✨🎶 ${ch.g} — ${ch.m} 🎶✨</b><br><small>Song vibe: "${ch.s}"</small><p style="margin:6px 0 0;font-weight:700">"${ch.l}"</p></div>`;
    document.getElementById("beeSpeech").innerText = `YAY!! ${ch.m} from ${ch.g} is cheering for you!! 🎉🐝`;
    if ("speechSynthesis" in window) { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(`${ch.m} says: ${ch.l}`); u.pitch = 1.2; window.speechSynthesis.speak(u); }
  } else {
    b.classList.add("wrong"); document.getElementById("beeSpeech").innerText = "Oopsie! Check the notes above and try again~ 📖💪";
  }
}
function runSim() {
  const cv = document.getElementById("fc"); if (!cv) return;
  const ctx = cv.getContext("2d"), sl = document.getElementById("ds");
  function loop() {
    const r = Number(sl.value); document.getElementById("dv").innerText = r;
    ctx.clearRect(0, 0, 280, 280);
    ctx.beginPath(); ctx.arc(140, 140, r, 0, Math.PI * 2); ctx.strokeStyle = "#F4A261"; ctx.lineWidth = 3; ctx.stroke();
    const px = 140 + r * Math.cos(ang), py = 140 + r * Math.sin(ang);
    const tx = -Math.sin(ang) * 32, ty = Math.cos(ang) * 32;
    ctx.beginPath(); ctx.moveTo(px - tx, py - ty); ctx.lineTo(px + tx, py + ty); ctx.strokeStyle = "#52B788"; ctx.lineWidth = 3; ctx.stroke();
    const al = Math.min(50, 2200 / r);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - Math.cos(ang) * al, py - Math.sin(ang) * al); ctx.strokeStyle = "#E63946"; ctx.lineWidth = 4; ctx.stroke();
    ctx.font = "26px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("🔥", 140, 140); ctx.font = "20px serif"; ctx.fillText("🐝", px, py);
    if (walk) ang += 0.018;
  animId = requestAnimationFrame(loop);
}
loop();
}
renderHome();

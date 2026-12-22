/* Navigering, sidor, träning, prov, quiz och framsteg. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $("#main"), M = KURS.moduler, L = "ABCDEF";
const mem = {}, store = {
  get(k, d) { try { const v = localStorage.getItem("figur-" + k); if (v != null) return JSON.parse(v); } catch (e) { } return k in mem ? mem[k] : d; },
  set(k, v) { mem[k] = v; try { localStorage.setItem("figur-" + k, JSON.stringify(v)); } catch (e) { } },
  del(k) { delete mem[k]; try { localStorage.removeItem("figur-" + k); } catch (e) { } }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const best = id => store.get("quiz-" + id, null), fro = () => Math.floor(Math.random() * 1e9), mm = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
let rensa = [];
const optHTML = p => `<div class="opts" role="group" aria-label="Svarsalternativ">${p.opts.map((o, i) => `<button type="button" class="opt" data-i="${i}" aria-label="Alternativ ${L[i]}"><b>${L[i]}</b>${GEN.cell(p, o)}</button>`).join("")}</div>`;
const regler = p => `<ul>${p.fork.map(f => `<li>${f}</li>`).join("")}</ul>`;
function visaRatt(root, p, val) { $$(".opt", root).forEach((b, i) => { b.disabled = true; b.classList.toggle("right", i === p.ans); b.classList.toggle("wrong", i === val && val !== p.ans); }); }
const klar = m => (best(m.id) || 0) >= 5;

/* ---------- startsida ---------- */
const IKON = { m2: ["enkel", { s: 5, z: 1, f: 0 }], m3: ["antal", { n: 6, s: 0, f: 2 }], m4: ["rot", { a: 0, f: 2, r: 1 }], m5: ["dubbel", { o: 1, s: 3, f: 2 }], m6: ["prickar", { d: 0b101110011 }], m7: ["linjer", { m: 0b110101 }], m8: ["ruta", { p: 1, q: 5 }], m9: ["klocka", { h: 1, g: 5 }] };
const ikon = m => IKON[m.id] ? GEN.cell({ type: IKON[m.id][0] }, IKON[m.id][1]) : m.id === "m1" ? "98 %" : "27 s";
const modCard = m => { const b = best(m.id), t = store.get("tr-" + m.id, null); return `<a class="mod" href="#${m.id}"><div class="ik"${IKON[m.id] ? "" : ' style="font-size:19px"'}>${ikon(m)}</div><div><h3>${m.nr}. ${esc(m.titel)}</h3><p>${esc(m.ingress)}</p>${b != null || t ? `<div class="st">${b != null ? `Quiz ${b}/6` : ""}${b != null && t ? " · " : ""}${t ? `${t.r} av ${t.n} rätt i träningen` : ""}</div>` : `<p>${m.tid}</p>`}</div></a>`; };
function startPage() {
  const p = GEN.build("enkel", { s: "lat", f: "lat" }, 2026), four = [p.ans, ...[0, 1, 2, 3, 4, 5].filter(i => i !== p.ans).slice(0, 3)].sort();
  main.innerHTML = `<section class="hero"><div class="wrap"><div><h1>Träna figurlogik inför Mensatestet</h1><p>Lär dig reglerna bakom matriserna, öva på hur många nya uppgifter du vill och gör hela övningsprov på 20 minuter.</p><div class="row"><a class="btn" href="#m1">Börja med modul 1</a><a class="btn ghost" href="#prov">Gör ett övningsprov</a></div></div>
<div class="spel">${GEN.matris(p)}<div class="opts">${four.map((i, k) => `<button type="button" class="opt" data-i="${i}" aria-label="Alternativ ${L[k]}"><b>${L[k]}</b>${GEN.cell(p, p.opts[i])}</button>`).join("")}</div><div class="fb" id="hf" aria-live="polite"><p><b>Vilken figur ska stå i den gula rutan?</b></p></div></div></div></section>
<div class="wrap facts"><div><b>10</b><span>moduler</span></div><div><b>60</b><span>quizfrågor</span></div><div><b>Obegränsat</b><span>antal träningsuppgifter</span></div><div><b>45 på 20 min</b><span>övningsprov</span></div><div><b>${M.filter(klar).length} av 10</b><span>klarade quiz</span></div></div>
<section class="wrap"><h2>Moduler</h2><div class="mods">${M.map(modCard).join("")}</div></section>
<section class="people"><div class="wrap"><h2>Människorna bakom idéerna</h2><p>Psykologer som ville mäta tänkande och matematiker vars idéer blev regler i figurtest.</p><div class="pgrid">${KURS.personer.map(p => `<article class="person"><div class="who"><div class="ini" aria-hidden="true">${p.ini}</div><div><h3>${esc(p.namn)}</h3><div class="yr">${esc(p.ar)}</div></div></div><div class="f">${esc(p.f)}</div><p>${esc(p.t)}</p><p><a href="#${p.mod}">Till modul ${p.mod.slice(1)}</a></p></article>`).join("")}</div></div></section>`;
  $$(".spel .opt").forEach(b => b.onclick = () => { const i = +b.dataset.i, ok = i === p.ans; $$(".spel .opt").forEach(x => { x.disabled = true; x.classList.toggle("right", +x.dataset.i === p.ans); x.classList.toggle("wrong", x === b && !ok); }); $("#hf").innerHTML = `<p><b>${ok ? "Rätt." : "Inte riktigt."}</b></p>${regler(p)}`; });
}
function modulesPage() { main.innerHTML = `<section class="mhead"><div class="wrap"><h1>Alla moduler</h1><p>Ta dem i ordning. Modul 9 bygger på alla tidigare.</p></div></section><div class="wrap"><div class="mods">${M.map(modCard).join("")}<a class="mod" href="#python"><div class="ik">Py</div><div><h3>Python (frivillig)</h3><p>${esc(PY.ingress)}</p></div></a></div></div>`; }

/* ---------- modulsida ---------- */
const TABS = [["teori", "Teori"], ["ex", "Genomgång"], ["lab", "Labb"], ["trana", "Träna"], ["quiz", "Quiz"]];
function modulePage(m) {
  const i = M.indexOf(m), prev = M[i - 1], next = M[i + 1];
  main.innerHTML = `<section class="mhead"><div class="wrap"><p class="meta">Modul ${m.nr} av ${M.length} · ${m.tid}</p><h1>${esc(m.titel)}</h1><p>${esc(m.ingress)}</p></div></section>
<div class="tabs"><div class="wrap" role="tablist">${TABS.map(t => `<button role="tab" data-t="${t[0]}">${t[1]}</button>`).join("")}</div></div><div class="wrap">
<div class="pane" data-p="teori"><div class="goals"><h3>Efter modulen ska du kunna</h3><ul>${m.mal.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>${m.teori}<p><button class="btn" data-go="ex">Vidare till genomgången</button></p></div>
<div class="pane" data-p="ex"><h2>Genomgång</h2><p>Lös uppgiften först. Öppna sedan lösningen och jämför med hur du tänkte.</p>${m.ex.map((e, k) => { const p = GEN.build(e[0], e[1], e[2]); return `<section class="ex"><h3>Exempel ${m.nr}.${k + 1}</h3><div class="task"><div>${GEN.matris(p)}</div><div>${optHTML(p).replace(/<button type="button"/g, '<button type="button" disabled')}<details><summary>Visa lösningen</summary>${regler(p)}<p>Rätt svar är <b>${L[p.ans]}</b>.</p></details></div></div></section>`; }).join("")}<p><button class="btn" data-go="lab">Vidare till labben</button></p></div>
<div class="pane" data-p="lab"><div class="lab" id="labb"></div><p><button class="btn" data-go="trana">Vidare till träningen</button></p></div>
<div class="pane" data-p="trana"><div id="tr"></div></div>
<div class="pane" data-p="quiz"><h2>Quiz</h2><p>Sex frågor. Fem rätt räknas som godkänt.</p><form id="quiz"></form></div>
<nav class="row" style="justify-content:space-between;padding:14px 0 40px;border-top:1px solid var(--line)">${prev ? `<a class="btn ghost" href="#${prev.id}">← Modul ${prev.nr}</a>` : `<a class="btn ghost" href="#start">← Start</a>`}${next ? `<a class="btn" href="#${next.id}">Modul ${next.nr} →</a>` : `<a class="btn" href="#prov">Till provet →</a>`}</nav></div>`;
  $$("[data-demo]").forEach(f => { const d = JSON.parse(f.dataset.demo); f.insertAdjacentHTML("afterbegin", GEN.matris(GEN.build(d.typ, d.regler, d.fro), true)); });
  const gjort = {}, show = t => {
    $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.t === t)); $$(".pane").forEach(p => p.hidden = p.dataset.p !== t); store.set("tab-" + m.id, t);
    if (gjort[t]) return; gjort[t] = 1;
    if (t === "lab") LAB[m.lab]($("#labb"), m); if (t === "trana") trana($("#tr"), m);
  };
  $$(".tabs button").forEach(b => b.onclick = () => show(b.dataset.t));
  $$("[data-go]").forEach(b => b.onclick = () => { show(b.dataset.go); scrollTo(0, $(".tabs").offsetTop - 56); });
  quiz(m); show(store.get("tab-" + m.id, "teori"));
}
function quiz(m) {
  const f = $("#quiz"), Q = m.quiz.map((q, k) => { const R = GEN.rng(m.nr * 100 + k * 7), o = R.shuffle([1, 2, 3, 4]); return { q: q[0], alt: o.map(i => q[i]), r: o.indexOf(1), f: q[5] }; });
  f.innerHTML = Q.map((q, k) => `<fieldset class="q"><legend>${k + 1}. ${esc(q.q)}</legend>${q.alt.map((a, j) => `<label><input type="radio" name="q${k}" value="${j}"><span>${esc(a)}</span></label>`).join("")}<p class="f" hidden></p></fieldset>`).join("") + `<div class="row"><button class="btn" type="submit">Rätta</button><button class="btn ghost" type="button" id="qr">Börja om</button><span class="score" id="qs" aria-live="polite"></span></div>`;
  f.onsubmit = e => { e.preventDefault(); let n = 0; Q.forEach((q, k) => { const fs = $$("fieldset", f)[k], v = $(`input[name=q${k}]:checked`, f), ok = v && +v.value === q.r; n += ok ? 1 : 0; $$("label", fs).forEach((l, j) => { l.classList.toggle("right", j === q.r); l.classList.toggle("wrong", !!v && +v.value === j && j !== q.r); }); const fb = $(".f", fs); fb.hidden = false; fb.innerHTML = `<b>${ok ? "Rätt." : v ? "Inte riktigt." : "Inte besvarad."}</b> ${esc(q.f)}`; }); if (n > (best(m.id) ?? -1)) store.set("quiz-" + m.id, n); $("#qs").textContent = `${n} av 6 rätt${n >= 5 ? " – godkänt!" : ""}`; };
  $("#qr").onclick = () => { f.reset(); $$("label", f).forEach(l => l.classList.remove("right", "wrong")); $$(".f", f).forEach(x => x.hidden = true); $("#qs").textContent = ""; };
}

/* ---------- träning ---------- */
function trana(el, m) {
  const blandat = !GEN.B[m.id], key = "tr-" + m.id; let niva = store.get("niva-" + m.id, 1), svit = 0, fel = 0, p, t0, svarat;
  el.innerHTML = `<h2>Träna${blandat ? " blandat" : ""}</h2><p>Nya uppgifter varje gång. Tre rätt i rad höjer nivån, två fel i rad sänker den.</p><div class="row"><div class="seg" role="group" aria-label="Nivå">${[1, 2, 3].map(n => `<button type="button" data-n="${n}">Nivå ${n}</button>`).join("")}</div></div><div class="stat" id="ts"></div><div id="tu"></div>`;
  const stat = () => { const s = store.get(key, { n: 0, r: 0, t: 0 }); $("#ts").innerHTML = `<span><b>${s.r}</b> av <b>${s.n}</b> rätt</span>${s.n ? `<span>Snitt <b>${Math.round(s.t / s.n)} s</b> per uppgift</span>` : ""}<span>Svit <b>${svit}</b></span>`; $$(".seg button", el).forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === niva)); };
  const ny = scroll => {
    p = blandat ? GEN.mix(m.id === "m1" ? niva : niva + 2, fro()) : GEN.ge(m.id, niva, fro()); t0 = Date.now(); svarat = false;
    $("#tu").innerHTML = `<div class="task"><div>${GEN.matris(p)}</div><div>${optHTML(p)}<div id="tf" aria-live="polite"></div></div></div>`;
    $$("#tu .opt").forEach(b => b.onclick = () => svara(+b.dataset.i)); stat(); if (scroll) scrollTo(0, $("#ts").getBoundingClientRect().top + scrollY - 116);
  };
  const svara = i => {
    if (svarat) return; svarat = true; const s = store.get(key, { n: 0, r: 0, t: 0 }), ok = i === p.ans, sek = Math.min(180, (Date.now() - t0) / 1000); s.n++; s.t += sek; let bytt = "";
    if (ok) { s.r++; svit++; fel = 0; if (svit % 3 === 0 && niva < 3) { niva++; bytt = ` Du går upp till nivå ${niva}.`; } } else { svit = 0; if (++fel >= 2 && niva > 1) { niva--; fel = 0; bytt = ` Vi går ner till nivå ${niva}.`; } }
    store.set(key, s); store.set("niva-" + m.id, niva); visaRatt($("#tu"), p, i); stat();
    $("#tf").innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><p><b>${ok ? "Rätt" : `Fel, rätt svar är ${L[p.ans]}`}</b> på ${Math.round(sek)} s.${bytt}</p>${regler(p)}</div><button class="btn" id="tn">Nästa uppgift</button>`; $("#tn").onclick = () => ny(true); $("#tn").focus({ preventScroll: true });
    if ($("#tn").getBoundingClientRect().bottom > innerHeight) $("#tn").scrollIntoView({ block: "end" });
  };
  $$(".seg button", el).forEach(b => b.onclick = () => { niva = +b.dataset.n; svit = fel = 0; store.set("niva-" + m.id, niva); ny(); });
  const kb = e => { if (el.closest(".pane").hidden || e.ctrlKey || e.metaKey || e.altKey) return; const i = L.toLowerCase().indexOf(e.key.toLowerCase()); if (e.key.length === 1 && i >= 0) svara(i); };
  addEventListener("keydown", kb); rensa.push(() => removeEventListener("keydown", kb)); ny();
}

/* ---------- övningsprov ---------- */
const FORMER = { kort: [15, 400, "Kort prov", "15 uppgifter på 6 min 40 s"], hel: [45, 1200, "Helt prov", "45 uppgifter på 20 minuter"], lugn: [15, 0, "Utan klocka", "15 uppgifter i egen takt"] };
function provPage() {
  const x = store.get("prov", null); if (x && !x.slut) return provKor(x);
  const h = store.get("historik", []);
  main.innerHTML = `<section class="mhead"><div class="wrap"><h1>Övningsprov</h1><p>Uppgifterna blir svårare efter hand, som i ett riktigt figurtest. Du kan hoppa över och gå tillbaka.</p></div></section><div class="wrap"><div class="mods" style="margin-bottom:14px">${Object.entries(FORMER).map(([k, f]) => `<div class="box" style="margin:0"><h3 style="margin-top:0">${f[2]}</h3><p>${f[3]}</p><button class="btn blue" data-f="${k}">Starta</button></div>`).join("")}</div>
<p class="note">Provet ger antal rätt och en analys per regel. Det ger inget IQ-värde, eftersom uppgifterna inte är normerade mot en befolkning.</p>
${h.length ? `<h2>Dina prov</h2><table><thead><tr><th>Datum</th><th>Prov</th><th>Rätt</th><th>Tid</th></tr></thead><tbody>${h.slice(-12).reverse().map(r => `<tr><td>${esc(r.d)}</td><td>${esc(FORMER[r.f][2])}</td><td><b>${+r.r}</b> av ${+r.n}</td><td>${mm(+r.t)}</td></tr>`).join("")}</tbody></table>` : ""}</div>`;
  $$("[data-f]").forEach(b => b.onclick = () => { const f = b.dataset.f, n = FORMER[f][0], x = { f, fro: fro(), n, start: Date.now(), svar: Array(n).fill(null), flagg: [], nu: 0, slut: 0 }; store.set("prov", x); provKor(x); scrollTo(0, 0); });
}
function provKor(x) {
  const U = GEN.prov(x.n, x.fro), T = FORMER[x.f][1], spar = () => store.set("prov", x); let sluta = false;
  const kvar = () => T ? T - (Date.now() - x.start) / 1000 : (Date.now() - x.start) / 1000;
  if (T && kvar() <= 0) return lamna(x, U, true);
  main.innerHTML = `<div class="pbar"><div class="wrap row"><b id="pn"></b><span class="klocka" id="pk" role="timer"></span><button class="btn ghost" id="pl">Lämna in</button></div></div><div class="wrap" style="padding-block:14px 40px"><div id="ps" hidden class="fb"></div><div id="pu"></div><div class="row" style="margin:16px 0"><button class="btn ghost" id="pb">Föregående</button><button class="btn ghost" id="pf"></button><button class="btn" id="pf2">Nästa</button></div><div class="nums" id="pg"></div><p class="note">Fylld ruta är besvarad och gul är markerad.</p></div>`;
  const rita = () => {
    const p = U[x.nu]; $("#pn").textContent = `${x.nu + 1} av ${x.n}`;
    $("#pu").innerHTML = `<div class="task"><div>${GEN.matris(p)}</div><div>${optHTML(p)}</div></div>`;
    $$("#pu .opt").forEach((b, i) => { b.classList.toggle("vald", x.svar[x.nu] === i); b.setAttribute("aria-pressed", x.svar[x.nu] === i); b.onclick = () => val(i); });
    $("#pf").textContent = x.flagg.includes(x.nu) ? "Avmarkera" : "Markera"; $("#pb").disabled = !x.nu; $("#pf2").disabled = x.nu === x.n - 1;
    $("#pg").innerHTML = x.svar.map((s, i) => `<button type="button" data-i="${i}" aria-label="Uppgift ${i + 1}${s != null ? ", besvarad" : ""}${x.flagg.includes(i) ? ", markerad" : ""}" class="${s != null ? "sv" : ""} ${x.flagg.includes(i) ? "fl" : ""} ${i === x.nu ? "nu" : ""}">${i + 1}</button>`).join("");
    $$("#pg button").forEach(b => b.onclick = () => ga(+b.dataset.i));
  };
  const ga = i => { if (i < 0 || i >= x.n) return; x.nu = i; spar(); rita(); scrollTo(0, 0); }, val = i => { x.svar[x.nu] = x.svar[x.nu] === i ? null : i; spar(); rita(); };
  const klart = auto => { if (sluta) return; sluta = true; stopp(); lamna(x, U, auto); };
  $("#pb").onclick = () => ga(x.nu - 1); $("#pf2").onclick = () => ga(x.nu + 1);
  $("#pf").onclick = () => { x.flagg = x.flagg.includes(x.nu) ? x.flagg.filter(i => i !== x.nu) : [...x.flagg, x.nu]; spar(); rita(); };
  $("#pl").onclick = () => { const o = x.svar.filter(s => s == null).length, b = $("#ps"); b.hidden = false; b.innerHTML = `<p><b>Lämna in provet?</b> ${o ? `${o} ${o === 1 ? "uppgift är obesvarad" : "uppgifter är obesvarade"}.` : "Alla uppgifter är besvarade."}</p><div class="row" style="margin-top:10px"><button class="btn blue" id="pj">Lämna in</button><button class="btn ghost" id="pne">Fortsätt</button><button class="btn ghost" id="pa">Avbryt provet</button></div>`; scrollTo(0, 0); $("#pj").onclick = () => klart(false); $("#pne").onclick = () => b.hidden = true; $("#pa").onclick = () => { stopp(); store.del("prov"); provPage(); }; };
  const tick = () => { const k = kvar(), e = $("#pk"); if (!e) return; e.textContent = mm(k); e.classList.toggle("brads", !!T && k < 60); if (T && k <= 0) klart(true); };
  const iv = setInterval(tick, 500), kb = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const i = L.toLowerCase().indexOf(e.key.toLowerCase()); if (e.key.length === 1 && i >= 0) val(i); else if (e.key === "ArrowRight") ga(x.nu + 1); else if (e.key === "ArrowLeft") ga(x.nu - 1); };
  const stopp = () => { clearInterval(iv); removeEventListener("keydown", kb); }; addEventListener("keydown", kb); rensa.push(stopp); rita(); tick();
}
function lamna(x, U, auto) {
  const T = FORMER[x.f][1], t = Math.min(T || Infinity, (Date.now() - x.start) / 1000), r = U.filter((p, i) => x.svar[i] === p.ans).length, d = new Date();
  x.slut = 1; store.set("prov", x); store.set("historik", [...store.get("historik", []), { d: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, f: x.f, r, n: x.n, t }].slice(-60));
  const per = M.filter(m => GEN.B[m.id]).map(m => { const I = U.map((p, i) => [p, i]).filter(([p]) => p.mod === m.id); return { m, n: I.length, r: I.filter(([p, i]) => x.svar[i] === p.ans).length }; }).filter(a => a.n), sv = [...per].sort((a, b) => a.r / a.n - b.r / b.n)[0], obes = x.svar.filter(s => s == null).length;
  main.innerHTML = `<section class="mhead"><div class="wrap"><p class="meta">${esc(FORMER[x.f][2])}${auto ? " · tiden gick ut" : ""}</p><h1>${r} av ${x.n} rätt</h1><p>Tid ${mm(t)}. ${obes ? `${obes} obesvarade.` : "Alla besvarade."}</p></div></section><div class="wrap"><h2>Rätt per regel</h2>${per.map(a => `<div class="rb"><a href="#${a.m.id}">${esc(a.m.titel)}</a><i><u style="width:${100 * a.r / a.n}%"></u></i><b>${a.r}/${a.n}</b></div>`).join("")}
${sv && sv.r < sv.n ? `<div class="box tip"><h4>Träna härnäst</h4><p>Lägst andel rätt fick du i <a href="#${sv.m.id}">modul ${sv.m.nr}, ${esc(sv.m.titel.toLowerCase())}</a>. Med få uppgifter per regel kan slumpen spela in, så jämför gärna flera prov.</p></div>` : ""}
<h2>Gå igenom uppgifterna</h2><div class="nums" id="rg">${U.map((p, i) => `<button type="button" data-i="${i}" class="${x.svar[i] === p.ans ? "r" : "w"}" aria-label="Uppgift ${i + 1}, ${x.svar[i] === p.ans ? "rätt" : x.svar[i] == null ? "obesvarad" : "fel"}">${i + 1}${x.svar[i] === p.ans ? "✓" : ""}</button>`).join("")}</div><div id="ru" aria-live="polite"></div><p style="margin:26px 0 40px"><button class="btn blue" id="rn">Nytt prov</button></p></div>`;
  const vis = i => { const p = U[i]; $$("#rg button").forEach((b, k) => b.classList.toggle("nu", k === i)); $("#ru").innerHTML = `<h3>Uppgift ${i + 1}</h3><div class="task"><div>${GEN.matris(p, true)}</div><div>${optHTML(p)}<div class="fb"><p><b>${x.svar[i] == null ? "Obesvarad." : `Du svarade ${L[x.svar[i]]}.`} Rätt svar är ${L[p.ans]}.</b></p>${regler(p)}</div></div></div>`; visaRatt($("#ru"), p, x.svar[i]); };
  $$("#rg button").forEach(b => b.onclick = () => vis(+b.dataset.i)); const f = U.findIndex((p, i) => x.svar[i] !== p.ans); vis(f < 0 ? 0 : f); $("#rn").onclick = () => { provPage(); scrollTo(0, 0); }; scrollTo(0, 0);
}

/* ---------- plan ---------- */
function planPage() {
  const g = store.get("plan", {});
  main.innerHTML = `<section class="mhead"><div class="wrap"><h1>Fyraveckorsplan</h1><p>Fem pass i veckan, 30 till 60 minuter var. <b id="pc"></b></p></div></section><div class="wrap plan">${PLAN.map((v, i) => `<h2>${v[0]}</h2>${v[1].map((s, j) => `<label><input type="checkbox" id="pl-${i}-${j}"${g[i + "-" + j] ? " checked" : ""}><span>${esc(s[1])}</span><a href="#${s[0]}">Öppna</a></label>`).join("")}`).join("")}<p class="note" style="padding-bottom:30px">Korta pass ofta ger mer än långa pass sällan. Hoppar du över en dag fortsätter du bara där du var.</p></div>`;
  const n = () => $("#pc").textContent = `${$$(".plan input:checked").length} av 20 pass klara.`; n();
  $$(".plan input").forEach(c => c.onchange = () => { g[c.id.slice(3)] = c.checked; store.set("plan", g); n(); });
}

/* ---------- Python ---------- */
let pyo = null, pyl = null;
function loadPy(st) {
  if (pyo) return Promise.resolve(pyo); if (pyl) return pyl; st("Hämtar Python …");
  pyl = new Promise((res, rej) => { const s = document.createElement("script"), u = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"; s.src = u + "pyodide.js"; s.onload = async () => { try { pyo = await loadPyodide({ indexURL: u }); res(pyo); } catch (e) { rej(e); } }; s.onerror = () => rej(new Error("Python kunde inte hämtas. Kontrollera nätverket.")); document.head.appendChild(s); });
  pyl.catch(() => pyl = null); return pyl;
}
function pythonPage() {
  main.innerHTML = `<section class="mhead"><div class="wrap"><h1>Reglerna i Python</h1><p>${esc(PY.ingress)}</p></div></section><div class="wrap py">${PY.intro}<p class="note" id="pys" aria-live="polite"></p>${PY.uppgifter.map((p, k) => `<section class="lab"><h3 style="margin-top:0">${k + 1}. ${esc(p.titel)}</h3><p>${esc(p.text)} <a href="#${p.mod}">Teori i modul ${p.mod.slice(1)}</a></p><textarea id="${p.id}-kod" aria-label="Kod för ${esc(p.titel)}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea><div class="row" style="margin:8px 0"><button class="btn blue" data-run="${p.id}">Kör</button><button class="btn ghost" data-re="${p.id}">Återställ</button></div><pre class="out" id="${p.id}-ut" aria-live="polite"></pre><details><summary>Visa lösningsförslag</summary><pre class="out">${esc(p.losning)}</pre></details></section>`).join("")}</div>`;
  const st = t => { const e = $("#pys"); if (e) e.textContent = t; };
  PY.uppgifter.forEach(p => { const t = $(`#${p.id}-kod`); t.value = store.get("py-" + p.id, p.start); t.oninput = () => store.set("py-" + p.id, t.value); });
  $$("[data-re]").forEach(b => b.onclick = () => { const p = PY.uppgifter.find(x => x.id === b.dataset.re); $(`#${p.id}-kod`).value = p.start; store.del("py-" + p.id); });
  $$("[data-run]").forEach(b => b.onclick = async () => { const id = b.dataset.run, ut = $(`#${id}-ut`), kod = $(`#${id}-kod`).value; ut.textContent = "Kör …"; b.disabled = true; try { const py = await loadPy(st); st("Python är redo."); let o = ""; py.setStdout({ batched: s => o += s + "\n" }); py.setStderr({ batched: s => o += s + "\n" }); await py.runPythonAsync(kod); ut.textContent = o || "(ingen utskrift)"; } catch (e) { ut.textContent = String(e.message || e).trim().split("\n").slice(-5).join("\n"); } b.disabled = false; });
}

/* ---------- om ---------- */
function omPage() {
  main.innerHTML = `<section class="mhead"><div class="wrap"><h1>Om kursen</h1><p>Ungefär 20 till 25 timmar, fördelat på fyra veckor.</p></div></section><div class="wrap">
<h2>För vem</h2><p>För dig som är nyfiken på Mensas test och vill veta vad du möter. Inga förkunskaper behövs.</p>
<h2>Så arbetar du</h2><ol><li>Läs teorin och studera de lösta matriserna.</li><li>Lös exemplen i genomgången innan du öppnar lösningen.</li><li>Bygg egna matriser i labben. Den som kan bygga en regel känner igen den.</li><li>Träna tills du klarar nivå 3 med lugn.</li><li>Gör quizet och gå vidare. Ta ett övningsprov i veckan.</li></ol>
<h2>Så skapas uppgifterna</h2><p>Varje uppgift slumpas fram ur regler. Kursen prövar sedan alla regler den känner till, både radvis och kolumnvis, och kastar uppgiften om de ger olika svar. Därför finns det alltid ett svar som är rätt enligt kursens regler. Riktiga test kan ha andra regler, andra figurer och ett annat antal alternativ.</p>
<h2>Vad kursen inte är</h2><p>Den är fristående från Mensa, innehåller inga uppgifter från deras test och mäter inte IQ. Det gör bara ett övervakat och normerat test.</p>
<h2>Läs mer</h2><ul><li><a href="https://mensa.se/intelligenstest/fragor-och-svar-om-intelligenstest/">Mensa Sverige: frågor och svar om testet</a></li><li>Carpenter, P. A., Just, M. A. &amp; Shell, P. (1990). What one intelligence test measures. <i>Psychological Review</i>.</li><li><a href="https://ecommons.cornell.edu/server/api/core/bitstreams/4fbba765-0d9c-4940-8492-66fecaca5227/content">Hausknecht m.fl.: metaanalys av övningseffekter</a></li><li><a href="https://www.gwern.net/doc/iq/2018-scharfen.pdf">Scharfen m.fl. (2018): metaanalys av omtest</a></li><li><a href="https://eric.ed.gov/?id=EJ927466">Freund &amp; Holling (2011): träning på figurmatriser</a></li></ul>
<h2>Ditt framsteg</h2><p>Allt sparas bara i den här webbläsaren.</p><p><button class="btn ghost" id="ra">Nollställ mitt framsteg</button> <span id="rm" aria-live="polite"></span></p></div>`;
  let s = 0; $("#ra").onclick = () => { if (!s) { s = 1; $("#ra").textContent = "Tryck igen för att radera allt"; return; } Object.keys(mem).forEach(k => delete mem[k]); try { Object.keys(localStorage).filter(k => k.startsWith("figur-")).forEach(k => localStorage.removeItem(k)); } catch (e) { } s = 0; $("#ra").textContent = "Nollställ mitt framsteg"; $("#rm").textContent = "Framsteget är nollställt."; };
}

/* ---------- routing ---------- */
function route() {
  rensa.forEach(f => f()); rensa = [];
  const h = location.hash.slice(1) || "start", m = M.find(x => x.id === h);
  m ? modulePage(m) : ({ python: pythonPage, om: omPage, moduler: modulesPage, prov: provPage, plan: planPage }[h] || startPage)();
  $$(".top nav a").forEach(a => a.getAttribute("href") === "#" + h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = (m ? `${m.nr}. ${m.titel} – Figurlogik` : "Figurlogik – träna inför Mensatestet"); scrollTo(0, 0);
}
addEventListener("hashchange", route); route();
}

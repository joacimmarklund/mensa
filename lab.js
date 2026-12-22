/* Labbar: regler (bygg egen matris), bool (ELLER/OCH/XOR), skala (percentil och IQ), tid (tidsplan). */
const LAB = {
regler(el, m) {
  let typ = m.typer[0], regler = {}, fro = 1, svar = true;
  const init = () => { regler = {}; const g = GEN.B[m.id] && GEN.B[m.id].flat().find(t => t[0] === typ); Object.assign(regler, g ? g[1] : {}); };
  init();
  el.innerHTML = `<h3>Bygg din egen matris</h3><p>Välj en regel för varje egenskap och se hur matrisen ändras. Pröva att kombinera två regler.</p><div class="ctl" id="lc"></div><div class="task"><div id="lm"></div><div><div class="row"><button class="btn" id="ln">Slumpa ny</button><button class="btn ghost" id="ls">Dölj svaret</button></div><div class="fb" id="lt" aria-live="polite"></div></div></div>`;
  const $ = s => el.querySelector(s);
  const ctl = () => {
    $("#lc").innerHTML = `<label>Figurtyp<select id="lab-typ">${m.typer.map(t => `<option value="${t}"${t === typ ? " selected" : ""}>${GEN.T[t].namn}</option>`).join("")}</select></label>` + GEN.T[typ].at.map(k => `<label>${GEN.A[k].namn}<select id="lab-${k}" data-k="${k}">${GEN.RULES[GEN.A[k].kind].map(r => `<option value="${r}"${(regler[k] || (GEN.A[k].kind === "mask" ? "join" : "const")) === r ? " selected" : ""}>${GEN.RN[r]}</option>`).join("")}</select></label>`).join("");
    $("#lab-typ").onchange = e => { typ = e.target.value; init(); ctl(); rita(); };
    el.querySelectorAll("[data-k]").forEach(s => s.onchange = () => { regler[s.dataset.k] = s.value; rita(); });
  };
  const rita = () => {
    GEN.T[typ].at.forEach(k => { if (GEN.A[k].kind === "mask" && !regler[k]) regler[k] = "join"; });
    let p; try { p = GEN.build(typ, regler, fro * 7717, true); } catch (e) { $("#lm").innerHTML = ""; $("#lt").innerHTML = "<p>Den kombinationen gick inte att bygga. Välj en annan regel.</p>"; return; }
    $("#lm").innerHTML = GEN.matris(p, svar);
    $("#lt").innerHTML = (p.fork.length ? `<p><b>Reglerna i matrisen</b></p><ul>${svar ? p.fork.map(f => `<li>${f}</li>`).join("") : "<li>Lista ut dem själv och visa sedan svaret.</li>"}</ul>` : "<p>Inget ändras. Välj minst en regel.</p>") + (p.tvetydig.length ? `<p style="margin-top:8px"><b>Obs:</b> här går det att tolka ${p.tvetydig.map(k => GEN.A[k].namn.toLowerCase()).join(" och ")} på mer än ett sätt. Träningen och proven använder aldrig sådana uppgifter.</p>` : "");
    $("#ls").textContent = svar ? "Dölj svaret" : "Visa svaret";
  };
  $("#ln").onclick = () => { fro = Math.floor(Math.random() * 1e6); rita(); };
  $("#ls").onclick = () => { svar = !svar; rita(); };
  ctl(); rita();
},
bool(el, m) {
  let a = 0b10111, b = 0b110110; const N = ["Över", "Höger", "Under", "Vänster", "Diagonal ner", "Diagonal upp", "Lodrät", "Vågrät"];
  el.innerHTML = `<h3>Tänd och släck linjer</h3><p>Ändra ruta 1 och ruta 2. Förutsäg de tre resultaten innan du tittar.</p><p><b>Ruta 1</b></p><div class="chips" data-w="a"></div><p><b>Ruta 2</b></p><div class="chips" data-w="b"></div><div class="bool" id="bb"></div><div id="rl"></div>`;
  const rita = () => {
    el.querySelectorAll(".chips").forEach(c => { const v = c.dataset.w === "a" ? a : b; c.innerHTML = N.map((n, i) => `<button type="button" data-i="${i}" aria-pressed="${!!(v >> i & 1)}">${n}</button>`).join(""); c.querySelectorAll("button").forEach(x => x.onclick = () => { const i = +x.dataset.i; if (c.dataset.w === "a") a ^= 1 << i; else b ^= 1 << i; rita(); c.querySelector(`[data-i="${i}"]`).focus(); }); });
    el.querySelector("#bb").innerHTML = [["Ruta 1", a], ["Ruta 2", b], ["ELLER", a | b], ["OCH", a & b], ["XOR", a ^ b]].map(([n, v]) => `<figure><svg viewBox="-42 -42 84 84" role="img" aria-label="${n}: ${N.filter((_, i) => v >> i & 1).join(", ") || "tom"}">${GEN.segs(v)}</svg>${n}</figure>`).join("");
  };
  rita(); const r = el.querySelector("#rl"); r.className = "ex"; r.style.marginTop = "24px"; LAB.regler(r, m);
},
skala(el) {
  const inv = p => { let lo = -6, hi = 6; for (let i = 0; i < 60; i++) { const z = (lo + hi) / 2; cdf(z) < p ? lo = z : hi = z; } return (lo + hi) / 2; };
  const cdf = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989422804 * Math.exp(-z * z / 2), q = d * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - q : q; };
  el.innerHTML = `<h3>Percentil och IQ-skala</h3><p>Dra i reglaget och se samma prestation på tre olika skalor.</p><div class="ctl"><label for="sp">Percentil: <b id="spv"></b><input type="range" id="sp" min="5" max="99.9" step="0.1" value="98"></label></div><svg class="kurva" viewBox="0 0 700 230" role="img" aria-label="Normalfördelning med markerad percentil" id="sk"></svg><div class="kp" id="sr"></div>`;
  const $ = s => el.querySelector(s), X = z => 350 + z * 95, Y = z => 190 - 165 * Math.exp(-z * z / 2);
  const rita = () => {
    const p = +$("#sp").value, z = inv(p / 100), P = []; for (let q = -3.5; q <= 3.5; q += .05) P.push(q);
    const line = a => a.map((q, i) => (i ? "L" : "M") + X(q).toFixed(1) + " " + Y(q).toFixed(1)).join(""), tail = [z, ...P.filter(q => q > z)];
    $("#spv").textContent = p.toFixed(1).replace(".", ",");
    $("#sk").innerHTML = `<path d="${line(tail)}L${X(3.5)} 190L${X(z)} 190Z" fill="var(--gul)"/><path d="${line(P)}" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M15 190H685M${X(z)} 190V${Math.min(Y(z), 175) - 14}" stroke="var(--ink)" stroke-width="2.5"/>` + [-3, -2, -1, 0, 1, 2, 3].map(q => `<text x="${X(q)}" y="214" text-anchor="middle" font-size="16" fill="var(--ink)">${100 + 15 * q}</text>`).join("");
    const nn = 100 / (100 - p);
    $("#sr").innerHTML = [15, 16, 24].map(s => `<div><b>${Math.round(100 + z * s)}</b><span>IQ med standardavvikelse ${s}</span></div>`).join("") + `<div><b>1 av ${nn < 10 ? nn.toFixed(1).replace(".", ",") : Math.round(nn)}</b><span>når minst så högt</span></div>`;
  };
  $("#sp").oninput = rita; rita();
},
tid(el) {
  el.innerHTML = `<h3>Vad lönar det sig att hoppa över?</h3><p>En förenklad modell av 45 uppgifter på 20 minuter. Den första tar kortast tid och den sista längst. Du ger upp en uppgift när din gräns är nådd.</p><div class="ctl"><label for="t1">Tid för uppgift 1: <b></b><input type="range" id="t1" min="4" max="20" value="8"></label><label for="t2">Tid för uppgift 45: <b></b><input type="range" id="t2" min="30" max="150" step="5" value="90"></label><label for="t3">Går vidare efter: <b></b><input type="range" id="t3" min="15" max="150" step="5" value="60"></label></div><div class="kp" id="tkpi"></div><p id="tt" aria-live="polite"></p>`;
  const $ = s => el.querySelector(s), sim = (a, b, g) => { let t = 0, l = 0, h = 0, i = 0; for (; i < 45; i++) { const n = a + (b - a) * (i / 44) ** 2, d = Math.min(n, g); if (t + d > 1200) break; t += d; n <= g ? l++ : h++; } return { l, h, e: 45 - i, t }; };
  const rita = () => {
    const [a, b, g] = ["t1", "t2", "t3"].map(i => { const e = $("#" + i); e.parentNode.querySelector("b").textContent = e.value + " s"; return +e.value; }), r = sim(a, b, g);
    let bg = 15, bl = -1; for (let x = 15; x <= 150; x += 5) { const s = sim(a, b, x); if (s.l > bl) { bl = s.l; bg = x; } }
    const gi = (r.h + r.e) / 6;
    $("#tkpi").innerHTML = `<div><b>${r.l}</b><span>lösta</span></div><div><b>${r.h}</b><span>överhoppade</span></div><div><b>${r.e}</b><span>hann du inte till</span></div><div><b>+${gi.toFixed(1).replace(".", ",")}</b><span>i snitt om du gissar på resten</span></div>`;
    $("#tt").textContent = r.l >= bl ? `Du löser så många som modellen tillåter (${bl}). ${r.t < 1190 ? "Du har " + Math.round(1200 - r.t) + " sekunder kvar till kontroll." : ""}` : `Med gränsen ${bg} sekunder hade du löst ${bl} i stället för ${r.l}.`;
  };
  el.querySelectorAll("input").forEach(i => i.oninput = rita); rita();
}
};

/* Uppgiftsgeneratorn: skapar 3x3-matriser från regler, kontrollerar att svaret är entydigt och ritar SVG.
   Alla uppgifter är egna och slumpas fram. Inget är hämtat från något riktigt test. */
globalThis.GEN = (() => {
  const rng = seed => { let a = seed >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    f.int = n => Math.floor(f() * n); f.pick = a => a[f.int(a.length)]; f.shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = f.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }; return f; };
  const mod = (x, n) => ((x % n) + n) % n;

  /* ---------- former ---------- */
  const poly = (n, r, off = -90) => Array.from({ length: n }, (_, i) => { const t = (off + 360 * i / n) * Math.PI / 180; return `${(r * Math.cos(t)).toFixed(2)},${(r * Math.sin(t)).toFixed(2)}`; }).join(" ");
  const star = r => Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .45 : r, t = (-90 + 36 * i) * Math.PI / 180; return `${(q * Math.cos(t)).toFixed(2)},${(q * Math.sin(t)).toFixed(2)}`; }).join(" ");
  const pts = (a, r) => a.map(([x, y]) => `${(x * r).toFixed(2)},${(y * r).toFixed(2)}`).join(" ");
  const SYM = ["cirkel", "kvadrat", "triangel", "stjärna", "sexhörning", "kors"];
  const ASYM = ["pil", "flagga", "vinkel", "halvmåne"];
  const FILL = ["#fff", "#9b9b9b", "#111"], FILLN = ["vit", "grå", "svart"], SIZEN = ["liten", "mellan", "stor"];
  const shape = (s, r, f, rot = 0, sw = 3) => {
    const st = `fill="${f}" stroke="#111" stroke-width="${sw}" stroke-linejoin="round"`, g = p => `<polygon points="${p}" ${st}/>`;
    let b;
    if (s === "cirkel") b = `<circle r="${r * .92}" ${st}/>`;
    else if (s === "kvadrat") b = g(pts([[-.82, -.82], [.82, -.82], [.82, .82], [-.82, .82]], r));
    else if (s === "triangel") b = g(pts([[0, -.95], [.98, .8], [-.98, .8]], r));
    else if (s === "stjärna") b = g(star(r * 1.1));
    else if (s === "sexhörning") b = g(poly(6, r, 0));
    else if (s === "kors") b = g(pts([[-.32, -.95], [.32, -.95], [.32, -.32], [.95, -.32], [.95, .32], [.32, .32], [.32, .95], [-.32, .95], [-.32, .32], [-.95, .32], [-.95, -.32], [-.32, -.32]], r));
    else if (s === "pil") b = g(pts([[0, -1], [.7, -.15], [.28, -.15], [.28, .95], [-.28, .95], [-.28, -.15], [-.7, -.15]], r));
    else if (s === "flagga") b = g(pts([[-.35, -1], [.8, -.5], [-.12, 0], [-.12, 1], [-.35, 1]], r));
    else if (s === "vinkel") b = g(pts([[-.6, -.95], [-.05, -.95], [-.05, .4], [.75, .4], [.75, .95], [-.6, .95]], r));
    else b = `<path d="M${-r} ${r * .3}A${r} ${r} 0 0 1 ${r} ${r * .3}Z" ${st}/>`;
    return rot ? `<g transform="rotate(${rot})">${b}</g>` : b;
  };
  const PER = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
  const SEG = ["M-30-30H30", "M30-30V30", "M30 30H-30", "M-30 30V-30", "M-30-30L30 30", "M30-30L-30 30", "M0-30V30", "M-30 0H30"];
  const segs = m => SEG.map((d, i) => m >> i & 1 ? `<path d="${d}" stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"/>` : "").join("");
  const cnt = m => { let c = 0; for (; m; m &= m - 1) c++; return c; };

  /* ---------- figurtyper: attribut och ritning ---------- */
  const A = {
    s: { namn: "Formen", n: 6, kind: "cat", t: v => SYM[v] }, a: { namn: "Figuren", n: 4, kind: "cat", t: v => ASYM[v] },
    o: { namn: "Ytterformen", n: 6, kind: "cat", t: v => SYM[v] }, z: { namn: "Storleken", n: 3, kind: "ord", t: v => SIZEN[v] },
    f: { namn: "Fyllningen", n: 3, kind: "ord", t: v => FILLN[v] }, n: { namn: "Antalet", n: 10, kind: "count", t: v => String(v) },
    r: { namn: "Riktningen", n: 8, kind: "cyc", vrid: 1, t: v => v * 45 + "°" }, h: { namn: "Visaren", n: 8, kind: "cyc", vrid: 1, t: v => v * 45 + "°" },
    g: { namn: "Pricken", n: 8, kind: "cyc", t: v => "plats " + (v + 1) }, p: { namn: "Den svarta rutan", n: 8, kind: "cyc", t: v => "plats " + (v + 1) },
    q: { namn: "Ringen", n: 8, kind: "cyc", t: v => "plats " + (v + 1) }, m: { namn: "Linjerna", kind: "mask", bits: 8 }, d: { namn: "Prickarna", kind: "mask", bits: 9 }
  };
  const dotAt = (k, r = 42) => `<circle cx="${PER[k][0] * r}" cy="${PER[k][1] * r}" r="6" fill="#111"/>`;
  const T = {
    enkel: { namn: "En figur", at: ["s", "z", "f"], draw: c => shape(SYM[c.s], [15, 25, 36][c.z], FILL[c.f]) },
    rot: { namn: "Vriden figur", at: ["a", "f", "r"], draw: c => shape(ASYM[c.a], 30, FILL[c.f], c.r * 45) },
    antal: { namn: "Flera figurer", at: ["n", "s", "f"], draw: c => { const rows = Math.ceil(c.n / 3); let o = ""; for (let i = 0; i < c.n; i++) { const y = Math.floor(i / 3), k = y === rows - 1 ? c.n - 3 * y : 3; o += `<g transform="translate(${(i % 3 - (k - 1) / 2) * 27} ${(y - (rows - 1) / 2) * 27})">${shape(SYM[c.s], 10, FILL[c.f], 0, 2.4)}</g>`; } return o; } },
    dubbel: { namn: "Figur i figur", at: ["o", "s", "f"], draw: c => shape(SYM[c.o], 41, "#fff") + `<g transform="translate(0 ${c.o === 2 ? 9 : 0})">${shape(SYM[c.s], 13, FILL[c.f], 0, 2.6)}</g>` },
    klocka: { namn: "Visare och prick", at: ["h", "g"], draw: c => `<circle r="29" fill="#fff" stroke="#111" stroke-width="3"/><g transform="rotate(${c.h * 45})"><path d="M0 8V-22" stroke="#111" stroke-width="5" stroke-linecap="round"/></g>${`<g transform="rotate(${c.g * 45})"><circle cy="-40" r="6" fill="#111"/></g>`}` },
    ruta: { namn: "Rörelse i rutnät", at: ["p", "q"], valid: c => c.p !== c.q, draw: c => `<path d="M-39-39H39V39H-39zM-13-39V39M13-39V39M-39-13H39M-39 13H39" fill="none" stroke="#111" stroke-width="2.4"/><rect x="${PER[c.p][0] * 26 - 11}" y="${PER[c.p][1] * 26 - 11}" width="22" height="22" fill="#111"/><circle cx="${PER[c.q][0] * 26}" cy="${PER[c.q][1] * 26}" r="7" fill="#fff" stroke="#111" stroke-width="3.4"/>` },
    linjer: { namn: "Linjer", at: ["m"], draw: c => segs(c.m) },
    prickar: { namn: "Prickmönster", at: ["d"], draw: c => { let o = ""; for (let i = 0; i < 9; i++) o += `<circle cx="${(i % 3 - 1) * 26}" cy="${(Math.floor(i / 3) - 1) * 26}" r="${c.d >> i & 1 ? 9 : 2}" fill="${c.d >> i & 1 ? "#111" : "#b5b5b5"}"/>`; return o; } },
    linprick: { namn: "Linjer och prick", at: ["m", "g"], draw: c => `<g transform="scale(.86)">${segs(c.m)}</g>${dotAt(c.g, 41)}` }
  };

  /* ---------- regler ---------- */
  const RULES = {
    cat: ["const", "row", "col", "lat"], ord: ["const", "row", "col", "prog", "lat"], cyc: ["const", "row", "prog", "lat"],
    count: ["const", "row", "prog", "lat", "add", "sub"], mask: ["join", "or", "diff", "xor", "and", "lat"]
  };
  const RN = { const: "Oförändrad", row: "Samma i raden", col: "Samma i kolumnen", prog: "Stegvis förändring", lat: "Fördelning av tre", add: "Addition", sub: "Subtraktion", join: "Läggs ihop", or: "Förening (ELLER)", diff: "Dras ifrån", xor: "Lika tar ut varandra (XOR)", and: "Bara det gemensamma (OCH)" };
  const OP = { join: (a, b) => a | b, or: (a, b) => a | b, diff: (a, b) => a & ~b, xor: (a, b) => a ^ b, and: (a, b) => a & b };
  const rows3 = f => [0, 1, 2].flatMap(f);
  function vals(rule, k, R) {
    const D = A[k];
    if (D.kind === "mask") {
      const N = D.bits, all = R.shuffle([...Array(N).keys()]), some = n => R.shuffle([...Array(N).keys()]).slice(0, n).reduce((m, i) => m | 1 << i, 0);
      if (rule === "lat") { const v = [some(2), some(3), some(3)]; const s = 1 + R.int(2); return rows3(i => [0, 1, 2].map(j => v[(j + i * s) % 3])); }
      if (rule === "const") { const v = some(3); return Array(9).fill(v); }
      return rows3(() => { let a, b, c, g = 0; do { a = some(2 + R.int(3)); b = some(1 + R.int(4)); if (rule === "diff") { a = some(3 + R.int(3)); b = 0; for (let i = 0; i < N; i++) if (a >> i & 1 && R() < .5) b |= 1 << i; } if (rule === "join") b &= ~a; c = OP[rule](a, b); g++; }
        while (g < 200 && (!a || !b || !c || a === b || ((rule === "or" || rule === "xor" || rule === "and") && (!(a & b) || !(a & ~b) || !(b & ~a))))); return [a, b, c]; });
    }
    const lo = D.kind === "count" ? 1 : 0, hi = D.n, dom = Array.from({ length: hi - lo }, (_, i) => i + lo), P = R.shuffle(dom);
    if (rule === "const") { const v = D.kind === "count" ? 2 + R.int(4) : P[0]; return Array(9).fill(v); }
    if (rule === "row") return rows3(i => [P[i], P[i], P[i]]);
    if (rule === "col") return rows3(() => P.slice(0, 3));
    if (rule === "lat") { const s = 1 + R.int(2), Q = D.kind === "count" ? R.shuffle([1, 2, 3, 4, 5, 6]) : P; return rows3(i => [0, 1, 2].map(j => Q[(j + i * s) % 3])); }
    if (rule === "add") return rows3(() => { const a = 1 + R.int(4), b = 1 + R.int(4); return [a, b, a + b]; });
    if (rule === "sub") return rows3(() => { const a = 4 + R.int(6), b = 1 + R.int(a - 1); return [a, b, a - b]; });
    if (D.kind === "ord") return R() < .5 ? rows3(() => [0, 1, 2]) : rows3(() => [2, 1, 0]);
    if (D.kind === "count") { const s = R.pick([1, 1, 2, -1, -2]), st = R.shuffle(dom.filter(v => v + 2 * s >= 1 && v + 2 * s <= 9)); return rows3(i => [0, 1, 2].map(j => st[i] + j * s)); }
    const s = R.pick(D.vrid ? [1, 2, 3, -1, -2, -3] : [1, 2, 3, -1, -2, -3]), st = R.shuffle(dom); return rows3(i => [0, 1, 2].map(j => mod(st[i] + j * s, 8)));
  }

  /* ---------- entydighetskontroll: prova alla rimliga regler, rad- och kolumnvis ---------- */
  function predict(v, k) {
    const D = A[k], out = new Map(), F = { "samma": (a, b) => a === b ? a : null };
    if (D.kind === "ord" || D.kind === "count") F["stegvis"] = (a, b) => { const c = 2 * b - a; return c >= (D.kind === "count" ? 1 : 0) && c < D.n ? c : null; };
    if (D.kind === "cyc") F["stegvis"] = (a, b) => mod(2 * b - a, D.n);
    if (D.kind === "count") { F["addition"] = (a, b) => a + b < 10 ? a + b : null; F["subtraktion"] = (a, b) => a - b > 0 ? a - b : null; }
    if (D.kind === "mask") { F["förening"] = (a, b) => a | b; F["xor"] = (a, b) => a ^ b; F["gemensamt"] = (a, b) => a & b; F["a minus b"] = (a, b) => a & ~b; F["b minus a"] = (a, b) => b & ~a; }
    for (const [dir, L] of [["rad", [[0, 1, 2], [3, 4, 5], [6, 7]]], ["kolumn", [[0, 3, 6], [1, 4, 7], [2, 5]]]]) {
      const [x, y, w] = L.map(l => l.map(i => v[i]));
      for (const n in F) if (F[n](x[0], x[1]) === x[2] && F[n](y[0], y[1]) === y[2]) { const c = F[n](w[0], w[1]); if (c !== null) out.set(dir + ": " + n, c); }
      const so = a => [...a].sort((p, q) => p - q).join();
      if (so(x) === so(y)) { const rest = [...x]; let ok = true; for (const e of w) { const i = rest.indexOf(e); if (i < 0) ok = false; else rest.splice(i, 1); } if (ok) out.set(dir + ": fördelning av tre", rest[0]); }
    }
    return out;
  }
  const entydig = (v, k) => { const p = [...predict(v, k).values()]; return p.length > 0 && p.every(x => x === v[8]); };

  /* ---------- förklaringar ---------- */
  const alt = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " och " + a[a.length - 1];
  function forklara(k, rule, v) {
    const D = A[k], N = D.namn, t = D.t, step = D.kind === "cyc" ? (d => d > 4 ? d - 8 : d)(mod(v[1] - v[0], 8)) : v[1] - v[0], svar = t ? ` Svaret: <b>${t(v[8])}</b>.` : "";
    if (rule === "row") return `${N} är densamma i hela raden.${svar}`;
    if (rule === "col") return `${N} är densamma i hela kolumnen.${svar}`;
    if (rule === "lat") return D.kind === "mask" ? `Samma tre mönster finns i varje rad, i olika ordning. Det som saknas i rad 3 är svaret.` : D.kind === "cyc" ? `${N} har samma tre lägen i varje rad, i olika ordning. Läget som saknas i rad 3 är svaret.` : `Varje rad har samma tre: ${alt([v[0], v[1], v[2]].map(t))}. Den som saknas i rad 3 är <b>${t(v[8])}</b>.`;
    if (rule === "add") return `Antalet i ruta 1 plus ruta 2 blir ruta 3: ${v[6]} + ${v[7]} = <b>${v[8]}</b>.`;
    if (rule === "sub") return `Antalet i ruta 1 minus ruta 2 blir ruta 3: ${v[6]} − ${v[7]} = <b>${v[8]}</b>.`;
    if (rule === "prog") {
      if (D.kind === "cyc") { const d = step > 0 ? "medurs" : "moturs", q = Math.abs(step); return D.vrid ? `${N} vrids ${q * 45}° ${d} för varje steg åt höger.` : `${N} flyttar ${q} steg ${d} längs kanten för varje ruta åt höger.`; }
      if (D.kind === "count") return `Antalet ${step > 0 ? "ökar" : "minskar"} med ${Math.abs(step)} per steg: ${v[6]}, ${v[7]}, <b>${v[8]}</b>.`;
      return `${N} går stegvis: ${t(v[6])}, ${t(v[7])}, <b>${t(v[8])}</b>.`;
    }
    const w = N.toLowerCase();
    return { join: `Lägg ruta 1 och ruta 2 ovanpå varandra. Då får du ruta 3.`, or: `Lägg ruta 1 och ruta 2 ovanpå varandra och behåll allt, även det som finns i båda.`, diff: `Ta ruta 1 och ta bort ${w} som finns i ruta 2.`, xor: `Lägg ihop ruta 1 och 2, men ta bort ${w} som finns i båda.`, and: `Behåll bara ${w} som finns i både ruta 1 och ruta 2.`, const: `${N} är likadan överallt.` }[rule];
  }

  /* ---------- bygg en uppgift ---------- */
  function build(type, rules, seed, fri) {
    const R = rng(seed), ty = T[type];
    for (let g = 0; g < 4000; g++) {
      const V = {}; for (const k of ty.at) V[k] = vals(rules[k] || "const", k, R);
      const cells = Array.from({ length: 9 }, (_, i) => Object.fromEntries(ty.at.map(k => [k, V[k][i]])));
      if (ty.valid && !cells.every(ty.valid)) continue;
      const amb = ty.at.filter(k => !entydig(V[k], k)); if (amb.length && !fri) continue;
      const key = c => ty.at.map(k => c[k]).join("|"), ans = cells[8], act = ty.at.filter(k => (rules[k] || "const") !== "const"), pas = ty.at.filter(k => !act.includes(k));
      const alts = {}; for (const k of ty.at) {
        const D = A[k], S = new Set();
        if (D.kind === "mask") { const [a, b] = [V[k][6], V[k][7]]; [a | b, a ^ b, a & b, a & ~b, b & ~a, V[k][5], V[k][2]].forEach(x => S.add(x)); for (let i = 0; i < 4; i++) S.add(ans[k] ^ 1 << R.int(D.bits)); S.delete(0); }
        else { V[k].forEach(x => S.add(x)); if (D.kind === "count") [-1, 1, 2, -2].forEach(e => { const x = ans[k] + e; if (x > 0 && x < 10) S.add(x); }); else for (let i = 0; i < 3; i++) S.add(R.int(D.n)); }
        S.delete(ans[k]); alts[k] = [...S];
      }
      const seen = new Set([key(ans)]), opts = [ans];
      for (let t = 0; t < 400 && opts.length < 6; t++) {
        const c = { ...ans }; for (const k of act) if (R() < .55 && alts[k].length) c[k] = R.pick(alts[k]);
        if (t > 60) for (const k of pas) if (R() < .4 && alts[k].length) c[k] = R.pick(alts[k]);
        if ((ty.valid && !ty.valid(c)) || seen.has(key(c))) continue; seen.add(key(c)); opts.push(c);
      }
      if (opts.length < 6) continue;
      const sh = R.shuffle(opts);
      return { type, rules, seed, cells, opts: sh, ans: sh.indexOf(ans), V, tvetydig: amb, fork: act.map(k => forklara(k, rules[k], V[k])) };
    }
    throw new Error("Kunde inte bygga " + type + " " + JSON.stringify(rules));
  }

  /* ---------- uppgiftsmallar per modul och nivå ---------- */
  const B = {
    m2: [[["enkel", { s: "row", f: "col" }], ["enkel", { s: "col", z: "row" }], ["antal", { s: "row", f: "col" }]], [["enkel", { s: "row", z: "col", f: "col" }], ["dubbel", { o: "row", s: "col" }], ["antal", { s: "col", n: "row" }]], [["dubbel", { o: "row", s: "col", f: "row" }], ["dubbel", { o: "col", s: "row", f: "col" }], ["enkel", { s: "col", z: "row", f: "col" }]]],
    m3: [[["enkel", { z: "prog", s: "row" }], ["antal", { n: "prog" }], ["enkel", { f: "prog", s: "row" }]], [["antal", { n: "prog", s: "row" }], ["antal", { n: "prog", f: "prog" }], ["enkel", { z: "prog", f: "row", s: "row" }]], [["antal", { n: "prog", s: "col", f: "row" }], ["enkel", { z: "prog", f: "prog", s: "row" }], ["antal", { n: "prog", f: "prog", s: "row" }]]],
    m4: [[["rot", { r: "prog" }], ["klocka", { h: "prog", g: "row" }]], [["rot", { r: "prog", a: "row" }], ["rot", { r: "prog", f: "prog" }]], [["klocka", { h: "prog", g: "prog" }], ["rot", { r: "prog", a: "row", f: "prog" }]]],
    m5: [[["enkel", { s: "lat" }], ["antal", { n: "lat" }]], [["enkel", { s: "lat", f: "lat" }], ["dubbel", { o: "lat", s: "row" }], ["antal", { n: "lat", s: "lat" }]], [["dubbel", { o: "lat", s: "lat", f: "lat" }], ["enkel", { s: "lat", z: "lat", f: "lat" }], ["antal", { n: "lat", s: "lat", f: "lat" }]]],
    m6: [[["antal", { n: "add" }], ["linjer", { m: "join" }], ["prickar", { d: "join" }]], [["antal", { n: "sub" }], ["linjer", { m: "diff" }], ["linjer", { m: "or" }], ["prickar", { d: "diff" }]], [["antal", { n: "add", s: "row", f: "lat" }], ["antal", { n: "sub", s: "lat" }], ["prickar", { d: "or" }], ["linprick", { m: "diff", g: "prog" }]]],
    m7: [[["linjer", { m: "and" }], ["prickar", { d: "and" }]], [["linjer", { m: "xor" }], ["prickar", { d: "xor" }]], [["linprick", { m: "xor", g: "prog" }], ["linprick", { m: "and", g: "prog" }], ["linprick", { m: "xor", g: "lat" }]]],
    m8: [[["ruta", { p: "prog" }], ["ruta", { p: "prog", q: "row" }]], [["ruta", { p: "prog", q: "prog" }]], [["ruta", { p: "prog", q: "lat" }], ["linprick", { m: "lat", g: "prog" }], ["ruta", { p: "lat", q: "prog" }]]],
    m9: [[["enkel", { s: "lat", z: "prog" }], ["antal", { n: "prog", s: "lat" }]], [["enkel", { s: "lat", z: "prog", f: "lat" }], ["antal", { n: "add", s: "lat" }], ["dubbel", { o: "lat", s: "lat", f: "prog" }], ["rot", { r: "prog", a: "lat" }]], [["rot", { r: "prog", a: "lat", f: "lat" }], ["antal", { n: "add", s: "lat", f: "lat" }], ["linprick", { m: "xor", g: "prog" }], ["klocka", { h: "prog", g: "lat" }], ["antal", { n: "sub", s: "lat", f: "lat" }]]]
  };
  const ge = (mid, niva, seed) => { const R = rng(seed ^ 0x9e37), t = R.pick(B[mid][niva - 1]); return Object.assign(build(t[0], t[1], seed), { mod: mid, niva }); };
  const mix = (d, seed) => { const R = rng(seed ^ 0x51ed), pool = { 1: [["m2", 1], ["m3", 1], ["m5", 1], ["m4", 1]], 2: [["m2", 2], ["m3", 2], ["m4", 1], ["m6", 1], ["m8", 1]], 3: [["m2", 3], ["m3", 3], ["m4", 2], ["m5", 2], ["m6", 2], ["m7", 1], ["m9", 1]], 4: [["m4", 3], ["m5", 3], ["m6", 3], ["m7", 2], ["m8", 2], ["m9", 2]], 5: [["m7", 3], ["m8", 3], ["m9", 3], ["m5", 3], ["m9", 3]] }[d], p = R.pick(pool); return ge(p[0], p[1], seed); };
  const prov = (n, seed) => { const R = rng(seed); return Array.from({ length: n }, (_, i) => mix(1 + Math.min(4, Math.floor(5 * i / n)), R.int(1e9))); };

  /* ---------- SVG ---------- */
  const cell = (p, c) => `<svg viewBox="-52 -52 104 104" aria-hidden="true">${T[p.type].draw(c)}</svg>`;
  const matris = (p, svar) => `<div class="mx" role="img" aria-label="Matris med tre rader och tre kolumner. ${svar ? "Svaret visas nere till höger." : "Rutan nere till höger saknas."}">${p.cells.map((c, i) => `<div class="c${i === 8 ? (svar ? " svar" : " tom") : ""}">${i === 8 && !svar ? "?" : cell(p, c)}</div>`).join("")}</div>`;
  return { rng, build, predict, ge, mix, prov, cell, matris, segs, T, A, B, RULES, RN, OP, forklara, cnt };
})();

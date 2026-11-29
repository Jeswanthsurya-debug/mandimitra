(() => {
"use strict";
const $ = (id) => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const L = {
  en: {skip: "Skip to content", h1: "Sell at the right mandi, on the right day.", problem: "Farmers in Indore and MP sell at the nearest mandi without knowing prices elsewhere, and lose income.", label: "Tell me your crop, quantity and town", ph: "soybean 20 quintal Mhow", go: "Plan", speak: "Speak", demo: "Run demo", ask: "Ask MandiMitra", askph: "What is e-NAM?", askgo: "Ask", best: "Best mandi", wait: "Wait 2 days: prices are rising in the sample data.", sell: "Sell today: no rise expected in the sample data.", share: "Share plan on WhatsApp", net: "net", qtl: "quintal", signin: "Sign in", signout: "Sign out", on: "Motion on", off: "Motion off", reset: "Reset view", map: "Map", rotL: "Rotate left", rotR: "Rotate right", zin: "Zoom in", zout: "Zoom out", refuse: "No sourced answer for that. Call the Kisan Call Centre or visit your nearest mandi office.", listen: "Listen", rs: "rupees", novoice: "This device has no voice for this language. Add one in your system language settings.", dtitle: "Sign in or create an account", email: "Email", pw: "Password (8+ characters)", create: "Create account", cancel: "Cancel", crops: {soybean: "soybean", wheat: "wheat", gram: "gram", maize: "maize"}},
  hi: {skip: "सामग्री पर जाएँ", h1: "सही मंडी में, सही दिन बेचें।", problem: "इंदौर और मध्य प्रदेश के किसान दूसरी मंडियों के भाव जाने बिना नज़दीकी मंडी में बेचते हैं और आमदनी खो देते हैं।", label: "फसल, मात्रा और शहर बताइए", ph: "सोयाबीन 20 क्विंटल महू", go: "योजना बनाएँ", speak: "बोलें", demo: "डेमो चलाएँ", ask: "मंडीमित्र से पूछें", askph: "ई-नाम क्या है?", askgo: "पूछें", best: "सबसे अच्छी मंडी", wait: "2 दिन रुकें: नमूना डेटा में भाव बढ़ रहे हैं।", sell: "आज बेचें: नमूना डेटा में बढ़त नहीं दिखती।", share: "WhatsApp पर योजना भेजें", net: "शुद्ध", qtl: "क्विंटल", signin: "साइन इन", signout: "साइन आउट", on: "मोशन चालू", off: "मोशन बंद", reset: "दृश्य रीसेट", map: "नक्शा", rotL: "बाएँ घुमाएँ", rotR: "दाएँ घुमाएँ", zin: "ज़ूम इन", zout: "ज़ूम आउट", refuse: "इसका स्रोत-आधारित उत्तर नहीं मिला। किसान कॉल सेंटर से पूछें या नज़दीकी मंडी कार्यालय जाएँ।", listen: "सुनें", rs: "रुपये", novoice: "इस डिवाइस में इस भाषा की आवाज़ नहीं है। सिस्टम की भाषा सेटिंग में जोड़ें।", dtitle: "साइन इन करें या खाता बनाएँ", email: "ईमेल", pw: "पासवर्ड (कम से कम 8 अक्षर)", create: "खाता बनाएँ", cancel: "रद्द करें", crops: {soybean: "सोयाबीन", wheat: "गेहूं", gram: "चना", maize: "मक्का"}},
  te: {skip: "కంటెంట్‌కు వెళ్ళండి", h1: "సరైన మండిలో, సరైన రోజున అమ్మండి.", problem: "ఇండోర్ మరియు మధ్యప్రదేశ్ రైతులు ఇతర మండిల ధరలు తెలియకుండా దగ్గరి మండిలో అమ్ముతూ ఆదాయం కోల్పోతున్నారు.", label: "మీ పంట, పరిమాణం, పట్టణం చెప్పండి", ph: "సోయాబీన్ 20 క్వింటాళ్లు మౌ", go: "ప్లాన్ చేయండి", speak: "మాట్లాడండి", demo: "డెమో నడపండి", ask: "మండీమిత్రను అడగండి", askph: "ఈ-నామ్ అంటే ఏమిటి?", askgo: "అడగండి", best: "ఉత్తమ మండి", wait: "2 రోజులు ఆగండి: నమూనా డేటాలో ధరలు పెరుగుతున్నాయి.", sell: "ఈరోజే అమ్మండి: నమూనా డేటాలో పెరుగుదల కనిపించడం లేదు.", share: "WhatsAppలో ప్లాన్ పంపండి", net: "నికరం", qtl: "క్వింటాళ్లు", signin: "సైన్ ఇన్", signout: "సైన్ అవుట్", on: "మోషన్ ఆన్", off: "మోషన్ ఆఫ్", reset: "వ్యూ రీసెట్", map: "మ్యాప్", rotL: "ఎడమకు తిప్పండి", rotR: "కుడికి తిప్పండి", zin: "జూమ్ ఇన్", zout: "జూమ్ అవుట్", refuse: "దీనికి మూలాధారిత సమాధానం లేదు. కిసాన్ కాల్ సెంటర్‌ను సంప్రదించండి లేదా సమీప మండి కార్యాలయానికి వెళ్ళండి.", listen: "వినండి", rs: "రూపాయలు", novoice: "ఈ పరికరంలో ఈ భాషకు వాయిస్ లేదు. సిస్టమ్ భాషా సెట్టింగ్‌లలో జోడించండి.", dtitle: "సైన్ ఇన్ చేయండి లేదా ఖాతా సృష్టించండి", email: "ఈమెయిల్", pw: "పాస్‌వర్డ్ (కనీసం 8 అక్షరాలు)", create: "ఖాతా సృష్టించండి", cancel: "రద్దు", crops: {soybean: "సోయాబీన్", wheat: "గోధుమ", gram: "శనగ", maize: "మొక్కజొన్న"}},
  ta: {skip: "உள்ளடக்கத்திற்குச் செல்", h1: "சரியான மண்டியில், சரியான நாளில் விற்கவும்.", problem: "இந்தூர் மற்றும் மத்தியப் பிரதேச விவசாயிகள் மற்ற மண்டிகளின் விலை தெரியாமல் அருகிலுள்ள மண்டியில் விற்று வருமானத்தை இழக்கிறார்கள்.", label: "பயிர், அளவு, ஊர் சொல்லுங்கள்", ph: "சோயாபீன் 20 குவிண்டால் மௌ", go: "திட்டமிடு", speak: "பேசுங்கள்", demo: "டெமோ இயக்கு", ask: "மண்டிமித்ராவிடம் கேளுங்கள்", askph: "இ-நாம் என்றால் என்ன?", askgo: "கேள்", best: "சிறந்த மண்டி", wait: "2 நாள் காத்திருங்கள்: மாதிரி தரவில் விலை உயர்கிறது.", sell: "இன்றே விற்கவும்: மாதிரி தரவில் உயர்வு தெரியவில்லை.", share: "WhatsApp-ல் திட்டத்தை அனுப்பு", net: "நிகரம்", qtl: "குவிண்டால்", signin: "உள்நுழை", signout: "வெளியேறு", on: "இயக்கம் ஆன்", off: "இயக்கம் ஆஃப்", reset: "காட்சியை மீட்டமை", map: "வரைபடம்", rotL: "இடப்புறம் திருப்பு", rotR: "வலப்புறம் திருப்பு", zin: "பெரிதாக்கு", zout: "சிறிதாக்கு", refuse: "இதற்கு ஆதாரம் சார்ந்த பதில் இல்லை. கிசான் அழைப்பு மையத்தை அழைக்கவும் அல்லது அருகிலுள்ள மண்டி அலுவலகத்திற்குச் செல்லவும்.", listen: "கேளுங்கள்", rs: "ரூபாய்", novoice: "இந்த சாதனத்தில் இந்த மொழிக்கான குரல் இல்லை. கணினி மொழி அமைப்புகளில் சேர்க்கவும்.", dtitle: "உள்நுழையவும் அல்லது கணக்கை உருவாக்கவும்", email: "மின்னஞ்சல்", pw: "கடவுச்சொல் (குறைந்தது 8 எழுத்துகள்)", create: "கணக்கை உருவாக்கு", cancel: "ரத்து", crops: {soybean: "சோயாபீன்", wheat: "கோதுமை", gram: "கடலை", maize: "மக்காச்சோளம்"}},
};
const VOICE = {en: "en-IN", hi: "hi-IN", te: "te-IN", ta: "ta-IN"};
let lang = "en", user = null, last = null, M = {}, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const t = () => L[lang];
const tn = (n) => (lang === "en" ? n : (M[n] && M[n].names[lang]) || n);
const fmt = (v) => "₹" + Math.round(v).toLocaleString("en-IN");
const api = async (path, body) => {
  const r = await fetch(path, {method: body ? "POST" : "GET", headers: {"Content-Type": "application/json", "X-Requested-With": "fetch"}, body: body && JSON.stringify(body)});
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || "Something went wrong.");
  return j;
};

/* 3D map: drag, buttons and idle drift all steer one smoothed camera. */
let scene3d = {show() {}, start() {}, move() {}, reset() {}};
function initScene() {
  if (!window.THREE) return;
  const cv = $("scene"); let r;
  try { r = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true}); } catch (e) { cv.hidden = true; return; }
  r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.1, 60), nodes = {}, tags = [];
  const pos = (c) => new THREE.Vector3((c.lon - 76) * 2.2, (c.lat - 23.1) * 2.2, 0);
  for (const [n, c] of Object.entries(M)) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({color: 0x2dd4bf}));
    s.position.copy(pos(c)); sc.add(s); nodes[n] = s;
  }
  const dust = new Float32Array(600).map(() => (Math.random() - 0.5) * 14), g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(dust, 3));
  sc.add(new THREE.Points(g, new THREE.PointsMaterial({size: 0.03, color: 0x10b981})));
  const P0 = -0.5, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let yaw = 0, pitch = P0, zoom = 9, yawT = 0, pitchT = P0, zoomT = 9, base = 9, arc = null, best = null, t0 = 0, drag = null, raf = 0;
  function label(text, color) {
    const c = document.createElement("canvas"); c.width = 320; c.height = 64;
    const x = c.getContext("2d"); x.font = "600 34px system-ui,sans-serif"; x.textAlign = "center"; x.fillStyle = color; x.fillText(text, 160, 44);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({map: new THREE.CanvasTexture(c), transparent: true, depthTest: false}));
    s.scale.set(2, 0.4, 1); return s;
  }
  function draw(now) {
    const k = reduce ? 1 : 0.12;
    yaw += (yawT - yaw) * k; pitch += (pitchT - pitch) * k; zoom += (zoomT - zoom) * k;
    sc.rotation.set(pitch, yaw + (reduce ? 0 : Math.sin(now / 4000) * 0.12), 0);
    cam.position.set(0, 0, zoom);
    if (arc) arc.geometry.setDrawRange(0, reduce ? 61 : Math.min(61, Math.floor((now - t0) / 1200 * 61)));
    if (best) best.scale.setScalar(reduce ? 2 : 2 + 0.5 * Math.sin(now / 250));
    r.render(sc, cam);
  }
  function tick() { draw(performance.now()); raf = (!reduce && !document.hidden) ? requestAnimationFrame(tick) : 0; }
  function start() { if (!raf) tick(); }
  function size() {
    r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    const wide = cam.aspect > 1.2; base = cam.aspect > 1 ? 9 : 13;
    sc.position.set(wide ? 2.6 : 0, wide ? 0 : 3.6, 0);
    zoomT = best ? base * 0.85 : base; start();
  }
  scene3d = {
    start,
    move(dy, dp, dz) { yawT += dy; pitchT = clamp(pitchT + dp, -1.2, 0.2); zoomT = clamp(zoomT * dz, 5, base * 1.4); start(); },
    reset() { yawT = 0; pitchT = P0; zoomT = best ? base * 0.85 : base; start(); },
    show(origin, bestName, names) {
      if (arc) { sc.remove(arc); arc.geometry.dispose(); }
      if (best) { best.scale.setScalar(1); best.material.color.set(0x2dd4bf); }
      tags.splice(0).forEach((s) => { sc.remove(s); s.material.map.dispose(); s.material.dispose(); });
      const a = nodes[origin].position, b = nodes[bestName].position;
      const curve = new THREE.QuadraticBezierCurve3(a, a.clone().add(b).multiplyScalar(0.5).add(new THREE.Vector3(0, 0, 1.6)), b);
      arc = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)), new THREE.LineBasicMaterial({color: 0xf59e0b}));
      sc.add(arc); best = nodes[bestName]; best.material.color.set(0xf59e0b);
      [[a, names[0], "#f4f7ff"], [b, names[1], "#f59e0b"]].forEach(([p, txt, col]) => { const s = label(txt, col); s.position.copy(p).add(new THREE.Vector3(0, 0.35, 0.2)); sc.add(s); tags.push(s); });
      yawT = 0; zoomT = base * 0.85; t0 = performance.now(); start();
    },
  };
  addEventListener("resize", size); document.addEventListener("visibilitychange", start);
  cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => { if (!drag) return; yawT += (e.clientX - drag[0]) * 0.008; pitchT = clamp(pitchT + (e.clientY - drag[1]) * 0.006, -1.2, 0.2); drag = [e.clientX, e.clientY]; start(); });
  cv.addEventListener("pointerup", () => { drag = null; });
  size();
}

/* Speaker: reads text aloud in the selected language using the device's own voices. */
function speak(text, host) {
  host.querySelectorAll(".vn").forEach((n) => n.remove());
  if (!("speechSynthesis" in window)) { host.append(el("p", t().novoice, "err vn")); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = VOICE[lang];
  const vs = speechSynthesis.getVoices(), v = vs.find((x) => x.lang.replace("_", "-").toLowerCase().startsWith(lang));
  if (v) u.voice = v; else if (vs.length) host.append(el("p", t().novoice, "err vn"));
  speechSynthesis.speak(u);
}
function listenBtn(text, host) { const b = el("button", "🔊 " + t().listen); b.type = "button"; b.onclick = () => speak(text, host); return b; }

function countUp(node, to) {
  if (reduce) { node.textContent = fmt(to); return; }
  const s = performance.now();
  const f = (n) => { const k = Math.min(1, (n - s) / 900); node.textContent = fmt(to * k * (2 - k)); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

function paint(d, animate) {
  const x = t(), b = d.rows[0], o = $("out");
  o.hidden = false; o.replaceChildren(el("h2", `${x.best}: ${tn(b.mandi)}`));
  const big = el("p", fmt(b.net), "big"); o.append(big, el("p", `${x.net} · ${d.qty} ${x.qtl} · ${x.crops[d.crop]} · ${tn(d.origin)} → ${tn(b.mandi)}`));
  if (animate) countUp(big, b.net);
  o.append(el("p", x[d.advice.action]), el("p", d.badge, "badge"));
  const ol = el("ol"); d.rows.forEach((r) => ol.append(el("li", `${tn(r.mandi)}: ${fmt(r.net)} ${x.net} · ₹${r.price}/${x.qtl} · ${r.km} km`)));
  const a = el("a", x.share); a.target = "_blank"; a.rel = "noopener noreferrer";
  a.href = "https://wa.me/?text=" + encodeURIComponent(`${d.qty} ${x.qtl} ${x.crops[d.crop]}: ${tn(b.mandi)}, ${fmt(b.net)} ${x.net}. ${x[d.advice.action]} (${d.badge})`);
  o.append(ol, a, el("p"), listenBtn(`${x.best}: ${tn(b.mandi)}. ${Math.round(b.net)} ${x.rs}. ${x[d.advice.action]}`, o));
}

function refreshUser() { $("signin").textContent = user ? `${user} · ${t().signout}` : t().signin; }
function refreshMotion() { $("motion").textContent = reduce ? t().off : t().on; $("motion").setAttribute("aria-pressed", String(!reduce)); }
function applyLang() {
  const x = t(); document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach((n) => { n.textContent = x[n.dataset.i]; });
  document.querySelectorAll("[data-ph]").forEach((n) => { n.placeholder = x[n.dataset.ph]; });
  document.querySelectorAll("[data-al]").forEach((n) => n.setAttribute("aria-label", x[n.dataset.al]));
  refreshUser(); refreshMotion(); if (last) paint(last, false);
}

$("lang").onchange = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); lang = $("lang").value; applyLang(); };
$("motion").onclick = () => { reduce = !reduce; refreshMotion(); scene3d.start(); };
$("rl").onclick = () => scene3d.move(-0.3, 0, 1); $("rr").onclick = () => scene3d.move(0.3, 0, 1);
$("zi").onclick = () => scene3d.move(0, 0, 0.85); $("zo").onclick = () => scene3d.move(0, 0, 1.18);
$("rs").onclick = () => scene3d.reset();
$("f").onsubmit = async (e) => {
  e.preventDefault();
  try {
    last = await api("/api/plan", {text: $("q").value});
    paint(last, true); scene3d.show(last.origin, last.rows[0].mandi, [tn(last.origin), tn(last.rows[0].mandi)]);
    $("out").scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "nearest"});
  } catch (x) { last = null; const o = $("out"); o.hidden = false; o.replaceChildren(el("p", x.message, "err")); }
};
$("demo").onclick = () => { $("q").value = t().ph; $("f").requestSubmit(); };
$("g").onsubmit = async (e) => {
  e.preventDefault();
  const box = $("ans"); box.replaceChildren();
  try {
    const d = await api("/api/ask", {q: $("aq").value, lang});
    const txt = d.answer || t().refuse; box.append(el("p", txt), listenBtn(txt, box));
    d.sources.forEach((s) => { if (/^(https:\/\/|\/)/.test(s.url)) { const a = el("a", s.title); a.href = s.url; a.rel = "noopener noreferrer"; box.append(a, document.createTextNode(" ")); } });
  } catch (x) { box.append(el("p", x.message, "err")); }
};
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SR) $("mic").onclick = () => { const s = new SR(); s.lang = VOICE[lang]; s.onresult = (e) => { $("q").value = e.results[0][0].transcript; $("f").requestSubmit(); }; s.start(); };
else $("mic").hidden = true;

$("signin").onclick = async () => { if (user) { await api("/api/logout", {}); user = null; refreshUser(); } else $("dlg").showModal(); };
$("cancel").onclick = () => $("dlg").close();
for (const [id, path] of [["login", "/api/login"], ["reg", "/api/register"]]) {
  $(id).onclick = async () => {
    try { const j = await api(path, {email: $("em").value, password: $("pw").value}); user = j.email; refreshUser(); $("pw").value = ""; $("msg").textContent = ""; $("dlg").close(); }
    catch (x) { $("msg").textContent = x.message; }
  };
}
api("/api/me").then((j) => { user = j.email; refreshUser(); }).catch(() => {});
applyLang();
addEventListener("load", () => api("/api/mandis").then((m) => { M = m; initScene(); if (last) paint(last, false); }).catch(() => { $("scene").hidden = true; }));
})();

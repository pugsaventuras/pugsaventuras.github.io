// Temas das datas especiais: o site todo muda sozinho na semana da data e volta ao normal depois.
// Para testar: qualquer página com ?tema=halloween (ou ?tema=normal). Datas em UTC (meia-noite de Brasília = 03:00Z).
(() => {
  try {
    const TEMAS = [
      { nome: "halloween", de: "2026-10-24T03:00:00Z", ate: "2026-11-02T03:00:00Z", banner: "imagens/banner-halloween.jpg", alt: "Festinha de Halloween: a Joy de abobrinha e a Jane de bruxinha.",
        musica: "halloween", musicaDesde: "2026-10-29T14:00:00Z" },  // música de fundo do site = a música da data (depois que ela for lançada)
      { nome: "natal", de: "2026-12-01T03:00:00Z", ate: "2026-12-26T03:00:00Z", banner: "imagens/banner-natal.jpg", alt: "Feliz Natal! A Joy e a Jane de gorrinho de Papai Noel na neve, do lado da árvore de Natal.",
        musica: "natal", contagem: true },  // música de Natal no site desde 03/12 (a Joice pediu: "a musiquinha não tá de Natal")
      // Ano Novo (Joice, 17/12): de 26/12 até o Dia de Reis. Jogo dos fogos + moldura "Feliz 2027!".
      { nome: "anonovo", de: "2026-12-26T03:00:00Z", ate: "2027-01-07T03:00:00Z", banner: "imagens/banner-anonovo.jpg", alt: "Feliz Ano Novo! A Joy e a Jane de chapeuzinho de festa, com fogos no céu.", contagem: true, musica: "anonovo" },
      // Férias de Verão (07/01 até o Carnaval) e Carnaval 2027 (terça 09/02).
      { nome: "verao", de: "2027-01-07T03:00:00Z", ate: "2027-02-06T03:00:00Z", banner: "imagens/banner-verao.jpg", alt: "Férias de verão! A Joy e a Jane de óculos de sol na praia.",
        faixa: '☀️ Férias de verão com a Joy e a Jane! 🏖️<br><a href="moldura-verao.html">📸 Foto de Férias</a>' },
      { nome: "carnaval", de: "2027-02-06T03:00:00Z", ate: "2027-02-11T03:00:00Z", banner: "imagens/banner-carnaval.jpg", alt: "É Carnaval! A Joy de máscara e plumas e a Jane de coroa de flores.",
        faixa: '🎊 É Carnaval com a Joy e a Jane! 🎭<br><a href="moldura-carnaval.html">📸 Foto de Carnaval</a>' },
    ];
    const q = new URLSearchParams(location.search).get("tema"), t = Date.now();
    const tema = q ? (q === "normal" ? "" : q) : ((TEMAS.find((x) => t >= Date.parse(x.de) && t < Date.parse(x.ate)) || {}).nome || "");
    if (tema) document.documentElement.classList.add("tema-" + tema);
    // na data, o banner da página inicial vira a arte da data
    const info = TEMAS.find((x) => x.nome === tema);
    if (info && info.musica && (q || !info.musicaDesde || t >= Date.parse(info.musicaDesde))) window.PUGS_MUSICA_TEMA = info.musica;
    // flocos de neve caindo (só no Natal)
    // confete caindo no Ano Novo e no Carnaval
    if (tema === "anonovo" || tema === "carnaval") document.addEventListener("DOMContentLoaded", () => {
      if (/admin|entrar/.test(location.pathname)) return;
      const n = document.createElement("div"); n.className = "neve-natal confete-anonovo"; n.setAttribute("aria-hidden", "true");
      const cs = ["#ffd23f", "#ff7ac8", "#4da6ff", "#4ddc6b", "#ff9a3c", "#b07cff"];
      for (let i = 0; i < 18; i++) { const f = document.createElement("span"); f.textContent = i % 3 ? "■" : "✦"; f.style.color = cs[i % cs.length]; f.style.left = Math.random() * 100 + "%"; f.style.fontSize = 8 + Math.random() * 10 + "px"; f.style.animationDuration = 8 + Math.random() * 9 + "s"; f.style.animationDelay = -Math.random() * 16 + "s"; n.appendChild(f); }
      document.body.appendChild(n);
    });
    if (tema === "natal") document.addEventListener("DOMContentLoaded", () => {
      if (/admin|entrar/.test(location.pathname)) return;
      const n = document.createElement("div"); n.className = "neve-natal"; n.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 16; i++) { const f = document.createElement("span"); f.textContent = "❄"; f.style.left = Math.random() * 100 + "%"; f.style.fontSize = 12 + Math.random() * 18 + "px"; f.style.animationDuration = 9 + Math.random() * 10 + "s"; f.style.animationDelay = -Math.random() * 18 + "s"; f.style.setProperty("--vai", (Math.random() * 80 - 40) + "px"); f.style.opacity = 0.6 + Math.random() * 0.4; n.appendChild(f); }
      document.body.appendChild(n);
    });
    if (info && info.banner) document.addEventListener("DOMContentLoaded", () => {
      const im = document.querySelector('.banner img[src*="banner-pugs-aventuras"]');
      if (im) { im.src = info.banner; if (info.alt) im.alt = info.alt; }
      // contagem para o Natal, embaixo do banner da página inicial
      if (im && info.faixa) { const d = document.createElement("div"); d.className = "contagem-natal faixa-tema"; d.innerHTML = info.faixa; im.closest(".banner").insertAdjacentElement("afterend", d); }
      if (im && info.contagem) {
        const agora = new Date(t), ano = agora.getMonth() === 0 ? agora.getFullYear() - 1 : agora.getFullYear();
        const hoje = Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()), natal = Date.UTC(ano, 11, 25);
        const falta = Math.round((natal - hoje) / 864e5);
        const txt = falta > 1 ? "🎄 Faltam <b>" + falta + "</b> dias para o Natal! 🎁" : falta === 1 ? "🎄 Amanhã é Natal! 🎁" : falta === 0 ? "🎄 Feliz Natal! Um lambeijo bem grande da Joy e da Jane! 🎁" : "🎆 Feliz Ano Novo! Um lambeijo bem grande da Joy e da Jane! ✨";
        let html = txt + '<br><a href="arvore.html">🎄 Enfeitar a árvore</a> <a href="moldura-natal.html">📸 Foto de Natal</a>';
        if (tema === "anonovo") {
          const ano = agora.getMonth() === 11 ? agora.getFullYear() + 1 : agora.getFullYear(), rev = Date.UTC(ano, 0, 1), f2 = Math.round((rev - hoje) / 864e5);
          const t2 = f2 > 1 ? "🎆 Faltam <b>" + f2 + "</b> dias para o Ano Novo! ✨" : f2 === 1 ? "🎆 Amanhã é Ano Novo! ✨" : "🎆 Feliz " + ano + "! Um lambeijo bem grande da Joy e da Jane! ✨";
          html = t2 + '<br><a href="fogos.html">🎆 Soltar fogos</a> <a href="moldura-anonovo.html">📸 Foto de Ano Novo</a>';
        }
        const d = document.createElement("div"); d.className = "contagem-natal"; d.innerHTML = html;
        im.closest(".banner").insertAdjacentElement("afterend", d);
      }
    });
  } catch (e) {}
})();
// Sons, músicas e vozes do Pugs Aventuras.
// Músicas: arquivos sons/musica-<jogo>.mp3 em loop. Vozes: sons/voz/<chave>.mp3 (lista em sons/voz/lista.json);
// enquanto uma voz não estiver gravada, o aparelho fala sozinho (voz do sistema).
const PugsSom = (() => {
  let ctx = null, eba = null, ligado = true, musicaLigada = true;
  try { ligado = localStorage.getItem("pugs-som") !== "off"; musicaLigada = localStorage.getItem("pugs-musica") !== "off"; } catch (e) {}
  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      ctx = new C();
      fetch("sons/eba-joy.mp3").then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((buf) => { eba = buf; }).catch(() => {});
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return ctx;
  }

  // ---- música de fundo (arquivo em loop: continua tocando sozinha)
  let qual = null, faixa = null, calado = false, volMusica = null;
  function tocarMusica() {
    if (calado || !ligado || !musicaLigada || !qual || document.hidden) return;
    if (!faixa) { faixa = new Audio("sons/musica-" + (qual === "site" && window.PUGS_MUSICA_TEMA ? window.PUGS_MUSICA_TEMA : qual) + ".mp3"); faixa.loop = true; faixa.preload = "auto"; faixa.volume = volMusica != null ? volMusica : (qual === "site" ? 0.5 : 0.7); }
    if (faixa.paused) { const p = faixa.play(); if (p && p.catch) p.catch(() => {}); }
  }
  function pararMusica() { if (faixa) faixa.pause(); }
  // o iPad só libera som num toque "de verdade" (quando o dedo sai da tela)
  const destravar = () => { if (ligado) { ac(); tocarMusica(); } };
  ["touchend", "click", "keydown", "pointerup"].forEach((ev) => addEventListener(ev, destravar, { passive: true }));
  addEventListener("blur", pararMusica);                     // tocou num vídeo do YouTube
  document.addEventListener("visibilitychange", () => { if (document.hidden) pararMusica(); });
  addEventListener("pagehide", pararMusica);

  // ---- efeitos (feitos na hora)
  function tom(freq, dur, { tipo = "sine", vol = 0.25, ate = null, quando = 0 } = {}) {
    const c = ac(); if (!c || !ligado) return;
    const t = c.currentTime + quando, o = c.createOscillator(), g = c.createGain();
    o.type = tipo; o.frequency.setValueAtTime(freq, t);
    if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function chiado(dur, { de = 800, para = 3000, vol = 0.2, quando = 0, q = 1.2 } = {}) {
    const c = ac(); if (!c || !ligado) return;
    const t = c.currentTime + quando, n = c.sampleRate * dur, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = buf; f.type = "bandpass"; f.Q.value = q;
    f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(para, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(c.destination); s.start(t);
  }

  // ---- vozes
  const VOZES = new Set();
  const vozesProntas = fetch("sons/voz/lista.json").then((r) => r.json()).then((l) => l.forEach((k) => VOZES.add(k))).catch(() => {});
  const PRONUNCIA = { Joy: "Djói", Jane: "Djêine", RanRan: "Ran Ran" };
  const LETRAS = { A: "á", B: "bê", C: "cê", D: "dê", E: "é", F: "éfe", G: "gê", H: "agá", I: "í", J: "jóta", K: "cá", L: "éle", M: "ême", N: "êne", O: "ó", P: "pê", Q: "quê", R: "érre", S: "ésse", T: "tê", U: "ú", V: "vê", W: "dáblio", X: "xis", Y: "ípsilon", Z: "zê", "Ç": "cê cedilha" };
  const NUMEROS = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
  const SEM_ACENTO = { "Á": "A", "À": "A", "Â": "A", "Ã": "A", "É": "E", "Ê": "E", "Í": "I", "Ó": "O", "Ô": "O", "Õ": "O", "Ú": "U", "Ü": "U" };
  let vozAtual = null;
  function melhorVoz() {
    if (!window.speechSynthesis) return null;
    const vs = speechSynthesis.getVoices().filter((v) => /^pt[-_]BR/i.test(v.lang));
    for (const p of [/premium|enhanced|aprimorad|neural|natural/i, /Luciana/i, /Google/i, /Francisca|Fernanda|Thalita/i]) { const v = vs.find((x) => p.test(x.name)); if (v) return v; }
    return vs[0] || null;
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  function tts(txt, op) {
    if (!window.speechSynthesis || !txt) return;
    let t = txt; for (const [k, v] of Object.entries(PRONUNCIA)) t = t.replace(new RegExp("\\b" + k + "\\b", "g"), v);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = "pt-BR"; u.rate = (op && op.rate) || 0.88; u.pitch = (op && op.pitch) || 1.1;
    const v = melhorVoz(); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  function tocarUrl(url, depois) {
    if (vozAtual) vozAtual.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
    vozAtual = new Audio(url); vozAtual.onended = depois || null;
    const p = vozAtual.play(); if (p && p.catch) p.catch(() => {});
  }
  // vozes gravadas tocam pelo mesmo "motor" dos efeitos: o iPad libera uma vez e depois toca sempre
  const buffers = {};
  let fonteVoz = null;
  function carregar(url) {
    const c = ac(); if (!c) return Promise.reject();
    if (!buffers[url]) buffers[url] = fetch(url).then((r) => r.arrayBuffer()).then((b) => new Promise((ok, erro) => c.decodeAudioData(b, ok, erro)));
    return buffers[url];
  }
  function tocarBuffer(buf, depois, vol) {
    const c = ac(); if (!c) { if (depois) depois(); return; }
    if (fonteVoz) { const v = fonteVoz; fonteVoz = null; v.onended = null; try { v.stop(); } catch (e) {} }
    const s = c.createBufferSource(), g = c.createGain(); g.gain.value = vol || 1.2;
    s.buffer = buf; s.connect(g).connect(c.destination); s.onended = () => { if (fonteVoz === s) fonteVoz = null; if (depois) depois(); };
    s.start(); fonteVoz = s;
  }
  function tocarVoz(url, depois) {
    const c = ac(); if (!c) { if (depois) depois(); return; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    carregar(url).then((buf) => tocarBuffer(buf, depois)).catch(() => { if (depois) depois(); });
  }
  // fala uma frase: usa a voz gravada (chave) se existir; senão a voz do aparelho (se txt vier)
  function falar(txt, chave, op) {
    if (!ligado) return;
    if (chave && VOZES.has(chave)) { tocarVoz("sons/voz/" + chave + ".mp3"); return; }
    try { tts(txt, op); } catch (e) {}
  }
  // deixa as vozes prontas antes (para não atrasar)
  function preparar(chaves) { (chaves || []).forEach((k) => { if (VOZES.has(k)) carregar("sons/voz/" + k + ".mp3").catch(() => {}); }); }
  // sons gravados de efeito (latido, ronco): tocam junto com as vozes, sem cortar
  const ARQ = {};
  function arq(nome) { carregar("sons/" + nome + ".mp3").then((b) => { ARQ[nome] = b; }).catch(() => {}); }
  function tocarArq(nome, { vol = 1, rate = 1 } = {}) {
    const c = ac(); const b = ARQ[nome];
    if (!b) { arq(nome); return null; }
    if (!c || !ligado) return () => {};
    const s = c.createBufferSource(), g = c.createGain(); g.gain.value = vol; s.playbackRate.value = rate;
    s.buffer = b; s.connect(g).connect(c.destination); s.start();
    return () => { try { g.gain.setTargetAtTime(0, c.currentTime, 0.15); s.stop(c.currentTime + 0.6); } catch (e) {} };
  }
  const api = {
    get ligado() { return ligado; },
    alternar() { ligado = !ligado; try { localStorage.setItem("pugs-som", ligado ? "on" : "off"); } catch (e) {} if (ligado) { ac(); api.acerto(); tocarMusica(); } else { pararMusica(); if (window.speechSynthesis) speechSynthesis.cancel(); } return ligado; },
    get musicaLigada() { return musicaLigada; },
    alternarMusica() { musicaLigada = !musicaLigada; try { localStorage.setItem("pugs-musica", musicaLigada ? "on" : "off"); } catch (e) {} if (musicaLigada) tocarMusica(); else pararMusica(); return musicaLigada; },
    musica(nome) { qual = nome; },
    // volume da música de fundo (0 a 1); o jogo do sítio abaixa enquanto o biso e a bisa falam
    volumeMusica(v) { volMusica = v; if (faixa) faixa.volume = v; },
    falar, tocarUrl, preparar,
    chaveLetra: (L) => { const b = SEM_ACENTO[L] || L; return "letra-" + (b === "Ç" ? "c-cedilha" : b.toLowerCase()); },
    temVoz: (chave) => VOZES.has(chave),
    vozesProntas,
    // fala só a letra, do jeito que a criança conhece ("érre", não "R maiúsculo")
    letra(L) { const b = SEM_ACENTO[L] || L; falar(LETRAS[b] || b.toLowerCase(), "letra-" + (b === "Ç" ? "c-cedilha" : b.toLowerCase())); },
    numero(n) { falar(NUMEROS[n] || String(n), "numero-" + n); },
    virar() { chiado(0.12, { de: 2500, para: 6000, vol: 0.18 }); },
    // cada cor tem a sua notinha (como um xilofone)
    pintar(cor, idx) {
      const notas = [523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319, 1397, 1568, 1760, 1976, 2093, 2349, 2637, 2794];
      const f = notas[idx >= 0 ? idx % notas.length : 0];
      tom(f, 0.35, { tipo: "sine", vol: 0.22 }); tom(f * 2, 0.18, { tipo: "sine", vol: 0.06 }); tom(f * 3, 0.1, { tipo: "triangle", vol: 0.03 });
    },
    // efeitos do bichinho virtual
    comer() { for (let i = 0; i < 6; i++) chiado(0.07, { de: 1800, para: 900, vol: 0.35, quando: i * 0.16, q: 3 }); },
    beber() { for (let i = 0; i < 4; i++) tom(700 - i * 60, 0.12, { tipo: "sine", vol: 0.25, ate: 300, quando: i * 0.22 }); },
    bolhas() { for (let i = 0; i < 10; i++) tom(900 + Math.random() * 900, 0.06, { vol: 0.15, ate: 2400, quando: i * 0.09 + Math.random() * 0.05 }); chiado(0.8, { de: 3000, para: 1500, vol: 0.06 }); },
    boing() { tom(220, 0.35, { tipo: "triangle", vol: 0.3, ate: 660 }); tom(330, 0.3, { tipo: "triangle", vol: 0.2, ate: 990, quando: 0.3 }); },
    passos() { for (let i = 0; i < 8; i++) chiado(0.05, { de: 400, para: 250, vol: 0.4, quando: i * 0.28, q: 2 }); },
    // ronco de verdade (do vídeo da Joy dormindo); devolve uma função para parar
    ronco(quem) {
      const f = tocarArq("ronco-joy", { vol: 1.3, rate: quem === "jane" ? 1.1 : 1 });
      if (f) return f;
      for (let i = 0; i < 2; i++) { chiado(0.9, { de: 160, para: 320, vol: 0.35, quando: i * 2.2, q: 4 }); tom(85, 0.9, { tipo: "sawtooth", vol: 0.05, ate: 70, quando: i * 2.2 }); chiado(0.7, { de: 900, para: 500, vol: 0.06, quando: i * 2.2 + 1.1, q: 1 }); }
      return () => {};
    },
    ninar() { [659, 587, 523, 587, 659, 659, 659].forEach((f, i) => tom(f, 0.42, { tipo: "sine", vol: 0.16, quando: i * 0.45 })); },
    // latidinho de verdade da Joy ("au au", tipo um oi); a Jane late um pouquinho mais fino
    latido(quem) {
      if (tocarArq(quem === "jane" ? "latido-jane" : "latido-joy", { vol: 1 })) return;
      [0, 0.28].forEach((q) => { tom(520, 0.12, { tipo: "sawtooth", vol: 0.12, ate: 300, quando: q }); chiado(0.1, { de: 900, para: 500, vol: 0.25, quando: q, q: 2 }); });
    },
    carregarSons(lista) { (lista || []).forEach(arq); },
    som(nome, op) { return tocarArq(nome, op || {}); },
    // fala uma voz gravada e avisa quando terminou (para encadear falas sem atropelar)
    falarE(chave) { return new Promise((ok) => { if (!ligado || !VOZES.has(chave)) return ok(); let feito = false; const fim = () => { if (!feito) { feito = true; ok(); } }; tocarVoz("sons/voz/" + chave + ".mp3", fim); setTimeout(fim, 7000); }); },
    // toca uma gravação da família (Blob) pelo mesmo motor e avisa quando terminou
    tocarBlob(blob) {
      return new Promise((ok) => {
        let feito = false; const fim = () => { if (!feito) { feito = true; ok(); } }; setTimeout(fim, 4000);
        const c = ac(); if (!c || !ligado || !blob) return fim();
        blob.arrayBuffer().then((b) => new Promise((a, e) => c.decodeAudioData(b, a, e))).then((buf) => tocarBuffer(buf, fim, 1.6))
          .catch(() => { try { tocarUrl(URL.createObjectURL(blob), fim); } catch (e) { fim(); } });
      });
    },
    pausarMusica() { pararMusica(); },
    // enquanto a caixinha de música toca, a música de fundo fica quietinha (mesmo com toques na tela)
    calar(v) { calado = !!v; if (calado) pararMusica(); else tocarMusica(); },
    voltarMusica() { tocarMusica(); },
    guardar() { chiado(0.3, { de: 600, para: 3000, vol: 0.15 }); tom(990, 0.12, { vol: 0.15, quando: 0.25 }); },
    pop() { tom(520, 0.09, { tipo: "triangle", vol: 0.3, ate: 980 }); tom(1300, 0.08, { vol: 0.12, quando: 0.05 }); },
    acerto() { tom(880, 0.14, { vol: 0.22 }); tom(1320, 0.22, { vol: 0.22, quando: 0.1 }); },
    erro() { tom(330, 0.22, { tipo: "triangle", vol: 0.2, ate: 160 }); },
    apagar() { chiado(0.35, { de: 3000, para: 500, vol: 0.18 }); },
    festa() {
      [523, 659, 784, 1047].forEach((f, i) => tom(f, 0.22, { tipo: "triangle", vol: 0.25, quando: i * 0.11 }));
      tom(1047, 0.6, { tipo: "triangle", vol: 0.22, quando: 0.48 }); tom(1319, 0.6, { vol: 0.12, quando: 0.48 });
      for (let i = 0; i < 6; i++) chiado(0.06, { de: 1500, para: 2500, vol: 0.25, quando: 0.55 + i * 0.16, q: 2 }); // palminhas
      const c = ac();
      if (c && ligado && eba) { const s = c.createBufferSource(), g = c.createGain(); g.gain.value = 0.4; s.buffer = eba; s.connect(g).connect(c.destination); s.start(c.currentTime + 0.5); } // mais baixinho (Joice 27/11)
    },
  };
  // 🎶 Caixinha da Joy e da Jane (musiquinhas e episódios do YouTube, com telinha).
  function botaoCaixinha() {
    if (document.querySelector(".cx-botao")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "cx-botao"; b.textContent = "🎶"; b.setAttribute("aria-label", "Caixinha de música");
    const site = !!document.querySelector(".musica-site");
    b.style.cssText = "position:fixed;left:14px;bottom:" + (site ? 84 : 14) + "px;z-index:26;width:58px;height:58px;border-radius:50%;border:4px solid #5a3a22;background:#ffe1ee;font-size:1.7rem;box-shadow:0 4px 0 #5a3a22;cursor:pointer;line-height:1;padding:0";
    ["pointerup", "touchend"].forEach((ev) => b.addEventListener(ev, (e) => e.stopPropagation()));
    const comCaixinha = (fn) => { if (window.PugsCaixinha) return fn(); const sc = document.createElement("script"); sc.src = "caixinha.js"; sc.onload = () => window.PugsCaixinha && fn(); document.head.appendChild(sc); };
    b.onclick = (e) => { e.stopPropagation(); comCaixinha(() => PugsCaixinha.abrir()); };
    document.body.appendChild(b);
    // a telinha estava ligada na página anterior: volta no mesmo vídeo
    let tv = null; try { tv = sessionStorage.getItem("pugs-tv"); } catch (e) {}
    if (tv) comCaixinha(() => PugsCaixinha.restaurar && PugsCaixinha.restaurar());
  }
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(botaoCaixinha, 0);   // liberada para todos em 28/10/2026 (a Joice aprovou)
  });
  // botões de som e música
  document.addEventListener("DOMContentLoaded", () => {
    const topo = document.querySelector(".jogo-topo");
    const pagina = (location.pathname.split("/").pop() || "index").replace(".html", "");
    if (!topo) {
      // páginas do site: musiquinha leve, com botão redondo no canto
      qual = "site";
      const bm = document.createElement("button"); bm.type = "button"; bm.className = "musica-site";
      const pm = () => { const on = musicaLigada && ligado; bm.textContent = on ? "🎵" : "🔇"; bm.setAttribute("aria-label", on ? "Desligar a música" : "Ligar a música"); bm.classList.toggle("desligada", !on); };
      pm(); bm.onclick = (e) => { e.stopPropagation(); if (!ligado) api.alternar(); else api.alternarMusica(); pm(); };
      ["pointerup", "touchend"].forEach((ev) => bm.addEventListener(ev, (e) => e.stopPropagation()));
      document.body.appendChild(bm); return;
    }
    const b = document.createElement("button"); b.type = "button"; b.className = "botao som";
    const pinta = () => { b.textContent = ligado ? "🔊" : "🔇"; b.setAttribute("aria-label", ligado ? "Desligar o som" : "Ligar o som"); };
    pinta(); b.onclick = () => { api.alternar(); pinta(); }; topo.appendChild(b);
    const nome = { fogos: "fogos", pintar: "pintar", "quebra-cabeca": "quebra", "jogo-da-memoria": "memoria", album: "site", "escrever-nome": "nome", "onde-esta-a-joy": "joy", cuidar: "site", "estoura-baloes": "joy", frutas: "frutas", sitio: "sitio", pescaria: "pescaria", domino: "domino", uno: "domino", toporuma: "domino", arvore: "natal-jogo", "moldura-natal": "natal-jogo", bolhas: "bolhas", brincar: "bolinha", "labirinto-dupla": "labirinto-dupla", banho: (Date.now() >= Date.parse("2026-11-07T15:00:00Z") ? "banho" : "joy") }[pagina];
    if (nome) {
      qual = nome;
      const bm = document.createElement("button"); bm.type = "button"; bm.className = "botao som";
      const pm = () => { bm.textContent = musicaLigada ? "🎵" : "🎵✖"; bm.setAttribute("aria-label", musicaLigada ? "Desligar a música" : "Ligar a música"); bm.style.opacity = musicaLigada ? 1 : 0.6; };
      pm(); bm.onclick = () => { api.alternarMusica(); pm(); }; topo.appendChild(bm); b.style.marginLeft = "auto"; bm.style.marginLeft = "0";
    }
  });
  return api;
})();

window.PugsSom = PugsSom; // jogos que checam window.PugsSom (fogos, frutas, caixinha) passam a ter som (27/12)

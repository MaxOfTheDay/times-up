/*
 * Het toestel dat stil iets breekt. Elke regel van STANDEN bootst één stand
 * van een telefoon, browser of andere app na, en toetst wat de speler dan
 * ziet of hoort. Geen van deze fouten gooit een uitzondering of komt in de
 * foutenbak: de app ziet er gewoon kapot uit terwijl de code "werkt". Een
 * nieuwe valkuil is een nieuwe regel. Zie docs/ontwerp.md, "Het toestel".
 *
 * Draaien: npm run test:toestel   (of npm test voor alles)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { launch, APP_URL } = require('./browser');

const ROOT = path.resolve(__dirname, '..');
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

/* Een wifi met een inlogpagina: eerst gewoon net, dan stuurt elke vraag
   door naar de eigen pagina van het hotel, die met 200 antwoordt. */
async function inlogWifi(browser) {
  let stand = 'net';
  const srv = http.createServer((q, r) => {
    if (stand === 'hotel') {
      if (q.url.startsWith('/login')) { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<h1>Hotel: log in</h1>'); }
      r.writeHead(302, { location: '/login' }); return r.end();
    }
    const f = q.url.split('?')[0] === '/sw.js' ? 'sw.js' : 'index.html';
    r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html' });
    r.end(fs.readFileSync(path.join(ROOT, f)));
  });
  await new Promise(k => srv.listen(0, k));
  const url = `http://localhost:${srv.address().port}/`;
  const page = await (await browser.newContext()).newPage();
  try {
    await page.goto(url);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForTimeout(800);
    stand = 'hotel';
    await page.reload(); await page.waitForTimeout(800);
    const kast = await page.evaluate(async () => {
      const r = await caches.match(new URL('.', location.href).href);
      return r ? r.text() : '';
    });
    ok(kast.includes('id="spelkern"'), 'inlogwifi: de inlogpagina staat in de kast van de service worker');
    stand = 'net';
    await page.reload().catch(() => {}); await page.waitForTimeout(500);
    ok(await page.evaluate(() => !!document.getElementById('spelkern')),
       'inlogwifi: de start na de inlogpagina toont de app niet');
  } finally { srv.close(); await page.context().close(); }
}

/* Chrome "Websites donker maken" (en Samsung Internet in donkere modus). */
async function gedwongenDonker() {
  const browser = await launch({ args: ['--enable-features=WebContentsForceDark'] });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });
  await page.goto(APP_URL); await page.waitForTimeout(600);
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: 40, height: 40 } });
  const licht = await page.evaluate(async b64 => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data; let s = 0;
    for (let i = 0; i < d.length; i += 4) s += (d[i] + d[i + 1] + d[i + 2]) / 3;
    return s / (d.length / 4);
  }, png.toString('base64'));
  ok(licht > 180, `gedwongen donker: het papier is donker geworden (helderheid ${Math.round(licht)})`);
  await browser.close();
}

/* De fotokast hapert één keer bij het opstarten, zoals een iPhone na de
   achtergrond. */
async function opslagHapert(browser) {
  const page = await (await browser.newContext()).newPage();
  await page.addInitScript(() => {
    const open = IDBFactory.prototype.open; let n = 0;
    IDBFactory.prototype.open = function (...a) {
      if (n++ > 0) return open.apply(this, a);
      const r = {};
      setTimeout(() => { r.error = new DOMException('Connection to Indexed Database server lost', 'UnknownError'); r.onerror && r.onerror(); });
      return r;
    };
  });
  await page.goto(APP_URL); await page.waitForTimeout(600);
  ok(!(await page.evaluate(() => eigenStuk)), 'opslag hapert: één mislukte verbinding verbergt de eigen kaarten');
  const zet = await page.evaluate(() => Beeld.zet('t', new Blob(['x'])).then(() => 'ok', e => e.message));
  ok(zet === 'ok', 'opslag hapert: bewaren blijft mislukken na één mislukte verbinding: ' + zet);
  await page.context().close();
}

/* Een andere app heeft het geluid (telefoontje, Siri, muziek): de context
   staat stil en resume() lukt niet. Er mag niets in de rij gaan staan. */
async function geluidBezet() {
  const browser = await launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage();
  await page.addInitScript(() => {
    const P = AudioContext.prototype, maak = P.createOscillator;
    window.__osc = 0;
    P.createOscillator = function () { window.__osc++; return maak.call(this); };
  });
  await page.goto(APP_URL); await page.waitForTimeout(400);
  const r = await page.evaluate(async () => {
    const c = Snd.unlock(); await new Promise(k => setTimeout(k, 200));
    await c.suspend();
    const echt = c.resume; let pogingen = 0;
    c.resume = () => { pogingen++; return new Promise(() => {}); };
    /* page.evaluate telt als een tik; die vervalt na vijf tellen. */
    await new Promise(k => setTimeout(k, 5500));
    window.__osc = 0;
    for (let i = 0; i < 5; i++) { Snd.goed(i); await new Promise(k => setTimeout(k, 50)); }
    Snd.timeUp();
    const r = { osc: window.__osc, pogingen };
    c.resume = echt;
    return r;
  });
  ok(r.osc === 0, `geluid bezet: ${r.osc} tonen in de rij, die straks in één klap klinken`);
  ok(r.pogingen > 0, 'geluid bezet: de app probeert de context niet meer te wekken');
  await browser.close();
}

/* Een iPhone met de app op het beginscherm vóór iOS 18.4: het wakker houden
   wordt beloofd en niet gehouden. Het scherm vergrendelt midden in een
   beurt zonder aanraking; dat moet als één regel naar de foutenbak. */
async function schermSlaapt(browser) {
  const page = await (await browser.newContext()).newPage();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: {
      request: async () => ({ released: false, release: async () => {} }) } });
  });
  await page.goto(APP_URL); await page.waitForTimeout(400);
  await page.click('#btnStart'); await page.waitForTimeout(600);
  await page.click('#btnStartTurn');
  await page.waitForFunction(() => document.querySelector('#countdown').hidden === false, null, { timeout: 5000 });
  await page.waitForFunction(() => document.querySelector('#countdown').hidden, null, { timeout: 10000 });
  const meld = async na => page.evaluate(async na => {
    window.__meld = []; window.meldFout = b => window.__meld.push(b);
    SLAAP_MS = 400; await new Promise(k => setTimeout(k, na));
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
    const uit = window.__meld;
    delete document.visibilityState; delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
    return uit;
  }, na);
  const stil = await meld(600);
  ok(stil.some(b => /scherm sliep in een beurt \(wake lock aan\)/.test(b)),
     'scherm slaapt: een vergrendeling midden in een beurt komt niet in de foutenbak: ' + JSON.stringify(stil));
  await page.context().close();
}

/* Een tablet met Android 9 of 10 kent de emoji uit Unicode 12 en 13 niet en
   tekent ze als het lege vak. Die kaarten mogen niet in de bak. */
async function oudToestel(browser) {
  const page = await (await browser.newContext()).newPage();
  await page.addInitScript(() => {
    const oud = new Set(['🦩', '🦭', '🪑', '\u{10FFFD}']);
    const f = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t, x, y, ...r) {
      if (oud.has(t)) { this.fillRect(x, y, 12, 18); return; }
      return f.call(this, t, x, y, ...r);
    };
  });
  await page.goto(APP_URL); await page.waitForTimeout(300);
  const r = await page.evaluate(() => {
    const alle = TIER_ORDER.flatMap(t => DECKS[t]);
    return { n: alle.length, vak: alle.filter(k => ['🦩', '🦭', '🪑'].includes(k[0])).length };
  });
  ok(r.vak === 0, `oud toestel: ${r.vak} kaarten met een leeg vak blijven in de bak`);
  ok(r.n > 250, `oud toestel: de controle haalde ${r.n} kaarten over, te veel weg`);
  // De tweede start tekent niets meer, maar onthoudt wat er weg moest.
  await page.reload(); await page.waitForTimeout(300);
  const r2 = await page.evaluate(() => TIER_ORDER.flatMap(t => DECKS[t]).filter(k => ['🦩', '🦭', '🪑'].includes(k[0])).length);
  ok(r2 === 0, `oud toestel: na een herstart staan er weer ${r2} kaarten met een leeg vak in de bak`);
  await page.context().close();
}

/* Een release met een syntaxfout in het hoofdscript: de app start niet, en
   juist dat moet in de foutenbak komen. De pagina staat op de echte
   herkomst (anders meldt ze niets), de foutenbak is nagebootst. */
async function kapotteRelease(browser) {
  const page = await (await browser.newContext()).newPage();
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
    .replace('let current = "title";', 'let current = "title"; const const = 1;');
  ok(html.includes('const const = 1'), 'kapotte release: de regel om te breken is weg; kies een andere');
  const binnen = [];
  await page.route('https://maxoftheday.github.io/**', r =>
    r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }));
  await page.route('https://tijdisom-fout.maxheyrman.workers.dev/**', r => {
    binnen.push(r.request().postData() || ''); return r.fulfill({ status: 204 });
  });
  await page.goto('https://maxoftheday.github.io/times-up/'); await page.waitForTimeout(800);
  ok(binnen.some(b => /SyntaxError/.test(b)),
     'kapotte release: een app die niet start, meldt zich niet in de foutenbak: ' + JSON.stringify(binnen));
  await page.context().close();
}

/* Een update terwijl er iets bewaard staat: instellingen en een potje uit
   test/opslag/, zoals een vorige versie ze schreef. Na de update moet het
   potje terug op de overdracht staan, en oude instellingen (een schuif voor
   de tijd, een deel in plaats van een aantal eigen kaarten, vouwregels die
   er niet meer zijn) worden de keuzes van nu. Een kaart die een ander woord
   kreeg, blijft weggelegd onder haar nieuwe. Een kapotte keuze ook: met een
   onbekende moeilijkheid bleef de app leeg. */
async function update(browser) {
  const lees = f => fs.readFileSync(path.join(__dirname, 'opslag', f), 'utf8');
  const potje = JSON.parse(lees('2026-11-potje.json'));
  for (const [naam, verwacht, inhoud] of [
    ['2026-11-instellingen.json', { size: 16, secs: 30, eigenAantal: 4, lade: null, hidden: [] }],
    ['oud-instellingen.json', { size: 24, secs: 30, eigenAantal: 4, lade: 'gewoon', hidden: ['kat', 'hond'] }],
    ['oude woorden', { hidden: ['kat', 'vergrootglas', 'duivel'] }, '{"tier":"klein","size":16,"secs":30,"hidden":["kat","zoeken","stout","vergrootglas"]}'],
    ['kapotte instellingen', { tier: 'klein', size: 32, secs: 30 }, '{"tier":"x","size":35,"secs":"veel"}'],
    ['lege instellingen', { tier: 'klein', size: 24, secs: 30 }, '{"tier":null,"size":null,"secs":null}']
  ]) {
    const page = await (await browser.newContext()).newPage();
    await page.addInitScript(([inst, potje]) => {
      try {
        if (sessionStorage.getItem('gezet')) return;
        sessionStorage.setItem('gezet', '1');
        localStorage.setItem('tijdisom.welkom', '1');
        localStorage.setItem('tijdisom.settings', inst);
        localStorage.setItem('tijdisom.gezien', '{"muziek":7,"kat":3}');
        localStorage.setItem('tijdisom.game', JSON.stringify(Object.assign({}, potje, { t: Date.now() - 60000 })));
      } catch (e) {}
    }, [inhoud || lees(naam), potje]);
    await page.goto(APP_URL); await page.waitForTimeout(1200);
    const r = await page.evaluate(() => ({
      scherm: window.__tijd.screen, G: window.__tijd.G,
      s: JSON.parse(localStorage.getItem('tijdisom.settings') || 'null') || {}
    }));
    ok(r.scherm === 'handoff', `update (${naam}): het bewaarde potje komt niet terug op de overdracht, maar op ${r.scherm}`);
    ok(r.G && JSON.stringify(r.G.scores) === JSON.stringify(potje.G.scores) && JSON.stringify(r.G.pile) === JSON.stringify(potje.G.pile),
       `update (${naam}): de stand of de stapel van het potje is anders`);
    const inst = await page.evaluate(() => window.__tijd.settings);
    for (const [k, v] of Object.entries(verwacht))
      ok(JSON.stringify(inst && inst[k]) === JSON.stringify(v), `update (${naam}): ${k} is ${JSON.stringify(inst && inst[k])}, verwacht ${JSON.stringify(v)}`);
    const gezien = await page.evaluate(() => window.__tijd.laadGezien());
    ok(gezien.muzieknoot === 7 && gezien.kat === 3 && !('muziek' in gezien),
       `update (${naam}): wat er laatst kwam, gaat niet mee naar het nieuwe woord: ${JSON.stringify(gezien)}`);
    for (const k of ['cardsOpen', 'rulesOpen', 'eigenDeel'])
      ok(!(inst && k in inst), `update (${naam}): het oude veld ${k} blijft staan`);
    await page.context().close();
  }
}

/* Een vers toestel met een weg naar het beginscherm: het vel komt niet bij
   de eerste start, wel na het eerste uitgespeelde potje en vóór de eerste
   eigen kaart, en samen hoogstens één keer. Na "nu niet" gaat de maker
   alsnog open. */
async function velOpTijd(browser) {
  const open = async () => {
    const page = await (await browser.newContext()).newPage();
    await page.goto(APP_URL); await page.waitForTimeout(400);
    await page.evaluate(() => window.__tijd.toonInstall('menu'));
    await page.waitForTimeout(1500);
    return page;
  };
  const vel = page => page.evaluate(() => !document.querySelector('#installVel').hidden);
  const scherm = page => page.evaluate(() => window.__tijd.screen);

  let page = await open();
  ok(!await vel(page), 'vel: het komt op bij de eerste start, vóór er gespeeld is');
  await page.click('#btnStart'); await page.waitForTimeout(600);
  await page.evaluate(() => { const T = window.__tijd; T.G.scores = [[2, 1, 0], [1, 0, 0]]; T.winner(); });
  await page.waitForFunction(() => !document.querySelector('#btnHome').classList.contains('neer'));
  await page.click('#btnHome'); await page.waitForTimeout(500);
  ok(!await vel(page), 'vel: het valt over de titel die nog binnenkomt');
  await page.waitForTimeout(1300);
  ok(await vel(page), 'vel: het komt niet op na het eerste potje');
  await page.click('#ivLater'); await page.waitForTimeout(200);
  ok(await scherm(page) === 'title', 'vel: "nu niet" op de titel gaat ergens anders heen');
  await page.click('#btnGear'); await page.click('#rijEigen'); await page.waitForTimeout(200);
  ok(!await vel(page) && await scherm(page) === 'maker', 'vel: het komt een tweede keer');
  await page.context().close();

  page = await open();
  await page.click('#btnGear'); await page.click('#rijEigen'); await page.waitForTimeout(200);
  ok(await vel(page) && await scherm(page) === 'setup', 'vel: het komt niet vóór de eerste eigen kaart');
  await page.click('#ivLater'); await page.waitForTimeout(200);
  ok(!await vel(page) && await scherm(page) === 'maker', 'vel: na "nu niet" gaat de maker niet open');
  await page.context().close();
}

/* Een laptop: spatie en pijl naar rechts zijn goed, pijl naar links pas, Esc
   de pauze. Vasthouden telt één keer, de knop zakt, en wie na de bel doortikt
   begint niet de beurt van de ander. Bij Nog een keer begint wie verloor. */
async function laptop(browser) {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  await page.addInitScript(() => {
    try { localStorage.setItem('tijdisom.settings', JSON.stringify({ size: 16, secs: 60 })); } catch (e) {}
  });
  await page.goto(APP_URL); await page.waitForTimeout(400);
  const T = f => page.evaluate(f);
  const druk = async (k, ms) => { await page.keyboard.press(k); await page.waitForTimeout(ms || 330); };
  const stand = () => T(() => ({ g: window.__tijd.G.gained, n: window.__tijd.G.pile.length, k: window.__tijd.G.card }));
  const speelt = () => page.waitForFunction(() => window.__tijd.screen === 'play' && window.__tijd.G.card !== null, null, { timeout: 9000 });

  await page.click('#btnStart'); await page.waitForTimeout(2200);
  await druk(' ', 1200);
  ok(await T(() => window.__tijd.screen) === 'play', 'laptop: spatie op de overdracht start de beurt niet');
  await druk(' '); await druk('Escape', 900);
  ok(await T(() => window.__tijd.screen) === 'handoff', 'laptop: Esc breekt het aftellen niet af');
  await druk(' '); await speelt(); await page.waitForTimeout(300);

  await page.keyboard.down(' ');
  ok(await T(() => document.querySelector('#btnGoed').classList.contains('tik')), 'laptop: goed zakt niet in bij de spatie');
  for (let i = 0; i < 4; i++) { await page.keyboard.down(' '); await page.waitForTimeout(100); }
  await page.keyboard.up(' '); await page.waitForTimeout(330);
  ok((await stand()).g === 1, `laptop: een vastgehouden spatie telt ${(await stand()).g} keer`);
  await druk('ArrowRight');
  ok((await stand()).g === 2, 'laptop: pijl naar rechts is geen goed');
  const voor = await stand();
  await druk('ArrowLeft');
  const na = await stand();
  ok(na.g === 2 && na.n === voor.n && na.k !== voor.k, 'laptop: pijl naar links is geen pas');
  // Pas met de muis zet de focus op pas; de spatie blijft goed.
  await page.click('#btnPas'); await page.waitForTimeout(330);
  await druk(' ');
  ok((await stand()).g === 3, 'laptop: na een klik op pas past de spatie');
  await druk('Escape', 600);
  ok(await T(() => !document.querySelector('#pauze').hidden), 'laptop: Esc opent de pauze niet');
  await druk('ArrowRight');
  ok((await stand()).g === 3, 'laptop: een pijl telt tijdens de pauze');
  await druk('Escape', 900);
  ok(await T(() => document.querySelector('#pauze').hidden), 'laptop: Esc sluit de pauze niet');
  await druk(' ');
  ok((await stand()).g === 4, 'laptop: na de pauze is de spatie geen goed');
  // Met Tab op de klokknop: de spatie drukt op de klokknop.
  await page.keyboard.press('Tab');
  await page.focus('#btnPauze'); await druk(' ', 600);
  ok((await stand()).g === 4 && await T(() => !document.querySelector('#pauze').hidden), 'laptop: spatie op een knop met de focus drukt er niet op');
  await druk('Escape', 900);

  await T(() => window.__tijd.timeUp());
  for (let i = 0; i < 25; i++) await druk(' ', 140);
  ok(await T(() => window.__tijd.screen) === 'handoff' && await T(() => document.querySelector('#btnStartTurn').classList.contains('neer')),
    'laptop: doortikken op de spatie na de bel begint de volgende beurt');

  for (const [scores, wie] of [[[[5, 0, 0], [2, 0, 0]], 1], [[[1, 0, 0], [2, 3, 0]], 0]]) {
    await page.evaluate(s => { window.__tijd.G.scores = s; window.__tijd.winner(); }, scores);
    await page.waitForFunction(() => !document.querySelector('#btnAgain').classList.contains('neer'));
    await page.click('#btnAgain'); await page.waitForTimeout(500);
    const r = await T(() => ({ team: window.__tijd.G.team, op: ['A', 'B'].filter(x => document.querySelector('#hoSide' + x).classList.contains('up')).join('') }));
    ok(r.team === wie && r.op === 'AB'[wie], `Nog een keer: ploeg ${wie} verloor, maar ${r.team} begint (rechtop: ${r.op})`);
    await page.waitForTimeout(700);
  }
  await page.context().close();
}

/* De schuifbalk met een muis: aan de rand van het venster en niet naast de
   kolom, de kolom in het midden, het wiel rolt ook naast de kolom, en wie de
   balk op Gewone sleept ziet de letter tot hij loslaat. Playwright verbergt
   schuifbalken standaard, dus dit is een eigen browser. */
async function schuifbalk() {
  const browser = await launch({ ignoreDefaultArgs: ['--hide-scrollbars'] });
  try {
    const page = await (await browser.newContext({ viewport: { width: 1000, height: 700 } })).newPage();
    await page.addInitScript(() => { try { localStorage.setItem('tijdisom.welkom', '1'); } catch (e) {} });
    await page.goto(APP_URL); await page.waitForTimeout(400);
    await page.click('#btnGear'); await page.waitForTimeout(500);
    const meet = s => page.evaluate(s => {
      const sc = document.querySelector(s + ' .setup-scroll'), k = sc.querySelector('.field, .cards').getBoundingClientRect();
      return { rechts: innerWidth - sc.getBoundingClientRect().right, midden: (k.left + k.right) / 2, breed: k.width, top: sc.scrollTop };
    }, s);
    const m = await meet('#s-setup');
    ok(m.rechts <= 8, `schuifbalk: ${m.rechts} px van de rand van het venster`);
    ok(Math.abs(m.midden - 500) <= 1 && Math.abs(m.breed - 528) <= 1, `schuifbalk: de kolom staat op ${m.midden}, ${m.breed} breed`);
    await page.mouse.move(60, 400); await page.mouse.wheel(0, 100); await page.waitForTimeout(300);
    ok((await meet('#s-setup')).top > 0, 'schuifbalk: het wiel rolt niet naast de kolom');

    await page.click('#rijGewoon'); await page.waitForTimeout(500);
    await page.mouse.move(992, 125); await page.mouse.down();
    await page.mouse.move(992, 350, { steps: 6 }); await page.waitForTimeout(200);
    const s = await page.evaluate(() => ({
      top: document.querySelector('#s-kaarten .setup-scroll').scrollTop,
      bel: !document.querySelector('#cbBel').hidden && document.querySelector('#cbBel').textContent,
      greep: getComputedStyle(document.querySelector('#cbGreep')).display }));
    ok(s.top > 0 && /^[B-Z]$/.test(s.bel) && s.greep === 'none', `schuifbalk: slepen geeft ${JSON.stringify(s)}`);
    await page.mouse.up(); await page.mouse.move(500, 350); await page.waitForTimeout(100);
    ok(await page.evaluate(() => document.querySelector('#cbBel').hidden), 'schuifbalk: de letter blijft staan na het loslaten');
  } finally { await browser.close(); }
}

/* De app gaat weg op het moment dat een beurt eindigt of begint. Drie
   eindes, elk herladen terwijl de laatste kaart nog vliegt of het stempel er
   ligt: de punten van die beurt moeten er na het herladen staan. En één
   begin: verborgen tussen het startsein en de eerste kaart mag de beurt niet
   onder de overdracht beginnen, want dan loopt er een klok en raakt een
   kaart zoek. Over http: op file:// overleeft de opslag van een verse
   context de eerste herlaadbeurt niet altijd. */
async function wegOpDeGrens(browser) {
  const srv = http.createServer((q, r) => {
    r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    r.end(fs.readFileSync(path.join(ROOT, 'index.html')));
  });
  await new Promise(k => srv.listen(0, k));
  const url = `http://localhost:${srv.address().port}/?debug`;
  const open = async () => {
    const page = await (await browser.newContext()).newPage();
    await page.addInitScript(() => {
      localStorage.setItem('tijdisom.welkom', '1');
      localStorage.setItem('tijdisom.settings', JSON.stringify({ size: 16, secs: 20 }));
    });
    await page.goto(url); await page.waitForTimeout(400);
    await page.click('#btnStart'); await page.waitForTimeout(600);
    return page;
  };
  const inBeurt = p => p.waitForFunction(() => __tijd.screen === 'play' && __tijd.G.card !== null, null, { timeout: 10000 });
  const einde = async (naam, ronde, leeg) => {
    const page = await open();
    await page.click('#btnStartTurn'); await inBeurt(page);
    const voor = await page.evaluate(([ronde, leeg]) => {
      const G = __tijd.G, r = ronde - 1;
      G.round = ronde;
      for (let i = 0; i < r; i++) G.scores[0][i] = G.deck.length;
      const n = leeg ? G.pile.length : 3;
      for (let i = 0; i < n; i++) __tijd.Spel.geraden(G);
      const team = G.team;
      if (leeg) document.querySelector('#btnGoed').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 }));
      else __tijd.timeUp();
      return { team, scores: JSON.stringify(G.scores), n: G.deck.length };
    }, [ronde, leeg]);
    await page.reload(); await page.waitForTimeout(900);
    const na = await page.evaluate(() => {
      const G = __tijd.G || JSON.parse(localStorage.getItem('tijdisom.game')).G;
      return { scherm: __tijd.screen, team: G.team, ronde: G.round, pile: G.pile.length, scores: JSON.stringify(G.scores) };
    });
    ok(na.scores === voor.scores, `weg op de grens (${naam}): de stand was ${voor.scores} en is na herladen ${na.scores}`);
    const uit = leeg && ronde === 3;
    ok(na.scherm === (uit ? 'winner' : 'handoff'), `weg op de grens (${naam}): na herladen op ${na.scherm}`);
    if (!leeg) ok(na.team === 1 - voor.team, `weg op de grens (${naam}): de andere ploeg is niet aan de beurt`);
    if (leeg && !uit) ok(na.team === voor.team && na.ronde === ronde + 1 && na.pile === voor.n,
      `weg op de grens (${naam}): de volgende ronde klopt niet: ${JSON.stringify(na)}`);
    await page.context().close();
  };
  const begin = async () => {
    const page = await open();
    await page.evaluate(() => {
      let weg = false;
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => weg });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => weg ? 'hidden' : 'visible' });
      const go = __tijd.Snd.go;
      __tijd.Snd.go = () => {
        go();
        setTimeout(() => { weg = true; document.dispatchEvent(new Event('visibilitychange')); window.__weg = true; }, 40);
      };
    });
    await page.click('#btnStartTurn');
    await page.waitForFunction(() => window.__weg, null, { timeout: 10000 });
    await page.waitForTimeout(500);
    const r = await page.evaluate(() => ({ scherm: __tijd.screen, card: __tijd.G.card, pile: __tijd.G.pile.length, n: __tijd.G.deck.length }));
    ok(r.scherm === 'handoff' && r.card === null && r.pile === r.n,
       'weg op de grens (startsein): de beurt begon onder de overdracht: ' + JSON.stringify(r));
    await page.context().close();
  };
  try {
    await Promise.all([einde('tijd om', 1, false), einde('stapel leeg', 1, true), einde('laatste ronde', 3, true), begin()]);
  } finally { srv.close(); }
}

(async () => {
  const browser = await launch();
  const STANDEN = [
    ['inlogwifi', () => inlogWifi(browser)],
    ['gedwongen donker', gedwongenDonker],
    ['opslag hapert', () => opslagHapert(browser)],
    ['geluid bezet', geluidBezet],
    ['scherm slaapt', () => schermSlaapt(browser)],
    ['oud toestel', () => oudToestel(browser)],
    ['kapotte release', () => kapotteRelease(browser)],
    ['update', () => update(browser)],
    ['weg op de grens', () => wegOpDeGrens(browser)],
    ['het vel na het eerste potje', () => velOpTijd(browser)],
    ['een laptop', () => laptop(browser)],
    ['de schuifbalk met een muis', schuifbalk],
  ];
  for (const [naam, toets] of STANDEN) {
    try { await toets(); }
    catch (e) { fails.push(`${naam}: ${e.message.split('\n')[0]}`); }
  }
  await browser.close();
  if (fails.length) { console.log('\nFOUT:\n' + fails.map(f => ' - ' + f).join('\n')); process.exit(1); }
  console.log(`  toestel in orde (${STANDEN.length} standen)`);
})();

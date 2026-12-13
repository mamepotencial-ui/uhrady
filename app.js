{
// Stropy úhrad v Kč. Po vydání vyhlášky pro rok 2027 upravte čísla a štítek.
const STROPY = {
  '2026': {one: 380, two: 335, three: 335, food: 290, lunch: 135, pozn: 'stropy platné v roce 2026'},
  '2027': {one: 410, two: 360, three: 335, food: 315, lunch: 145, pozn: 'návrh ministerstva práce pro rok 2027, zatím nevydaný'}
};

const kc = n => Math.round(n).toLocaleString('cs-CZ') + ' Kč';
const num = id => { const v = parseFloat(document.getElementById(id)?.value); return isFinite(v) && v > 0 ? v : 0; };
const pick = name => document.querySelector(`input[name="${name}"]:checked`)?.value;

// Dopisy: název a kotva na stránce vzory.html
const D = {
  rozpis: ['Žádost o rozpis plateb', 'rozpis'],
  vypoved: ['Výpověď smlouvy o nadstandardu', 'vypoved'],
  vraceni: ['Výzva k vrácení peněz', 'vraceni'],
  dar: ['Dovolání se neplatnosti daru', 'dar'],
  stiznost: ['Stížnost domovu', 'stiznost'],
  prezkum: ['Žádost o přezkum u ministerstva práce', 'prezkum'],
  ombudsman: ['Podnět ombudsmanovi', 'ombudsman']
};
const svg = p => `<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const SCHEMATA = [
  {id: 'prijeti', q: 'Chtěli po vás peníze za přijetí?', t: 'Dar za přijetí',
   ico: svg('<rect x="10" y="26" width="44" height="28" rx="3"/><rect x="6" y="18" width="52" height="10" rx="2"/><path d="M32 18v36"/><path d="M32 18c-4-8-14-10-14-3s10 3 14 3c4 0 14 4 14-3s-10-5-14 3z"/>'),
   jak: '„Sponzorský dar“, „vstupní poplatek“ nebo posun v pořadníku. Platí se na účet domova nebo nadace.', proc: 'Přijetí do služby nelze podmínit platbou. Inspekce ministerstva práce to v roce 2023 vyhodnotila jako porušení zákona.', co: 'Darovací smlouvu, výpis platby, e-maily, svědka rozhovoru.', docs: ['dar', 'stiznost', 'prezkum'], blok: 'prijeti'},
  {id: 'strop', q: 'Platíte za ubytování a stravu víc než strop?', t: 'Úhrada nad strop',
   ico: svg('<path d="M6 22h52" stroke-dasharray="6 5"/><rect x="12" y="30" width="10" height="24"/><rect x="27" y="14" width="10" height="40" fill="currentColor" fill-opacity=".25"/><rect x="42" y="34" width="10" height="20"/><path d="M6 54h52"/>'),
   jak: 'Úhrada za ubytování nebo stravu je vyšší než strop na den. Spočítat si to můžete v kalkulačce výše.', proc: 'Přímo překračuje vyhlášku č. 505/2006 Sb.', co: 'Smlouvu, ceník, měsíční vyúčtování.', docs: ['rozpis', 'vraceni', 'stiznost', 'prezkum'], blok: 'strop'},
  {id: 'pausal', q: 'Platíte paušál za praní, úklid nebo hygienu?', t: 'Povinné „fakultativní služby“',
   ico: svg('<rect x="12" y="6" width="40" height="52" rx="4"/><path d="M12 18h40"/><circle cx="20" cy="12" r="1.5" fill="currentColor"/><circle cx="32" cy="38" r="12"/><path d="M24 40c4-3 6 3 10 0s5-2 6-1"/>'),
   jak: 'Povinný paušál, praní, úklid, hygiena nebo podávání jídla účtované navíc.', proc: 'Jde o základní činnosti, které pokrývá úhrada a příspěvek na péči. Fakultativní služba musí být dobrovolná a skutečná.', co: 'Ceník, vyúčtování, popis toho, co se opravdu poskytuje.', docs: ['rozpis', 'vypoved', 'vraceni', 'stiznost', 'prezkum'], blok: 'pausal'},
  {id: 'subjekt', q: 'Posíláte peníze nadaci, spolku nebo firmě?', t: 'Platby propojenému subjektu',
   ico: svg('<path d="M6 54V28l12-8 12 8v26z"/><path d="M34 54V20l12-8 12 8v34z"/><path d="M14 54v-10h8v10M42 54v-10h8v10"/><path d="M22 14c6-8 16-8 22-2"/><path d="M44 6v6h-6"/>'),
   jak: '„Nájem“, „členský příspěvek“, „dar nadaci“ nebo služby sesterské firmy.', proc: 'Obchází stropy přes jinou firmu nebo nadaci. To, za co se platí, už pokrývá úhrada.', co: 'Výpisy plateb, smlouvy s tím subjektem, vazby v obchodním rejstříku.', docs: ['vypoved', 'vraceni', 'stiznost', 'prezkum'], blok: 'subjekt', pozn: 'Výzvu k vrácení pošlete domovu i tomu subjektu.'},
  {id: 'zdravotni', q: 'Platíte za léky, sestry nebo pomůcky?', t: 'Doplatky za zdravotní péči',
   ico: svg('<rect x="8" y="22" width="48" height="20" rx="10" transform="rotate(-35 32 32)"/><path d="M26 41l12-17" /><path d="M46 8v12M40 14h12"/>'),
   jak: 'Ošetřovatelská péče, podávání léků, pomůcky na poukaz.', proc: 'Hradí je zdravotní pojišťovna.', co: 'Vyúčtování, poukazy, výpis z pojišťovny.', docs: ['vraceni', 'stiznost'], blok: 'zdravotni', pozn: 'Napište také své zdravotní pojišťovně.'},
  {id: 'registrace', q: 'Je zařízení zapsané v registru sociálních služeb?', t: 'Neregistrovaná služba',
   ico: svg('<rect x="10" y="6" width="36" height="48" rx="3"/><path d="M18 18h20M18 26h20M18 34h10"/><circle cx="44" cy="44" r="10"/><path d="M51 51l7 7"/><path d="M41 41l6 6M47 41l-6 6"/>'),
   jak: '„Senior rezidence“ nebo „péče“, která v <a href="https://portal.gov.cz/sluzby-vs/vypis-z-registru-poskytovatelu-socialnich-sluzeb-S12091">registru poskytovatelů</a> není.', proc: 'Stropy tu neplatí, ale poskytovat sociální službu bez registrace je přestupek.', co: 'Smlouvu, popis péče, kdo ji poskytuje.', docs: [], blok: 'registrace', pozn: 'Podejte podnět krajskému úřadu, který služby registruje, a napište nám. Výzvu k vrácení peněz neposílejte.'}
];

const sch = document.getElementById('schemes');
if (sch) sch.innerHTML = SCHEMATA.map(s => `<article class="sch" id="sch-${s.id}">
  <div class="ico">${s.ico}</div><h3>${s.q}</h3><div class="kind">${s.t}</div>
  <dl><dt>Jak to poznáte</dt><dd>${s.jak}</dd><dt>Proč to není v pořádku</dt><dd>${s.proc}</dd>
  <dt>Co si schovat</dt><dd>${s.co}</dd>
  <dt>Co poslat</dt><dd>${s.docs.length ? `<ol class="docs">${s.docs.map(k => `<li><a href="vzory.html#${D[k][1]}">${D[k][0]}</a></li>`).join('')}</ol>` : ''}${s.pozn ? `<div class="note">${s.pozn}</div>` : ''}</dd></dl></article>`).join('');

const out = document.getElementById('out');
function calc() {
  const s = STROPY[pick('rok')] || STROPY['2026'];
  const dny = Math.min(31, num('dny') || 30);
  const ub = s[pick('pokoj')] || s.two;
  const st = pick('strava') === 'food' ? s.food : pick('strava') === 'lunch' ? s.lunch : 0;
  const strop = (ub + st) * dny;
  const plat = num('plat'), jine = num('jine'), jedno = num('jedno'), prijem = num('prijem');
  const nad = Math.max(0, plat - strop);
  const mesicne = nad + jine;
  const max = Math.max(strop, plat + jine, 1);
  const bar = (lab, v, cls) => `<div class="bar ${cls}"><div class="lab"><span>${lab}</span><span>${kc(v)}</span></div><div class="track"><div class="fill" style="width:${Math.min(100, v / max * 100)}%"></div></div></div>`;

  let h = `<div>Za měsíc můžete navíc platit až</div>
    <div class="big ${mesicne + jedno > 0 ? 'over' : 'ok'}">${kc(mesicne)}</div>
    <div class="note">Strop: ${dny} × (${ub} + ${st}) Kč = ${kc(strop)}, ${s.pozn}.</div>
    <div class="bars">${bar('Zákonný strop za ubytování a stravu', strop, '')}${bar('Platíte celkem', plat + jine, 'pay')}</div><ul>`;
  if (nad > 0) h += `<li>Úhrada je o <b>${kc(nad)}</b> vyšší než strop. Jde o <a href="#sch-strop">úhradu nad strop</a>.</li>`;
  else if (plat > 0) h += `<li>Úhrada za ubytování a stravu je v rámci stropu.</li>`;
  if (jine > 0) h += `<li>Další platby <b>${kc(jine)}</b> měsíčně jsou v pořádku jen tehdy, když jde o skutečné služby z ceníku, které si klient sám objednal. Jinak jde o <a href="#sch-pausal">povinný paušál</a> nebo <a href="#sch-subjekt">platbu propojenému subjektu</a>.</li>`;
  if (jedno > 0) h += `<li>Jednorázová platba <b>${kc(jedno)}</b>: byla-li podmínkou přijetí nebo posunu v pořadníku, jde o <a href="#sch-prijeti">dar za přijetí</a>.</li>`;
  if (mesicne > 0) h += `<li>Za 3 roky, tedy dobu, za kterou lze peníze obvykle vymáhat, by to bylo <b>${kc(mesicne * 36 + jedno)}</b>.</li>`;
  if (prijem > 0) {
    const zbyt = prijem * 0.85;
    h += zbyt < (plat || strop)
      ? `<li>Klientovi musí zůstat 15 % příjmu. Z jeho peněz tak může jít na ubytování a stravu nejvýš <b>${kc(zbyt)}</b>. Pokud platí víc, <a href="#napiste">napište nám</a>.</li>`
      : `<li>Klientovi musí zůstat 15 % příjmu, tedy aspoň ${kc(prijem * 0.15)}.</li>`;
  }
  h += `</ul><p style="margin:16px 0 0"><a href="#pripad">Najít svůj případ</a> · <a href="vzory.html">Vzory dopisů</a></p>`;
  out.innerHTML = h;
}
const f = document.getElementById('f');
if (f && out) { f.addEventListener('input', calc); f.addEventListener('submit', e => e.preventDefault()); calc(); }

// Kopírování vzorů dopisů
for (const b of document.querySelectorAll('.copy')) {
  b.addEventListener('click', async () => {
    const pre = document.getElementById(b.dataset.for);
    try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Zkopírováno'; }
    catch { const r = document.createRange(); r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent = 'Označeno, zkopírujte Ctrl+C'; }
    setTimeout(() => { b.textContent = 'Kopírovat text'; }, 2500);
  });
}
}

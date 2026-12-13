{
// Stropy úhrad v Kč. Po vydání vyhlášky pro rok 2027 upravte čísla a štítek.
const STROPY = {
  '2026': {one: 380, two: 335, three: 335, food: 290, lunch: 135, pozn: 'stropy platné v roce 2026'},
  '2027': {one: 410, two: 360, three: 335, food: 315, lunch: 145, pozn: 'návrh MPSV pro rok 2027, zatím nevydaný'}
};

const kc = n => Math.round(n).toLocaleString('cs-CZ') + ' Kč';
const num = id => { const v = parseFloat(document.getElementById(id)?.value); return isFinite(v) && v > 0 ? v : 0; };
const pick = name => document.querySelector(`input[name="${name}"]:checked`)?.value;

const SCHEMATA = [
  {k: 'A', t: 'Dar za přijetí', jak: '„Sponzorský dar“, „vstupní poplatek“ nebo posun v pořadníku. Platí se na účet domova nebo nadace.', proc: 'Přijetí do služby nelze podmínit platbou. Inspekce MPSV to v roce 2023 vyhodnotila jako porušení zákona.', co: 'Darovací smlouvu, výpis platby, e-maily, svědka rozhovoru.', post: 'Dopisy 2 a 3, odstavec A.'},
  {k: 'B', t: 'Příplatek nad strop', jak: 'Úhrada za ubytování nebo stravu je vyšší než 335 nebo 380 Kč a 290 Kč za den (2026).', proc: 'Přímo překračuje vyhlášku č. 505/2006 Sb.', co: 'Smlouvu, ceník, měsíční vyúčtování.', post: 'Dopisy 1, 2 a 3, odstavec B.'},
  {k: 'C', t: 'Falešné fakultativní služby', jak: 'Povinný paušál, praní, úklid, hygiena nebo podávání jídla účtované navíc.', proc: 'Jde o základní činnosti hrazené úhradou a příspěvkem na péči. Fakultativní služba musí být dobrovolná a skutečná.', co: 'Ceník, vyúčtování, popis toho, co se reálně poskytuje.', post: 'Dopisy 1, 2 a 3, odstavec C.'},
  {k: 'D', t: 'Platby propojenému subjektu', jak: '„Nájem“, „členský příspěvek“, „dar nadaci“ nebo služby sesterské firmy.', proc: 'Obchází stropy přes jiné IČO. To, za co se platí, už pokrývá úhrada.', co: 'Výpisy plateb, smlouvy s tím subjektem, vazby v obchodním rejstříku.', post: 'Dopis 2 oběma subjektům, dopis 3, odstavec D.'},
  {k: 'E', t: 'Doplatky za zdravotní péči', jak: 'Ošetřovatelská péče, podávání léků, pomůcky na poukaz.', proc: 'Hradí je zdravotní pojišťovna.', co: 'Vyúčtování, poukazy, výpis z pojišťovny.', post: 'Dopis 2, stížnost pojišťovně, odstavec E.'},
  {k: 'F', t: 'Neregistrovaná služba', jak: '„Senior rezidence“ nebo „péče“ bez zápisu v registru.', proc: 'Stropy tu neplatí, ale poskytovat sociální službu bez registrace je přestupek.', co: 'Smlouvu, popis péče, kdo ji poskytuje.', post: 'Podnět krajskému úřadu a dotaz do poradny.'}
];

const sch = document.getElementById('schemes');
if (sch) sch.innerHTML = SCHEMATA.map(s => `<article class="sch" id="sch-${s.k}">
  <div class="tag">${s.k}</div><h3>${s.t}</h3>
  <dl><dt>Jak vypadá</dt><dd>${s.jak}</dd><dt>Proč je to většinou protiprávní</dt><dd>${s.proc}</dd>
  <dt>Co sebrat</dt><dd>${s.co}</dd><dt>Postup</dt><dd><a href="vzory.html">${s.post}</a></dd></dl></article>`).join('');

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
    <div class="note" style="color:#c4d9df">Strop: ${dny} × (${ub} + ${st}) Kč = ${kc(strop)}, ${s.pozn}.</div>
    <div class="bars">${bar('Zákonný strop za ubytování a stravu', strop, '')}${bar('Platíte celkem', plat + jine, 'pay')}</div><ul>`;
  if (nad > 0) h += `<li>Úhrada je o <b>${kc(nad)}</b> vyšší než strop. To je <a href="#sch-B">schéma B</a>.</li>`;
  else if (plat > 0) h += `<li>Úhrada za ubytování a stravu je v rámci stropu.</li>`;
  if (jine > 0) h += `<li>Další platby <b>${kc(jine)}</b> měsíčně jsou v pořádku jen tehdy, když jde o skutečné služby z ceníku, které si klient sám objednal. Jinak jde o <a href="#sch-C">schéma C</a> nebo <a href="#sch-D">D</a>.</li>`;
  if (jedno > 0) h += `<li>Jednorázová platba <b>${kc(jedno)}</b>: byla-li podmínkou přijetí nebo posunu v pořadníku, jde o <a href="#sch-A">schéma A</a>.</li>`;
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

import { createViewer, W } from './engine.js';
import { huset } from './venues.js';

// Dagbygger til virksomheder (Gustav 30/11): programmet ligger fast, og man vælger kun antal og en af FARs køkkenworkshops
// (kimchi, sauerkraut, syltning, kondimenter eller grøntsagssmagning).
// Sankning, urter og te, vinsmagning, Palmehuset og valg af varighed og mad er taget ud for at holde kombinationerne nede.
// Indholdet kommer fra "Teambuilding til virksomheder" (Thor og Anders), "FAR services" og Gustav 30/11. Ret teksterne her.
const GLAS = 'Et afbræk, hvor I laver noget med hænderne sammen med vores kokke og tager glassene med hjem.';
export const WORKSHOPS = {
  kimchi: { navn: 'Kimchi', tekst: GLAS },
  sauerkraut: { navn: 'Sauerkraut', tekst: GLAS },
  syltning: { navn: 'Syltning', tekst: GLAS },
  kondimenter: { navn: 'Kondimenter', tekst: GLAS },
  // Gustav 30/11: grøntsagssmagning med i byggeren
  groentsagssmagning: { navn: 'Grøntsagssmagning', tekst: 'Et afbræk, hvor I smager jer igennem sæsonens grøntsager sammen med vores kokke.' },
};
export const DAG = { navn: 'Hel dag', tid: '09.00-16.30', sted: 'Kulturhuset Fabula' };
const MAKS_WORKSHOP = 24;

// Dagbyggeren viser kun den del af huset, dagen bruger (plateauet og bordet nedenunder), ikke køkkenet.
const husetDag = { ...huset, view(name, layout, info) {
  if (name !== 'persp') return huset.view(name, layout, info);
  const P = (x, y, h) => { const [X, Z] = W(x, y); return [X, h, Z]; };
  if (layout.endsWith('langsiden')) return { pos: P(26, 38, 30), tgt: P(12.8, 8.6, 1.0), fov: 30, fit: 1.2 };
  return { pos: P(18.5, 24.5, 18), tgt: P(4.3, 7.4, 1.8), fov: 30, fit: 1.2 };
} };

// Workshop ved bordene på plateauet; maden ved samtalebordet, eller ved langsiden når de er flere end 24.
function opstilling(s) {
  const down = s.antal > MAKS_WORKSHOP ? 'langsiden' : 'samtalebordet';
  const def = huset.layouts[`workshop-${down}`];
  return { venue: 'huset', layout: `workshop-${down}`, navn: `Hele huset · ${def.title}`, maks: MAKS_WORKSHOP };
}

export function program(s) {
  const ned = s.antal > MAKS_WORKSHOP ? 'Langsiden' : 'Samtalebordet';
  const w = WORKSHOPS[s.workshop];
  return [
    { tid: '09.00', navn: 'Morgenmad', tekst: 'Kaffe og surdejsbolle med ost og hjemmelavet marmelade.', sted: ned, view: 'ned' },
    { tid: '09.30', navn: 'Rundvisning', tekst: 'Grønttorvet, Kulturhuset Fabula og FAR.', sted: 'Huset', view: 'persp' },
    { tid: '10.30', navn: 'Jeres eget møde', tekst: 'Plateauet med stor skærm til oplæg eller møde.', sted: 'Plateauet', view: 'op' },
    { tid: '12.00', navn: 'Frokost', tekst: 'Sæsonens grøntsager, og vi fortæller om maden.', sted: ned, view: 'ned' },
    { tid: '13.00', navn: `Køkkenworkshop: ${w.navn.toLowerCase()}`, tekst: w.tekst, sted: 'Plateauet', view: 'op' },
    { tid: '14.30', navn: 'Jeres egen tid', tekst: 'Til mødet, en pause eller en tur rundt på Grønttorvet.', sted: 'Plateauet', view: 'op', fri: true },
    { tid: '16.00', navn: 'Kaffe og kage', tekst: 'Hjemmebagt kage og kaffe.', sted: ned, view: 'ned' },
    { tid: '16.30', navn: 'Farvel', tekst: 'Tak for i dag.', sted: 'Huset', view: 'persp' },
  ];
}
function advarsler(s) {
  return s.antal > MAKS_WORKSHOP ? [`Køkkenworkshoppen er til højst ${MAKS_WORKSHOP}. Er I flere, så skriv til os, og vi finder en løsning.`] : [];
}

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const knap = (tekst, valgt, onclick) => { const b = el('button'); b.type = 'button'; b.textContent = tekst; b.setAttribute('aria-pressed', valgt); b.onclick = onclick; return b; };

export function mountDag(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const s = { antal: 20, workshop: 'kimchi' };
  const formSel = root.dataset.form || '#forespoergsel';
  root.innerHTML = '';
  const valg = el('div', 'dag-valg'), vis = el('div', 'dag-vis');
  root.append(valg, vis);
  const box = el('div', 'far3d'); box.dataset.ready = '1'; vis.append(box);
  const cap = el('div', 'far3d-cap'), stage = el('div', 'far3d-stage'), views = el('div', 'far3d-views');
  box.append(cap, views, stage);
  const prog = el('ol', 'dag-program'), adv = el('div', 'dag-advarsel'), cta = el('div', 'dag-cta');
  vis.append(adv, prog, cta);
  const viewer = createViewer(stage, {
    venues: { huset: husetDag }, touchAction: 'pan-y', wheelModifier: true,
    onChange: ({ info, def }) => { cap.innerHTML = `<b>${def.title}</b><span>${def.short(info)}</span>`; },
    onView: name => views.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === name)),
  });
  let shown = '', tegnet = false;

  function gruppe(titel, ...born) { const g = el('div', 'dag-gruppe'); g.append(el('div', 'dag-titel', titel), ...born); return g; }
  function tegn() {
    const o = opstilling(s), p = program(s), a = advarsler(s), w = WORKSHOPS[s.workshop];
    // valg
    valg.innerHTML = '';
    const antal = el('div', 'dag-antal');
    const minus = knap('−', false, () => { s.antal = Math.max(4, s.antal - 2); tegn(); });
    const plus = knap('+', false, () => { s.antal = Math.min(100, s.antal + 2); tegn(); });
    const inp = el('input'); inp.type = 'number'; inp.min = 4; inp.max = 100; inp.value = s.antal; inp.setAttribute('aria-label', 'Antal deltagere');
    inp.onchange = () => { s.antal = Math.max(4, Math.min(100, +inp.value || 4)); tegn(); };
    antal.append(minus, inp, plus, el('span', '', 'personer'));
    valg.append(gruppe('Hvor mange er I?', antal));
    const ws = el('div', 'dag-chips');
    for (const [k, v] of Object.entries(WORKSHOPS)) ws.append(knap(v.navn, s.workshop === k, () => { s.workshop = k; tegn(); }));
    const note = el('p', 'dag-note'); note.textContent = w.tekst;
    valg.append(gruppe('Vælg jeres køkkenworkshop', ws, note));
    const fast = el('p', 'dag-note');
    fast.textContent = `${DAG.navn} fra ${DAG.tid.replace('-', ' til ')} i ${DAG.sted}. Morgenmad, rundvisning, frokost og kaffe er med, og der er tid til jeres eget møde.`;
    valg.append(gruppe('Dagen', fast));
    // Bjælke nederst på mobil: viser at valget er taget og fører ned til dagen
    const bar = el('div', 'dag-bar' + (a.length ? ' adv' : '') + (tegnet ? ' ping' : ''));
    const txt = el('span');
    txt.textContent = a.length ? a[0] : `${w.navn} · ${s.antal} personer`;
    if (!a.length) { const sm = el('small'); sm.textContent = `${DAG.navn} · ${DAG.sted}`; txt.append(sm); }
    bar.append(txt, knap('Se dagen ↓', false, () => vis.scrollIntoView({ behavior: 'smooth', block: 'start' })));
    valg.append(bar);
    tegnet = true;
    // 3D
    const key = `${o.venue}:${o.layout}`;
    if (key !== shown) {
      const first = !shown; shown = key;
      viewer.show(o.venue, o.layout, first);
      views.innerHTML = '';
      for (const [v, t] of [['persp', 'Overblik'], ['op', 'Ovenpå'], ['ned', 'Nedenunder']]) { const b = knap(t, false, () => viewer.setView(v)); b.dataset.v = v; views.append(b); }
    }
    // advarsler og program
    adv.innerHTML = a.map(t => `<p>${t}</p>`).join(''); adv.hidden = !a.length;
    prog.innerHTML = '';
    for (const x of p) {
      const li = el('li', x.fri ? 'fri' : '', `<time>${x.tid}</time><b>${x.navn}</b><em>${x.sted}</em><span>${x.tekst}</span>`);
      li.tabIndex = 0; li.onclick = () => viewer.setView(x.view); li.onkeydown = e => { if (e.key === 'Enter') viewer.setView(x.view); };
      prog.append(li);
    }
    cta.innerHTML = '';
    cta.append(knap('Forespørg på denne dag →', false, () => send(o, p)));
    // Altid en vej udenom byggeren: fører ned til kontaktfeltet (FAR Kontakt fra forsiden), ellers mail
    const hj = el('p', 'dag-hjaelp'), lnk = el('a');
    lnk.href = 'mailto:hej@farcph.dk'; lnk.textContent = 'Tag altid bare fat i os';
    lnk.onclick = e => { const k = document.querySelector(root.dataset.kontakt || '.far-kontakt'); if (k) { e.preventDefault(); k.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
    hj.append('Passer det ikke helt? ', lnk, ', så finder vi en løsning sammen.');
    cta.append(hj);
  }
  function send(o, p) {
    const w = WORKSHOPS[s.workshop];
    const resume = `${DAG.navn} · ${s.antal} personer · ${DAG.sted} · Køkkenworkshop: ${w.navn.toLowerCase()}`;
    const tekst = [resume, ...p.map(x => `${x.tid} ${x.navn} (${x.sted})`)].join('\n');
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'far3d_dag', far3d_valg: resume }); } catch (e) { /* ingen sporing */ }
    const host = document.querySelector(formSel), form = host && (host.tagName === 'FORM' ? host : host.querySelector('form'));
    if (!form) return;
    const skjult = (navn, v) => { let h = form.querySelector(`input[name="${navn}"]`); if (!h) { h = el('input'); h.type = 'hidden'; h.name = navn; form.insertBefore(h, form.firstChild); } h.value = v; };
    skjult('Program', tekst);
    skjult('Rum og opstilling', o.navn);
    skjult('Workshop', w.navn);
    const antal = form.querySelector('[name="Antal gaester"]'); if (antal) antal.value = s.antal;
    const hvor = form.querySelector('select[name="Hvor"]');
    if (hvor) for (const op of hvor.options) if (/fabula/i.test(op.text)) { hvor.value = op.value; hvor.dispatchEvent(new Event('change', { bubbles: true })); }
    let chip = form.parentNode.querySelector('.far3d-valg');
    if (!chip) { chip = el('div', 'far3d-valg'); form.parentNode.insertBefore(chip, form); }
    chip.innerHTML = '<span>Jeres dag</span><b></b><button type="button">Skift</button>';
    chip.querySelector('b').textContent = resume;
    chip.querySelector('button').onclick = () => root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  tegn();
}
export function bootDag() { document.querySelectorAll('.far3d-dag').forEach(mountDag); }

/* FAR forespørgselsformular: ét spørgsmål ad gangen, tilpasset ydelsen (Gustav 30/11).
   Hentes af embed'en i komponenten FAR Forespørgsel på farcph.dk. Uden JavaScript er det den almindelige formular. */
(function(){
  if (!document.getElementById('far-trin-css')) {
    var st = document.createElement('style'); st.id = 'far-trin-css';
    st.textContent = "/* \u00c9t sp\u00f8rgsm\u00e5l ad gangen, tilpasset ydelsen (Gustav 30/11). G\u00e6lder kun, n\u00e5r scriptet k\u00f8rer; uden JavaScript er det den almindelige formular. */\n.far-trin .far-form_felter{display:block;min-height:9rem}\n.far-trin .far-form_felt{display:none}\n.far-trin .far-form_felt.er-aktiv{display:block;animation:trin-ind .25s ease}\n@keyframes trin-ind{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\n.far-trin .far-form_felt .far-form_label{display:block;font-size:1.5rem;line-height:1.2;letter-spacing:-.01em;text-transform:none;margin:0 0 1rem}\n.far-trin .far-form_felt .far-form_input{font-size:1.25rem;padding:.6rem 0;height:auto}\n.far-trin .far-form_felt .is-besked{min-height:7rem}\n.far-trin .trin-skjult{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;border:0!important;padding:0!important}\n.trin-hint{margin:-.4rem 0 1rem;font-size:.9375rem;line-height:1.45;color:#4a4a44}\n.trin-hint[hidden]{display:none}\n.trin-top{display:flex;align-items:center;gap:1rem;margin:0 0 1.5rem}\n.trin-tal{font-size:.75rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}\n.trin-bar{flex:1;height:2px;background:rgba(47,47,47,.15)}\n.trin-bar i{display:block;height:100%;width:0;background:#2F2F2F;transition:width .3s ease}\n.trin-valg{display:flex;flex-wrap:wrap;gap:.5rem}\n.trin-valg button{font:inherit;font-size:.875rem;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1.2;text-align:center;border:1px solid #2F2F2F;border-radius:0;background:#F5F5F5;color:#2F2F2F;padding:.85rem 1.1rem;margin:0;cursor:pointer;transition:background-color .2s,color .2s}\n.trin-valg button:hover{background:#2F2F2F;color:#F5F5F5}\n.trin-valg button[aria-pressed=\"true\"]{background:#CAE474;color:#2F2F2F}\n.trin-valg button:focus-visible,.trin-tilbage:focus-visible{outline:2px solid #2F2F2F;outline-offset:2px}\n.trin-valg.med-tekst{flex-direction:column;align-items:stretch;max-width:36rem}\n.trin-valg.med-tekst button{text-align:left;padding:.85rem 1rem}\n.trin-valg button b{display:block;font-weight:700}\n.trin-valg button span{display:block;margin-top:.3rem;font-size:.875rem;font-weight:500;letter-spacing:0;text-transform:none;line-height:1.4}\n.trin-fejl{min-height:1.5em;margin:.75rem 0 0;font-size:.9375rem;font-weight:600}\n.trin-knapper{display:flex;align-items:center;gap:1rem;margin-top:1rem}\n.trin-tilbage{font:inherit;font-size:.8125rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;background:none;border:0;padding:.5rem 0;margin:0;color:#2F2F2F;cursor:pointer;text-decoration:underline;text-underline-offset:.25em}\n.trin-tilbage[hidden],.far-trin .far-form_knap[hidden]{display:none!important}\n.far-trin .trin-knapper .far-form_knap{margin:0}\n.trin-mellem{flex:1}\n.trin-tip{font-size:.8125rem;color:#6b6b63;white-space:nowrap}\n.trin-tip[hidden]{display:none}\n@media (pointer:coarse){.trin-tip{display:none}}\n@media (max-width:767px){.far-trin .far-form_felt .far-form_label{font-size:1.25rem}.trin-valg button{flex:1 1 auto}}\n@media (prefers-reduced-motion:reduce){.far-trin .far-form_felt.er-aktiv{animation:none}.trin-bar i{transition:none}}\n";
    document.head.appendChild(st);
  }
})();
(function(){
  // Svarmuligheder: [værdi i mailen, tekst på knappen, forklaring, forløb]
  var JANEJ = [['Ja','Ja'], ['Nej','Nej']];
  var SERV = [
    ['Family style', 'Family style', 'Fadene står på bordet, og I deler. Sådan laver vi det helst.'],
    ['Enkeltvis', 'Enkeltvis', 'Hver gæst får sin egen tallerken. Det er en mere eksklusiv og stringent oplevelse. Den kræver flere hænder i køkkenet, så det regner vi med i prisen.'],
    ['Kombineret', 'Kombineret', 'Fx mellemretten enkeltvis og resten til deling.'],
    ['Ved ikke endnu', 'Ved ikke endnu', 'Vi hjælper jer med at vælge.']
  ];
  // Budget i intervaller (Gustav 30/11). Bryllupper har store intervaller, selskaber lavere.
  var BUDGET = [['Under 20.000 kr.','Under 20.000 kr.'], ['20.000-40.000 kr.','20.000-40.000 kr.'], ['40.000-75.000 kr.','40.000-75.000 kr.'], ['Over 75.000 kr.','Over 75.000 kr.'], ['Ved ikke endnu','Ved ikke endnu']];
  var BUDGET_SELSKAB = [['Under 10.000 kr.','Under 10.000 kr.'], ['10.000-20.000 kr.','10.000-20.000 kr.'], ['20.000-40.000 kr.','20.000-40.000 kr.'], ['Over 40.000 kr.','Over 40.000 kr.'], ['Ved ikke endnu','Ved ikke endnu']];
  var H = {
    fabula: ['Hos FAR i Fabula', 'Hos os i Fabula', 'Restauranten i Kulturhuset Fabula på Grønttorvet.'],
    palme: ['Palmehuset', 'Palmehuset', 'Drivhuset ved Kulturhuset Fabula. Åbent fra april til oktober.'],
    lev: ['Levering', 'Levering', 'Vi leverer fra 15 personer. Transport koster 500 kr. i København og omegn (postnr. 1000-2999) og 1.000 kr. på resten af Sjælland. På Fyn og i Jylland koster den fra 2.500 kr.'],
    hent: ['Afhentning', 'Afhentning', 'I henter maden i vores restaurant i Valby.'],
    andet: ['Et andet sted', 'Et andet sted', 'Vi kommer med maden og kokkene. Transport koster 500 kr. i København og omegn (postnr. 1000-2999) og 1.000 kr. på resten af Sjælland. På Fyn og i Jylland koster den fra 2.500 kr.'],
    ved: ['Ved ikke endnu', 'Ved ikke endnu', '']
  };
  var PERIODE = 'Ligger datoen ikke fast, så skriv en periode.';
  var CIRKA = 'Et cirka-tal er fint.';

  // Forløbene. f = feltets navn i formularen. ny = feltet findes kun her og oprettes af scriptet.
  var FLOW = {
    bryllup: {navn:'Bryllup', trin:[
      {f:'Dato og tidsrum', q:'Hvornår skal I giftes?', h:PERIODE},
      {f:'Antal gaester', q:'Hvor mange gæster bliver I?', h:CIRKA},
      {f:'Hvor', q:'Hvor skal festen være?', valg:[H.palme, H.fabula, H.andet, H.ved]},
      {f:'Servering', q:'Hvordan skal maden serveres?', valg:SERV},
      {f:'Budget', q:'Hvad er jeres budget til maden?', h:'Maden koster typisk 350-500 kr. pr. kuvert. Drikke kommer oveni.', valg:BUDGET},
      {f:'Tilbud paa drikkepakker', q:'Skal vi også stå for drikkevarerne?', valg:JANEJ},
      {f:'Besked', q:'Fortæl os om jeres dag', h:'Fx stemning, allergier eller ønsker til menuen.'}
    ]},
    selskab: {navn:'Selskab', trin:[
      {f:'Dato og tidsrum', q:'Hvornår skal det være?', h:PERIODE},
      {f:'Antal gaester', q:'Hvor mange bliver I?', h:CIRKA},
      {f:'Hvor', q:'Hos os eller hos jer?', valg:[H.fabula, H.palme, H.lev, H.hent]},
      {f:'Servering', q:'Hvordan skal maden serveres?', valg:SERV},
      {f:'Budget', q:'Har I et budget?', h:'Det hjælper os med at foreslå den rigtige menu.', valg:BUDGET_SELSKAB},
      {f:'Tilbud paa drikkepakker', q:'Skal vi sende et tilbud på drikkepakker?', valg:JANEJ},
      {f:'Besked', q:'Er der mere, vi skal vide?', h:'Fx allergier eller ønsker til menuen.'}
    ]},
    julefrokost: {navn:'Julefrokost', trin:[
      {f:'Antal gaester', q:'Hvor mange bliver I?', h:'Julemenuen er til grupper fra 8 personer.'},
      {f:'Dato og tidsrum', q:'Hvornår vil I holde julefrokost?'},
      {f:'Hvor', q:'Hos os eller hos jer?', valg:[['Hos FAR i Fabula','Hos os','I vores restaurant i Kulturhuset Fabula.'], ['Levering','Hos jer','Vi leverer fra 15 personer. Transport koster 500 kr. i København og omegn (postnr. 1000-2999) og 1.000 kr. på resten af Sjælland. På Fyn og i Jylland koster den fra 2.500 kr.']]},
      {f:'Tilbud paa drikkepakker', q:'Skal vi sende et tilbud på drikkepakker?', h:'Vi har tre drikkepakker, også en uden alkohol.', valg:JANEJ},
      {f:'Besked', q:'Er der mere, vi skal vide?', h:'Fx allergier.'}
    ]},
    teambuilding: {navn:'En dag i køkkenet', trin:[
      {f:'Antal gaester', q:'Hvor mange bliver I?', h:CIRKA},
      {f:'Dato og tidsrum', q:'Hvilken dag passer jer?', h:PERIODE},
      {f:'Workshop', ny:1, q:'Hvilken køkkenworkshop vil I lave?', h:'Workshoppen er et afbræk efter frokost.', valg:[['Kimchi','Kimchi'], ['Sauerkraut','Sauerkraut'], ['Syltning','Syltning'], ['Kondimenter','Kondimenter'], ['Grøntsagssmagning','Grøntsagssmagning'], ['Ved ikke endnu','Ved ikke endnu']]},
      {f:'Besked', q:'Er der mere, vi skal vide?', h:'Fx allergier eller ønsker til dagen.'}
    ]},
    moede: {navn:'Mødeforplejning', trin:[
      {f:'Antal gaester', q:'Hvor mange deltager i mødet?', h:CIRKA},
      {f:'Dato og tidsrum', q:'Hvornår er mødet?', h:'Dag og tidsrum, fx 12. marts kl. 9-15.'},
      {f:'Pakke', ny:1, q:'Hvad skal I have?', valg:[
        ['Pakke 1: Kaffe og vand', 'Kaffe og vand', 'Filterkaffe og vand hele dagen. Kage kan komme med.'],
        ['Pakke 2: Let morgenmad', 'Let morgenmad', 'Surdejsbolle med ost og marmelade, og kaffe og vand hele dagen.'],
        ['Pakke 3: Morgenmad og frokost', 'Morgenmad og frokost', 'Som let morgenmad, og frokost i caféen med ugens ret og salat.'],
        ['Ved ikke endnu', 'Ved ikke endnu', '']]},
      {f:'Lokale', ny:1, q:'Mangler I et sted at holde mødet?', h:'Lokale er ikke med i pakkerne.', valg:JANEJ},
      {f:'Besked', q:'Er der mere, vi skal vide?', h:'Fx allergier.'}
    ]},
    frokost: {navn:'Frokostordning', trin:[
      {f:'Antal gaester', q:'Hvor mange skal have frokost?', h:'Vi leverer fra 20 kuverter pr. dag. I kan slå jer sammen med andre virksomheder på samme adresse.'},
      {f:'Hvor', q:'Hvor vil I spise?', valg:[['Hos FAR i Fabula','I caféen hos os','Sammen med de andre virksomheder i Kulturhuset Fabula.'], ['Levering','Leveret ud til jer','Fra 20 kuverter pr. leveringsdag.']]},
      {f:'Dage om ugen', ny:1, q:'Hvor mange dage om ugen?', valg:[['1','1'], ['2','2'], ['3','3'], ['4','4'], ['5','5']]},
      {f:'Dato og tidsrum', q:'Hvornår vil I starte?'},
      {f:'Besked', q:'Er der mere, vi skal vide?', h:'Fx allergier eller hvor I holder til.'}
    ]},
    kompetence: {navn:'Oplæg og workshops', trin:[
      {f:'Format', ny:1, q:'Hvad er I interesseret i?', valg:[
        ['Oplæg','Oplæg','Om madsystemet og de gårde, vi køber hos.'],
        ['Workshop','Workshop','To timer i køkkenet med kimchi, sauerkraut, syltning eller kondimenter.'],
        ['Forløb over flere gange','Forløb over flere gange','For jer, der selv arbejder med mad.'],
        ['Ved ikke endnu','Ved ikke endnu','']]},
      {f:'Antal gaester', q:'Hvor mange deltager?', h:CIRKA},
      {f:'Dato og tidsrum', q:'Hvornår passer det jer?', h:PERIODE},
      {f:'Hvor', q:'Hos os eller hos jer?', valg:[['Hos FAR i Fabula','Hos os','På plateauet i Kulturhuset Fabula, hvor der er plads til 24.'], ['Et andet sted','Hos jer','Vi kommer ud til jer.']]},
      {f:'Besked', q:'Fortæl os lidt om jer', h:'Fx hvad I arbejder med, og hvad I gerne vil have med hjem.'}
    ]},
    arrangoer: {navn:'Arrangører', trin:[
      {f:'Format', ny:1, q:'Hvad skal vi lave?', valg:[['Talk eller workshop','Talk eller workshop'], ['Festival eller madbod','Festival eller madbod'], ['Pop-up','Pop-up'], ['Andet','Andet']]},
      {f:'Dato og tidsrum', q:'Hvornår er arrangementet?', h:PERIODE},
      {f:'Antal gaester', q:'Hvor mange gæster forventer I?', h:CIRKA},
      {f:'Besked', q:'Fortæl os om arrangementet', h:'Fx hvem I er, og hvad I forestiller jer.'}
    ]},
    standard: {navn:'Forespørgsel', trin:[
      {f:'Antal gaester', q:'Hvor mange bliver I?', h:CIRKA},
      {f:'Dato og tidsrum', q:'Hvornår skal det være?', h:PERIODE},
      {f:'Hvor', q:'Hos os eller hos jer?', valg:[H.fabula, H.lev, H.hent]},
      {f:'Servering', q:'Hvordan skal maden serveres?', valg:SERV},
      {f:'Tilbud paa drikkepakker', q:'Skal vi sende et tilbud på drikkepakker?', valg:JANEJ},
      {f:'Budget', q:'Har I et budget?', valg:BUDGET_SELSKAB},
      {f:'Besked', q:'Er der mere, vi skal vide?', h:'Fx allergier eller ønsker til menuen.'}
    ]}
  };
  var KONTAKT = [
    {f:'Navn', q:'Hvad hedder du?'},
    {f:'Email', q:'Hvor skal vi sende svaret?'},
    {f:'Telefon', q:'Og et telefonnummer?'}
  ];
  // Siderne. Har en side et første spørgsmål, styrer svaret, hvilket forløb der følger.
  var SIDE = {
    '/': {flow:'standard', start:{f:'Anledning', ny:1, q:'Hvad er I ude efter?', valg:[
      ['Selskab eller fest', 'Selskab eller fest', 'Konfirmation, fødselsdag eller en anden fest', 'selskab'],
      ['Bryllup', 'Bryllup', '', 'bryllup'],
      ['Julefrokost', 'Julefrokost', '', 'julefrokost'],
      ['Oplæg og workshops', 'Oplæg og workshops', 'Kompetenceudvikling for medarbejdere', 'kompetence'],
      ['En dag i køkkenet', 'En dag i køkkenet', 'Regenerativ teambuilding', 'teambuilding'],
      ['Mødeforplejning', 'Mødeforplejning', 'Kaffe, morgenmad og frokost til mødet', 'moede'],
      ['Frokostordning', 'Frokostordning', 'Frokost til arbejdspladsen', 'frokost'],
      ['Arrangement', 'Talk, workshop eller festival', 'Til arrangører', 'arrangoer']]}},
    '/catering': {flow:'selskab', start:{f:'Anledning', ny:1, q:'Hvad skal I fejre?', valg:[['Bryllup','Bryllup','','bryllup'], ['Konfirmation','Konfirmation','','selskab'], ['Fødselsdag','Fødselsdag','','selskab'], ['Andet','Andet','','selskab']]}},
    '/lej-stedet': {flow:'selskab', start:{f:'Anledning', ny:1, q:'Hvad skal I holde?', valg:[['Bryllup','Bryllup','','bryllup'], ['Fest','Fest','','selskab'], ['Firmaarrangement','Firmaarrangement','','selskab'], ['Andet','Andet','','selskab']]}},
    '/virksomheder': {flow:'standard', start:{f:'Anledning', ny:1, q:'Hvad kan vi hjælpe med?', valg:[['Oplæg og workshops','Oplæg og workshops','Kompetenceudvikling','kompetence'], ['En dag i køkkenet','En dag i køkkenet','Regenerativ teambuilding','teambuilding'], ['Mødeforplejning','Mødeforplejning','Kaffe, morgenmad og frokost til mødet','moede'], ['Frokostordning','Frokostordning','Frokost til arbejdspladsen','frokost'], ['Andet','Andet','','standard']]}},
    '/teambuilding': {flow:'teambuilding'},
    '/oplaeg-og-workshops': {flow:'kompetence'},
    '/moedeforplejning': {flow:'moede'},
    '/frokostordning': {flow:'frokost'},
    '/saesonens-middag': {flow:'julefrokost'},
    '/til-arrangoerer': {flow:'arrangoer'}
  };
  var IKKE_FORUD = {'Anledning':1, 'Besked':1, 'Navn':1, 'Email':1, 'Telefon':1};

  function start(){
    var form = document.getElementById('wf-form-Foresporgsel');
    if (!form || form.getAttribute('data-trin')) return;
    var send = form.querySelector('input[type="submit"],button[type="submit"]');
    var felter = form.querySelector('.far-form_felter');
    if (!send || !felter) return;
    form.setAttribute('data-trin', '1');

    // Menuens Forespørg-knap fører til formularen på samme side, når siden har en.
    [].forEach.call(document.querySelectorAll('a[href]'), function(a){
      if (/^\/(catering)?#forespoergsel$|^\/catering$/.test(a.getAttribute('href')) && /^\s*Forespørg\s*$/i.test(a.textContent)) a.setAttribute('href', '#forespoergsel');
    });

    var sti = location.pathname.replace(/\/+$/, '') || '/';
    var side = SIDE[sti] || {flow:'standard'};
    var flow = side.flow;
    var ydelse = skjult('Ydelse');

    var top = el('div', 'trin-top'), tal = el('span', 'trin-tal'), bar = el('div', 'trin-bar'), fyld = el('i');
    bar.appendChild(fyld); top.appendChild(tal); top.appendChild(bar);
    form.insertBefore(top, felter);
    var fejl = el('p', 'trin-fejl'); fejl.setAttribute('aria-live', 'polite');
    var knapper = el('div', 'trin-knapper');
    var tilbage = el('button', 'trin-tilbage'); tilbage.type = 'button'; tilbage.textContent = 'Tilbage';
    var ok = el('button', 'far-form_knap trin-ok'); ok.type = 'button';
    var tip = el('span', 'trin-tip'); tip.textContent = 'eller tryk Enter ↵';
    felter.parentNode.insertBefore(fejl, felter.nextSibling);
    fejl.parentNode.insertBefore(knapper, fejl.nextSibling);
    knapper.appendChild(tilbage); knapper.appendChild(el('span', 'trin-mellem')); knapper.appendChild(tip); knapper.appendChild(ok); knapper.appendChild(send);

    var felt = {}, svar = {}, forud = {}, liste = [], nu = 0, vaagen = false, intern = false, n = 0;
    function el(tag, cls){ var e = document.createElement(tag); if (cls) e.className = cls; return e; }
    function skjult(navn){
      var h = form.querySelector('input[name="' + navn + '"]');
      if (!h) { h = el('input'); h.type = 'hidden'; h.name = navn; form.insertBefore(h, form.firstChild); }
      return h;
    }
    // Finder feltet i formularen, eller opretter det, hvis det kun findes her.
    function hent(t){
      if (felt[t.f]) return felt[t.f];
      var c = form.querySelector('[name="' + t.f + '"]'), boks = c && c.closest('.far-form_felt');
      if (!boks) {
        if (!t.ny) return null;
        c = skjult(t.f);
        boks = el('div', 'far-form_felt trin-ny');
        var l = el('p', 'far-form_label'); boks.appendChild(l);
        felter.appendChild(boks);
      }
      var lbl = boks.querySelector('.far-form_label');
      if (!lbl.id) lbl.id = 'trin-spm-' + (n++);
      var hint = el('p', 'trin-hint'); lbl.parentNode.insertBefore(hint, lbl.nextSibling);
      var x = {c:c, boks:boks, lbl:lbl, hint:hint, krav:c.required};
      c.addEventListener('input', function(){ fejl.textContent = ''; knap(); });
      felt[t.f] = x;
      return x;
    }
    function vaerdi(x){ return (x.c.value || '').trim(); }
    function saet(c, v){
      if (c.tagName === 'SELECT' && ![].some.call(c.options, function(o){ return o.value === v; })) { var o = el('option'); o.value = v; o.textContent = v; c.appendChild(o); }
      intern = true; c.value = v; c.dispatchEvent(new Event('change', {bubbles:true})); intern = false;
    }
    function trinliste(){
      var l = (side.start ? [side.start] : []).concat(FLOW[flow].trin, KONTAKT);
      return l.filter(function(t){ return hent(t) && !forud[t.f]; });
    }
    function ydelseNavn(){
      var a = side.start && felt.Anledning ? vaerdi(felt.Anledning) : '';
      return flow === 'selskab' && a ? a : FLOW[flow].navn;
    }
    function sidste(){ return nu === liste.length - 1; }
    function knap(){
      var t = liste[nu], x = felt[t.f];
      ok.hidden = sidste(); send.hidden = !sidste();
      ok.textContent = (!x.krav && !vaerdi(x)) ? 'Spring over' : 'OK';
      tip.hidden = sidste() || !!t.valg || x.c.tagName === 'TEXTAREA';
    }
    // Tegner spørgsmålet: tekst, forklaring og eventuelle knapper.
    function tegn(t){
      var x = felt[t.f];
      x.lbl.textContent = t.q;
      if (t.f === 'Besked') x.c.value = x.c.value.replace(/^(Ydelse|Anledning): [^.]*\.\s*/, '');
      x.hint.textContent = t.h || ''; x.hint.hidden = !t.h;
      var gl = x.boks.querySelector('.trin-valg'); if (gl) gl.remove();
      if (x.c.type !== 'hidden') {
        if (t.valg) { x.c.classList.add('trin-skjult'); x.c.setAttribute('tabindex', '-1'); x.c.setAttribute('aria-hidden', 'true'); }
        else { x.c.classList.remove('trin-skjult'); x.c.removeAttribute('tabindex'); x.c.removeAttribute('aria-hidden'); }
        if (x.c.id && !t.valg) x.lbl.setAttribute('for', x.c.id);
      }
      if (!t.valg) return;
      var v = el('div', 'trin-valg' + (t.valg.some(function(o){ return o[2]; }) ? ' med-tekst' : ''));
      v.setAttribute('role', 'group'); v.setAttribute('aria-labelledby', x.lbl.id);
      t.valg.forEach(function(o){
        var b = el('button'); b.type = 'button'; b.setAttribute('data-v', o[0]);
        var s = el('b'); s.textContent = o[1]; b.appendChild(s);
        if (o[2]) { var sp = el('span'); sp.textContent = o[2]; b.appendChild(sp); }
        b.setAttribute('aria-pressed', x.c.value === o[0] ? 'true' : 'false');
        b.addEventListener('click', function(){
          saet(x.c, o[0]); svar[t.f] = o[0]; delete forud[t.f];
          [].forEach.call(v.children, function(k){ k.setAttribute('aria-pressed', k === b ? 'true' : 'false'); });
          if (o[3] && o[3] !== flow) { flow = o[3]; liste = trinliste(); nu = liste.indexOf(t); }
          ydelse.value = ydelseNavn();
          setTimeout(frem, 220);
        });
        v.appendChild(b);
      });
      x.boks.appendChild(v);
    }
    function fokus(){
      if (!vaagen) return;
      var t = liste[nu], x = felt[t.f], v = x.boks.querySelector('.trin-valg');
      var m = v ? (v.querySelector('[aria-pressed="true"]') || v.firstChild) : x.c;
      try { m.focus({preventScroll:true}); } catch (e) { m.focus(); }
    }
    function vis(i){
      nu = Math.max(0, Math.min(i, liste.length - 1));
      for (var k in felt) felt[k].boks.classList.remove('er-aktiv');
      var t = liste[nu];
      tegn(t);
      felt[t.f].boks.classList.add('er-aktiv');
      tal.textContent = 'Spørgsmål ' + (nu + 1) + ' af ' + liste.length;
      fyld.style.width = Math.round(nu / liste.length * 100) + '%';
      tilbage.hidden = nu === 0;
      fejl.textContent = '';
      knap(); fokus(); spor();
    }
    // Måler, hvor langt folk kommer (sendes kun, når de er gået i gang).
    function spor(){
      if (!vaagen) return;
      try { (window.dataLayer = window.dataLayer || []).push({event:'far_formular_trin', far_trin:nu + 1, far_felt:liste[nu].f, far_ydelse:ydelse.value}); } catch (e) {}
    }
    function gyldig(t, sig){
      var x = felt[t.f], v = vaerdi(x), besked = '';
      if (x.krav && !v) besked = t.valg ? 'Vælg et svar for at gå videre.' : 'Skriv et svar for at gå videre.';
      else if (v && x.c.checkValidity && !x.c.checkValidity()) besked = x.c.type === 'email' ? 'Tjek e-mailen. Den ser ikke rigtig ud.' : x.c.type === 'number' ? 'Skriv et tal.' : 'Tjek svaret.';
      if (besked && sig) { fejl.textContent = besked; fokus(); }
      return !besked;
    }
    function frem(){
      var t = liste[nu];
      if (!gyldig(t, true)) return false;
      svar[t.f] = felt[t.f].c.value; delete forud[t.f];
      if (!sidste()) vis(nu + 1);
      return true;
    }
    // Felter, som dagbyggeren eller 3D-modellen har udfyldt, springes over.
    function udefra(){
      for (var k in felt) {
        var x = felt[k];
        if (!IKKE_FORUD[k] && vaerdi(x) && svar[k] !== x.c.value) { forud[k] = 1; delete svar[k]; }
      }
      ['Antal gaester', 'Hvor'].forEach(function(k){
        var c = form.querySelector('[name="' + k + '"]');
        if (c && (c.value || '').trim() && svar[k] !== c.value) { forud[k] = 1; delete svar[k]; }
      });
      vaagen = true;
      liste = trinliste();
      var i = liste.findIndex(function(t){ return !(t.f in svar); });
      vis(i < 0 ? liste.length - 1 : i);
      setTimeout(fokus, 900);
    }

    tilbage.addEventListener('click', function(){ vis(nu - 1); });
    ok.addEventListener('click', frem);
    function vaek(){ if (!vaagen) { vaagen = true; spor(); } }
    form.addEventListener('focusin', vaek);
    form.addEventListener('pointerdown', vaek);
    form.addEventListener('change', function(e){ if (!intern && !e.isTrusted) udefra(); });
    form.addEventListener('keydown', function(e){
      if (e.key !== 'Enter' || e.isComposing) return;
      var tag = e.target.tagName;
      if (tag === 'TEXTAREA' && !(e.metaKey || e.ctrlKey)) return;
      if (tag === 'BUTTON' || tag === 'A') return;
      if (!sidste()) { e.preventDefault(); frem(); }
    });
    // Før afsendelse: alle påkrævede svar skal være der. Svar fra et andet forløb tømmes, så mailen kun viser det relevante.
    send.addEventListener('click', function(e){
      for (var i = 0; i < liste.length; i++) {
        if (!gyldig(liste[i], false)) { e.preventDefault(); vis(i); gyldig(liste[i], true); return; }
      }
      var med = {}; liste.forEach(function(t){ med[t.f] = 1; });
      for (var k in felt) if (!med[k] && !forud[k] && felt[k].c.tagName !== 'TEXTAREA') felt[k].c.value = '';
      ydelse.value = ydelseNavn();
      try { (window.dataLayer = window.dataLayer || []).push({event:'far_formular_send', far_ydelse:ydelse.value}); } catch (e2) {}
    });

    // Knapper på siden, der allerede siger, hvad det drejer sig om (fx Bryllup på /catering), besvarer det første spørgsmål.
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('[data-anl-navn]');
      if (!a || !side.start) return;
      var navn = a.getAttribute('data-anl-navn'), o = side.start.valg.filter(function(v){ return v[0] === navn; })[0];
      if (!o) return;
      var x = hent(side.start); x.c.value = o[0]; svar[side.start.f] = o[0];
      if (o[3]) flow = o[3];
      ydelse.value = ydelseNavn(); vaagen = true;
      liste = trinliste(); vis(liste.length > 1 ? 1 : 0);
    });
    liste = trinliste();
    ydelse.value = ydelseNavn();
    form.classList.add('far-trin');
    vis(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

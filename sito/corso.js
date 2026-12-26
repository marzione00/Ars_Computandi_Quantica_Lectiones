'use strict';
(() => {
  const {moduli, libri, letture, esercizi, guide} = window.CORSO;
  const $ = sel => document.querySelector(sel);
  const main = $('#contenuto'), dialog = $('#ricerca'), query = $('#query');
  const course = 'Quantum e post-quantum computing';
  const pad = n => String(n).padStart(2, '0');
  const range = (i,j) => i === j ? 'p. '+i : 'pp. '+i+'–'+j;
  const href = m => '#modulo/'+m.numero;
  const lesson = l => '#lezione/'+l.id;
  const arrow = '<i aria-hidden="true">→</i>';
  const duration = m => m.lezioni.length+' argomenti · '+m.pagine+' pagine';
  const repoURL = 'https://github.com/marzione00/QuantumComputing_CORSO/blob/main/';
  // Le copie con il solo Modulo 01 rimandano a GitHub per le altre dispense.
  function path(file) {
    return (window.SOLO_MODULO_01 && !file.startsWith('Slide/Modulo_01/') ? repoURL : '') + encodeURI(file);
  }
  function pdf(m,n=1) { return path(m.pdf)+'#page='+n; }
  const link = (url,text,cls='') => `<a class="${cls}" target="_blank" rel="noopener" href="${url}">${text} →</a>`;
  const section = (title,extra='') => `<div class="section"><h2>${title}</h2><span class="count">${extra}</span></div>`;
  const crumb = (...pieces) => `<div class="crumb"><a href="#corso">Corso</a> / ${pieces.join(' / ')}</div>`;
  const row = m => `<a class="row" href="${href(m)}">
      <span class="num">${pad(m.numero)}</span><strong>${m.titolo}</strong>
      <span class="stamp ${m.edizione==='Ars Computandi Quantica'?'live':''}">${m.edizione}</span>
      <span class="count">${m.lezioni.length} argomenti</span>${arrow}</a>`;
  const topics = moduli.flatMap(m => m.lezioni.map(l => ({m,l})));
  const findLesson = id => topics.find(r => r.l.id===id);
  const topic = (l,sub) => `<a class="topic" href="${lesson(l)}"><span class="num">${sub || l.id.split('.')[1]}</span>
      <strong>${l.titolo}</strong><small>${range(l.da,l.a)}</small>${arrow}</a>`;
  const foot = (a,b) => `<div class="footnav">${a ? `<a href="${a[0]}"><small>← Precedente</small>${a[1]}</a>` : '<span></span>'}
    ${b ? `<a href="${b[0]}"><small>Successivo →</small>${b[1]}</a>` : ''}</div>`;

  // Un unico segnalibro locale, salvato solo su richiesta.
  let saved;
  try { saved = findLesson(localStorage.getItem('acq.segnalibro')); } catch {}
  function bookmark(l) {
    const button = $('#segnalibro');
    const sync = () => {
      button.textContent = saved?.l===l ? 'Rimuovi segnalibro' : 'Salva segnalibro';
      button.setAttribute('aria-pressed',String(saved?.l===l));
    };
    sync();
    button.onclick = () => {
      saved = saved?.l===l ? undefined : findLesson(l.id);
      sync();
      let msg = saved ? 'Puoi riprendere da qui nella pagina del corso.' : 'Segnalibro rimosso.';
      try {
        if (saved) localStorage.setItem('acq.segnalibro',l.id);
        else localStorage.removeItem('acq.segnalibro');
      } catch { msg = 'Il segnalibro vale solo per questa sessione.'; }
      $('#conferma').textContent = msg;
    };
  }
  function waves() {
    return `<figure class="wave">
      <div class="stat">${location.hash==='#lezione/M1.08' ? '<span class="blue">M01 / 08</span>' : '<a href="#lezione/M1.08">M01 / 08 →</a>'}<span class="gold">I / I<sub>max</sub> = <b id="intensita"></b></span></div>
      <h2>Interferenza di due onde</h2>
      <svg viewBox="0 0 480 194" role="img" aria-labelledby="tracce">
        <title id="tracce">Due onde di uguale ampiezza e frequenza e la loro somma in funzione del tempo</title>
        <defs><pattern id="grid" width="56" height="42" patternUnits="userSpaceOnUse" x="24" y="6"><path d="M56 0H0V42" stroke="#30434e" fill="none"/></pattern></defs>
        <path d="M24 6h448v168H24z" fill="url(#grid)"/>
        <path d="M24 6v168M24 90h448" fill="none" stroke="#59707f" stroke-width="1"/>
        <g fill="#a9bac5" font-size="12" font-family="Mono, monospace">
          <text x="1" y="11">+2</text><text x="9" y="94">0</text><text x="1" y="175">−2</text>
          <text x="21" y="190">0</text><text x="245" y="190">T</text><text x="457" y="190">2T</text>
        </g>
        <g fill="none" stroke-width="2.1" stroke-linecap="round">
          <path id="a" stroke="#43bcff"/><path id="b" stroke="#72dec8" stroke-dasharray="6 5"/><path id="somma" stroke="#ffbf4a" stroke-width="3.3"/>
        </g>
      </svg>
      <div class="links"><span class="blue">━ Onda A</span><span class="live">┄ Onda B</span><span class="gold">━ Somma</span></div>
      <label for="fase">Sfasamento Δφ <output id="angolo" for="fase"></output></label>
      <input type="range" min="0" max="360" step="1" value="60" id="fase" aria-describedby="modello">
      <figcaption id="modello">Due onde coerenti di ampiezza unitaria e periodo T. Varia la fase di B e osserva la somma. L’intensità relativa vale cos²(Δφ/2).</figcaption>
    </figure>`;
  }
  function draw() {
    const deg = Number($('#fase').value), phi = deg*Math.PI/180;
    const curve = f => Array.from({length:449},(_,i) =>
      (i===0?'M':'L')+(24+i)+' '+(90-42*f(i*Math.PI/112)).toFixed(2)).join('');
    $('#a').setAttribute('d',curve(Math.sin));
    $('#b').setAttribute('d',curve(x => Math.sin(x+phi)));
    $('#somma').setAttribute('d',curve(x => Math.sin(x)+Math.sin(x+phi)));
    $('#intensita').textContent = (Math.cos(phi/2)**2).toFixed(2).replace('.',',');
    $('#angolo').textContent = deg+'°';
    $('#fase').setAttribute('aria-valuetext',deg+' gradi');
  }
  function home() {
    return `<div class="hero"><div><p class="kicker">Università degli Studi di Milano</p>
      <h1>Quantum e<br><span>post-quantum</span><br>computing</h1>
      <p class="lead">Dalla previsione del moto di una particella alla misura di un qubit. Sette moduli con esempi svolti, esercizi e letture.</p>
      <div class="actions"><a class="btn" href="#modulo/1">Inizia dal modulo 01 →</a>
      ${link(pdf(moduli[0]),'Apri le slide','btn ghost')}</div>
      ${saved?`<p class="actions"><a href="${lesson(saved.l)}">Riprendi · ${saved.l.titolo} →</a></p>`:''}
      </div>${waves()}</div>
      ${section('Programma del corso',topics.length+' argomenti')}
      ${moduli.map(row).join('')}`;
  }
  function syllabus() {
    return `${crumb('<b>Moduli</b>')}<div class="intro"><p class="kicker">Programma del corso</p><h1>Moduli</h1>
      <p class="lead">Il primo modulo segue il formato Ars Computandi Quantica. Per i moduli dal 02 al 07 sono disponibili le dispense dell’edizione precedente.</p></div>
      ${moduli.map(row).join('')}`;
  }
  function modulePage(m) {
    const n = m.numero;
    const chapters = m.parti ? `<div class="tabs">${m.parti.map((c,i) =>
      `<a href="#modulo/${n}/${i}" title="${c.titolo}" aria-label="${c.titolo}">${i?pad(i):'Intro'}</a>`).join('')}</div>` +
      m.parti.map((c,i) => `<section id="parte-${i}" class="chapter"><h3><small>${i?'CAPITOLO '+pad(i):'APERTURA'}</small>${c.titolo}</h3>
        <div>${m.lezioni.filter(l=>l.da>=c.inizio && l.da<(m.parti[i+1]?.inizio || Infinity)).map(l=>topic(l)).join('')}</div></section>`).join('')
      : m.lezioni.map(l=>topic(l)).join('');
    return `${crumb('<a href="#moduli">Moduli</a>','<b>'+pad(n)+'</b>')}
      <div class="intro"><p class="kicker">Modulo ${pad(n)} · ${m.edizione}</p>
      <h1>${m.titolo}</h1>
      <p class="lead">${n===1?'Come cambia una previsione quando si passa dalle traiettorie alle probabilità e alle ampiezze? Il percorso segue gli esperimenti, i calcoli e gli apparati che rendono possibile la misura.':'Seleziona un argomento per aprire la dispensa alla pagina indicata e consultare le letture associate.'}</p>
      <div class="actions">${link(pdf(m),'Apri la dispensa','btn')}
      <a href="${lesson(m.lezioni[0])}">Primo argomento →</a></div></div>
      ${section('Indice',duration(m))}${chapters}
      ${foot(n>1 ? [href(moduli[n-2]),moduli[n-2].titolo]:['#corso','Corso'],
      n<moduli.length?[href(moduli[n]),moduli[n].titolo]:['#esercizi','Esercizi'])}`;
  }

  function citations(label,keys) {
    if (!keys.length) return '';
    const items = keys.map(k => {
      const r=letture[k], b=libri[r.libro];
      return `<p class="cite"><a href="#libri/${r.libro}">${b.titolo}</a>
        <span>${b.sigla} · § ${r.sezione} · ${range(...r.stampa)}</span></p>`;
    });
    return `<div class="read"><h3>${label}</h3>${items.join('')}</div>`;
  }
  function lessonPage({m,l}) {
    const pos = topics.findIndex(t=>t.l===l), entry = i => topics[i] && [lesson(topics[i].l),topics[i].l.titolo];
    const exercise = window.VERIFICHE[l.id];
    const list = m.titoli?.slice(l.da-1,l.a).map((t,i) =>
      `<a class="topic" href="${pdf(m,l.da+i)}" target="_blank" rel="noopener"><span class="num">${l.da+i}</span><strong>${t}</strong><i>→</i></a>`);
    return `${crumb('<a href="'+href(m)+'">Modulo '+pad(m.numero)+'</a>','<b>'+l.id+'</b>')}
      <div class="intro"><p class="kicker">${m.titolo} · ${range(l.da,l.a)}</p>
      <h1>${l.titolo}</h1>
      <div class="actions">${link(pdf(m,l.da),'Apri a pagina '+l.da,'btn')}
      <button id="segnalibro" class="btn ghost"></button></div>
      <span class="hint" id="conferma" role="status"></span></div>
      <div class="split"><div>
      ${exercise ? `<section><h2>Verifica</h2><p>${exercise[0]}</p><details><summary>Soluzione ragionata</summary><p>${exercise[1]}</p></details></section>`:''}
      ${l.id==='M1.08' ? waves():''}
      ${list ? `<section><h2>Slide dell’argomento</h2>${list.join('')}</section>`:
        `<section><h2>Dispensa</h2><p>${link(pdf(m,l.da),m.titolo+' · '+range(l.da,l.a))}</p><p class="hint">Se il lettore apre la copertina, inserisci il numero ${l.da} nel campo della pagina.</p></section>`}
      </div><aside><section><h2>Letture</h2>
      ${citations('Testi di riferimento',l.letture)}${citations('Approfondimenti',l.approfondimenti)}
      ${l.letture.length+l.approfondimenti.length ? '<p class="hint">Le pagine si riferiscono alle edizioni a stampa.</p>':'<p>Per questo argomento il riferimento è la dispensa del corso.</p>'}
      <p class="actions"><a href="#libri">Bibliografia →</a></p></section></aside></div>
      ${foot(entry(pos-1) || [href(m),m.titolo],entry(pos+1) || ['#esercizi','Esercizi'])}`;
  }
  function bibliography() {
    return `${crumb('<b>Libri</b>')}<div class="intro"><p class="kicker">Bibliografia</p>
      <h1>Libri di riferimento</h1>
      <p class="lead">Scegli un volume per trovare gli argomenti del corso che lo richiamano. I numeri di pagina seguono le edizioni a stampa indicate qui.</p></div>
      ${Object.entries(libri).map(([k,b])=>`<a href="#libri/${k}" class="book">
        <span class="spine">${b.sigla}</span><div><h3>${b.titolo}</h3><span class="sub">${b.edizione}</span>${b.autori}</div>${arrow}</a>`).join('')}`;
  }
  function book(key) {
    const b=libri[key];
    return `${crumb('<a href="#libri">Libri</a>',b.sigla)}
      <div class="intro"><p class="kicker">${b.autori}</p><h1>${b.titolo}</h1>
      <p class="lead">${b.edizione}</p><p class="hint">Pagine dell’edizione a stampa</p></div>`+
      moduli.map(m=>{
        const parts = m.lezioni.map(l=>{
          const refs = [...l.letture,...l.approfondimenti].filter(k=>letture[k].libro===key);
          if (!refs.length) return '';
          const r = refs.map(k => '§ '+letture[k].sezione+' · '+range(...letture[k].stampa)).join(' / ');
          return `<a class="topic" href="${lesson(l)}"><span class="num">${l.id}</span><strong>${l.titolo}<span class="sub">${r}</span></strong>${arrow}</a>`;
        }).join('');
        return parts ? section(pad(m.numero)+' · '+m.titolo)+parts : '';
      }).join('');
  }
  function practice() {
    return `${crumb('<b>Esercizi</b>')}<div class="intro"><p class="kicker">Materiali del corso</p>
      <h1>Esercizi e guide</h1><p class="lead">Ogni problema ha un testo e una soluzione separati. Le verifiche di fisica e simulazione si trovano nei singoli argomenti del <a href="#modulo/1">Modulo 01</a>.</p>
      <div class="actions">${guide.map(q=>link(path(q.pdf),q.titolo,'btn ghost')).join('')}</div></div>
      ${section('Problemi',esercizi.length+' esercizi')}
      ${esercizi.map(e=>`<div id="es-${e.id}" class="row exercise"><span class="num">${e.id}</span>
        <strong>${e.titolo}</strong><div class="links">${link(path(e.testo),'Testo')}${link(path(e.soluzione),'Soluzione')}</div></div>`).join('')}`;
  }

  // Ricerca nei metadati locali. Nessuna richiesta a servizi esterni.
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
  const index = [
    ...moduli.map(m=>[m.titolo,'Modulo '+pad(m.numero),href(m)]),
    ...topics.map(({m,l})=>[l.titolo,'Modulo '+pad(m.numero)+' · '+range(l.da,l.a),lesson(l)]),
    ...Object.entries(libri).map(([k,b])=>[b.titolo,b.autori,'#libri/'+k]),
    ...esercizi.map(e=>[e.titolo,'Esercizio '+e.id,'#esercizi/'+e.id]),
    ...guide.map(g=>[g.titolo,'Guida o raccolta','#esercizi']),
    ...moduli.flatMap(m=>(m.titoli || []).map((s,i)=>[s,'Modulo '+pad(m.numero)+' · pagina '+(i+1),pdf(m,i+1)]))
  ].map(([title,desc,url])=>({title,desc,url,key:norm(title+' '+desc)}));
  function results() {
    const q=norm(query.value.trim()), words=q.split(/\s+/);
    const matches = !q ? index.slice(0,moduli.length) : /^\d+$/.test(q)
      ? index.filter(r=>r.desc.endsWith('pagina '+Number(q)))
      : index.filter(r=>words.every(w=>r.key.includes(w)));
    $('#conteggio').textContent = !q ? 'Seleziona un modulo o scrivi per cercare.' :
      matches.length===0?'Nessun risultato. Prova con un altro termine.':matches.length===1?'Un risultato':matches.length+' risultati';
    $('#risultati').innerHTML = matches.map(r=>`<a href="${r.url}" ${r.url.startsWith('#')?'':'target="_blank" rel="noopener"'}>${r.title}<small>${r.desc}</small></a>`).join('');
    $('#risultati').scrollTop=0;
  }
  $('#cerca').onclick=()=>{query.value='';results();dialog.showModal();query.focus();};
  query.oninput=results;
  $('#risultati').onclick=e=>{if(e.target.closest('a')) dialog.close();};
  document.addEventListener('keydown',e=>{
    if(dialog.open) {
      if(e.key==='Escape'){ e.preventDefault();dialog.close();return; }
      if(e.key==='Enter' && e.target===query) $('#risultati a')?.click();
    } else if((e.key==='/' || ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k')) && e.target.tagName!=='INPUT'){
      e.preventDefault();$('#cerca').click();
    }
  });
  function render() {
    let [route,id,part]=location.hash.slice(1).split('/'), html, jump;
    const m=moduli.find(x=>String(x.numero)===id);
    const ref=findLesson(id);
    if(route==='moduli') html=syllabus();
    else if(route==='modulo' && m) {
      html=modulePage(m);
      if (m.parti && m.parti.some((_,i)=>String(i)===part)) jump='parte-'+part;
    } else if(route==='lezione' && ref) html=lessonPage(ref);
    else if(route==='libri') html=Object.hasOwn(libri,id) ? book(id) : bibliography();
    else if(route==='esercizi') {
      html=practice();
      if(esercizi.some(e=>e.id===id)) jump='es-'+id;
    } else {route='corso';html=home();}
    main.innerHTML=html;
    const active=['modulo','lezione'].includes(route)?'moduli':route;
    document.querySelectorAll('nav a').forEach(el=>{
      if(el.hash==='#'+active) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    document.title=(route==='corso'?course:main.querySelector('h1').textContent)+' · Ars Computandi Quantica';
    if($('#fase')) {$('#fase').oninput=draw; draw();}
    if($('#segnalibro')) bookmark(ref.l);
    if(location.hash) main.focus({preventScroll:true});
    if(jump) document.getElementById(jump)?.scrollIntoView();
    else window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',render);
  render();
})();

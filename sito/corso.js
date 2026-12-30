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
  const repoURL = 'https://github.com/marzione00/Ars_Computandi_Quantica_Lectiones/blob/main/';
  // Nello ZIP di un solo modulo, le altre dispense restano disponibili su GitHub.
  const localModule = window.MODULO_LOCALE || (window.SOLO_MODULO_01 ? 1 : 0);
  // Online i sorgenti e i notebook si leggono su GitHub. Dalla copia locale si aprono nella cartella.
  const online = location.protocol.startsWith('http');
  function path(file) {
    const github = localModule ? file !== moduli[localModule-1].pdf : online && /\.(tex|ipynb|py)$/.test(file);
    return (github ? repoURL : '') + encodeURI(file);
  }
  function pdf(m,n=1) { return path(m.pdf)+'#page='+n; }
  const tex = (m,lingua='') => path('Sorgenti/Modulo_'+pad(m.numero)+lingua+'.tex');
  // Edizione inglese: stesse pagine e stessi identificativi di quella italiana.
  const slides = (m,n,text,cls='') => link(path(m.inglese.pdf)+'#page='+n,text,cls).replace('<a ','<a lang="en" ');
  const link = (url,text,cls='') => `<a class="${cls}" target="_blank" rel="noopener" href="${url}">${text} →</a>`;
  const section = (title,extra='') => `<div class="section"><h2>${title}</h2><span class="count">${extra}</span></div>`;
  const crumb = (...pieces) => `<div class="crumb"><a href="#corso">Corso</a> / ${pieces.join(' / ')}</div>`;
  const row = m => `<a class="row" href="${href(m)}">
      <span class="num">${pad(m.numero)}</span><strong>${m.titolo}</strong>
      <span class="stamp ${m.edizione==='Edizione precedente'?'':'live'}">${m.edizione}</span>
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
  function born() {
    return `<figure class="wave born">
      <div class="stat"><span class="blue">M02 / MISURE DI PAULI</span>
      <button id="ripristina" type="button">Ripristina esempio ↺</button></div>
      <h2>Probabilità dell’esito +1</h2>
      <p class="formula">|ψ⟩ = √(1 − p) |0⟩ + e<sup>iφ</sup> √p |1⟩</p>
      <div class="pesi" role="group" aria-label="Probabilità di ottenere +1 su copie distinte dello stesso stato">
        ${['X','Y','Z'].map(axis => `<div class="asse">
          <strong>${axis}</strong><span class="binario" aria-hidden="true"><span id="barra-${axis}"></span></span>
          <output aria-label="Probabilità lungo ${axis}" id="peso-${axis}" for="pop ang"></output></div>`).join('')}
      </div>
      <label for="pop">Peso p di |1⟩ <output id="val-pop" for="pop"></output></label>
      <input id="pop" type="range" min="0" max="100" step="1" value="20">
      <label for="ang">Fase relativa φ <output id="val-ang" for="ang"></output></label>
      <input id="ang" type="range" min="0" max="360" step="1" value="90">
      <figcaption>Ogni misura usa una copia dello stesso stato. Con p = 20% e φ = 90° si ottiene (2|0⟩ + i|1⟩)/√5. Varia solo φ e confronta le tre barre. Per Z la probabilità di +1 vale sempre 1 − p.</figcaption>
    </figure>`;
  }
  function bindBorn() {
    const pop = $('#pop'), phase = $('#ang');
    const format = new Intl.NumberFormat('it-IT', {style:'percent',maximumFractionDigits:1});
    function update() {
      const p = Number(pop.value)/100, phi = Number(phase.value)*Math.PI/180;
      const r = 2*Math.sqrt(p*(1-p));
      const components = {X:r*Math.cos(phi), Y:r*Math.sin(phi), Z:1-2*p};
      for (const [axis,value] of Object.entries(components)) {
        const probability = Math.max(0, Math.min(1, (1+value)/2));
        $('#barra-'+axis).style.width = (probability*100)+'%';
        $('#peso-'+axis).value = format.format(probability);
      }
      $('#val-pop').value = format.format(p);
      $('#val-ang').value = phase.value+'°';
      pop.setAttribute('aria-valuetext',format.format(p));
      phase.setAttribute('aria-valuetext',phase.value+' gradi');
    }
    pop.oninput = phase.oninput = update;
    $('#ripristina').onclick = () => { pop.value=20; phase.value=90; update(); };
    update();
  }
  function deutsch() {
    return `<figure class="wave deutsch">
      <div class="stat"><span class="blue">M03 / CIRCUITO DI DEUTSCH</span>
      <button id="reset-deutsch" type="button">Ripristina esempio ↺</button></div>
      <h2>Una chiamata all’oracolo</h2>
      <div class="scelte">
        <label>Funzione f(x)
          <select id="funzione">
            <option value="00">0 · costante</option>
            <option value="01" selected>x · identità</option>
            <option value="10">1 − x · complemento</option>
            <option value="11">1 · costante</option>
          </select>
        </label>
        <label>Ausiliario prima di U<sub>f</sub>
          <select id="bersaglio">
            <option value="1">|−⟩ da H|1⟩</option>
            <option value="0">|+⟩ da H|0⟩</option>
          </select>
        </label>
      </div>
      <svg viewBox="0 0 414 130" role="img" aria-labelledby="titolo-circuito">
        <title id="titolo-circuito">Due porte Hadamard, oracolo, Hadamard sul primo filo e misura del primo qubit</title>
        <path d="M56 37H397M56 94H397" stroke="#a9bac5" stroke-width="1.6"/>
        <g fill="#e4ebf0" font-size="17" text-anchor="middle">
          <text x="26" y="43">A  |0⟩</text><text x="26" id="ket-b" y="100"></text>
          <g id="stadio-1"><rect x="98" y="19" width="36" height="36"/><rect x="98" y="76" width="36" height="36"/>
            <text x="116" y="43">H</text><text x="116" y="100">H</text></g>
          <g id="stadio-2"><rect x="185" y="19" width="49" height="93"/>
            <text x="209" y="70">U<tspan font-size="13" dy="4">f</tspan></text></g>
          <g id="stadio-3"><rect x="285" y="19" width="36" height="36"/><text x="303" y="43">H</text></g>
          <rect x="363" y="19" width="42" height="36"/><text x="384" y="43">M<tspan font-size="12" dy="4">Z</tspan></text>
        </g>
        <path id="taglio" d="M0 8V121" stroke="#ffbf4a" stroke-dasharray="5 4" stroke-width="2"/>
      </svg>
      <label for="passo">Passo <output id="stato-circuito" for="passo"></output></label>
      <input id="passo" type="range" min="0" max="3" value="3" step="1">
      <p class="hint">Ampiezze reali alla linea tratteggiata</p>
      <div class="vettore">${['00','01','10','11'].map((bits,i)=>`<div><span>|${bits}⟩</span><strong id="amp-${i}"></strong></div>`).join('')}</div>
      <p class="risposta" role="status" id="esito"></p>
      <figcaption>La misura di A avviene dopo l’ultima H. Confronta le quattro funzioni, poi cambia l’ausiliario e ripeti. Le probabilità sono calcolate dalle ampiezze dello stato ideale.</figcaption>
    </figure>`;
  }
  function bindDeutsch() {
    const fn=$('#funzione'), target=$('#bersaglio'), step=$('#passo');
    const names=['Ingresso','Preparazione','Oracolo','Ultima H'];
    function hadamard(input,mask) {
      // Nell’ordine 00, 01, 10, 11 il bit più significativo rappresenta A.
      return input.map((_,i)=>(input[i & ~mask]+((i & mask) ? -1 : 1)*input[i | mask])/Math.SQRT2);
    }
    function update() {
      const t=Number(step.value), b=Number(target.value);
      let v=[0,0,0,0];
      v[b]=1;
      if(t>=1) v=hadamard(hadamard(v,2),1);
      if(t>=2) v=v.map((_,i)=>v[i ^ Number(fn.value[i>>1])]);
      if(t>=3) v=hadamard(v,2);
      $('#ket-b').textContent='B  |'+b+'⟩';
      $('#taglio').setAttribute('transform','translate('+[72,159,260,342][t]+' 0)');
      for(let j=1;j<=3;j++) $('#stadio-'+j).classList.toggle('corrente',j===t);
      $('#stato-circuito').value=t+' · '+names[t];
      step.setAttribute('aria-valuetext',names[t]);
      v.forEach((value,i)=>{
        const el=$('#amp-'+i);
        const abs=Math.abs(value);
        el.textContent=(value < -1e-8 ? '−' : '')+(abs<1e-8?'0':abs<0.6?'1/2':abs<0.8?'1/√2':'1');
        el.className=abs<1e-8?'zero':value<0?'gold':'live';
      });
      const p1=Math.round(100*(v[2]**2+v[3]**2));
      const info=[
        'Il primo filo parte da |0⟩. Il secondo parte da |'+b+'⟩.',
        'Entrambe le H sono state applicate. Il bersaglio è '+(b?'|−⟩. Le ampiezze di ogni coppia hanno segno opposto.':'|+⟩. Le quattro ampiezze sono uguali.'),
        'f(0) = '+fn.value[0]+', f(1) = '+fn.value[1]+'. '+(b?'Ogni valore 1 inverte il segno delle ampiezze del ramo corrispondente.':'Lo scambio di due ampiezze uguali lascia invariato il ramo.'),
        'P(A = 0) = '+(100-p1)+'% · P(A = 1) = '+p1+'%. '+(b?(p1?'Funzione bilanciata.':'Funzione costante.'):'Con |+⟩ il risultato è 0 per tutte le funzioni. La misura non distingue le classi.')
      ];
      $('#esito').textContent=info[t];
    }
    fn.onchange=target.onchange=step.oninput=update;
    $('#reset-deutsch').onclick=()=>{fn.value='01'; target.value='1'; step.value='3'; update();};
    update();
  }
  function confronto(id) {
    const initial = {'M4.08':'10', 'M4.09':'11', 'M4.10':'111'}[id] || '101';
    return `<figure class="wave confronto">
      <div class="stat"><span class="blue">M04 / PROBABILITÀ</span>
      <button id="reset-confronto" type="button">Ripristina esempio ↺</button></div>
      <h2>Gli esiti di una misura</h2>
      <label for="stringa">Stringa nascosta <i>s</i>
        <select id="stringa">${['10','11','101','111'].map(s=>'<option'+(s===initial?' selected':'')+'>'+s+'</option>').join('')}</select>
      </label>
      <table><thead><tr><th scope="col">Esito <i>y</i></th>
        <th scope="col">Bernstein–<wbr>Vazirani</th><th scope="col">Simon</th></tr></thead>
        <tbody id="probabilita"></tbody></table>
      <p class="risposta" role="status" id="commento"></p>
      <figcaption>Probabilità teoriche del registro A dopo una sola esecuzione. La barra intera vale 1. In Simon sono ammessi solo gli esiti con prodotto binario <i>y</i> · <i>s</i> = 0.</figcaption>
    </figure>`;
  }
  function bindConfronto() {
    const input=$('#stringa'), initial=input.value;
    const cell=(value,label)=>`<td><div><span aria-hidden="true" style="--p:${100*value}%"></span>${label}</div></td>`;
    function update() {
      const s=input.value, n=s.length, count=2**(n-1), allowed=[];
      const lines=[];
      for(let i=0;i<2**n;i++){
        const y=i.toString(2).padStart(n,'0');
        const dot=[...s].reduce((r,b,j)=>r ^ (Number(b) & Number(y[j])),0);
        if(dot===0) allowed.push(y);
        lines.push(`<tr><th scope="row">${y}</th>${cell(+(y===s),y===s?'1':'0')}${cell(dot?0:1/count,dot?'0':'1/'+count)}</tr>`);
      }
      $('#probabilita').innerHTML=lines.join('');
      $('#commento').textContent='Bernstein–Vazirani restituisce '+s+' con certezza. In Simon gli esiti '+allowed.slice(0,-1).join(', ')+' e '+allowed.at(-1)+' hanno probabilità 1/'+count+' ciascuno. '+(allowed.includes(s)?'La stringa cercata è uno degli esiti possibili.':'La probabilità di misurare '+s+' è zero.');
    }
    input.onchange=update;
    $('#reset-confronto').onclick=()=>{input.value=initial;update();};
    update();
  }


  function grover(id) {
    const initial = {'M6.04':'4,1','M6.10':'8,6'}[id] || '8,1';
    const cases = ['4,1','8,1','8,2','8,4','8,6','16,3','8,0','8,8'];
    const options = cases.map(pair=>{
      const [n,m] = pair.split(',');
      return '<option value="'+pair+'"'+(pair===initial?' selected':'')+'>'+m+(m==='1'?' soluzione':' soluzioni')+' su '+n+'</option>';
    });
    return `<figure class="wave grover">
      <div class="stat"><span class="blue">M06 / ITERAZIONI</span>
      <button id="reset-grover" type="button">Ripristina esempio ↺</button></div>
      <h2>Probabilità di successo</h2>
      <label for="soluzioni">Candidati validi
        <select id="soluzioni">${options.join('')}</select>
      </label>
      <div class="istogramma"><div class="scala" aria-hidden="true"><span>1</span><span>½</span><span>0</span></div>
        <div id="barre-grover" role="group" aria-label="Probabilità per numero di iterazioni"></div>
      </div>
      <label for="iterazioni">Iterazioni <output id="conta-k" for="iterazioni"></output></label>
      <input id="iterazioni" type="range" min="0" max="8" value="${initial==='8,1'?2:1}">
      <p class="risposta" role="status" id="esito-grover"></p>
      <figcaption>Ogni barra mostra la probabilità teorica di misurare una soluzione dopo <i>k</i> iterazioni. A <i>k</i> = 0 il registro è uniforme. Seleziona una barra per confrontare i valori.</figcaption>
    </figure>`;
  }
  function bindGrover() {
    const input=$('#soluzioni'), slider=$('#iterazioni'), plot=$('#barre-grover');
    const initial=input.value, start=slider.value;
    const percent=p=>(p*100).toLocaleString('it-IT',{maximumFractionDigits:4})+'%';
    const fraction=p=>{
      // Per questi esempi con N potenza di due i valori sono frazioni diadiche esatte.
      let d=1;
      while(!Number.isInteger(p*d)) d*=2;
      return d===1?String(p):(p*d)+'/'+d;
    };
    let values;
    function select() {
      const k=Number(slider.value), p=values[k];
      $('#conta-k').textContent='k = '+k;
      for(const b of plot.children) b.setAttribute('aria-pressed',String(Number(b.value)===k));
      const delta=k?p-values[k-1]:0;
      const note=k===0?'La probabilità iniziale è la frazione di candidati validi.':
        delta===0?'La probabilità è invariata.':(delta>0?'Sale':'Scende')+' rispetto all’iterazione precedente ('+percent(values[k-1])+').';
      $('#esito-grover').innerHTML=`<strong>P<sub>${k}</sub> = ${fraction(p)}</strong> · ${percent(p)}<br>${note}`;
    }
    function compute() {
      const [n,m]=input.value.split(',').map(Number);
      // Ampiezze in unità di 1/√N. L’oracolo inverte il segno delle m componenti valide.
      let good=1, bad=1;
      values=[];
      for(let k=0;k<=8;k++) {
        values.push(m*good*good/n);
        const mean=((n-m)*bad-m*good)/n;
        good=2*mean+good;
        bad=2*mean-bad;
      }
      plot.innerHTML=values.map((p,k)=>`<button value="${k}" type="button" aria-label="${k} iterazioni, ${percent(p)}" title="P(${k}) = ${fraction(p)}"><span style="height:${100*p}%"></span><b>${k}</b></button>`).join('');
      select();
    }
    plot.onclick=e=>{
      const button=e.target.closest('button');
      if(button) {slider.value=button.value;select();}
    };
    input.onchange=compute;
    slider.oninput=select;
    $('#reset-grover').onclick=()=>{input.value=initial;slider.value=start;compute();};
    compute();
  }


  function ripetizione(id) {
    const start=id==='M7.10'?2:6;
    return `<figure class="wave codice" data-inizio="${start}">
      <div class="stat"><span class="blue">M07 / CODICE A TRE QUBIT</span>
      <button id="reset-codice" type="button">Ripristina esempio ↺</button></div>
      <h2>Le due parità</h2>
      <p>Seleziona i qubit su cui applicare una porta X. Il circuito di recupero presume al massimo un’inversione.</p>
      <div class="errori" role="group" aria-label="Inversioni di bit">${[2,1,0].map(i=>`<button type="button" value="${i}" aria-pressed="false">X<sub>${i}</sub><span></span></button>`).join('')}</div>
      <div class="stati" id="stati"></div>
      <div id="parita" class="parita"></div>
      <p class="risposta" role="status" id="diagnosi"></p>
      <figcaption>L’ordine dei fili è 2, 1, 0. Le parità confrontano i bit adiacenti. Sono uguali nei due termini dello stato, quindi la lettura della sindrome conserva le ampiezze α e β.</figcaption>
    </figure>`;
  }
  function bindRipetizione() {
    const start=Number($('.codice').dataset.inizio);
    const bits=x=>x.toString(2).padStart(3,'0');
    let mask=start;
    function update() {
      const [x,y,z]=Array.from(bits(mask),Number);
      const a=x^y, b=y^z, s=String(a)+b;
      const correction={'00':0,'01':1,'11':2,'10':4}[s];
      const result=mask^correction;
      const order=['₀','₁','₂'];
      const recovery=correction?'X'+order[Math.log2(correction)]:'I';
      const line=(name,v)=>`<div><span>${name}</span><b>α|${bits(v)}⟩ + β|${bits(7^v)}⟩</b></div>`;
      for(const button of document.querySelectorAll('.errori button')) {
        const on=!!(mask & (1<<Number(button.value)));
        button.setAttribute('aria-pressed',String(on));
        button.querySelector('span').textContent=on?'attiva':'inattiva';
      }
      $('#stati').innerHTML=line('Ingresso',0)+line('Dopo gli errori',mask)+line('Dopo '+recovery,result);
      $('#parita').innerHTML=`<span>s₂₁ = ${x} ⊕ ${y} = ${a}</span><span>s₁₀ = ${y} ⊕ ${z} = ${b}</span>`;
      const comment=mask===0?'La parola iniziale è intatta.':result===0?
        'La seconda inversione sullo stesso qubit ripristina la parola iniziale.':mask===7?
        'Le tre inversioni scambiano le parole logiche. Le due parità restano nulle.':
        'Due inversioni danno la stessa sindrome di una sola sul qubit rimanente. Il recupero scambia le parole logiche.';
      $('#diagnosi').innerHTML=`<strong>Sindrome ${s} · recupero ${recovery}</strong><br>${comment}`;
    }
    for(const button of document.querySelectorAll('.errori button')) {
      button.onclick=()=>{mask^=1<<Number(button.value);update();};
    }
    $('#reset-codice').onclick=()=>{mask=start;update();};
    update();
  }
  function messaggi() {
    return `<figure class="wave bell">
      <div class="stat"><span class="blue">M07 / CODIFICA SUPERDENSA</span></div>
      <h2>Due bit e una coppia di Bell</h2>
      <div class="messaggi" role="group" aria-label="Messaggio da inviare">${['00','01','10','11'].map(xy=>`<button type="button" value="${xy}" aria-pressed="false">${xy}</button>`).join('')}</div>
      <div class="stati" id="passaggi-bell" role="status"></div>
      <figcaption>Il primo bit determina il segno relativo. Il secondo determina la parità. Dopo l’invio di <i>a</i>, Bob applica la CNOT da <i>a</i> a <i>b</i> e poi Hadamard su <i>a</i>. Le misure leggono i bit nell’ordine <i>a</i>, <i>b</i>.</figcaption>
    </figure>`;
  }
  function bindMessaggi() {
    const controls=document.querySelectorAll('.messaggi button');
    function update(xy) {
      const [x,y]=Array.from(xy,Number);
      for(const b of controls) b.setAttribute('aria-pressed',String(b.value===xy));
      const op=['I','Xₐ','Zₐ','Zₐ Xₐ'][2*x+y];
      const line=(title,v)=>`<div><span>${title}</span><b>${v}</b></div>`;
      $('#passaggi-bell').innerHTML=line('Coppia iniziale','(|00⟩ + |11⟩)/√2')+
        line('Alice · '+op,`(|0${y}⟩ ${x?'−':'+'} |1${1-y}⟩)/√2`)+
        line('Bob · CNOT',`|${x?'−':'+'}⟩ |${y}⟩`)+line('Bob · Hₐ',`|${xy}⟩`);
    }
    for(const b of controls) b.onclick=()=>update(b.value);
    update('11');
  }


  function rumore(id) {
    const fase=id==='M8.03';
    return `<figure class="wave codice rumore" data-esempio="${fase?'fase':'bit'}" data-comune="${id==='M8.11'?50:0}">
      <div class="stat"><span class="blue">M08 / ${fase?'INTERFERENZA':'MEMORIA'}</span>
      <button id="reset-rumore" type="button">Ripristina esempio ↺</button></div>
      <h2>${fase?'Visibilità e fase':'Confronta le maggioranze'}</h2>
      <p>${fase?'Regola la probabilità di applicare Z e la fase relativa. La curva mostra la probabilità di leggere zero dopo la seconda Hadamard.':'Ogni filo ha probabilità p di subire una X. Nella quota r delle prove tutti i fili ricevono la stessa estrazione. Nelle altre prove le estrazioni sono indipendenti.'}</p>
      <label for="rumore-p">${fase?'Inversione di fase':'Errore per filo'} · p <output id="val-p" for="rumore-p"></output></label>
      <input id="rumore-p" type="range" min="0" max="100" step="1" value="${fase?25:10}">
      <label for="rumore-r">${fase?'Fase · φ':'Prove comuni · r'} <output id="val-r" for="rumore-r"></output></label>
      <input id="rumore-r" type="range" min="0" max="${fase?360:100}" step="1" value="${fase?60:id==='M8.11'?50:0}">
      ${fase?`<svg viewBox="0 0 360 172" role="img" aria-labelledby="frange-titolo"><title id="frange-titolo">Probabilità di zero fra 0 e 360 gradi</title>
      <path d="M37 16H343 M37 80H343 M37 144H343 M37 16V144 M190 16V144 M343 16V144" stroke="#38505f" fill="none"/>
      <g fill="#c5d2d9" font-size="12" font-family="Mono, monospace">
      <text x="17" y="20">1</text><text x="3" y="84">0,5</text><text x="17" y="148">0</text>
      <text x="31" y="164">0°</text><text x="175" y="164">180°</text><text x="317" y="164">360°</text></g>
      <polyline id="frangia" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
      <path id="guida-fase" stroke="var(--gold)" stroke-dasharray="3 3"/>
      <circle id="misura-fase" r="5" fill="var(--gold)"/></svg>`:
      `<p class="scala">Probabilità di errore · scala da 0 a 100%</p>
      ${[1,3,5].map(k=>`<div class="barra-errore"><span>${k} ${k===1?'filo':'fili'}</span><div><i id="barra-${k}"></i></div><b id="errore-${k}"></b></div>`).join('')}`}
      <p id="esito-rumore" class="risposta" role="status"></p>
      <figcaption>${fase?'Confronta p = 25% con p = 75% a fase zero. La visibilità resta uguale, ma il massimo e il minimo si scambiano.':'Il modello assume un recupero ideale. Le barre rappresentano le probabilità esatte. A r = 100% ogni blocco si comporta come un solo filo.'}</figcaption>
    </figure>`;
  }
  function bindRumore() {
    const fig=$('.rumore'), fase=fig.dataset.esempio==='fase';
    const px=$('#rumore-p'), rx=$('#rumore-r');
    const pct=v=>(100*v).toLocaleString('it-IT',{maximumFractionDigits:6})+'%';
    function update() {
      const p=+px.value/100, v=+rx.value;
      $('#val-p').textContent=px.value+'%';
      $('#val-r').textContent=v+(fase?'°':'%');
      if(fase){
        const x=a=>37+306*a/360;
        const prob=a=>(1+(1-2*p)*Math.cos(a*Math.PI/180))/2;
        const y=a=>144-128*prob(a);
        $('#frangia').setAttribute('points',Array.from({length:181},(_,i)=>x(2*i)+','+y(2*i)).join(' '));
        $('#guida-fase').setAttribute('d','M'+x(v)+' 16V144');
        $('#misura-fase').setAttribute('cx',x(v));
        $('#misura-fase').setAttribute('cy',y(v));
        $('#esito-rumore').textContent='P(0) = '+pct(prob(v))+' · Visibilità = '+pct(Math.abs(1-2*p))+'. '+
          (p===0.5?'La curva è piatta.':p<0.5?'Il massimo si trova a 0°.':'Il massimo si trova a 180°.');
        return;
      }
      const r=v/100, f3=p*p*(3-2*p), f5=p**3*(10-15*p+6*p*p);
      for(const [k,q] of [[1,p],[3,r*p+(1-r)*f3],[5,r*p+(1-r)*f5]]){
        $('#barra-'+k).style.width=(100*q)+'%';
        $('#errore-'+k).textContent=pct(q);
      }
      const delta=(1-r)*(p-f3)*100;
      $('#esito-rumore').textContent=Math.abs(delta)<1e-10?'I tre tassi coincidono.':
        'Con tre fili il tasso di errore '+(delta>0?'scende':'sale')+' di '+Math.abs(delta).toLocaleString('it-IT',{maximumFractionDigits:6})+' punti percentuali rispetto a un filo.';
    }
    px.oninput=rx.oninput=update;
    $('#reset-rumore').onclick=()=>{px.value=fase?25:10;rx.value=fase?60:fig.dataset.comune;update()};
    update();
  }

  function qitPanel(en=false) {
    const t=(it,eng)=>en?eng:it;
    return `<figure class="wave codice rumore" id="qit-panel" lang="${en?'en':'it'}">
    <div class="stat"><span class="blue">M09 / ${t('MISURA','MEASUREMENT')}</span>
    <button id="qit-reset" type="button">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Quale base conviene?','Which basis works best?')}</h2>
    <p>${t('A corrisponde a |0⟩ e B a (3|0⟩ + 4|1⟩)/5. Bob risponde A per la prima direzione della base, B per la seconda.','A means |0⟩ and B means (3|0⟩ + 4|1⟩)/5. Bob guesses A for the first basis direction and B for the second.')}</p>
    <label for="qit-prior">${t('Probabilità di A','Prior probability of A')} <output id="qit-p" for="qit-prior"></output></label>
    <input type="range" min="0" max="100" step="1" value="50" id="qit-prior">
    <label for="qit-th">${t('Angolo della base','Basis angle')} θ <output for="qit-th" id="qit-angle"></output></label>
    <input type="range" min="-45" max="45" step="0.001" value="0" id="qit-th">
    <div class="actions"><button type="button" class="btn ghost" id="qit-z">${t('Base Z','Z basis')}</button><button type="button" class="btn" id="qit-best">${t('Usa la base ottima','Use the optimal basis')}</button></div>
    <p class="scala">${t('Probabilità di successo, da 0 a 100%','Success probability from 0 to 100%')}</p>
    ${[t('Scelta','Now'),t('Limite','Best')].map((s,i)=>`<div class="barra-errore"><span>${s}</span><div><i style="background:var(--${i?'gold':'blue'})" id="qit-bar${i}"></i></div><b id="qit-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="qit-explain"></p>
    <figcaption>${t('Con A al 50% prova prima Z e poi la misura ottima. Ripeti con A al 90%. I conteggi sono medie teoriche su mille invii.','With A at 50%, try Z and then the optimal measurement. Repeat with A at 90%. Counts are expected values per thousand signals.')}</figcaption></figure>`;
  }
  function bindQit() {
    const el = key => document.getElementById('qit-'+key);
    const a=el('th'), b=el('prior'), en=el('panel').lang==='en';
    const number=(x,n=2)=>x.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:n});
    function update(){
      const p=+b.value/100, theta=+a.value*Math.PI/180;
      const A=p*Math.cos(theta)**2, B=(1-p)*(.8*Math.cos(theta)-.6*Math.sin(theta))**2;
      const opt=.5*(1+Math.sqrt(1-4*p*(1-p)*.36));
      el('p').textContent=b.value+'%';
      el('angle').textContent=number(+a.value,3)+'°';
      [A+B,opt].forEach((q,i)=>{
        el('bar'+i).style.width=(q*100)+'%';
        el('val'+i).textContent=number(q*100,3)+'%';
      });
      const n=[A,B,A+B].map(x=>number(1000*x,1));
      el('explain').textContent=en?`Expected correct guesses per thousand from A and B add up to ${n[0]} + ${n[1]} ≈ ${n[2]}.`:`Su mille invii, A e B contribuiscono alle risposte corrette con ${n[0]} + ${n[1]} ≈ ${n[2]}.`;
    }
    a.oninput=b.oninput=update;
    el('z').onclick=()=>{a.value=0;update()};
    el('best').onclick=()=>{const p=+b.value/100;a.value=Math.atan2(-.96*(1-p),p+.28*(1-p))*90/Math.PI;update()};
    el('reset').onclick=()=>{b.value=50;a.value=0;update()};
    update();
  }


  function decayPanel(en=false) {
    const t=(it,eng)=>en?eng:it;
    return `<figure class="wave codice rumore" id="decay-panel" lang="${en?'en':'it'}">
    <div class="stat"><span class="blue">M10 / ${t('DECADIMENTO','DAMPING')}</span>
    <button id="decay-reset" type="button">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Dove va l’eccitazione?','Where does the excitation go?')}</h2>
    <p>${t('Prepara √(1 − p) |0⟩ + √p |1⟩. L’ambiente parte in zero.','Prepare √(1 − p) |0⟩ + √p |1⟩. The environment starts in zero.')}</p>
    <label for="decay-p">${t('Popolazione iniziale','Initial population')} p <output id="decay-po" for="decay-p"></output></label>
    <input type="range" min="0" max="100" step="1" value="50" id="decay-p">
    <label for="decay-g">${t('Probabilità di decadimento','Damping probability')} γ <output for="decay-g" id="decay-go"></output></label>
    <input type="range" min="0" max="100" step="1" value="36" id="decay-g">
    <div class="actions"><button type="button" class="btn ghost" id="decay-one">${t('Stato eccitato','Excited state')}</button><button type="button" class="btn" id="decay-ex">${t('Esercizio 1','Exercise 1')}</button></div>
    <p class="scala">${t('Probabilità di leggere uno, da 0 a 100%','Probability of reading one, from 0 to 100%')}</p>
    ${['Bob','E'].map((s,i)=>`<div class="barra-errore"><span>${s}</span><div><i style="background:var(--${i?'gold':'blue'})" id="decay-bar${i}"></i></div><b id="decay-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="decay-explain"></p>
    <figcaption>${t('Bob conserva (1 − γ)p. L’ambiente riceve γp. In X la probabilità del più per Bob è ½ + √[(1 − γ)p(1 − p)].','Bob keeps (1 − γ)p. The environment receives γp. In X Bob’s plus probability is ½ + √[(1 − γ)p(1 − p)].')}</figcaption></figure>`;
  }
  function bindDecay() {
    const get=id=>document.getElementById('decay-'+id), en=get('panel').lang==='en';
    const pct=x=>(100*x).toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:3})+'%';
    const render=()=>{
      const p=+get('p').value/100, g=+get('g').value/100, plus=.5+Math.sqrt((1-g)*p*(1-p));
      get('po').textContent=pct(p);
      get('go').textContent=pct(g);
      [p*(1-g),p*g].forEach((v,i)=>{get('bar'+i).style.width=(100*v)+'%';get('val'+i).textContent=pct(v)});
      get('explain').textContent=(en?'Total ':'Totale ')+pct(p)+(en?'. Bob reads plus in X with probability ':'. Bob legge più in X con probabilità ')+pct(plus)+'.';
    };
    for(const k of ['p','g'])get(k).addEventListener('input',render);
    for(const [k,v] of [['one',100],['ex',64],['reset',50]])get(k).onclick=()=>{get('p').value=v;get('g').value=36;render()};
    render();
  }

  function entropyPanel(en=false) {
    const t=(a,b)=>en?b:a;
    return `<figure class="wave codice rumore" id="entropy-panel" lang="${en?'en':'it'}">
    <div class="stat"><span class="blue">M11 / ${t('CANALE BINARIO','BINARY CHANNEL')}</span>
    <button id="entropy-reset" type="button">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Quanto impara Bob?','How much does Bob learn?')}</h2>
    <p>${t('Alice invia un bit X. Il canale lo inverte con probabilità q. Bob legge Y.','Alice sends a bit X. The channel flips it with probability q. Bob reads Y.')}</p>
    <label for="entropy-p">${t('Probabilità di inviare uno','Probability of sending one')} p <output id="entropy-po" for="entropy-p"></output></label>
    <input type="range" min="0" max="100" step="1" value="50" id="entropy-p">
    <label for="entropy-q">${t('Probabilità di inversione','Flip probability')} q <output for="entropy-q" id="entropy-qo"></output></label>
    <input type="range" min="0" max="100" step="1" value="10" id="entropy-q">
    <div class="actions"><button type="button" class="btn ghost" id="entropy-biased">${t('Pagina 31','Page 31')}</button><button type="button" class="btn" id="entropy-ex">${t('Esercizio 2','Exercise 2')}</button></div>
    <p class="scala">${t('Entropie e informazione mutua in bit','Entropies and mutual information in bits')}</p>
    ${['H(X)','H(X|Y)','I(X;Y)'].map((s,i)=>`<div class="barra-errore" style="grid-template-columns:4.2em minmax(0,1fr) 5.4em"><span>${s}</span><div><i style="background:var(--${i===2?'gold':'blue'})" id="entropy-bar${i}"></i></div><b style="grid-column:3" id="entropy-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="entropy-explain"></p>
    <figcaption>${t('Confronta q = 0%, 50% e 100%. Se ogni bit viene invertito, Bob può recuperarlo con certezza.','Compare q = 0%, 50%, and 100%. If every bit flips, Bob can recover it with certainty.')}</figcaption></figure>`;
  }
  function bindEntropy() {
    const get=id=>document.getElementById('entropy-'+id), en=get('panel').lang==='en';
    const fmt=(v,k)=>v.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:k,minimumFractionDigits:k});
    const h=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
    const render=()=>{
      const p=+get('p').value/100, q=+get('q').value/100, y=(1-p)*q+p*(1-q);
      const info=Math.max(0,Math.min(h(p),h(y)-h(q)));
      get('po').textContent=fmt(p*100,0)+'%';
      get('qo').textContent=fmt(q*100,0)+'%';
      [h(p),h(p)-info,info].forEach((v,i)=>{get('bar'+i).style.width=(100*v)+'%';get('val'+i).textContent=fmt(v,5)});
      get('explain').textContent='P(Y = 1) = '+fmt(100*y,2)+'%.  I(X;Y) = '+fmt(h(y),5)+' − '+fmt(h(q),5)+' ≈ '+fmt(info,5)+(en?' bits.':' bit.');
    };
    for(const k of ['p','q'])get(k).addEventListener('input',render);
    for(const [k,p,q] of [['biased',25,10],['ex',25,20],['reset',50,10]])get(k).onclick=()=>{get('p').value=p;get('q').value=q;render()};
    render();
  }

  function compressionPanel(en=false) {
    const t=(a,b)=>en?b:a;
    const slider=(id,desc,lo,hi,x)=>`<label for="cmp-${id}">${desc}<output id="cmp-${id}-out" for="cmp-${id}"></output></label>
    <input id="cmp-${id}" type="range" min="${lo}" max="${hi}" step="1" value="${x}">`;
    return `<figure class="wave codice rumore" id="cmp-panel" lang="${t('it','en')}">
    <div class="stat"><span class="blue">M12 / SCHUMACHER</span><button type="button" id="cmp-reset">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Quanta memoria serve?','How much memory do we need?')}</h2>
    ${slider('p',t('Peso spettrale minore p','Smaller spectral weight p'),0,50,20)}
    ${slider('n',t('Segnali nel blocco n','Signals per block n'),1,20,4)}
    ${slider('m',t('Qubit di memoria m','Memory qubits m'),0,4,3)}
    ${slider('d',t('Direzioni utilizzate D','Directions used D'),1,8,5)}
    <div class="actions"><button type="button" class="btn ghost" id="cmp-use">${t('Usa tutti i posti','Fill all slots')}</button><button type="button" class="btn" id="cmp-large">${t('Pagina 138','Page 138')}</button></div>
    <p class="scala">${t('Codice con sostituzione fissa','Fixed replacement code')}</p>
    ${[t('Tasso m/n','Rate m/n'),t('Massa q','Mass q'),t('Fedeltà q²','Fidelity q²')].map((s,i)=>`<div class="barra-errore" style="grid-template-columns:5.7em minmax(0,1fr) 5.2em"><span>${s}</span><div><i style="background:var(--${i===2?'gold':'blue'})" id="cmp-bar${i}"></i></div><b style="grid-column:3" id="cmp-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="cmp-explain"></p>
    <figcaption>${t('Il codice tiene le D direzioni di peso maggiore. Il tasso è in qubit per segnale. La fedeltà misura il risultato del test con il riferimento.','The code keeps the D heaviest directions. Rate is in qubits per signal. Fidelity measures performance on the reference test.')}</figcaption></figure>`;
  }
  function retainedMass(n,p,d) {
    let count=1, q=0;
    for(let k=0;k<=n;k++) {
      const used=Math.min(d,count);
      q+=used*(1-p)**(n-k)*p**k;
      d-=used;
      if(d===0) return {q:Math.max(0,Math.min(q,1)),k,used,count};
      count=Math.round(count*(n-k)/(k+1));
    }
  }
  function bindCompression() {
    const g=id=>document.getElementById('cmp-'+id), en=g('panel').lang==='en';
    const fmt=(x,k=0)=>x.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:k,minimumFractionDigits:k});
    function render(full=false) {
      const n=+g('n').value,p=+g('p').value/100;
      g('m').max=n;
      const m=Math.min(n,+g('m').value), slots=2**m;
      g('d').max=slots;
      if(full) g('d').value=slots;
      const d=+g('d').value;
      g('p-out').textContent=fmt(p,2);
      g('n-out').textContent=n;
      g('m-out').textContent=m;
      g('d-out').textContent=fmt(d)+' / '+fmt(slots);
      const {q,k,used,count}=retainedMass(n,p,d);
      [m/n,q,q*q].forEach((v,i)=>{g('bar'+i).style.width=v*100+'%';g('val'+i).textContent=fmt(v,5)});
      g('explain').textContent=en?
        `Last class, k = ${k}. The code keeps ${fmt(used)} of ${fmt(count)} directions in this class. Discarded mass ≈ ${fmt(1-q,5)}.`:
        `Ultima classe con k = ${k}. Il codice conserva ${fmt(used)} direzioni su ${fmt(count)} in questa classe. Massa scartata ≈ ${fmt(1-q,5)}.`;
    }
    for(const id of ['p','n','m','d'])g(id).oninput=()=>render(id==='n'||id==='m');
    function preset(n,m,d) {
      g('p').value=20;g('n').value=n;g('m').max=n;g('m').value=m;
      g('d').max=2**m;g('d').value=d;render();
    }
    g('reset').onclick=()=>preset(4,3,5);
    g('large').onclick=()=>preset(20,16,65536);
    g('use').onclick=()=>render(true);
    render();
  }

  function pairsPanel(en=false) {
    const t=(a,b)=>en?b:a;
    const slider=(id,desc,lo,hi,x)=>`<label for="pairs-${id}">${desc}<output id="pairs-${id}-out" for="pairs-${id}"></output></label>
    <input id="pairs-${id}" type="range" min="${lo}" max="${hi}" step="1" value="${x}">`;
    return `<figure class="wave codice rumore" id="pairs-panel" lang="${t('it','en')}">
    <div class="stat"><span class="blue">M13 / ENTANGLEMENT</span><button type="button" id="pairs-reset">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Quante coppie di Bell?','How many Bell pairs?')}</h2>
    ${slider('p',t('Peso di Schmidt minore p','Smaller Schmidt weight p'),0,50,20)}
    ${slider('n',t('Coppie nel blocco n','Pairs per block n'),1,50,4)}
    ${slider('m',t('Ebit richiesti o disponibili m','Ebits required or available m'),0,4,2)}
    <div class="actions"><button type="button" class="btn ghost" id="pairs-two">${t('Due copie','Two copies')}</button><button type="button" class="btn" id="pairs-ten">${t('Dieci copie','Ten copies')}</button></div>
    <p class="scala">${t('Concentrazione per tipo e diluizione ottima','Type concentration and optimal dilution')}</p>
    ${[t('Ebit/coppia','Ebits/pair'),t('P(≥ m)','P(≥ m)'),t('Fedeltà','Fidelity')].map((s,i)=>`<div class="barra-errore" style="grid-template-columns:5.7em minmax(0,1fr) 5.2em"><span>${s}</span><div><i style="background:var(--${i===2?'gold':'blue'})" id="pairs-bar${i}"></i></div><b style="grid-column:3" id="pairs-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="pairs-explain"></p>
    <figcaption>${t('Le prime due righe mostrano il rendimento medio per coppia in ingresso e la probabilità di ottenere almeno m ebit misurando il tipo. L’ultima riga inverte il problema. Con m ebit, quanto fedelmente si preparano le n coppie iniziali?','The first two rows show mean yield per input pair and the probability of getting at least m ebits by measuring the type. The last row reverses the task. Given m ebits, how faithfully can we prepare the n initial pairs?')}</figcaption></figure>`;
  }
  function pairsStats(n,p,m) {
    const budget=2**m;
    let count=1, left=budget, mean=0, success=0, fidelity=0;
    for(let k=0;k<=n;k++) {
      const weight=p**k*(1-p)**(n-k), mass=weight*count;
      mean+=mass*Math.floor(Math.log2(count));
      if(count>=budget) success+=mass;
      const used=Math.min(left,count);
      fidelity+=used*weight;
      left-=used;
      count=Math.round(count*(n-k)/(k+1));
    }
    return [mean/n,success,fidelity].map(x=>Math.max(0,Math.min(x,1)));
  }
  function bindPairs() {
    const g=id=>document.getElementById('pairs-'+id), en=g('panel').lang==='en';
    const fmt=(x,k=0)=>x.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:k,minimumFractionDigits:k});
    function render() {
      const n=+g('n').value,p=+g('p').value/100;
      g('m').max=n;
      const m=Math.min(n,+g('m').value);
      g('p-out').textContent=fmt(p,2);
      g('n-out').textContent=n;
      g('m-out').textContent=m;
      const v=pairsStats(n,p,m);
      v.forEach((value,i)=>{g('bar'+i).style.width=value*100+'%';g('val'+i).textContent=fmt(value,5)});
      g('explain').textContent=en?
        `Mean per block ≈ ${fmt(n*v[0],5)} ebits. Preparing the target uses up to ${fmt(2**m)} Schmidt terms.`:
        `Media per blocco ≈ ${fmt(n*v[0],5)} ebit. Per preparare il bersaglio si usano fino a ${fmt(2**m)} termini di Schmidt.`;
    }
    for(const id of ['p','n','m'])g(id).oninput=render;
    function preset(n,m) {
      g('p').value=20;g('n').value=n;g('m').max=n;g('m').value=m;render();
    }
    g('reset').onclick=()=>preset(4,2);
    g('two').onclick=()=>preset(2,1);
    g('ten').onclick=()=>preset(10,5);
    render();
  }

  function cqPanel(en=false, erasures=false) {
    const t=(a,b)=>en?b:a;
    const slider=(id,desc,lo,hi,x)=>`<label for="cq-${id}">${desc}<output id="cq-${id}-out" for="cq-${id}"></output></label>
    <input id="cq-${id}" type="range" min="${lo}" max="${hi}" step="1" value="${x}">`;
    return `<figure class="wave codice rumore" id="cq-panel" data-mode="${erasures?'loss':'signal'}" lang="${t('it','en')}">
    <div class="stat"><span class="blue">M14 / HSW</span><button type="button" id="cq-reset">${t('Ripristina','Reset')} ↺</button></div>
    <h2 id="cq-title"></h2>
    <div class="actions"><button type="button" class="btn" aria-controls="cq-signal" id="cq-pure">${t('Due lettere','Two letters')}</button><button type="button" class="btn ghost" aria-controls="cq-loss" id="cq-erase">${t('Cancellazioni','Erasures')}</button></div>
    <div id="cq-signal">
    ${slider('c',t('Sovrapposizione c','Overlap c'),0,100,60)}
    <div class="actions"><button type="button" class="btn ghost" id="cq-six">${t('Pagina 53','Page 53')}</button><button type="button" class="btn ghost" id="cq-eight">${t('Pagina 54','Page 54')}</button></div></div>
    <div id="cq-loss">
    ${slider('e',t('Probabilità di perdita ε','Loss probability ε'),0,100,25)}
    ${slider('n',t('Usi del canale n','Channel uses n'),1,100,100)}
    ${slider('k',t('Bit da recuperare k','Payload bits k'),1,100,60)}
    <div class="actions"><button type="button" class="btn ghost" id="cq-small">${t('Tre invii','Three uses')}</button><button type="button" class="btn ghost" id="cq-large">${t('Cento invii','A hundred uses')}</button></div></div>
    <p class="scala" id="cq-scale"></p>
    ${[0,1,2].map(i=>`<div class="barra-errore" style="grid-template-columns:6.1em minmax(0,1fr) 5.2em"><span id="cq-label${i}"></span><div><i style="background:var(--${i===2?'gold':'blue'})" id="cq-bar${i}"></i></div><b style="grid-column:3" id="cq-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="cq-explain"></p>
    <figcaption id="cq-caption"></figcaption></figure>`;
  }
  function cqLetters(c) {
    const h=t=>t<=0||t>=1?0:-t*Math.log2(t)-(1-t)*Math.log2(1-t);
    const v=Math.sqrt(1-c*c), u=Math.sqrt(1+3*c*c), s=((u+3*v)/4)**2;
    return [1-h((1-v)/2),Math.max(0,(2-h(s)-(1-s)*Math.log2(3))/3),h((1-c)/2)];
  }
  function cqLoss(n,k,e) {
    let count=1,enough=0,recovered=0;
    for(let j=0;j<=n;j++){
      if(j>=k){
        let independent=1;
        for(let i=0;i<k;i++)independent*=1-2**(i-j);
        const mass=count*(1-e)**j*e**(n-j);
        enough+=mass;
        recovered+=mass*independent;
      }
      count=count*(n-j)/(j+1);
    }
    return [Math.min(1,enough),Math.min(1,recovered),Math.max(0,1-recovered)];
  }
  function bindCq() {
    const g=id=>document.getElementById('cq-'+id), en=g('panel').lang==='en',t=(a,b)=>en?b:a;
    const fmt=(x,k=5)=>x.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:k,minimumFractionDigits:k});
    let loss=g('panel').dataset.mode==='loss';
    function render() {
      const n=+g('n').value,e=+g('e').value/100,c=+g('c').value/100;
      g('k').max=n;
      const k=Math.min(n,+g('k').value);
      g('c-out').textContent=fmt(c,2);g('e-out').textContent=fmt(e,2);
      g('n-out').textContent=n;g('k-out').textContent=k;
      g('signal').hidden=loss;g('loss').hidden=!loss;
      for(const [id,on] of [['pure',!loss],['erase',loss]]){
        g(id).classList.toggle('ghost',!on);g(id).setAttribute('aria-pressed',String(on));
      }
      g('title').textContent=loss?t('Quanti bit recuperiamo?','How many bits can we recover?'):t('Quale lettura conviene?','Which readout works better?');
      const v=loss?cqLoss(n,k,e):cqLetters(c);
      const labels=loss?t(['Arrivi ≥ k','Recupero','Ambiguità'],['Arrivals ≥ k','Recovery','Ambiguity']):t(['Helstrom','Parità','Holevo χ'],['Helstrom','Parity','Holevo χ']);
      g('scale').textContent=loss?t('Probabilità su codici binari casuali','Probabilities over random binary codes'):t('Informazione in bit per uso','Information in bits per use');
      v.forEach((value,i)=>{g('label'+i).textContent=labels[i];g('bar'+i).style.width=value*100+'%';g('val'+i).textContent=fmt(value)});
      if(loss){
        g('explain').textContent=t(`Tasso del codice ${fmt(k/n)} bit per uso. Capacità ${fmt(1-e,2)} bit per uso, che sale a ${fmt(2*(1-e),2)} con entanglement.`,`Code rate ${fmt(k/n)} bits per use. Capacity ${fmt(1-e,2)} bits per use, rising to ${fmt(2*(1-e),2)} with entanglement.`);
        g('caption').textContent=t('Ogni riga arrivata fornisce un’equazione. Il recupero è univoco se il rango raggiunge k. Le probabilità sono medie su tutte le matrici binarie e sulle perdite indipendenti. Vedi pp. 134–142.','Each surviving row supplies one equation. Recovery is unique if rank reaches k. Probabilities average over all binary matrices and independent losses. See pp. 134–142.');
      }else{
        const gap=v[1]-v[0], e1=(1-Math.sqrt(1-c*c))/2;
        g('explain').textContent=t(`Errore di Helstrom ${fmt(e1)}. La parità dà ${fmt(Math.abs(gap))} bit per uso ${gap<0?'in meno':'in più'} rispetto alla lettura singola.`,`Helstrom error ${fmt(e1)}. Parity yields ${fmt(Math.abs(gap))} ${gap<0?'fewer':'more'} bits per use than individual readout.`);
        g('caption').textContent=t('Confronta due lettere pure equiprobabili con quattro parole di tre segnali lette congiuntamente. La quantità χ dà la capacità del canale cq con queste due lettere. Vedi pp. 34–35 e 45–55.','Compare equally likely pure letters with four three-signal words read jointly. The quantity χ gives the capacity of this two-letter cq channel. See pp. 34–35 and 45–55.');
      }
    }
    for(const id of ['c','n','e','k'])g(id).oninput=render;
    function preset(n,k) {
      g('e').value=25;g('n').value=n;g('k').max=n;g('k').value=k;render();
    }
    g('pure').onclick=()=>{loss=false;render()};
    g('erase').onclick=()=>{loss=true;render()};
    g('six').onclick=()=>{g('c').value=60;render()};
    g('eight').onclick=()=>{g('c').value=80;render()};
    g('small').onclick=()=>preset(3,2);
    g('large').onclick=()=>preset(100,60);
    g('reset').onclick=()=>{g('c').value=60;preset(100,60)};
    render();
  }

  function privacyPanel(en=false) {
    const t=(a,b)=>en?b:a;
    const slider=(id,desc,lo,hi,x)=>`<label for="privacy-${id}">${desc}<output id="privacy-${id}-out" for="privacy-${id}"></output></label>
    <input id="privacy-${id}" type="range" min="${lo}" max="${hi}" step="1" value="${x}">`;
    return `<figure class="wave codice rumore" id="privacy-panel" lang="${t('it','en')}">
    <div class="stat"><span class="blue">M15 / ${t('PARITÀ','PARITY')}</span><button type="button" id="privacy-reset">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Chi può leggere la parità?','Who can read the parity?')}</h2>
    ${slider('p',t('Probabilità di perdita p','Loss probability p'),0,100,25)}
    ${slider('n',t('Simboli per blocco n','Symbols per block n'),1,50,2)}

    <div class="actions"><button type="button" class="btn ghost" id="privacy-one">${t('Un simbolo','One symbol')}</button><button type="button" class="btn" id="privacy-three">${t('Tre simboli','Three symbols')}</button></div>
    <p class="scala">${t('Un bit di parità uniforme per blocco','One uniform parity bit per block')}</p>
    ${[t('Errore Bob','Bob error'),t('Eve indovina','Eve correct'),t('Bit a Eve','Bits to Eve')].map((s,i)=>`<div class="barra-errore" style="grid-template-columns:6.7em minmax(0,1fr) 5.2em"><span>${s}</span><div><i style="background:var(--${i===2?'gold':'blue'})" id="privacy-bar${i}"></i></div><b style="grid-column:3" id="privacy-val${i}"></b></div>`).join('')}
    <p class="risposta" role="status" id="privacy-explain"></p>
    <figcaption>${t('Bob ed Eve tirano a indovinare se manca loro almeno un simbolo. Le prime due barre indicano probabilità, la terza mostra i bit appresi da Eve per blocco. C e P indicano bit pubblici e privati per uso, Q i qubit per uso. Sono limiti asintotici senza assistenza.','Bob and Eve guess at random when they lack at least one symbol. The first two bars show probabilities. The third gives the bits Eve learns per block. C and P give public and private bits per use, Q gives qubits per use. These are unassisted asymptotic limits.')}</figcaption></figure>`;
  }
  function privacyStats(n,p) {
    const knownE=p**n, knownB=(1-p)**n;
    return [(1-knownB)/2, (1+knownE)/2, knownE, 1-p, Math.max(0,1-2*p)];
  }
  function bindPrivacy() {
    const g=id=>document.getElementById('privacy-'+id), en=g('panel').lang==='en';
    const fmt=(x,k=0)=>x.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:k,minimumFractionDigits:k});
    function update() {
      const n=Number(g('n').value), p=Number(g('p').value)/100;
      const stats=privacyStats(n,p);
      g('p-out').textContent=fmt(p*100)+'%';
      g('n-out').textContent=fmt(n);
      stats.slice(0,3).forEach((v,i)=>{
        g('bar'+i).style.width=(100*v)+'%';
        g('val'+i).textContent=v>0&&v<.000005?'<'+fmt(.00001,5):fmt(v,5);
      });
      const cap='C = '+fmt(stats[3],2)+' · P = Q = '+fmt(stats[4],2);
      g('explain').textContent=(en?'This code sends ':'Il codice invia ')+fmt(1/n,5)+(en?' bits/use. ':' bit/uso. ')+cap+'.';
    }
    for (const id of ['n','p']) g(id).addEventListener('input',update);
    g('reset').onclick=()=>{g('p').value=25;g('n').value=2;update()};
    g('one').onclick=()=>{g('n').value=1;update()};
    g('three').onclick=()=>{g('n').value=3;update()};
    update();
  }

  function kernelPanel(cluster) {
    const slider=(key,title,start,max,value)=>'<label for="km-'+key+'">'+title+
      '<output id="km-'+key+'-out" for="km-'+key+'"></output></label>'+
      '<input type="range" id="km-'+key+'" min="'+start+'" max="'+max+'" step="1" value="'+value+'">';
    const names=cluster?['Lati','Diagonali','Uno e tre']:['Circuito','Kernel','Prodotto'];
    return '<figure id="km-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M19 / '+(cluster?'GRUPPI':'KERNEL')+'</span>'+
      '<button type="button" id="km-reset">Ripristina ↺</button></div>'+
      (cluster?'<h2>Le partizioni del quadrato</h2><p>Confronta i costi nello spazio del kernel di fedeltà. Ogni centro è la media delle caratteristiche del gruppo.</p>':
      '<h2>Tre previsioni sulla diagonale</h2><p>Scegli il punto (t, t). A ogni variazione ricalcoliamo i coefficienti sui quattro vertici con etichette di parità.</p>')+
      slider('angle','Angolo θ in gradi',0,90,45)+
      (cluster?'':slider('input','Coordinata t',0,100,50)+slider('lambda','Penalità λ sulla somma',1,100,25))+
      '<div class="actions"><button type="button" class="btn ghost" id="km-first">'+(cluster?'Stati identici':'Angolo di 30°')+'</button>'+
      '<button type="button" id="km-last" class="btn">'+(cluster?'Stati ortogonali':'Vertice A')+'</button></div>'+
      '<p class="scala">'+(cluster?'Somma delle distanze al quadrato, scala da 0 a 2':'Punteggi, scala da 0 a 1')+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5.4em minmax(0,1fr) 5.3em"><span>'+name+'</span>'+
        '<div><i id="km-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="km-val'+i+'"></b></div>').join('')+
      '<p id="km-result" class="risposta" role="status"></p><figcaption>'+
      (cluster?'Le sette partizioni si distribuiscono in due divisioni per lati, una per diagonali e quattro con un punto isolato. I risultati si riferiscono al kernel esatto.':
      'Il circuito misura Z ⊗ Z. Il kernel usa le probabilità di ritorno ideali. La regressione sul prodotto del Modulo 18 restituisce t²/2.')+
      '</figcaption></figure>';
  }
  function bindKernel() {
    const g=id=>document.getElementById('km-'+id);
    const cluster=!g('lambda');
    const fmt=v=>(Math.abs(v)<1e-12?0:v).toLocaleString('it-IT',{maximumFractionDigits:5});
    function read(id,divisor=1) {
      const v=Number(g(id).value)/divisor;
      g(id+'-out').value=fmt(v);
      return v;
    }
    function show(i,value) {
      g('bar'+i).style.width=(value*(cluster?50:100))+'%';
      g('val'+i).textContent=fmt(value);
    }
    function update() {
      const angle=read('angle'),a=angle*Math.PI/180;
      const s=angle===0?0:angle===90?1:Math.sin(a)**2;
      if(cluster) {
        const q=1-s;
        show(0,2*(1-q));show(1,2*(1-q*q));show(2,(4*(1-q)+2*(1-q*q))/3);
        g('result').textContent='Il peso di un lato è '+fmt(q)+' e quello di una diagonale è '+fmt(q*q)+'. '+
          (angle===0?'Tutte le caratteristiche coincidono. La varianza è nulla e la frazione spiegata è indefinita.':
          (angle===90?'Tutte le partizioni hanno lo stesso costo. ':'La divisione per lati ha il costo minimo. ')+
          'La parità spiega il '+fmt(100*s/(4-s))+'% della varianza centrata.');
      } else {
        const t=read('input',100), lam=read('lambda',100), score=Math.sin(t*a)**2, c=1/(s*s+lam);
        show(0,score);show(1,c*s*score);show(2,t*t/2);
        g('result').textContent='L’autovalore di parità è '+fmt(s*s)+'. I coefficienti sono '+fmt(c)+' volte il vettore delle etichette. '+
          (a===0?'Entrambi i punteggi sono nulli su tutto il quadrato.':
          Math.abs(c*s-1)<1e-12?'Il circuito e il kernel concordano in tutto il quadrato.':
          'Il punteggio del kernel è quello del circuito moltiplicato per '+fmt(c*s)+'.');
      }
    }
    g('angle').oninput=update;
    if(!cluster)g('input').oninput=g('lambda').oninput=update;
    g('first').onclick=()=>{g('angle').value=cluster?0:30;update()};
    g('last').onclick=()=>{g(cluster?'angle':'input').value=cluster?90:100;update()};
    g('reset').onclick=()=>{
      g('angle').value=45;
      if(!cluster){g('input').value=50;g('lambda').value=25}
      update();
    };
    update();
  }

  function variationalPanel(policy) {
    const slider=(id,desc,max,start)=>'<label for="vq-'+id+'">'+desc+
      '<output id="vq-'+id+'-out" for="vq-'+id+'"></output></label>'+
      '<input type="range" id="vq-'+id+'" min="0" max="'+max+'" step="1" value="'+start+'">';
    const names=policy?['Azione 1','Premio','Varianza']:['Inizio','Discesa','Naturale'];
    return '<figure id="vq-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M20 / '+(policy?'POLITICA':'GRADIENTE')+'</span>'+
      '<button type="button" id="vq-reset">Ripristina ↺</button></div>'+
      (policy?'<h2>Due azioni e un premio</h2><p>L’azione 0 riceve un premio con probabilità 0,2 e l’azione 1 con probabilità 0,8. Varia il riferimento b per osservare la dispersione delle stime REINFORCE.</p>':
      '<h2>Un passo sui quattro vertici</h2><p>Confronta le perdite dopo un passo ordinario e uno naturale, a partire dallo stesso angolo. La metrica del parametro condiviso vale 1/2.</p>')+
      slider('angle','Angolo θ in gradi',180,policy?60:45)+
      (policy?slider('epsilon','Esplorazione ε',100,0)+slider('base','Riferimento b',100,35):
      slider('eta','Passo η',400,20))+
      '<div class="actions"><button type="button" id="vq-first" class="btn ghost">'+(policy?'Politica ferma a 0°':'Passo η = 4')+'</button>'+
      '<button type="button" id="vq-last" class="btn">'+(policy?'Riferimento ottimo':'Minimo a 90°')+'</button></div>'+
      '<p class="scala">'+(policy?'Probabilità dell’azione 1, premio medio e varianza del gradiente, scala da 0 a 1':'Perdita media sui quattro vertici, scala da 0 a 0,5')+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5.4em minmax(0,1fr) 5.3em"><span>'+name+'</span>'+
        '<div><i id="vq-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="vq-val'+i+'"></b></div>').join('')+
      '<p id="vq-result" class="risposta" role="status"></p><figcaption>'+
      (policy?'L’esplorazione sostituisce la politica con una scelta uniforme in una frazione ε delle prove. Il pulsante sceglie il riferimento migliore sulla griglia dei centesimi.':
      'I calcoli usano valori medi ideali e derivate rispetto ai radianti. L’angolo aggiornato può uscire dall’intervallo iniziale. La perdita si ripete ogni 180°.')+'</figcaption></figure>';
  }
  function bindVariational() {
    const g=id=>document.getElementById('vq-'+id), policy=!!g('base');
    const fmt=v=>(Math.abs(v)<1e-12?0:v).toLocaleString('it-IT',{maximumFractionDigits:5});
    function read(id,scale=1) {
      const v=Number(g(id).value)/scale;
      g(id+'-out').value=fmt(v);
      return v;
    }
    function show(i,value) {
      g('bar'+i).style.width=(value===null?0:Math.min(100,Math.max(0,value*(policy?100:200))))+'%';
      g('val'+i).textContent=value===null?'n.d.':fmt(value);
    }
    function update() {
      const deg=read('angle'),a=deg*Math.PI/180;
      if(policy) {
        const eps=read('epsilon',100),b=read('base',100);
        const p=eps/2+(1-eps)*Math.sin(a/2)**2;
        const dp=deg===180?0:(1-eps)*Math.sin(a)/2;
        const j=.2+.6*p, grad=.6*dp;
        const supported=p>0&&p<1;
        const variance=supported ? dp**2*((.16+(.2-b)**2)/(1-p)+(.16+(.8-b)**2)/p)-grad**2 : null;
        show(0,p);show(1,j);show(2,variance);
        g('last').disabled=!supported||dp===0;
        g('result').textContent='La derivata del ritorno è '+fmt(grad)+'. '+
          (!supported?'Una delle due azioni ha probabilità nulla. La formula logaritmica a due rami non è definita.':
          dp===0?'La pendenza è nulla per entrambe le probabilità. Qualunque riferimento dà varianza zero.':
          'Il riferimento di varianza minima è '+fmt(.8-.6*p)+'. Il rimpianto atteso in 100 prove a politica fissa è '+fmt(100*(.8-j))+'.');
      }else{
        const eta=read('eta',100), score=Math.sin(a)**2;
        const df=deg%90===0?0:Math.sin(2*a);
        const grad=(score-1)*df;
        const ordinary=a-eta*grad, natural=a-2*eta*grad;
        [a,ordinary,natural].forEach((t,i)=>show(i,.5*Math.cos(t)**4));
        g('result').textContent='In A il punteggio è '+fmt(score)+'. Le porte contribuiscono ciascuna per '+fmt(df/2)+' alla sua derivata. La derivata della perdita è '+fmt(grad)+'. Gli angoli dopo il passo ordinario e quello naturale sono '+fmt(ordinary)+' e '+fmt(natural)+' radianti.';
      }
    }
    g('angle').oninput=update;
    if(policy)g('base').oninput=g('epsilon').oninput=update;
    else g('eta').oninput=update;
    g('first').onclick=()=>{g('angle').value=policy?0:45;g(policy?'epsilon':'eta').value=policy?0:400;update()};
    g('last').onclick=()=>{
      if(policy) {
        const eps=Number(g('epsilon').value)/100;
        const p=eps/2+(1-eps)*Math.sin(Number(g('angle').value)*Math.PI/360)**2;
        g('base').value=Math.round(100*(.8-.6*p));
      }else g('angle').value=90;
      update();
    };
    g('reset').onclick=()=>{
      g('angle').value=policy?60:45;
      if(policy){g('base').value=35;g('epsilon').value=0}
      else g('eta').value=20;
      update();
    };
    update();
  }


  function trainabilityPanel(iris) {
    const slider=(id,desc,min,max,start)=>'<label for="gp-'+id+'">'+desc+
      '<output id="gp-'+id+'-out" for="gp-'+id+'"></output></label>'+
      '<input type="range" id="gp-'+id+'" min="'+min+'" max="'+max+'" step="1" value="'+start+'">';
    const names=iris?['Accuratezza','Precisione','Richiamo']:['Angoli','Misure'];
    return '<figure id="gp-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M21 / '+(iris?'IRIS':'GRADIENTE')+'</span>'+
      '<button type="button" id="gp-reset">Ripristina ↺</button></div>'+
      (iris?'<h2>Una soglia per le due specie</h2><p>Il kernel assegna un fiore a virginica se il suo punteggio supera la soglia. Segui come cambiano le decisioni sui venti fiori del test, dieci per specie.</p>'+
      slider('cut','Soglia sul punteggio',-60,40,0):
      '<h2>La varianza del gradiente di parità</h2><p>Ogni qubit ruota di un angolo indipendente e uniforme su un periodo. Stimiamo la derivata rispetto al primo angolo ripetendo S volte ciascuno dei due circuiti traslati.</p>'+
      slider('n','Qubit n',2,14,8)+slider('s','Misure per circuito S',1,8192,400))+
      '<div class="actions"><button type="button" id="gp-first" class="btn ghost">'+(iris?'Soglia −0,30':'12 qubit e 400 misure')+'</button>'+
      '<button type="button" id="gp-last" class="btn">'+(iris?'Soglia −0,40':'Porta il rapporto sotto 1')+'</button></div>'+
      '<p class="scala">'+(iris?'Percentuali sul test. La classe positiva è virginica.':'Quote percentuali della varianza totale della stima.')+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:6.4em minmax(0,1fr) 5em"><span>'+name+'</span>'+
        '<div><i id="gp-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="gp-val'+i+'"></b></div>').join('')+
      '<p id="gp-result" class="risposta" role="status"></p><figcaption>'+
      (iris?'La soglia prevista dal protocollo è zero. Le altre soglie servono a esplorare il test. Per valutare una soglia scelta qui occorrerebbe un nuovo campione indipendente.':
      'Il rapporto fra la varianza dovuta alle misure e quella dovuta agli angoli vale (2ⁿ − 1)/(2S). Il secondo pulsante imposta il minimo numero intero di prove che lo porta sotto uno.')+'</figcaption></figure>';
  }
  function bindTrainability() {
    const g=id=>document.getElementById('gp-'+id), iris=!!g('cut');
    const fmt=(v,k=7)=>v.toLocaleString('it-IT',{maximumFractionDigits:k});
    // Modulo 21, pp. 99–111. Kernel scores in test order, versicolor first.
    const scores=[-0.6658705043080317, -0.38311351881696964, -0.3329682379900962, -1.1253499846062596, -1.0200152384614398, -1.5108832756120592, -1.074956403301428, -0.9285030365287525, -0.8935499658323351, -1.2488413985174702, 2.565287498483741, 0.4195567661940345, 0.9608145946653508, 0.2911669072769314, 0.6044453107043637, 1.997872145904978, 1.1391492569033517, -0.2742855596919753, 0.9418407364923382, 2.454382967923266];
    function read(id,scale=1) {
      const v=Number(g(id).value)/scale;
      g(id+'-out').value=fmt(v);
      g(id).setAttribute('aria-valuetext',fmt(v));
      return v;
    }
    function show(i,value) {
      g('bar'+i).style.width=(value*100)+'%';
      g('val'+i).textContent=fmt(value*100,2)+'%';
    }
    function update() {
      if(iris){
        const cut=read('cut',100);
        const fp=scores.slice(0,10).filter(x=>x>cut).length;
        const tp=scores.slice(10).filter(x=>x>cut).length;
        show(0,(tp+10-fp)/20);
        show(1,tp/(tp+fp));
        show(2,tp/10);
        g('result').textContent='Veri positivi '+tp+', falsi positivi '+fp+', veri negativi '+(10-fp)+', falsi negativi '+(10-tp)+'. Il fiore 101, con punteggio −0,27429 circa, viene classificato come '+(scores[17]>cut?'virginica.':'versicolor.');
      }else{
        const n=read('n'), s=read('s');
        const v=2**(-n), w=(1-v)/(2*s);
        show(0,v/(v+w));
        show(1,w/(v+w));
        g('result').textContent='La varianza fra inizializzazioni è '+fmt(v)+'. Le misure aggiungono in media '+fmt(w)+', per un totale di '+fmt(v+w)+'. Il rapporto vale '+fmt(w/v,5)+'. Per queste due serie servono '+fmt(2*s)+' preparazioni.';
      }
    }
    if(iris)g('cut').oninput=update;
    else g('n').oninput=g('s').oninput=update;
    g('first').onclick=()=>{
      if(iris)g('cut').value=-30;
      else {g('n').value=12;g('s').value=400}
      update();
    };
    g('last').onclick=()=>{
      if(iris)g('cut').value=-40;
      else g('s').value=2**(Number(g('n').value)-1);
      update();
    };
    g('reset').onclick=()=>{
      if(iris)g('cut').value=0;
      else {g('n').value=8;g('s').value=400}
      update();
    };
    update();
  }


  function processPanel(phase) {
    const labels=phase?['P(+)','P(A | +)','P(A | −)']:['Locale','Ideale','Diretta','Corretta'];
    function range(key,label,min,max,step,value) {
      return '<label for="qp-'+key+'">'+label+'<output id="qp-out-'+key+'" for="qp-'+key+'"></output></label>'+
        '<input type="range" id="qp-'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">';
    }
    return '<figure id="qp-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M24 / '+(phase?'STIMA DELLA FREQUENZA':'CANALE DI PAULI')+'</span>'+
      '<button type="button" id="qp-reset">Ripristina ↺</button></div>'+
      (phase?'<h2>La prossima misura della rotazione</h2><p>Le frequenze candidate sono π/3 per A e 2π/3 per B, in radianti per unità di tempo. Prepariamo lo stato più. Al tempo due proviamo a misurare prima X e poi Y su due preparazioni distinte, partendo ogni volta dalla stessa probabilità di A.</p>'+
        range('time','Tempo di evoluzione',1,3,1,2)+range('prior','Probabilità iniziale di A',1,99,1,90)+
        '<div class="actions"><button type="button" id="qp-axis" class="btn ghost">Misura X</button></div>':
        '<h2>La precisione della stima di p<sub>Z</sub></h2><p>I pesi di I, X, Y e Z sono 0,70, 0,15, 0,05 e 0,10. Ripartiamo gli usi in tre gruppi uguali per le sonde locali. Ogni coppia di Bell attraversa il canale con un solo qubit, mentre il riferimento può subire un errore Z indipendente.</p>'+
        range('total','Usi del canale',300,6000,300,1200)+range('noise','Errore di memoria',0,45,1,3)+
        '<div class="actions"><button type="button" id="qp-clear" class="btn ghost">Azzera il rumore</button></div>')+
      '<p class="scala" id="qp-scale"></p>'+
      labels.map((label,i)=>'<div class="barra-errore" style="grid-template-columns:5em minmax(0,1fr) 5.2em">'+
        '<span>'+label+'</span><div><i id="qp-bar'+i+'" style="background:var(--'+['blue','gold','fg','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="qp-val'+i+'"></b></div>').join('')+
      '<p class="risposta" role="status" id="qp-result"></p><figcaption>'+
      (phase?'La prima barra dà la probabilità di un segno positivo. Le altre due danno il peso di A dopo ciascuno dei due possibili esiti. Il simulatore confronta singole misure alternative.':
       'Le barre indicano la radice dell’errore quadratico medio rispetto a 0,10. Le ultime due usano la stessa memoria rumorosa. La correzione presuppone che la probabilità di errore sia nota. La pagina 52 tratta il costo di stimarla.')+
      '</figcaption></figure>';
  }

  function bindProcessPanel() {
    const g=id=>document.getElementById('qp-'+id), phase=!!g('time');
    const fmt=(v,k=5)=>v.toLocaleString('it-IT',{maximumFractionDigits:k});
    const keys=phase?['time','prior']:['total','noise'];
    let axis='Y';
    function update() {
      const [n,k]=keys.map(id=>Number(g(id).value)), r=k/100;
      [fmt(n),fmt(k)+'%'].forEach((value,i)=>{
        g('out-'+keys[i]).value=value;
        g(keys[i]).setAttribute('aria-valuetext',value);
      });
      let values,scale;
      if(phase) {
        const trig=axis==='X'?Math.cos:Math.sin;
        const [a,b]=[1,2].map(j=>(1+trig(n*j*Math.PI/3))/2);
        const pos=r*a+(1-r)*b, neg=r*(1-a)+(1-r)*(1-b);
        // Both outcomes have positive probability on this grid with 0 < r < 1.
        values=[pos,r*a/pos,r*(1-a)/neg];
        scale=1;
        g('axis').textContent=axis==='Y'?'Misura X':'Misura Y';
        g('scale').textContent='Misura di '+axis+' al tempo '+n+'. Probabilità da 0 a 1.';
        g('result').textContent='P(+ | A) = '+fmt(a)+'. P(+ | B) = '+fmt(b)+'. '+
          (Math.abs(a-b)<1e-12?'Entrambi gli esiti lasciano invariato il peso di A.':
           Math.abs(a-b)>.999999?'Ogni segno identifica una delle due frequenze.':
           'Un segno positivo favorisce '+(a>b?'A':'B')+'. Un segno negativo favorisce '+(a>b?'B':'A')+'.');
      } else {
        const z=.10+.60*r, identity=.70-.60*r;
        const variance=((1-r)**2*z+r*r*identity)/(1-2*r)**2-.01;
        values=[.35625/n,.09/n,z*(1-z)/n+(.60*r)**2,variance/n].map(Math.sqrt);
        scale=Math.ceil(Math.max(...values)*100)/100;
        g('scale').textContent='RMSE teorico, scala da 0 a '+fmt(scale)+'.';
        g('result').textContent='Frequenza attesa di Z = '+fmt(z)+'. Distorsione diretta = '+fmt(.60*r)+'. '+
          'Fra la stima corretta e quella locale è più precisa '+(values[3]<values[0]?'la corretta.':'la locale.');
      }
      values.forEach((v,i)=>{
        g('bar'+i).style.width=(100*v/scale)+'%';
        g('val'+i).textContent=fmt(v);
      });
    }
    for(const id of keys) g(id).oninput=update;
    if(phase) g('axis').onclick=()=>{axis=axis==='Y'?'X':'Y';update()};
    else g('clear').onclick=()=>{g('noise').value=0;update()};
    g('reset').onclick=()=>{
      g(keys[0]).value=phase?2:1200;
      g(keys[1]).value=phase?90:3;
      axis='Y';
      update();
    };
    update();
  }


  function statePanel(spins) {
    const labels=spins?['Miscela','Prodotto','Media']:['Solo XX','Tre basi','Ombra'];
    function slider(id,title,max,step,v,min=0) {
      return '<label for="qs-'+id+'">'+title+'<output id="qs-out-'+id+'" for="qs-'+id+'"></output></label>'+
        '<input type="range" id="qs-'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'">';
    }
    return '<figure id="qs-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M23 / '+(spins?'QUATTRO SPIN':'STIMA DI XX')+'</span>'+
      '<button type="button" id="qs-reset">Ripristina ↺</button></div>'+
      (spins?'<h2>La scelta delle basi per riconoscere tre sorgenti</h2><p>Le sorgenti sono equiprobabili. Un disaccordo in Z identifica il prodotto di quattro stati più. Una parità negativa in X identifica la miscela. Negli altri casi si sceglie GHZ.</p>'+
        slider('total','Copie disponibili',20,1,4,1)+slider('z','Copie misurate in Z',4,1,1):
        '<h2>La precisione della stima di XX</h2><p>La sorgente emette Φ⁻ con probabilità p e Φ⁺ negli altri casi. Confronta la dispersione delle medie quando tutte le copie, un terzo delle copie o una frazione casuale servono a stimare XX.</p>'+
        slider('total','Copie disponibili',9000,90,900,90)+slider('p','Probabilità p',100,1,10))+
      '<div class="actions"><button type="button" id="qs-try" class="btn ghost">'+(spins?'Minimizza il rischio':'Miscela uniforme')+'</button></div>'+
      '<p class="scala">'+(spins?'Probabilità di errore, da 0 a 100%. Per GHZ la regola è sempre corretta.':'Errore standard della media, da 0 a 0,32.')+'</p>'+
      labels.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5em minmax(0,1fr) 5.5em"><span>'+name+'</span>'+
        '<div><i id="qs-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="qs-val'+i+'"></b></div>').join('')+
      '<p id="qs-result" class="risposta" role="status"></p><figcaption>'+
      (spins?'Per k copie in Z e ℓ copie in X le probabilità di confondere la miscela e il prodotto con GHZ sono rispettivamente 2⁻ˡ e 8⁻ᵏ. Il rischio medio comprende tutte e tre le sorgenti.':
       'Le tre barre usano varianze teoriche. Nelle basi locali casuali ogni riga XX contribuisce con nove volte il prodotto dei segni. Le altre righe contribuiscono con zero e restano disponibili per stime diverse.')+
      '</figcaption></figure>';
  }

  function bindStatePanel() {
    const g=id=>document.getElementById('qs-'+id), spins=!!g('z'), id=spins?'z':'p';
    const fmt=(v,k=5)=>v.toLocaleString('it-IT',{maximumFractionDigits:k});
    const risk=(n,k)=>(2**(k-n)+8**(-k))/3;
    function update() {
      const n=Number(g('total').value);
      if(spins) g('z').max=n;
      const k=Number(g(id).value), m=1-2*k/100;
      const values=spins?[2**(k-n),8**(-k),risk(n,k)]:
        [1-m*m,3*(1-m*m),9-m*m].map(v=>Math.sqrt(v/n));
      for(const [key,v] of [['total',fmt(n)],[id,spins?fmt(k):fmt(k/100)]]) {
        g('out-'+key).value=v;
        g(key).setAttribute('aria-valuetext',v);
      }
      values.forEach((v,i)=>{
        g('bar'+i).style.width=(100*v/(spins?1:.32))+'%';
        g('val'+i).textContent=spins?(v>0&&v<.000001?'<0,0001%':fmt(100*v,4)+'%'):fmt(v);
      });
      g('result').textContent=spins?'Copie in Z = '+k+'. Copie in X = '+(n-k)+'. Successo medio = '+fmt(100*(1-values[2]),4)+'%.':
        'Media di XX = '+fmt(m)+'. Con tre basi si usano '+(n/3)+' coppie XX. Con le basi casuali se ne attendono '+(n/9)+'.';
    }
    g('total').oninput=g(id).oninput=update;
    g('reset').onclick=()=>{g('total').value=spins?4:900;g(id).value=spins?1:10;update()};
    g('try').onclick=()=>{
      if(spins) {
        const n=Number(g('total').value);
        let best=0;
        for(let k=1;k<=n;k++) if(risk(n,k)<risk(n,best)) best=k;
        g('z').value=best;
      } else g('p').value=50;
      update();
    };
    update();
  }


  function bornPanel(compare) {
    const names=compare?['Base Z','Parità X','Base X','Inversa','Ottima']:['00','01','10','11'];
    return '<figure id="bm-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M22 / '+(compare?'MISURA':'GENERATORE')+'</span>'+
      '<button type="button" id="bm-reset">Ripristina ↺</button></div>'+
      (compare?'<h2>Lo stato puro e la miscela</h2><p>Le sorgenti sono equiprobabili e si dispone di una copia. Il circuito prepara lo stato puro con ampiezze reali non negative. La miscela estrae una stringa con le stesse probabilità nella base di calcolo.</p>':
      '<h2>Le quattro probabilità del circuito</h2><p>Il primo bit è equo. La CNOT copia il primo bit sul secondo se il secondo era zero, lo inverte altrimenti. Varia la probabilità di inversione e confronta le frequenze con quelle dell’archivio.</p>')+
      '<label for="bm-q">Probabilità di inversione q<output id="bm-out" for="bm-q"></output></label>'+
      '<input type="range" id="bm-q" min="0" max="1000" step="1" value="'+(compare?100:500)+'">'+
      '<div class="actions"><button type="button" id="bm-first" class="btn ghost">'+(compare?'Stato di Bell':'Primo passo di discesa')+'</button>'+
      '<button type="button" id="bm-target" class="btn">Archivio con q = 0,10</button></div>'+
      '<p class="scala">'+(compare?'Probabilità di riconoscere la sorgente, da 0 a 100%.':'Probabilità di ciascuna stringa, da 0 a 100%.')+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5em minmax(0,1fr) 5.5em"><span>'+name+'</span>'+
        '<div><i id="bm-bar'+i+'" style="background:var(--'+(compare?['blue','blue','gold','gold','mint'][i]:['blue','gold','gold','blue'][i])+')"></i></div>'+
        '<b style="grid-column:3" id="bm-val'+i+'"></b></div>').join('')+
      '<p id="bm-result" class="risposta" role="status"></p><figcaption>'+
      (compare?'La parità conserva il solo prodotto dei segni, mentre la lettura completa in base X conserva entrambi i segni. Il circuito inverso riconosce lo stato puro al ritorno in 00. La misura ottima usa il limite di Helstrom.':
      'La MMD² usa il kernel di uguaglianza. Il primo passo parte sempre da π/2, con passo unitario e derivata esatta. Il cursore arrotonda q al millesimo più vicino.')+'</figcaption></figure>';
  }
  function bindBornMachine() {
    const g=id=>document.getElementById('bm-'+id), compare=!!g('bar4');
    const fmt=(v,k=5)=>v.toLocaleString('it-IT',{maximumFractionDigits:k});
    function update() {
      const q=Number(g('q').value)/1000, phi=2*Math.asin(Math.sqrt(q));
      g('out').value=fmt(q);
      g('q').setAttribute('aria-valuetext',fmt(q));
      const cross=Math.sqrt(q*(1-q)), plus=.5+cross, minus=.5-cross;
      const px=(plus+.5+Math.max(minus,.25))/2;
      const inv=1-((1-q)**2+q*q)/4;
      const optimum=.5+(1+Math.sqrt(1+12*q*(1-q)))/8;
      const values=compare?[.5,.75,px,inv,optimum]:[(1-q)/2,q/2,q/2,(1-q)/2];
      values.forEach((v,i)=>{
        g('bar'+i).style.width=(100*v)+'%';
        g('val'+i).textContent=fmt(v*100,3)+'%';
      });
      g('result').textContent='Angolo φ = '+fmt(phi)+' rad. '+(compare?
        'Per lo stato puro, ++ ha probabilità '+fmt(plus)+' e −− ha probabilità '+fmt(minus)+'. Per la miscela ciascuna coppia ha probabilità 0,25 in base X. Alla lettura −− conviene scegliere '+(minus>.25?'lo stato puro.':'la miscela.'):
        'Correlazione '+fmt(1-2*q)+'. Distanza di variazione totale '+fmt(Math.abs(q-.1))+'. MMD² = '+fmt((q-.1)**2,6)+'. Il successo ottimo nel distinguere queste stringhe dall’archivio con sorgenti equiprobabili è '+fmt(50*(1+Math.abs(q-.1)))+'%.');
    }
    function set(v){g('q').value=v;update()}
    g('q').oninput=update;
    g('reset').onclick=()=>set(compare?100:500);
    g('target').onclick=()=>set(100);
    g('first').onclick=()=>set(compare?0:Math.round(1000*Math.sin((Math.PI/2-.4)/2)**2));
    update();
  }

  function encodingPanel(inverse) {
    const slider=(key,title,lo,hi,value)=>'<label for="enc-'+key+'">'+title+
      '<output id="enc-'+key+'-out" for="enc-'+key+'"></output></label>'+
      '<input id="enc-'+key+'" type="range" min="'+lo+'" max="'+hi+'" step="1" value="'+value+'">';
    const bar=(i,title)=>'<div class="barra-errore" style="grid-template-columns:5.5em minmax(0,1fr) 5.4em">'+
      '<span>'+title+'</span><div><i style="background:var(--'+(i===1?'gold':'blue')+')" id="enc-bar'+i+'"></i></div>'+
      '<b style="grid-column:3" id="enc-val'+i+'"></b></div>';
    return '<figure id="enc-panel" class="wave codice rumore" data-mode="'+(inverse?'inverse':'phase')+'">'+
      '<div class="stat"><span class="blue">M18 / '+(inverse?'HHL':'AMPIEZZE')+'</span>'+
      '<button type="button" id="enc-reset">Ripristina ↺</button></div>'+
      (inverse?'<h2>Il ramo di successo di HHL</h2><p>Risolviamo il sistema diagonale con autovalori 4 e 1 e termine noto (1, b)ᵀ. L’indicatore seleziona la soluzione.</p>'+
        slider('b','Seconda componente b',-4,4,1)+slider('c','Costante C in centesimi',1,100,100)+
        '<div class="actions"><button type="button" class="btn ghost" id="enc-half">Imposta C = 0,5</button><button type="button" class="btn" id="enc-neg">Inverti b</button></div>'+
        '<p class="scala">Probabilità esatte nel circuito ideale</p>'+
        bar(0,'Successo')+bar(1,'P(0 | succ.)')+bar(2,'P(1 | succ.)'):
        '<h2>La fase relativa e la misura</h2><p>Il vettore di partenza è s · (3, 4e<sup>iφ</sup>)ᵀ. Confronta le probabilità degli esiti positivi di X, Y e Z dopo la normalizzazione.</p>'+
        slider('s','Scala s',1,10,1)+slider('angle','Fase φ in gradi',-180,180,0)+
        '<div class="actions"><button type="button" class="btn ghost" id="enc-imag">Fase di 90°</button><button type="button" class="btn" id="enc-sign">Fase di 180°</button></div>'+
        '<p class="scala">Probabilità dell’esito +1 nelle tre basi</p>'+
        bar(0,'P(X+)')+bar(1,'P(Y+)')+bar(2,'P(Z+)'))+
      '<p class="risposta" role="status" id="enc-result"></p>'+
      '<figcaption>'+(inverse?'Le ultime due barre sono condizionate al successo. Cambiando C si modifica il numero medio di tentativi. Le probabilità condizionate dipendono solo dal termine noto.':
      'Le tre barre riguardano misure su copie distinte. La fase è convertita in radianti prima di calcolare il seno e il coseno. La scala rimane esterna al qubit.')+'</figcaption></figure>';
  }
  function bindEncoding() {
    const g=id=>document.getElementById('enc-'+id);
    const inverse=g('panel').dataset.mode==='inverse';
    const fmt=(v,n=4)=>(Math.abs(v)<1e-12?0:v).toLocaleString('it-IT',{maximumFractionDigits:n});
    function read(id) {
      const value=Number(g(id).value);
      g(id+'-out').value=value;
      return value;
    }
    function display(i,p) {
      g('bar'+i).style.width=(100*p)+'%';
      g('val'+i).textContent=fmt(100*p,4)+'%';
    }
    function update() {
      if(inverse) {
        const b=read('b'), c=read('c')/100;
        const w2=1/16+b*b, success=c*c*w2/(1+b*b);
        display(0,success);
        display(1,1/(16*w2));
        display(2,b*b/w2);
        g('result').textContent='C = '+fmt(c)+'. La soluzione (1/4, '+fmt(b)+')ᵀ ha norma '+fmt(Math.sqrt(w2))+
          '. La media di X nello stato accettato è '+fmt(b/(2*w2))+'. Tentativi medi per successo '+fmt(1/success,2)+'.';
      } else {
        const s=read('s'), phase=read('angle')*Math.PI/180;
        const mx=.96*Math.cos(phase), my=.96*Math.sin(phase);
        display(0,(1+mx)/2);
        display(1,(1+my)/2);
        display(2,.36);
        g('result').textContent='La norma iniziale è '+fmt(5*s)+'. Le medie di X, Y e Z valgono rispettivamente '+
          fmt(mx)+', '+fmt(my)+' e −0,28.';
      }
    }
    if(inverse) {
      g('b').oninput=g('c').oninput=update;
      g('half').onclick=()=>{g('c').value=50;update()};
      g('neg').onclick=()=>{g('b').value=-Number(g('b').value);update()};
      g('reset').onclick=()=>{g('b').value=1;g('c').value=100;update()};
    } else {
      g('s').oninput=g('angle').oninput=update;
      g('imag').onclick=()=>{g('angle').value=90;update()};
      g('sign').onclick=()=>{g('angle').value=180;update()};
      g('reset').onclick=()=>{g('s').value=1;g('angle').value=0;update()};
    }
    update();
  }


  function parityPanel(en=false) {
    const t=(it,eng)=>en?eng:it;
    const slider=(id,desc,lo,hi,value)=>'<label for="parity-'+id+'">'+desc+
      '<output id="parity-'+id+'-out" for="parity-'+id+'"></output></label>'+
      '<input type="range" min="'+lo+'" max="'+hi+'" step="1" value="'+value+'" id="parity-'+id+'">';
    return '<figure id="parity-panel" class="wave codice rumore" lang="'+t('it','en')+'">'+
      '<div class="stat"><span class="blue">M17 / '+t('PARITÀ','PARITY')+'</span>'+
      '<button type="button" id="parity-reset">'+t('Ripristina','Reset')+' ↺</button></div>'+
      '<h2>'+t('Il rischio sui quattro vertici','Risk at the four vertices')+'</h2>'+
      '<p>'+t('Scegliamo il segno positivo se x₁ + x₂ > t. A parità scegliamo quello negativo.',
      'Choose a positive sign when x₁ + x₂ > t. Ties are negative.')+'</p>'+
      slider('t',t('Soglia t','Threshold t'),-3,3,1)+
      slider('prior',t('Segni ideali positivi','Positive ideal signs'),0,100,50)+
      slider('noise',t('Inversioni del registro','Label flips'),0,50,0)+
      '<div class="actions"><button type="button" class="btn ghost" id="parity-source">'+
      t('Sorgente del Modulo 16','Module 16 source')+'</button><button type="button" id="parity-noisy" class="btn">'+
      t('Vertici con rumore','Noisy vertices')+'</button></div>'+
      '<svg viewBox="0 0 360 200" role="img" aria-labelledby="parity-desc">'+
      '<title id="parity-desc"></title><path d="M75 100H285 M180 10V190" stroke="#7993a3"/>'+
      '<g fill="currentColor" font-size="12"><text x="290" y="104">x₁</text><text x="187" y="14">x₂</text></g>'+
      '<g id="parity-plot"></g></svg><p class="risposta" role="status" id="parity-result"></p>'+
      '<figcaption>'+t('Ogni vertice mostra il segno ideale e il suo peso. La retta bianca è la frontiera. I cerchi ambra indicano disaccordo con il segno ideale, prima delle inversioni.',
      'Each vertex shows its ideal sign and weight. The white line is the boundary. Amber rings mark disagreements with the ideal sign before label flips.')+'</figcaption></figure>';
  }
  function bindParity() {
    const g=id=>document.getElementById('parity-'+id), en=g('panel').lang==='en';
    const t=(it,eng)=>en?eng:it;
    const pct=v=>(100*v).toLocaleString(t('it-IT','en-US'),{maximumFractionDigits:2})+'%';
    function update() {
      const threshold=+g('t').value, p=+g('prior').value/100, q=+g('noise').value/100;
      g('t-out').value=threshold;
      g('prior-out').value=pct(p);
      g('noise-out').value=pct(q);
      let mismatch=0, svg='', alt=[];
      const lo=Math.max(-1.35,threshold-1.35), hi=Math.min(1.35,threshold+1.35);
      if(lo<=hi) svg='<line stroke="currentColor" x1="'+(180+60*lo)+'" x2="'+(180+60*hi)+
        '" y1="'+(100-60*(threshold-lo))+'" y2="'+(100-60*(threshold-hi))+'" stroke-width="2"/>';
      for(const [name,x,y] of [['A',1,1],['B',1,-1],['C',-1,1],['D',-1,-1]]) {
        const pos=x*y>0, weight=(pos?p:1-p)/2, wrong=(x+y>threshold)!==pos;
        if(wrong) mismatch+=weight;
        const label=name+(pos?' + ':' − ')+pct(weight);
        alt.push(label+(wrong?t(' errore',' error'):''));
        svg+='<g transform="translate('+(180+60*x)+' '+(100-60*y)+')">'+
          '<circle r="8" fill="#35b4ff" stroke="'+(wrong?'#f2b648':'#35b4ff')+'" stroke-width="4"/>'+
          '<text x="'+(x*18)+'" y="5" font-size="14" fill="currentColor" text-anchor="'+(x>0?'start':'end')+'">'+label+'</text></g>';
      }
      g('plot').innerHTML=svg;
      g('desc').textContent=alt.join(', ');
      const risk=q+(1-2*q)*mismatch;
      g('result').textContent=t('Errore rispetto ai segni ideali ','Error against ideal signs ')+pct(mismatch)+
        t('. Rischio atteso sul registro con la retta ','. Expected risk against the record with the line ')+pct(risk)+
        t(', con il prodotto ', ', with the product ')+pct(q)+'.';
    }
    function preset(p,q) {
      g('t').value=1;
      g('prior').value=p;
      g('noise').value=q;
      update();
    }
    g('reset').onclick=()=>preset(50,0);
    g('source').onclick=()=>preset(90,0);
    g('noisy').onclick=()=>preset(50,10);
    for(const id of ['t','prior','noise']) g(id).oninput=update;
    update();
  }


  function tradePanel(en=false) {
    const t=(a,b)=>en?b:a;
    function slider(id,s,v,hi) {
      return '<label for="trade-'+id+'">'+s+'<output id="trade-'+id+'-out" for="trade-'+id+'"></output></label><input id="trade-'+id+'" type="range" min="0" max="'+hi+'" step="1" value="'+v+'">';
    }
    const bar=(id,s)=>'<div class="barra-errore" style="grid-template-columns:6.5em minmax(0,1fr) 3.2em"><span>'+s+'</span><div><i style="background:var(--'+(id===2?'gold':'blue')+')" id="trade-bar'+id+'"></i></div><b style="grid-column:3" id="trade-val'+id+'"></b></div>';
    return '<figure class="wave codice rumore" id="trade-panel" lang="'+t('it','en')+'">'+
      '<div class="stat"><span class="blue">M16 / '+t('100 USI','100 USES')+'</span><button type="button" id="trade-reset">'+t('Ripristina','Reset')+' ↺</button></div>'+
      '<h2>'+t('Bastano le coppie?','Are there enough pairs?')+'</h2>'+
      slider('m',t('Coppie disponibili','Available pairs'),40,100)+
      slider('q',t('Qubit richiesti','Required qubits'),30,100)+
      slider('b',t('Bit richiesti','Required bits'),120,200)+
      '<div class="actions"><button type="button" class="btn ghost" id="trade-fit">'+t('Usa il massimo','Use maximum')+'</button><button type="button" class="btn" id="trade-corner">'+t('Punto di cambio','Corner point')+'</button></div>'+
      '<p class="scala">'+t('Usi del canale ideale alla massima consegna classica','Ideal channel uses at maximum classical delivery')+'</p>'+
      bar(0,t('Superdensi','Dense'))+bar(1,t('Ordinari','Ordinary'))+bar(2,t('Qubit','Qubits'))+
      '<p class="risposta" role="status" id="trade-explain"></p>'+
      '<figcaption>'+t('Ogni barra va da 0 a 100 usi. Un uso superdenso consuma una coppia e consegna due bit. Un uso ordinario consegna un bit. Le coppie avanzate si possono conservare.','Each bar ranges from 0 to 100 uses. One dense use consumes a pair and delivers two bits. One ordinary use delivers one bit. Unused pairs can be kept.')+'</figcaption></figure>';
  }
  function tradeStats(m,q,b) {
    const free=100-q, dense=Math.min(m,free), ordinary=free-dense;
    return [dense,ordinary,q,2*dense+ordinary,b>2*free?null:Math.max(0,b-free),q+Math.max(Math.ceil(b/2),b-m)];
  }
  function bindTrade() {
    const g=id=>document.getElementById('trade-'+id),en=g('panel').lang==='en';
    const t=(a,b)=>en?b:a;
    const value=id=>Number(g(id).value);
    function update() {
      const m=value('m'),q=value('q'),b=value('b');
      const [d,o,quant,max,minPairs,minUses]=tradeStats(m,q,b);
      for(const id of ['m','q','b']) g(id+'-out').textContent=value(id);
      [d,o,quant].forEach((v,i)=>{g('bar'+i).style.width=v+'%';g('val'+i).textContent=v});
      let msg=t('Si possono inviare fino a ','Up to ')+max+t(' bit e ',' bits and ')+q+t(' qubit. ',' qubits can be sent. ');
      if(b<=max) msg+=t('Per la richiesta bastano ','The request needs only ')+minPairs+t(' coppie. Ne restano ',' pairs. The remaining pair count is ')+(m-minPairs)+'.';
      else {
        msg+=t('Mancano ','Short by ')+(b-max)+t(' bit. ',' bits. ');
        msg+=minPairs===null?t('Con 100 usi la richiesta è impossibile anche con più coppie. ','Even more pairs cannot meet the request in 100 uses. '):t('Servono almeno ','The request needs at least ')+minPairs+t(' coppie. ',' pairs. ');
        msg+=t('Con le coppie attuali occorrono ','With the current pairs it takes ')+minUses+t(' usi.',' uses.');
      }
      g('explain').textContent=msg;
    }
    for (const id of ['m','q','b']) g(id).addEventListener('input',update);
    g('reset').onclick=()=>{g('m').value=40;g('q').value=30;g('b').value=120;update()};
    g('fit').onclick=()=>{g('b').value=tradeStats(value('m'),value('q'),0)[3];update()};
    g('corner').onclick=()=>{g('q').value=100-value('m');g('b').value=2*value('m');update()};
    update();
  }

  // Le due lingue condividono pagine, identificativi ed esperimenti.
  const qmlModules = moduli.filter(m=>m.qml);
  const qmlCrumb = m=>m.qml ? ['<a href="#qml/it/'+m.numero+'">QML</a>'] : [];
  function qmlPage(en) {
    const lang=en?'en':'it', other=en?'it':'en';
    const tr=(it,eng)=>en?eng:it;
    const total=field=>qmlModules.reduce((sum,m)=>sum+field(m),0);
    const jump=(id,text)=>`<a href="#qml/${lang}/${id}">${text}</a>`;
    const source=(n,p)=> {
      const m=qmlModules.find(item=>item.numero===n);
      return link(en?path(m.inglese.pdf)+'#page='+p:pdf(m,p),'M'+n+' · p. '+p);
    };
    function entry(m) {
      const n=m.numero, data=m.qml, doc=en?m.inglese:m;
      const at=p=>path(doc.pdf)+'#page='+p;
      const notebook=path('Slide/Modulo_'+n+'/Modulo_'+n+(en?'_en':'')+'.ipynb');
      const exercises=data.esercizi.map(({pagina:p,en:title})=>`<li>
        ${link(at(p),en?title:m.titoli[p-1])}
        ${link(at(p+1),tr('Soluzione','Solution')+' · p. '+(p+1))}
      </li>`).join('');
      return `<article id="qml-${n}" class="qml-unit">
        <div><small>${tr('Modulo','Module')} ${n}</small><h3>${doc.titolo}</h3>
          <div class="links">${link(at(1),'PDF '+lang.toUpperCase())}${link(notebook,'Notebook '+lang.toUpperCase())}</div>
          <a href="${href(m)}">${tr('Indice delle lezioni','Lesson index (IT)')} →</a>
        </div>
        <div><p>${data[lang]}</p>
          <div class="links"><small>${tr('Simulatori','Simulations (IT)')}</small>
          ${data.esperimenti.map(a=>`<a href="#lezione/${a.id}">${a[lang]} →</a>`).join('')}</div>
          <details><summary>${data.esercizi.length} ${tr('esercizi con soluzione','exercises with solutions')}</summary>
          <ul>${exercises}</ul></details>
        </div></article>`;
    }
    function slider(id,title,min,max,start) {
      return `<label for="qml-${id}">${title}<output id="qml-out-${id}" for="qml-${id}"></output></label>
        <input type="range" min="${min}" max="${max}" step="1" value="${start}" id="qml-${id}">`;
    }
    const scores=en?['Product','Circuit','Fidelity kernel','Gaussian kernel']:
      ['Prodotto','Circuito','Kernel di fedeltà','Kernel gaussiano'];
    return `<div class="qml" lang="${lang}">
      ${crumb('<a href="#moduli">'+tr('Moduli','Modules')+'</a>','<b>17–24</b>')}
      <div class="intro">
        <div class="qml-head"><span class="kicker">${tr('Percorso di studio','Study guide')}</span>
          <a href="#qml/${other}" lang="${other}">${tr('English guide','Guida italiana')} →</a></div>
        <h1>Quantum Machine Learning</h1>
        <p class="lead">${tr('Partiamo da due segni, uno per ciascun rivelatore. Quando conosciamo la preparazione, usiamo il loro prodotto per addestrare un classificatore. Quando la preparazione è ignota, scegliamo la misura che ci permette di ricostruirla.',
        'Start with two signs, one from each detector. When the preparation is known, their product gives us labels for a classifier. When the preparation is unknown, we choose a measurement that helps us reconstruct it.')}</p>
        <div class="actions">
          <a class="btn" href="#qml/${lang}/17">${tr('Inizia dal Modulo 17','Start with Module 17')} ↓</a>
          ${jump('square',tr('La parità sul quadrato','Parity on the square'))}
          ${jump('bell',tr('La miscela di Bell','The Bell mixture'))}
        </div>
      </div>
      ${section(tr('Gli otto moduli','The eight modules'),
      total(m=>m.lezioni.length)+tr(' lezioni · ',' lessons · ')+total(m=>m.pagine)+tr(' pagine per lingua · ',' pages per language · ')+
      total(m=>m.qml.esercizi.length)+tr(' esercizi',' exercises'))}
      <div class="tabs">${qmlModules.map(m=>jump(m.numero,pad(m.numero))).join('')}</div>
      ${qmlModules.map(entry).join('')}
      <section id="qml-square" class="qml-case">
        <div><p class="kicker">17–21</p>
        <h2>${tr('La parità sul quadrato','Parity on the square')}</h2>
        <p>${tr('Ai quattro vertici il bersaglio è il prodotto dei segni. La regressione con penalità unitaria lo dimezza. Per il circuito con θ = π/4 moltiplichiamo invece sin(πx₁/4) e sin(πx₂/4). Al vertice (1, 1) ciascun seno vale 1/√2, quindi anche il circuito restituisce 1/2.',
        'At each vertex the target is the product of the signs. Ridge regression with a unit penalty halves this product. The circuit with θ = π/4 multiplies sin(πx₁/4) by sin(πx₂/4). At (1, 1) each sine equals 1/√2, so the circuit also returns 1/2.')}</p>
        <p>${tr('Per i due kernel la penalità vale 1/4 sulla somma dei quadrati. Otteniamo gli stessi coefficienti (2, −2, −2, 2). Il kernel di fedeltà riproduce il circuito su tutto il quadrato. Quello gaussiano, con γ = ln(2)/4, coincide ai vertici. Quando entrambe le coordinate valgono 0,5 le previsioni dei due kernel diventano 0,146447 e 0,157333.',
        'For both kernels the penalty on the sum of squares is 1/4. Both yield the coefficients (2, −2, −2, 2). The fidelity kernel agrees with the circuit throughout the square. The Gaussian kernel with γ = ln(2)/4 agrees at the vertices. At (0.5, 0.5) the kernels give 0.146447 and 0.157333.')}</p>
        <div class="links">${source(17,112)}${source(18,117)}${source(19,36)}${source(19,52)}${source(20,2)}</div></div>
        <figure class="wave rumore"><div class="stat"><span class="blue">${tr('Quattro punteggi','Four scores')}</span>
        <button id="qml-reset" type="button">${tr('Ripristina','Reset')} ↺</button></div>
        ${slider('x','x₁',-100,100,50)}${slider('y','x₂',-100,100,20)}
        <div class="actions"><button type="button" class="btn ghost" id="qml-vertex">${tr('Vertice','Vertex')} (1, 1)</button>
        <button type="button" class="btn ghost" id="qml-middle">x₁ = x₂ = ½</button></div>
        <div class="qml-output" role="status">${scores.map((a,i)=>`<div>${a}<b id="qml-v${i}"></b></div>`).join('')}</div>
        <figcaption>${tr('Il segno del punteggio stabilisce la classe. Sugli assi tutti e quattro i punteggi valgono zero.','The sign of the score determines the class. On either axis all four scores vanish.')}</figcaption></figure>
      </section>
      <section class="qml-check"><h3>${tr('La scala della perdita sui dati di prova','The loss scale on test data')}</h3>
      <p>${tr('Con venti campioni diversi di 400 punti, usiamo per ogni replica 240 righe per la stima, 80 per la validazione e 80 per la prova. Con probabilità di inversione 0,10, il kernel di fedeltà classifica correttamente 1.328 punti su 1.600. Sui medesimi punteggi il Modulo 19 calcola l’errore quadratico medio, circa 0,68612. Il Modulo 21 ne prende la metà, circa 0,34306. L’accuratezza resta dell’83%.',
      'For each of twenty samples of 400 points we use 240 rows for fitting, 80 for validation, and 80 for testing. With a label flip probability of 0.10 the fidelity kernel classifies 1,328 of the 1,600 test points correctly. On the very same scores, Module 19 computes a mean squared error of about 0.68612. Module 21 uses half that value, about 0.34306. Accuracy stays at 83%.')}</p>
      <div class="links">${source(21,81)}${source(21,82)}${link(path('strumenti/verifica_qml.py'),tr('Verifica numerica in Python','Python verification'))}</div></section>
      <section id="qml-bell" class="qml-case">
        <div><p class="kicker">17 · 22–24</p><h2>${tr('La miscela di Bell','The Bell mixture')}</h2>
        <p>${tr('Prepariamo Φ⁺ con probabilità 1 − p e Φ⁻ con probabilità p. In base Z entrambi gli stati producono 00 e 11 con uguale probabilità. In base X i segni discordano soltanto per Φ⁻. Con p = 0,10 ci attendiamo quindi 450, 50, 50 e 450 occorrenze su mille coppie.',
        'Prepare Φ⁺ with probability 1 − p and Φ⁻ with probability p. In the Z basis both states give 00 and 11 with equal probability. In the X basis the signs disagree only for Φ⁻. At p = 0.10 we therefore expect 450, 50, 50, and 450 occurrences in a thousand pairs.')}</p>
        <p>${tr('Ritroviamo le frequenze del generatore del Modulo 22, dove q misura il disaccordo fra due bit. La scelta della base spiega perché q = p in questa lettura. Se invece il dispositivo può applicare anche Y, come nel Modulo 24, il disaccordo in X sale a p<sub>Y</sub> + p<sub>Z</sub> = 0,05 + 0,10 = 0,15.',
        'These are the frequencies of the generator in Module 22, where q measures how often two bits differ. The choice of basis explains why q = p here. If the device can also apply Y, as in Module 24, the X disagreement probability rises to p<sub>Y</sub> + p<sub>Z</sub> = 0.05 + 0.10 = 0.15.')}</p>
        <div class="links">${source(17,8)}${source(22,2)}${source(23,12)}${source(24,11)}</div></div>
        <figure class="wave rumore"><div class="stat"><span class="blue">${tr('Mille coppie','One thousand pairs')}</span>
        <button type="button" id="qml-phase-reset">${tr('Ripristina','Reset')} ↺</button></div>
        ${slider('p',tr('Probabilità di Φ⁻','Probability of Φ⁻'),0,100,10)}
        <table><caption>${tr('Conteggi attesi per base','Expected counts by basis')}</caption>
        <thead><tr><th>${tr('Esiti','Outcomes')}</th><th>X</th><th>Z</th></tr></thead>
        <tbody>${['++ / 00','+− / 01','−+ / 10','−− / 11'].map((l,i)=>`<tr><th scope="row">${l}</th><td id="qml-c${i}"></td><td>${[500,0,0,500][i]}</td></tr>`).join('')}</tbody></table>
        <p id="qml-mean" role="status"></p><figcaption>${tr('Ogni colonna usa un campione di mille coppie nuove. I conteggi sono medie teoriche.','Each column uses a fresh sample of one thousand pairs. The counts are theoretical expectations.')}</figcaption></figure>
      </section>
      <div class="actions">${jump('17',tr('Torna ai moduli','Back to the modules'))}</div></div>`;
  }


  function bindQml(en) {
    const g=key=>document.getElementById('qml-'+key);
    const number=new Intl.NumberFormat(en?'en-US':'it-IT',{maximumFractionDigits:6});
    const fmt=v=>number.format(Math.abs(v)<5e-12?0:v);
    function input(id) {
      const value=Number(g(id).value)/100;
      g('out-'+id).value=fmt(value);
      g(id).setAttribute('aria-valuetext',fmt(value));
      return value;
    }
    function square() {
      const x=input('x'), y=input('y'), a=Math.PI/4;
      const fidelity=d=>Math.cos(a*d/2)**2;
      const gaussian=d=>Math.exp(-Math.LN2*d*d/4);
      // The four dual coefficients factor as 2 times the two vertex signs.
      function predict(k) {
        return 2*(k(x-1)-k(x+1))*(k(y-1)-k(y+1));
      }
      const scores=[x*y/2,Math.sin(a*x)*Math.sin(a*y),predict(fidelity),predict(gaussian)];
      scores.forEach((v,i)=>{g('v'+i).textContent=fmt(v)});
    }
    function bell() {
      const p=input('p');
      [1-p,p,p,1-p].forEach((v,i)=>{g('c'+i).textContent=fmt(500*v)});
      g('mean').textContent=`⟨XX⟩ = 1 − 2p = ${fmt(1-2*p)} · ⟨ZZ⟩ = 1`;
    }
    g('x').oninput=g('y').oninput=square;
    g('p').oninput=bell;
    for(const [id,x,y] of [['vertex',100,100],['middle',50,50],['reset',50,20]]) {
      g(id).onclick=()=>{g('x').value=x;g('y').value=y;square()};
    }
    g('phase-reset').onclick=()=>{g('p').value=10;bell()};
    square();
    bell();
  }


  function home() {
    return `<div class="hero"><div><p class="kicker">Università degli Studi di Milano</p>
      <h1>Quantum e<br><span>post-quantum</span><br>computing</h1>
      <p class="lead">Dalla previsione del moto di una particella all’apprendimento di un processo quantistico. Il corso comprende ${moduli.length} moduli con esempi svolti, esercizi e letture.</p>
      <div class="actions"><a class="btn" href="#modulo/1">Inizia dal modulo 01 →</a>
      ${link(pdf(moduli[0]),'Apri le slide','btn ghost')}
      <a href="#qml">Quantum Machine Learning →</a></div>
      ${saved?`<p class="actions"><a href="${lesson(saved.l)}">Riprendi · ${saved.l.titolo} →</a></p>`:''}
      </div>${waves()}</div>
      ${section('Programma del corso',topics.length+' argomenti')}
      ${moduli.map(row).join('')}`;
  }
  function syllabus() {
    return `${crumb('<b>Moduli</b>')}<div class="intro"><p class="kicker">Programma del corso</p><h1>Moduli</h1>
      <p class="lead">I ${moduli.length} moduli includono slide Ars Computandi Quantica e verifiche con soluzione.</p>
      <div class="links"><a href="#qml">Quantum Machine Learning · 17–24 →</a>
      <a href="#qml/en" lang="en">QML study guide →</a></div></div>
      ${moduli.map(row).join('')}`;
  }
  function modulePage(m) {
    const n = m.numero;
    const chapters = m.parti ? `<div class="tabs">${m.parti.map((c,i) =>
      `<a href="#modulo/${n}/${i}" title="${c.titolo}" aria-label="${c.titolo}">${c.codice || (i?pad(i):'Intro')}</a>`).join('')}</div>` +
      m.parti.map((c,i) => `<section id="parte-${i}" class="chapter"><h3><small>${c.etichetta || (i?(n===2?'PARTE ':'CAPITOLO ')+pad(i):'APERTURA')}</small>${c.titolo}</h3>
        <div>${m.lezioni.filter(l=>l.da>=c.inizio && l.da<(m.parti[i+1]?.inizio || Infinity)).map(l=>topic(l)).join('')}</div></section>`).join('')
      : m.lezioni.map(l=>topic(l)).join('');
    return `${crumb('<a href="#moduli">Moduli</a>',...qmlCrumb(m),'<b>'+pad(n)+'</b>')}
      <div class="intro"><p class="kicker">Modulo ${pad(n)} · ${m.edizione}</p>
      <h1>${m.titolo}</h1>
      <p class="lead">${n===1?'Come cambia una previsione quando si passa dalle traiettorie alle probabilità e alle ampiezze? Il percorso segue gli esperimenti, i calcoli e gli apparati che rendono possibile la misura.':n===2?'Come si calcolano le probabilità di una misura a partire dalle ampiezze? Le tre parti trattano le trasformazioni dei vettori, le statistiche degli esiti e la descrizione dello stato dopo la misura.':n===3?'Segui le ampiezze lungo i fili di un circuito. Le prime porte preparano una coppia di Bell, la logica reversibile permette di costruire gli oracoli e l’interferenza rivela la classe di una funzione.':n===4?'In Bernstein–Vazirani la misura restituisce i coefficienti di una parità. In Simon ogni misura fornisce un’equazione sui bit della stringa nascosta. Gli esempi a due e tre bit mostrano come si passa dalle ampiezze alle probabilità.':n===5?'Il periodo delle potenze di un cifrato RSA permette di recuperare il messaggio. La trasformata di Fourier quantistica rende osservabile quel periodo. Segui l’esempio con modulo 55 dalla cifratura alla misura e alla decifrazione.':n===6?'L’oracolo cambia il segno delle ampiezze delle soluzioni. Il diffusore riflette le ampiezze rispetto alla media. Segui i due passaggi su quattro e otto candidati e confronta le probabilità prima e dopo il primo massimo.':n===7?'In BB84 si confrontano le basi di misura. Nella codifica superdensa si distinguono quattro stati di Bell. Nei codici di correzione si misurano le parità per individuare un errore conservando le ampiezze logiche.':n===8?'Come cambia la visibilità di una frangia quando il qubit perde coerenza? Confronta le previsioni con i conteggi e verifica quando un codice a tre qubit protegge la memoria.':n===9?'Come si può passare da 820 a 900 risposte corrette su mille invii degli stessi qubit? Segui le proiezioni, il limite di Helstrom e la scelta della sonda per riconoscere un canale.':n===10?'Quando un qubit perde energia, che cosa rimane a Bob e che cosa arriva al campo? Segui il decadimento dalla misura dei singoli fili fino al test di Bell.':n===11?'Con un errore ogni dieci bit Bob legge correttamente il 90% dei segnali. Quanta informazione riceve? Il percorso va dalle monete di Shannon alle correlazioni quantistiche e al recupero di Petz.':n===12?'Quanti qubit bastano per memorizzare un blocco di segnali? Dai conteggi su quattro simboli arriviamo al teorema di Schumacher e al test con un riferimento.':n===13?'Da due coppie parzialmente entangled, con quale probabilità possiamo ricavare una coppia di Bell? Confrontiamo tre misure e calcoliamo quanto costa il percorso inverso.':n===14?'Bob riconosce nove lettere su dieci. Quanti bit riceve? Confrontiamo la misura di un qubit, la lettura congiunta di tre segnali e il limite dei codici lunghi.':n===15?'Che cosa riceve l’ambiente quando Bob perde un segnale? Seguiamo la parità di un messaggio, il recupero di un qubit e i limiti di trasmissione.':n===16?'Cento usi del canale ideale e quaranta coppie di Bell bastano per 120 bit e 30 qubit? Costruiamo il protocollo e calcoliamo il limite.':n===17?'Dalle letture di una coppia di Bell ricaviamo un problema di classificazione. Seguiamo la stessa regola su quattro vertici, poi su campioni indipendenti e infine su un circuito a due qubit.':n===18?'Un vettore di norma cinque permette di confrontare le codifiche e il costo di preparazione. Lo stesso problema di scala riappare nella lettura dei coefficienti di una regressione.':n===19?'Confrontiamo i quattro vertici con il circuito di ritorno. Dalla matrice di Gram ricaviamo le previsioni, poi togliamo le etichette per studiare la geometria dei gruppi e delle componenti principali.':n===20?'Sul quadrato seguiamo come varia la previsione dopo un passo di discesa. Quando al posto delle etichette riceviamo un premio, il circuito diventa una politica per scegliere le azioni.':n===21?'Partiamo da una derivata vicina a zero e calcoliamo quante misure occorrono per stabilirne il segno. Sul quadrato e sui fiori di Iris confrontiamo poi le decisioni dei modelli su dati nuovi.':n===24?'Un errore di fase può avvenire sul qubit che attraversa il canale o su quello che resta in memoria. Dalle stesse letture ricaviamo stime diverse a seconda di quanto sappiamo sul rumore della memoria e di quanto tempo possiamo dedicare a misurarlo.':n===23?'Una coppia di Bell e una miscela producono le stesse stringhe nella base di calcolo. Cambiamo base per distinguerle, stimiamo le correlazioni e seguiamo la stessa idea fino alle catene di spin.':n===22?'In un archivio di mille coppie, i due bit concordano nove volte su dieci. Riproduciamo le frequenze con un circuito e con un modello termico, poi scegliamo la misura con cui riconoscere la sorgente.':'Seleziona un argomento per aprire la dispensa alla pagina indicata e consultare le letture associate.'}</p>
      <div class="actions">${link(pdf(m),'Apri la dispensa','btn')}
      ${slides(m,1,'English slides','btn ghost')}
      ${link(tex(m),'Sorgente TeX','btn ghost')}
      <a href="${lesson(m.lezioni[0])}">Primo argomento →</a>
      ${n===2?'<a href="#lezione/M2.29">Misure di Pauli →</a>':n===3?'<a href="#lezione/M3.09">Circuito di Deutsch →</a>':n===4?'<a href="#lezione/M4.14">Confronta le probabilità →</a>':n===6?'<a href="#lezione/M6.05">Confronta le iterazioni →</a>':n===7?'<a href="#lezione/M7.08">Codifica due bit →</a><a href="#lezione/M7.10">Misura la sindrome →</a>':n===8?'<a href="#lezione/M8.03">Visibilità e fase →</a><a href="#lezione/M8.11">Confronta le maggioranze →</a>':n===9?'<a href="#lezione/M9.04">Ruota la base →</a>':n===10?'<a href="#lezione/M10.03">Segui il decadimento →</a>':n===11?'<a href="#lezione/M11.05">Prova il canale binario →</a>':n===12?'<a href="#lezione/M12.17">Simula la compressione →</a>':n===13?'<a href="#lezione/M13.14">Simula la concentrazione →</a>':n===14?'<a href="#lezione/M14.09">Confronta le letture →</a>':n===15?'<a href="#lezione/M15.04">Simula le perdite →</a>':n===16?'<a href="#lezione/M16.08">Progetta la consegna →</a>':n===17?'<a href="#lezione/M17.04">Prova la soglia →</a>'+link(path('Slide/Modulo_17/Modulo_17.ipynb'),'Notebook IT')+link(path('Slide/Modulo_17/Modulo_17_en.ipynb'),'Notebook EN'):n===18?'<a href="#lezione/M18.05">Fase e misura →</a><a href="#lezione/M18.20">Simula HHL →</a>'+link(path('Slide/Modulo_18/Modulo_18.ipynb'),'Notebook IT')+link(path('Slide/Modulo_18/Modulo_18_en.ipynb'),'Notebook EN'):n===19?'<a href="#lezione/M19.09">Confronta le previsioni →</a><a href="#lezione/M19.18">Esplora i gruppi →</a>'+link(path('Slide/Modulo_19/Modulo_19.ipynb'),'Notebook IT')+link(path('Slide/Modulo_19/Modulo_19_en.ipynb'),'Notebook EN'):n===20?'<a href="#lezione/M20.05">Confronta i gradienti →</a><a href="#lezione/M20.20">Simula le due azioni →</a>'+link(path('Slide/Modulo_20/Modulo_20.ipynb'),'Notebook IT')+link(path('Slide/Modulo_20/Modulo_20_en.ipynb'),'Notebook EN'):n===21?'<a href="#lezione/M21.07">Esplora la varianza →</a><a href="#lezione/M21.24">Varia la soglia su Iris →</a>'+link(path('Slide/Modulo_21/Modulo_21.ipynb'),'Notebook IT')+link(path('Slide/Modulo_21/Modulo_21_en.ipynb'),'Notebook EN'):n===24?'<a href="#lezione/M24.11">Confronta le sonde →</a><a href="#lezione/M24.20">Scegli la prossima misura →</a>'+link(path('Slide/Modulo_24/Modulo_24.ipynb'),'Notebook IT')+link(path('Slide/Modulo_24/Modulo_24_en.ipynb'),'Notebook EN'):n===23?'<a href="#lezione/M23.14">Confronta le stime di XX →</a><a href="#lezione/M23.21">Ripartisci le copie →</a>'+link(path('Slide/Modulo_23/Modulo_23.ipynb'),'Notebook IT')+link(path('Slide/Modulo_23/Modulo_23_en.ipynb'),'Notebook EN'):n===22?'<a href="#lezione/M22.05">Varia il generatore →</a><a href="#lezione/M22.24">Confronta le misure →</a>'+link(path('Slide/Modulo_22/Modulo_22.ipynb'),'Notebook IT')+link(path('Slide/Modulo_22/Modulo_22_en.ipynb'),'Notebook EN'):''}</div>
      ${m.capitoli?`<details class="indice-pdf"><summary>${m.titoloIndice || ('Indice dei '+m.capitoli.length+' capitoli della dispensa')}</summary>
      ${m.capitoli.map((c,i)=>`<a class="topic" href="${pdf(m,c.inizio)}" target="_blank" rel="noopener"><span class="num">${c.codice || pad(i+1)}</span><strong>${c.titolo}</strong><small>p. ${c.inizio}</small>${arrow}</a>`).join('')}
      <p>${link(pdf(m,m.pagine),(m.ultimaVoce || 'Collegamenti fra fenomeni, calcoli e misure')+' · p. '+m.pagine)}</p></details>`:''}</div>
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
    return `${crumb(...qmlCrumb(m),'<a href="'+href(m)+'">Modulo '+pad(m.numero)+'</a>','<b>'+l.id+'</b>')}
      <div class="intro"><p class="kicker">${m.titolo} · ${range(l.da,l.a)}</p>
      <h1>${l.titolo}</h1>
      <div class="actions">${link(pdf(m,l.da),'Apri a pagina '+l.da,'btn')}
      ${slides(m,l.da,'English slides, p. '+l.da,'btn ghost')}
      <button id="segnalibro" class="btn ghost"></button></div>
      <span class="hint" id="conferma" role="status"></span></div>
      <div class="split"><div>
      ${exercise ? `<section><h2>Verifica</h2><p>${exercise[0]}</p><details><summary>Soluzione ragionata</summary><p>${exercise[1]}</p></details></section>`:''}
      ${l.id==='M1.08' ? waves():''}
      ${['M2.23','M2.24','M2.27','M2.29','M2.31'].includes(l.id) ? born():''}
      ${['M3.09','M3.10','M3.13'].includes(l.id) ? deutsch():''}
      ${['M4.08','M4.09','M4.10','M4.14'].includes(l.id) ? confronto(l.id):''}
      ${['M6.04','M6.05','M6.07','M6.10'].includes(l.id) ? grover(l.id):''}
      ${['M7.08','M7.09'].includes(l.id) ? messaggi():''}
      ${['M7.10','M7.16'].includes(l.id) ? ripetizione(l.id):''}
      ${['M8.03','M8.05','M8.08','M8.11'].includes(l.id) ? rumore(l.id):''}
      ${['M9.04','M9.05','M9.11','M9.12'].includes(l.id) ? qitPanel():''}
      ${['M10.01','M10.03','M10.05','M10.19','M10.20'].includes(l.id) ? decayPanel():''}
      ${['M11.04','M11.05','M11.06','M11.14'].includes(l.id) ? entropyPanel():''}
      ${['M12.03','M12.15','M12.17','M12.18','M12.20','M12.24'].includes(l.id) ? compressionPanel():''}
      ${['M13.12','M13.13','M13.14','M13.15','M13.17','M13.18','M13.20'].includes(l.id) ? pairsPanel():''}
      ${['M14.03','M14.05','M14.06','M14.08','M14.09','M14.14','M14.18','M14.20','M14.22','M14.23','M14.24'].includes(l.id) ? cqPanel(false,Number(l.id.split('.')[1])>=18):''}
      ${['M15.02', 'M15.03', 'M15.04', 'M15.05', 'M15.06', 'M15.09', 'M15.11', 'M15.12', 'M15.14', 'M15.18', 'M15.21', 'M15.22'].includes(l.id) ? privacyPanel(false):''}
      ${['M16.01', 'M16.03', 'M16.06', 'M16.07', 'M16.08', 'M16.09', 'M16.22', 'M16.23', 'M16.24'].includes(l.id) ? tradePanel(false):''}
      ${['M17.02','M17.04','M17.05','M17.06','M17.07','M17.09','M17.10','M17.15','M17.24'].includes(l.id) ? parityPanel():''}
      ${['M18.02','M18.03','M18.04','M18.05','M18.06'].includes(l.id) ? encodingPanel(false):''}
      ${['M18.19','M18.20','M18.21','M18.23'].includes(l.id) ? encodingPanel(true):''}
      ${['M19.05','M19.07','M19.08','M19.09','M19.12'].includes(l.id) ? kernelPanel(false):''}
      ${['M19.16','M19.17','M19.18','M19.21'].includes(l.id) ? kernelPanel(true):''}
      ${['M20.01','M20.04','M20.05','M20.10','M20.14'].includes(l.id) ? variationalPanel(false):''}
      ${['M20.16','M20.17','M20.19','M20.20'].includes(l.id) ? variationalPanel(true):''}
      ${['M21.06','M21.07','M21.08','M21.09'].includes(l.id) ? trainabilityPanel(false):''}
      ${['M21.23','M21.24'].includes(l.id) ? trainabilityPanel(true):''}
      ${['M24.08','M24.10','M24.11','M24.12','M24.24'].includes(l.id) ? processPanel(false):''}
      ${['M24.19','M24.20','M24.21'].includes(l.id) ? processPanel(true):''}
      ${['M23.07','M23.08','M23.11','M23.13','M23.14'].includes(l.id) ? statePanel(false):''}
      ${['M23.19','M23.21'].includes(l.id) ? statePanel(true):''}
      ${['M22.03','M22.04','M22.05','M22.07','M22.11','M22.12','M22.22'].includes(l.id) ? bornPanel(false):''}
      ${['M22.06','M22.24'].includes(l.id) ? bornPanel(true):''}
      ${list ? `<section><h2>Slide dell’argomento</h2>${list.join('')}</section>`:
        `<section><h2>Dispensa</h2><p>${link(pdf(m,l.da),m.titolo+' · '+range(l.da,l.a))}</p><p class="hint">Se il lettore apre la copertina, inserisci il numero ${l.da} nel campo della pagina.</p></section>`}
      </div><aside><section><h2>Letture</h2>
      ${citations('Testi di riferimento',l.letture)}${citations('Approfondimenti',l.approfondimenti)}
      ${l.letture.length+l.approfondimenti.length ? '<p class="hint">Le pagine si riferiscono alle edizioni a stampa.</p>':'<p>Per questo argomento il riferimento è la dispensa del corso.</p>'}
      ${l.fonte?'<p class="cite">'+link(l.fonte.url,l.fonte.autori+' · Articolo originale')+'</p>':''}
      ${l.articolo?'<p class="cite">'+link('https://arxiv.org/abs/'+l.articolo.arxiv,l.articolo.autori+' · arXiv '+l.articolo.arxiv)+'</p>':''}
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
    const raccolte = guide.filter(g=>g.raccolta);
    const scheda = (g,e) => {
      const testo = g.raccolta==='Problemi';
      const pagina = testo ? e.paginaProblema : e.paginaSoluzione;
      const label = (testo ? 'Testo ' : 'Soluzione ')+g.lingua.toUpperCase();
      return link(path(g.pdf)+'#page='+pagina,label);
    };
    return `${crumb('<b>Esercizi</b>')}<div class="intro"><p class="kicker">Materiali del corso</p>
      <h1>Esercizi e guide</h1><p class="lead">Ogni problema ha un testo e una soluzione separati. Ogni argomento dei <a href="#moduli">moduli</a> include anche una verifica con soluzione.</p>
      <div class="actions">${guide.filter(q=>!q.raccolta && q.formato!=='A4').map(q=>link(path(q.pdf),q.titolo,'btn ghost')+(q.notebook ? link(path(q.notebook),'LAB '+q.lab+' – Notebook IT/EN','btn ghost') : '')+(q.programmi ? link(path(q.programmi),q.titoloProgrammi+' (ZIP)','btn ghost') : '')).join('')}</div></div>
      ${section('QK15 · Problemi e soluzioni','5 esercizi guidati e 10 esperimenti')}
      ${raccolte.filter(g=>g.programmi).map(g=>`<div class="row exercise"><span class="num">QK</span>
        <strong>${g.raccolta}</strong><div class="links">${raccolte.filter(h=>h.raccolta===g.raccolta).map(h=>link(path(h.pdf),'PDF '+h.lingua.toUpperCase())).join('')}${link(path(g.programmi),g.raccolta==='Problemi'?'15 tracce (ZIP)':'15 notebook commentati (ZIP)')}</div></div>`).join('')}
      ${section('Schede da stampare','A4 · italiano')}
      <div class="actions">${guide.filter(g=>g.formato==='A4').map(g=>link(path(g.pdf),g.titolo,'btn ghost')).join('')}</div>
      ${section('Attività',esercizi.length+' esercizi')}
      ${esercizi.map(e=>`<div id="es-${e.id}" class="row exercise"><span class="num">${e.id}</span>
        <strong>${e.titolo}</strong><div class="links">${raccolte.map(g=>scheda(g,e)).join('')}${link(path(e.testo),'Testo A4')}${link(path(e.soluzione),'Soluzione A4')}</div></div>`).join('')}`;
  }

  function sources() {
    return `${crumb('<b>Sorgenti</b>')}<div class="intro"><p class="kicker">LaTeX Beamer</p>
      <h1>Sorgenti delle dispense</h1>
      <p class="lead">Ogni modulo è un solo file TeX. La cartella <b>Sorgenti</b> contiene i ${moduli.length} file in italiano, le ${moduli.length} versioni inglesi, le dispense bilingui di laboratorio, le guide a Qiskit e Q#, i quaderni avanzati da 00 a 11, i problemi e il soluzionario QK15 in entrambe le lingue e una sottocartella comune con disegni, caratteri e marchio.</p>
      <div class="actions">${link(repoURL.replace('/blob/','/tree/')+'Sorgenti','Apri la cartella','btn')}
      ${link(repoURL+'Sorgenti/README.md','Guida alla compilazione','btn ghost')}</div></div>
      ${section('Dispense in italiano',moduli.length+' file')}
      ${moduli.map(m=>`<div class="row exercise"><span class="num">${pad(m.numero)}</span>
        <strong>${m.titolo}</strong><div class="links">${link(tex(m),'TeX')}${link(pdf(m),'PDF')}</div></div>`).join('')}
      ${section('Dispense in inglese',moduli.length+' file')}
      ${moduli.map(m=>`<div class="row exercise"><span class="num">${pad(m.numero)}</span>
        <strong lang="en">${m.inglese.titolo}</strong><div class="links">${link(tex(m,'_en'),'TeX')}${slides(m,1,'PDF')}</div></div>`).join('')}
      ${section('Laboratorio e problemi',guide.filter(g=>g.tex).length+' dispense')}
      ${guide.filter(g=>g.tex).map(g=>`<div class="row exercise"><span class="num">${g.lingua.toUpperCase()}</span>
        <strong lang="${g.lingua}">${g.titolo}</strong><div class="links">${link(path(g.tex),'TeX')}${link(path(g.pdf),'PDF')}</div></div>`).join('')}
      ${guide.filter(g=>g.notebook).map(g=>`<div class="row exercise"><span class="num">${g.lab}</span>
        <strong>${g.attivita} · IT/EN</strong><div class="links">${link(path(g.notebook),'Notebook')}</div></div>`).join('')}
      ${guide.filter(g=>g.programmi).map(g=>`<div class="row exercise"><span class="num">${g.siglaProgrammi}</span>
        <strong>${g.titoloProgrammi}</strong><div class="links">${link(path(g.programmi),'ZIP')}</div></div>`).join('')}
      ${section('File comuni','cartella comune')}
      <div class="row exercise"><span class="num">TikZ</span><strong>Disegni di tutti i moduli</strong><div class="links">${link(path('Sorgenti/comune/grafici.tex'),'grafici.tex')}</div></div>
      <div class="row exercise"><span class="num">PDF</span><strong>Marchio del corso</strong><div class="links">${link(path('Sorgenti/comune/marchio.pdf'),'marchio.pdf')}</div></div>
      <div class="row exercise"><span class="num">TTF</span><strong>IBM Plex e Chakra Petch</strong><div class="links">${link(repoURL.replace('/blob/','/tree/')+'Sorgenti/comune/fonts','fonts')}</div></div>
      ${section('Compilare')}
      <p>Servono XeLaTeX e latexmk, inclusi in TeX Live, MacTeX e MiKTeX. Dalla cartella Sorgenti si compila un modulo con il primo comando e l’intero corso con il secondo.</p>
      <pre class="comandi"><code>latexmk Modulo_08.tex
latexmk</code></pre>
      <p>I file inglesi terminano con <b>_en</b> e si compilano allo stesso modo, per esempio <code>latexmk Modulo_08_en.tex</code>. I disegni sono gli stessi: ogni etichetta contiene le due lingue.</p>
      <p>Per Overleaf si carica uno ZIP con il file del modulo e la cartella comune, poi si sceglie XeLaTeX come compilatore. Senza latexmk occorrono tre passate di XeLaTeX.</p>`;
  }

  // Ricerca nei metadati locali. Nessuna richiesta a servizi esterni.
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
  const index = [
    ...moduli.map(m=>[m.titolo,'Modulo '+pad(m.numero),href(m)]),
    ['Quantum Machine Learning','QML · Moduli 17–24 · esercizi e simulatori','#qml'],
    ['Quantum Machine Learning · Study guide','QML · English · exercises and solutions','#qml/en'],
    ...topics.map(({m,l})=>[l.titolo,'Modulo '+pad(m.numero)+' · '+range(l.da,l.a),lesson(l)]),
    ...Object.entries(libri).map(([k,b])=>[b.titolo,b.autori,'#libri/'+k]),
    ...esercizi.map(e=>[e.titolo,'Esercizio '+e.id,'#esercizi/'+e.id]),
    ...guide.map(g=>[g.titolo,'Guida o raccolta','#esercizi']),
    ['Sorgenti TeX delle dispense','LaTeX Beamer · compilazione','#sorgenti'],
    ...moduli.map(m=>[m.inglese.titolo,'Modulo '+pad(m.numero)+' · dispensa in inglese · English slides',path(m.inglese.pdf)]),
    ...moduli.flatMap(m=>(m.titoli || []).map((s,i)=>[s,'Modulo '+pad(m.numero)+' · pagina '+(i+1),pdf(m,i+1)]))
  ].map(([title,desc,url])=>({title,desc,url,key:norm(title+' '+desc)}));
  function results() {
    const q=norm(query.value.trim()), words=q.split(/\s+/);
    const pageRef = q.match(/^m?0*([1-9]\d*)\s*:\s*(\d+)$/);
    const matches = pageRef
      ? index.filter(r=>r.desc==='Modulo '+pad(Number(pageRef[1]))+' · pagina '+Number(pageRef[2]))
      : !q ? index.slice(0,moduli.length) : /^\d+$/.test(q)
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
    else if(route==='qml') {
      html=qmlPage(id==='en');
      if(['square','bell',...qmlModules.map(q=>String(q.numero))].includes(part)) jump='qml-'+part;
    } else if(route==='modulo' && m) {
      html=modulePage(m);
      if (m.parti && m.parti.some((_,i)=>String(i)===part)) jump='parte-'+part;
    } else if(route==='lezione' && ref) html=lessonPage(ref);
    else if(route==='libri') html=Object.hasOwn(libri,id) ? book(id) : bibliography();
    else if(route==='sorgenti') html=sources();
    else if(route==='esercizi') {
      html=practice();
      if(esercizi.some(e=>e.id===id)) jump='es-'+id;
    } else {route='corso';html=home();}
    main.innerHTML=html;
    const active=['modulo','lezione','qml'].includes(route)?'moduli':route;
    document.querySelectorAll('nav a').forEach(el=>{
      if(el.hash==='#'+active) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    document.title=(route==='corso'?course:main.querySelector('h1').textContent)+' · Ars Computandi Quantica · Lectiones';
    if(route==='qml') bindQml(id==='en');
    if($('#fase')) {$('#fase').oninput=draw; draw();}
    if($('#pop')) bindBorn();
    if($('#funzione')) bindDeutsch();
    if($('#stringa')) bindConfronto();
    if($('#soluzioni')) bindGrover();
    if($('#reset-codice')) bindRipetizione();
    if($('#passaggi-bell')) bindMessaggi();
    if($('#reset-rumore')) bindRumore();
    if($('#qit-panel')) bindQit();
    if($('#decay-panel')) bindDecay();
    if($('#entropy-panel')) bindEntropy();
    if($('#cmp-panel')) bindCompression();
    if($('#pairs-panel')) bindPairs();
    if($('#cq-panel')) bindCq();
    if($('#privacy-panel')) bindPrivacy();
    if($('#trade-panel')) bindTrade();
    if($('#parity-panel')) bindParity();
    if($('#enc-panel')) bindEncoding();
    if($('#bm-panel')) bindBornMachine();
    if($('#qs-panel')) bindStatePanel();
    if($('#qp-panel')) bindProcessPanel();
    if($('#gp-panel')) bindTrainability();
    if($('#vq-panel')) bindVariational();
    if($('#km-panel')) bindKernel();
    if($('#segnalibro')) bookmark(ref.l);
    if(location.hash) main.focus({preventScroll:true});
    if(jump) document.getElementById(jump)?.scrollIntoView();
    else window.scrollTo(0,0);
  }
  if (localModule && !location.hash) location.replace('#modulo/'+localModule);
  window.addEventListener('hashchange',render);
  render();
})();

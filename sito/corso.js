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
  const topics = moduli.flatMap(m => m.lezioni.map(l => ({m,l})));
  const findLesson = id => topics.find(r => r.l.id===id);
  const topic = (l,sub) => `<a class="topic" href="${lesson(l)}"><span class="num">${sub || l.id.split('.')[1]}</span>
      <strong>${l.titolo}</strong><small>${range(l.da,l.a)}</small>${arrow}</a>`;
  const foot = (a,b) => `<div class="footnav">${a ? `<a href="${a[0]}"><small>← ${tr('Precedente','Previous')}</small>${a[1]}</a>` : '<span></span>'}
    ${b ? `<a href="${b[0]}"><small>${tr('Successivo','Next')} →</small>${b[1]}</a>` : ''}</div>`;

  // Un unico segnalibro locale, salvato solo su richiesta.
  let saved, savedEN=false;
  try { saved = findLesson(localStorage.getItem('acq.segnalibro')); savedEN=!!saved && localStorage.getItem('acq.lingua')==='en'; } catch {}
  function bookmark(l) {
    const button = $('#segnalibro');
    const sync = () => {
      button.textContent = saved?.l===l ? tr('Rimuovi segnalibro','Remove bookmark') : tr('Salva segnalibro','Bookmark lesson');
      button.setAttribute('aria-pressed',String(saved?.l===l));
    };
    sync();
    button.onclick = () => {
      saved = saved?.l===l ? undefined : findLesson(l.id);
      savedEN=!!saved && english;
      sync();
      let msg = saved ? tr('Puoi riprendere da qui nella pagina del corso.','Resume here from the course homepage.') : tr('Segnalibro rimosso.','Bookmark removed.');
      try {
        if (saved) {
          localStorage.setItem('acq.segnalibro',l.id);
          localStorage.setItem('acq.lingua',tr('it','en'));
        } else {
          localStorage.removeItem('acq.segnalibro');
          localStorage.removeItem('acq.lingua');
        }
      } catch { msg = tr('Il segnalibro vale solo per questa sessione.','This bookmark will last for this session only.'); }
      $('#conferma').textContent = msg;
    };
  }
  function waves() {
    return `<figure class="wave">
      <div class="stat">${location.hash.startsWith('#lezione/M1.08') ? '<span class="blue">M01 / 08</span>' : `<a href="#lezione/M1.08${english?'/en':''}">M01 / 08 →</a>`}<span class="gold">I / I<sub>max</sub> = <b id="intensita"></b></span></div>
      <h2>${tr('Interferenza di due onde','Interference of two waves')}</h2>
      <svg viewBox="0 0 480 194" role="img" aria-labelledby="tracce">
        <title id="tracce">${tr('Due onde di uguale ampiezza e frequenza e la loro somma in funzione del tempo','Two waves of equal amplitude and frequency and their sum over time')}</title>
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
      <div class="links"><span class="blue">━ ${tr('Onda A','Wave A')}</span><span class="live">┄ ${tr('Onda B','Wave B')}</span><span class="gold">━ ${tr('Somma','Sum')}</span></div>
      <label for="fase">${tr('Sfasamento Δφ','Phase difference Δφ')} <output id="angolo" for="fase"></output></label>
      <input type="range" min="0" max="360" step="1" value="60" id="fase" aria-describedby="modello">
      <figcaption id="modello">${tr('Due onde coerenti di ampiezza unitaria e periodo T. Varia la fase di B e osserva la somma. L’intensità relativa vale cos²(Δφ/2).','Both waves have unit amplitude and period T. Change the phase of wave B to see how the sum changes. The relative intensity is cos²(Δφ/2).')}</figcaption>
    </figure>`;
  }
  function draw() {
    const deg = Number($('#fase').value), phi = deg*Math.PI/180;
    const curve = f => Array.from({length:449},(_,i) =>
      (i===0?'M':'L')+(24+i)+' '+(90-42*f(i*Math.PI/112)).toFixed(2)).join('');
    $('#a').setAttribute('d',curve(Math.sin));
    $('#b').setAttribute('d',curve(x => Math.sin(x+phi)));
    $('#somma').setAttribute('d',curve(x => Math.sin(x)+Math.sin(x+phi)));
    $('#intensita').textContent = (Math.cos(phi/2)**2).toFixed(2).replace('.',tr(',','.'));
    $('#angolo').textContent = deg+'°';
    $('#fase').setAttribute('aria-valuetext',deg+tr(' gradi',' degrees'));
  }
  function born() {
    return `<figure class="wave born">
      <div class="stat"><span class="blue">M02 / ${tr('MISURE DI PAULI','PAULI MEASUREMENTS')}</span>
      <button id="ripristina" type="button">${tr('Ripristina esempio','Reset example')} ↺</button></div>
      <h2>${tr('Probabilità dell’esito +1','Probability of outcome +1')}</h2>
      <p class="formula">|ψ⟩ = √(1 − p) |0⟩ + e<sup>iφ</sup> √p |1⟩</p>
      <div class="pesi" role="group" aria-label="${tr('Probabilità di ottenere +1 su copie distinte dello stesso stato','Probability of +1 on separate copies of the same state')}">
        ${['X','Y','Z'].map(axis => `<div class="asse">
          <strong>${axis}</strong><span class="binario" aria-hidden="true"><span id="barra-${axis}"></span></span>
          <output aria-label="${tr('Probabilità lungo','Probability along')} ${axis}" id="peso-${axis}" for="pop ang"></output></div>`).join('')}
      </div>
      <label for="pop">${tr('Peso p di |1⟩','Weight p of |1⟩')} <output id="val-pop" for="pop"></output></label>
      <input id="pop" type="range" min="0" max="100" step="1" value="20">
      <label for="ang">${tr('Fase relativa φ','Relative phase φ')} <output id="val-ang" for="ang"></output></label>
      <input id="ang" type="range" min="0" max="360" step="1" value="90">
      <figcaption>${tr('Ogni misura usa una copia dello stesso stato. Con p = 20% e φ = 90° si ottiene (2|0⟩ + i|1⟩)/√5. Varia solo φ e confronta le tre barre. Per Z la probabilità di +1 vale sempre 1 − p.','Each measurement uses a fresh copy of the same state. At p = 20% and φ = 90° the state is (2|0⟩ + i|1⟩)/√5. Vary only φ and compare the bars. For Z the probability of +1 remains 1 − p.')}</figcaption>
    </figure>`;
  }
  function bindBorn() {
    const pop = $('#pop'), phase = $('#ang');
    const format = new Intl.NumberFormat(tr('it-IT','en-US'), {style:'percent',maximumFractionDigits:1});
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
      phase.setAttribute('aria-valuetext',phase.value+tr(' gradi',' degrees'));
    }
    pop.oninput = phase.oninput = update;
    $('#ripristina').onclick = () => { pop.value=20; phase.value=90; update(); };
    update();
  }
  function deutsch() {
    return `<figure class="wave deutsch">
      <div class="stat"><span class="blue">M03 / ${tr('CIRCUITO DI DEUTSCH','DEUTSCH CIRCUIT')}</span>
      <button id="reset-deutsch" type="button">${tr('Ripristina esempio','Reset example')} ↺</button></div>
      <h2>${tr('Una chiamata all’oracolo','One oracle query')}</h2>
      <div class="scelte">
        <label>${tr('Funzione f(x)','Function f(x)')}
          <select id="funzione">
            <option value="00">0 ${tr('· costante','· constant')}</option>
            <option value="01" selected>x ${tr('· identità','· identity')}</option>
            <option value="10">1 − x ${tr('· complemento','· complement')}</option>
            <option value="11">1 ${tr('· costante','· constant')}</option>
          </select>
        </label>
        <label>${tr('Ausiliario prima di U','Ancilla before U')}<sub>f</sub>
          <select id="bersaglio">
            <option value="1">|−${tr('⟩ da H','⟩ from H')}|1⟩</option>
            <option value="0">|+${tr('⟩ da H','⟩ from H')}|0⟩</option>
          </select>
        </label>
      </div>
      <svg viewBox="0 0 414 130" role="img" aria-labelledby="titolo-circuito">
        <title id="titolo-circuito">${tr('Due porte Hadamard, oracolo, Hadamard sul primo filo e misura del primo qubit','Two Hadamards, the oracle, a Hadamard on the first wire and measurement of the first qubit')}</title>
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
      <label for="passo">${tr('Passo','Step')} <output id="stato-circuito" for="passo"></output></label>
      <input id="passo" type="range" min="0" max="3" value="3" step="1">
      <p class="hint">${tr('Ampiezze reali alla linea tratteggiata','Real amplitudes at the dashed line')}</p>
      <div class="vettore">${['00','01','10','11'].map((bits,i)=>`<div><span>|${bits}⟩</span><strong id="amp-${i}"></strong></div>`).join('')}</div>
      <p class="risposta" role="status" id="esito"></p>
      <figcaption>${tr('La misura di A avviene dopo l’ultima H. Confronta le quattro funzioni, poi cambia l’ausiliario e ripeti. Le probabilità sono calcolate dalle ampiezze dello stato ideale.','Measure A after the final H. Compare all four functions, then change the ancilla and repeat. Probabilities come from the ideal state amplitudes.')}</figcaption>
    </figure>`;
  }
  function bindDeutsch() {
    const fn=$('#funzione'), target=$('#bersaglio'), step=$('#passo');
    const names=[tr('Ingresso','Input'),tr('Preparazione','Preparation'),tr('Oracolo','Oracle'),tr('Ultima H','Final H')];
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
        tr('Il primo filo parte da |0⟩. Il secondo parte da |','The first wire starts in |0⟩. The second starts in |')+b+'⟩.',
        tr('Entrambe le H sono state applicate. Il bersaglio è ','Both Hadamards have acted. The target is ')+(b?tr('|−⟩. Le ampiezze di ogni coppia hanno segno opposto.','|−⟩. The amplitudes in each pair have opposite signs.'):tr('|+⟩. Le quattro ampiezze sono uguali.','|+⟩. All four amplitudes are equal.')),
        'f(0) = '+fn.value[0]+', f(1) = '+fn.value[1]+'. '+(b?tr('Ogni valore 1 inverte il segno delle ampiezze del ramo corrispondente.','Each function value of 1 reverses the signs of the amplitudes in that branch.'):tr('Lo scambio di due ampiezze uguali lascia invariato il ramo.','Swapping equal amplitudes leaves the branch unchanged.')),
        'P(A = 0) = '+(100-p1)+'% · P(A = 1) = '+p1+'%. '+(b?(p1?tr('Funzione bilanciata.','Balanced function.'):tr('Funzione costante.','Constant function.')):tr('Con |+⟩ il risultato è 0 per tutte le funzioni. La misura non distingue le classi.','With |+⟩ every function gives 0. This measurement cannot distinguish the classes.'))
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
      <div class="stat"><span class="blue">${tr('M04 / PROBABILITÀ','M04 / PROBABILITIES')}</span>
      <button id="reset-confronto" type="button">${tr('Ripristina esempio','Reset example')} ↺</button></div>
      <h2>${tr('Gli esiti di una misura','Measurement outcomes')}</h2>
      <label for="stringa">${tr('Stringa nascosta','Hidden string')} <i>s</i>
        <select id="stringa">${['10','11','101','111'].map(s=>'<option'+(s===initial?' selected':'')+'>'+s+'</option>').join('')}</select>
      </label>
      <table><thead><tr><th scope="col">${tr('Esito <i>y</i>','Outcome <i>y</i>')}</th>
        <th scope="col">Bernstein–<wbr>Vazirani</th><th scope="col">Simon</th></tr></thead>
        <tbody id="probabilita"></tbody></table>
      <p class="risposta" role="status" id="commento"></p>
      <figcaption>${tr('Probabilità teoriche del registro A dopo una sola esecuzione. La barra intera vale 1. In Simon sono ammessi solo gli esiti con prodotto binario <i>y</i> · <i>s</i> = 0.','Theoretical probabilities for register A after one run. A full bar represents 1. In Simon’s algorithm only outcomes with binary inner product <i>y</i> · <i>s</i> = 0 are possible.')}</figcaption>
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
      $('#commento').textContent=tr('Bernstein–Vazirani restituisce ','Bernstein–Vazirani returns ')+s+tr(' con certezza. In Simon gli esiti ',' with certainty. In Simon’s algorithm the outcomes ')+allowed.slice(0,-1).join(', ')+tr(' e ',' and ')+allowed.at(-1)+tr(' hanno probabilità 1/',' each have probability 1/')+count+tr(' ciascuno. ','. ')+(allowed.includes(s)?tr('La stringa cercata è uno degli esiti possibili.','The hidden string is a possible outcome.'):tr('La probabilità di misurare ','The probability of measuring ')+s+tr(' è zero.',' is zero.'));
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
      return '<option value="'+pair+'"'+(pair===initial?' selected':'')+'>'+m+(m==='1'?tr(' soluzione',' solution'):tr(' soluzioni',' solutions'))+tr(' su ',' out of ')+n+'</option>';
    });
    return `<figure class="wave grover">
      <div class="stat"><span class="blue">${tr('M06 / ITERAZIONI','M06 / ITERATIONS')}</span>
      <button id="reset-grover" type="button">${tr('Ripristina esempio','Reset example')} ↺</button></div>
      <h2>${tr('Probabilità di successo','Success probability')}</h2>
      <label for="soluzioni">${tr('Candidati validi','Valid candidates')}
        <select id="soluzioni">${options.join('')}</select>
      </label>
      <div class="istogramma"><div class="scala" aria-hidden="true"><span>1</span><span>½</span><span>0</span></div>
        <div id="barre-grover" role="group" aria-label="${tr('Probabilità per numero di iterazioni','Probability by iteration count')}"></div>
      </div>
      <label for="iterazioni">${tr('Iterazioni','Iterations')} <output id="conta-k" for="iterazioni"></output></label>
      <input id="iterazioni" type="range" min="0" max="8" value="${initial==='8,1'?2:1}">
      <p class="risposta" role="status" id="esito-grover"></p>
      <figcaption>${tr('Ogni barra mostra la probabilità teorica di misurare una soluzione dopo <i>k</i> iterazioni. A <i>k</i> = 0 il registro è uniforme. Seleziona una barra per confrontare i valori.','Each bar shows the theoretical probability of measuring a solution after <i>k</i> iterations. At <i>k</i> = 0 the register is uniform. Select a bar to compare values.')}</figcaption>
    </figure>`;
  }
  function bindGrover() {
    const input=$('#soluzioni'), slider=$('#iterazioni'), plot=$('#barre-grover');
    const initial=input.value, start=slider.value;
    const percent=p=>(p*100).toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:4})+'%';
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
      const note=k===0?tr('La probabilità iniziale è la frazione di candidati validi.','The initial probability equals the fraction of valid candidates.'):
        delta===0?tr('La probabilità è invariata.','The probability is unchanged.'):(delta>0?tr('Sale','Higher'):tr('Scende','Lower'))+tr(' rispetto all’iterazione precedente (',' than at the previous iteration (')+percent(values[k-1])+').';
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
      plot.innerHTML=values.map((p,k)=>`<button value="${k}" type="button" aria-label="${k} ${tr('iterazioni','iterations')}, ${percent(p)}" title="P(${k}) = ${fraction(p)}"><span style="height:${100*p}%"></span><b>${k}</b></button>`).join('');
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
      <div class="stat"><span class="blue">M07 / ${tr('CODICE A TRE QUBIT','THREE-QUBIT CODE')}</span>
      <button id="reset-codice" type="button">${tr('Ripristina esempio','Reset example')} ↺</button></div>
      <h2>${tr('Le due parità','The two parity checks')}</h2>
      <p>${tr('Seleziona i qubit su cui applicare una porta X. Il circuito di recupero presume al massimo un’inversione.','Select the qubits to which you want to apply X. The recovery circuit assumes at most one flip.')}</p>
      <div class="errori" role="group" aria-label="${tr('Inversioni di bit','Bit flips')}">${[2,1,0].map(i=>`<button type="button" value="${i}" aria-pressed="false">X<sub>${i}</sub><span></span></button>`).join('')}</div>
      <div class="stati" id="stati"></div>
      <div id="parita" class="parita"></div>
      <p class="risposta" role="status" id="diagnosi"></p>
      <figcaption>${tr('L’ordine dei fili è 2, 1, 0. Le parità confrontano i bit adiacenti. Sono uguali nei due termini dello stato, quindi la lettura della sindrome conserva le ampiezze α e β.','The wire order is 2, 1, 0. The checks compare adjacent bits. Both terms have the same parities, so reading the syndrome preserves amplitudes α and β.')}</figcaption>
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
        button.querySelector('span').textContent=on?tr('attiva','on'):tr('inattiva','off');
      }
      $('#stati').innerHTML=line(tr('Ingresso','Input'),0)+line(tr('Dopo gli errori','After errors'),mask)+line(tr('Dopo ','After ')+recovery,result);
      $('#parita').innerHTML=`<span>s₂₁ = ${x} ⊕ ${y} = ${a}</span><span>s₁₀ = ${y} ⊕ ${z} = ${b}</span>`;
      const comment=mask===0?tr('La parola iniziale è intatta.','The original codeword is intact.'):result===0?
        tr('La seconda inversione sullo stesso qubit ripristina la parola iniziale.','A second flip on the same qubit restores the original codeword.'):mask===7?
        tr('Le tre inversioni scambiano le parole logiche. Le due parità restano nulle.','Three flips swap the logical codewords. Both parities remain zero.'):
        tr('Due inversioni danno la stessa sindrome di una sola sul qubit rimanente. Il recupero scambia le parole logiche.','Two flips give the same syndrome as one flip on the remaining qubit. Recovery swaps the logical codewords.');
      $('#diagnosi').innerHTML=`<strong>${tr('Sindrome ','Syndrome ')}${s}${tr(' · recupero ',' · recovery ')}${recovery}</strong><br>${comment}`;
    }
    for(const button of document.querySelectorAll('.errori button')) {
      button.onclick=()=>{mask^=1<<Number(button.value);update();};
    }
    $('#reset-codice').onclick=()=>{mask=start;update();};
    update();
  }
  function messaggi() {
    return `<figure class="wave bell">
      <div class="stat"><span class="blue">M07 / ${tr('CODIFICA SUPERDENSA','SUPERDENSE CODING')}</span></div>
      <h2>${tr('Due bit e una coppia di Bell','Two bits and a Bell pair')}</h2>
      <div class="messaggi" role="group" aria-label="${tr('Messaggio da inviare','Message to send')}">${['00','01','10','11'].map(xy=>`<button type="button" value="${xy}" aria-pressed="false">${xy}</button>`).join('')}</div>
      <div class="stati" id="passaggi-bell" role="status"></div>
      <figcaption>${tr('Il primo bit determina il segno relativo. Il secondo determina la parità. Dopo l’invio di <i>a</i>, Bob applica la CNOT da <i>a</i> a <i>b</i> e poi Hadamard su <i>a</i>. Le misure leggono i bit nell’ordine <i>a</i>, <i>b</i>.','The first bit sets the relative sign and the second sets the parity. After receiving <i>a</i>, Bob applies CNOT from <i>a</i> to <i>b</i>, then a Hadamard on <i>a</i>. Read the bits in order <i>a</i>, <i>b</i>.')}</figcaption>
    </figure>`;
  }
  function bindMessaggi() {
    const controls=document.querySelectorAll('.messaggi button');
    function update(xy) {
      const [x,y]=Array.from(xy,Number);
      for(const b of controls) b.setAttribute('aria-pressed',String(b.value===xy));
      const op=['I','Xₐ','Zₐ','Zₐ Xₐ'][2*x+y];
      const line=(title,v)=>`<div><span>${title}</span><b>${v}</b></div>`;
      $('#passaggi-bell').innerHTML=line(tr('Coppia iniziale','Initial pair'),'(|00⟩ + |11⟩)/√2')+
        line('Alice · '+op,`(|0${y}⟩ ${x?'−':'+'} |1${1-y}⟩)/√2`)+
        line('Bob · CNOT',`|${x?'−':'+'}⟩ |${y}⟩`)+line('Bob · Hₐ',`|${xy}⟩`);
    }
    for(const b of controls) b.onclick=()=>update(b.value);
    update('11');
  }


  function rumore(id) {
    const fase=id==='M8.03';
    return `<figure class="wave codice rumore" data-esempio="${fase?'fase':'bit'}" data-comune="${id==='M8.11'?50:0}">
      <div class="stat"><span class="blue">M08 / ${fase?tr('INTERFERENZA','INTERFERENCE'):tr('MEMORIA','MEMORY')}</span>
      <button id="reset-rumore" type="button">${tr('Ripristina esempio','Reset example')} ↺</button></div>
      <h2>${fase?tr('Visibilità e fase','Visibility and phase'):tr('Confronta le maggioranze','Majority voting')}</h2>
      <p>${fase?tr('Regola la probabilità di applicare Z e la fase relativa. La curva mostra la probabilità di leggere zero dopo la seconda Hadamard.','Adjust the probability of applying Z and the relative phase. The curve shows the probability of zero after the second Hadamard.'):tr('Ogni filo ha probabilità p di subire una X. Nella quota r delle prove tutti i fili ricevono la stessa estrazione. Nelle altre prove le estrazioni sono indipendenti.','Each wire undergoes X with probability p. In a fraction r of trials all wires share one random draw. In the remaining trials the draws are independent.')}</p>
      <label for="rumore-p">${fase?tr('Inversione di fase','Phase flip'):tr('Errore per filo','Error per wire')} · p <output id="val-p" for="rumore-p"></output></label>
      <input id="rumore-p" type="range" min="0" max="100" step="1" value="${fase?25:10}">
      <label for="rumore-r">${fase?tr('Fase · φ','Phase · φ'):tr('Prove comuni · r','Shared trials · r')} <output id="val-r" for="rumore-r"></output></label>
      <input id="rumore-r" type="range" min="0" max="${fase?360:100}" step="1" value="${fase?60:id==='M8.11'?50:0}">
      ${fase?`<svg viewBox="0 0 360 172" role="img" aria-labelledby="frange-titolo"><title id="frange-titolo">${tr('Probabilità di zero fra 0 e 360 gradi','Probability of zero from 0 to 360 degrees')}</title>
      <path d="M37 16H343 M37 80H343 M37 144H343 M37 16V144 M190 16V144 M343 16V144" stroke="#38505f" fill="none"/>
      <g fill="#c5d2d9" font-size="12" font-family="Mono, monospace">
      <text x="17" y="20">1</text><text x="3" y="84">${tr('0,5','0.5')}</text><text x="17" y="148">0</text>
      <text x="31" y="164">0°</text><text x="175" y="164">180°</text><text x="317" y="164">360°</text></g>
      <polyline id="frangia" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
      <path id="guida-fase" stroke="var(--gold)" stroke-dasharray="3 3"/>
      <circle id="misura-fase" r="5" fill="var(--gold)"/></svg>`:
      `<p class="scala">${tr('Probabilità di errore · scala da 0 a 100%','Error probability · scale from 0 to 100%')}</p>
      ${[1,3,5].map(k=>`<div class="barra-errore"><span>${k} ${k===1?tr('filo','wire'):tr('fili','wires')}</span><div><i id="barra-${k}"></i></div><b id="errore-${k}"></b></div>`).join('')}`}
      <p id="esito-rumore" class="risposta" role="status"></p>
      <figcaption>${fase?tr('Confronta p = 25% con p = 75% a fase zero. La visibilità resta uguale, ma il massimo e il minimo si scambiano.','Compare p = 25% with p = 75% at zero phase. The visibility stays the same while the maximum and minimum exchange places.'):tr('Il modello assume un recupero ideale. Le barre rappresentano le probabilità esatte. A r = 100% ogni blocco si comporta come un solo filo.','The model assumes ideal recovery. The bars show exact probabilities. At r = 100% each block behaves like a single wire.')}</figcaption>
    </figure>`;
  }
  function bindRumore() {
    const fig=$('.rumore'), fase=fig.dataset.esempio==='fase';
    const px=$('#rumore-p'), rx=$('#rumore-r');
    const pct=v=>(100*v).toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:6})+'%';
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
        $('#esito-rumore').textContent='P(0) = '+pct(prob(v))+tr(' · Visibilità = ',' · Visibility = ')+pct(Math.abs(1-2*p))+'. '+
          (p===0.5?tr('La curva è piatta.','The curve is flat.'):p<0.5?tr('Il massimo si trova a 0°.','The peak is at 0°.'):tr('Il massimo si trova a 180°.','The peak is at 180°.'));
        return;
      }
      const r=v/100, f3=p*p*(3-2*p), f5=p**3*(10-15*p+6*p*p);
      for(const [k,q] of [[1,p],[3,r*p+(1-r)*f3],[5,r*p+(1-r)*f5]]){
        $('#barra-'+k).style.width=(100*q)+'%';
        $('#errore-'+k).textContent=pct(q);
      }
      const delta=(1-r)*(p-f3)*100;
      $('#esito-rumore').textContent=Math.abs(delta)<1e-10?tr('I tre tassi coincidono.','All three rates agree.'):
        tr('Con tre fili il tasso di errore ','With three wires the error rate ')+(delta>0?tr('scende','decreases'):tr('sale','increases'))+tr(' di ',' by ')+Math.abs(delta).toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:6})+tr(' punti percentuali rispetto a un filo.',' percentage points compared with one wire.');
    }
    px.oninput=rx.oninput=update;
    $('#reset-rumore').onclick=()=>{px.value=fase?25:10;rx.value=fase?60:fig.dataset.comune;update()};
    update();
  }

  function qitPanel(en=false,exercise=false) {
    const t=(it,eng)=>en?eng:it;
    return `<figure class="wave codice rumore" id="qit-panel" lang="${en?'en':'it'}">
    <div class="stat"><span class="blue">M09 / ${t('MISURA','MEASUREMENT')}</span>
    <button id="qit-reset" type="button">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Scelta della base di misura','Choosing a measurement basis')}</h2>
    ${exercise ? `<label for="qit-pair">${t('Separazione dei segnali','Signal separation')} α</label>
    <select id="qit-pair">
      <option value="slides">${t('Pagina 2 · 53,13°','Page 2 · 53.13°')}</option>
      <option value="exercise">${t('Verifica · 60°','Exercise · 60°')}</option>
    </select>` : ''}
    <p><span id="qit-states">A = |0⟩, B = (3|0⟩ + 4|1⟩)/5.</span>
    ${t('Bob risponde A per la prima direzione della base, B per la seconda.','Bob guesses A for the first basis direction and B for the second.')}</p>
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
    const pair=el('pair');
    const signal=()=>pair?.value==='exercise' ? [.5,Math.sqrt(3)/2] : [.6,.8];
    const number=(x,n=2)=>x.toLocaleString(en?'en-US':'it-IT',{maximumFractionDigits:n});
    function update(){
      const p=+b.value/100, theta=+a.value*Math.PI/180;
      const [c,s]=signal();
      el('states').textContent=pair?.value==='exercise'
        ? 'A = |0⟩, B = (|0⟩ + √3|1⟩)/2.'
        : 'A = |0⟩, B = (3|0⟩ + 4|1⟩)/5.';
      const A=p*Math.cos(theta)**2, B=(1-p)*(s*Math.cos(theta)-c*Math.sin(theta))**2;
      const opt=.5*(1+Math.sqrt(1-4*p*(1-p)*c*c));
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
    if(pair) pair.onchange=update;
    el('best').onclick=()=>{
      const p=+b.value/100, [c,s]=signal();
      // The derivative vanishes at this maximum of the weighted success probability.
      a.value=Math.atan2(-2*c*s*(1-p),p+(s*s-c*c)*(1-p))*90/Math.PI;
      update();
    };
    el('reset').onclick=()=>{if(pair) pair.value='slides';b.value=50;a.value=0;update()};
    update();
  }


  function decayPanel(en=false) {
    const t=(it,eng)=>en?eng:it;
    return `<figure class="wave codice rumore" id="decay-panel" lang="${en?'en':'it'}">
    <div class="stat"><span class="blue">M10 / ${t('DECADIMENTO','DAMPING')}</span>
    <button id="decay-reset" type="button">${t('Ripristina','Reset')} ↺</button></div>
    <h2>${t('Decadimento dell’eccitazione','Excitation decay')}</h2>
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
    <h2>${t('Informazione acquisita da Bob','Information gained by Bob')}</h2>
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
    <h2>${t('Memoria necessaria per la compressione','Memory requirements for compression')}</h2>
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
    <h2>${t('Numero di coppie di Bell','Number of Bell pairs')}</h2>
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
      g('title').textContent=loss?t('Recupero dei bit dopo le cancellazioni','Bit recovery after erasures'):t('Misure singole e collettive','Individual and collective measurements');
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
    <h2>${t('Accesso al bit di parità','Access to the parity bit')}</h2>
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
    const names=cluster?[tr('Lati','Edges'),tr('Diagonali','Diagonals'),tr('Uno e tre','One vs three')]:[tr('Circuito','Circuit'),'Kernel',tr('Prodotto','Product')];
    return '<figure id="km-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M19 / '+(cluster?tr('GRUPPI','CLUSTERS'):'KERNEL')+'</span>'+
      '<button type="button" id="km-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (cluster?'<h2>'+tr('Le partizioni del quadrato','Partitions of the square')+'</h2><p>'+tr('Confronta i costi nello spazio del kernel di fedeltà. Ogni centro è la media delle caratteristiche del gruppo.','Compare costs in the feature space of the fidelity kernel. Each centroid is the mean of the feature vectors in its cluster.')+'</p>':
      '<h2>'+tr('Tre previsioni sulla diagonale','Three predictions on the diagonal')+'</h2><p>'+tr('Scegli il punto (t, t). A ogni variazione ricalcoliamo i coefficienti sui quattro vertici con etichette di parità.','Choose a point (t, t). Each time a setting changes, we refit the coefficients on the four vertices using their parity labels.')+'</p>')+
      slider('angle',tr('Angolo θ in gradi','Angle θ in degrees'),0,90,45)+
      (cluster?'':slider('input',tr('Coordinata t','Coordinate t'),0,100,50)+slider('lambda',tr('Penalità λ sulla somma','Penalty λ on the sum'),1,100,25))+
      '<div class="actions"><button type="button" class="btn ghost" id="km-first">'+(cluster?tr('Stati identici','Identical states'):tr('Angolo di 30°','Angle of 30°'))+'</button>'+
      '<button type="button" id="km-last" class="btn">'+(cluster?tr('Stati ortogonali','Orthogonal states'):tr('Vertice A','Vertex A'))+'</button></div>'+
      '<p class="scala">'+(cluster?tr('Somma delle distanze al quadrato, scala da 0 a 2','Sum of squared distances on a scale from 0 to 2'):tr('Punteggi, scala da 0 a 1','Scores on a scale from 0 to 1'))+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5.4em minmax(0,1fr) 5.3em"><span>'+name+'</span>'+
        '<div><i id="km-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="km-val'+i+'"></b></div>').join('')+
      '<p id="km-result" class="risposta" role="status"></p><figcaption>'+
      (cluster?tr('Le sette partizioni si distribuiscono in due divisioni per lati, una per diagonali e quattro con un punto isolato. I risultati si riferiscono al kernel esatto.','The seven partitions comprise two edge splits, one diagonal split and four splits with one isolated point. These results use the exact kernel.'):
      tr('Il circuito misura Z ⊗ Z. Il kernel usa le probabilità di ritorno ideali. La regressione sul prodotto del Modulo 18 restituisce t²/2.','The circuit measures Z ⊗ Z. The kernel uses ideal return probabilities. Product regression from Module 18 gives t²/2.'))+
      '</figcaption></figure>';
  }
  function bindKernel() {
    const g=id=>document.getElementById('km-'+id);
    const cluster=!g('lambda');
    const fmt=v=>(Math.abs(v)<1e-12?0:v).toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:5});
    function read(id,divisor=1) {
      const v=Number(g(id).value)/divisor;
      g(id+'-out').value=fmt(v);
      g(id).setAttribute('aria-valuetext',fmt(v));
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
        g('result').textContent=tr('Il peso di un lato è ','The edge weight is ')+fmt(q)+tr(' e quello di una diagonale è ',' and the diagonal weight is ')+fmt(q*q)+'. '+
          (angle===0?tr('Tutte le caratteristiche coincidono. La varianza è nulla e la frazione spiegata è indefinita.','All feature vectors coincide. The variance vanishes and the explained fraction is undefined.'):
          (angle===90?tr('Tutte le partizioni hanno lo stesso costo. ','All partitions have the same cost. '):tr('La divisione per lati ha il costo minimo. ','The edge partition has the lowest cost. '))+
          tr('La parità spiega il ','Parity explains ')+fmt(100*s/(4-s))+tr('% della varianza centrata.','% of the centered variance.'));
      } else {
        const t=read('input',100), lam=read('lambda',100), score=Math.sin(t*a)**2, c=1/(s*s+lam);
        show(0,score);show(1,c*s*score);show(2,t*t/2);
        g('result').textContent=tr('L’autovalore di parità è ','The parity eigenvalue is ')+fmt(s*s)+tr('. I coefficienti sono ','. The coefficients are ')+fmt(c)+tr(' volte il vettore delle etichette. ',' times the label vector. ')+
          (a===0?tr('Entrambi i punteggi sono nulli su tutto il quadrato.','Both the circuit and kernel scores vanish throughout the square.'):
          Math.abs(c*s-1)<1e-12?tr('Il circuito e il kernel concordano in tutto il quadrato.','The circuit and kernel agree throughout the square.'):
          tr('Il punteggio del kernel è quello del circuito moltiplicato per ','The kernel score equals the circuit score multiplied by ')+fmt(c*s)+'.');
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
    const names=policy?[tr('Azione 1','Action 1'),tr('Premio','Reward'),tr('Varianza','Variance')]:[tr('Inizio','Initial'),tr('Discesa','Ordinary'),tr('Naturale','Natural')];
    return '<figure id="vq-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M20 / '+(policy?tr('POLITICA','POLICY'):tr('GRADIENTE','GRADIENT'))+'</span>'+
      '<button type="button" id="vq-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (policy?'<h2>'+tr('Due azioni e un premio','Two actions and a reward')+'</h2><p>'+tr('L’azione 0 riceve un premio con probabilità 0,2 e l’azione 1 con probabilità 0,8. Varia il riferimento b per osservare la dispersione delle stime REINFORCE.','Action 0 earns a reward with probability 0.2 and action 1 with probability 0.8. Vary the baseline b to see how it affects the spread of REINFORCE estimates.')+'</p>':
      '<h2>'+tr('Un passo sui quattro vertici','One step on the four vertices')+'</h2><p>'+tr('Confronta le perdite dopo un passo ordinario e uno naturale, a partire dallo stesso angolo. La metrica del parametro condiviso vale 1/2.','Compare the losses after an ordinary gradient step and a natural gradient step from the same angle. The metric for the shared parameter is 1/2.')+'</p>')+
      slider('angle',tr('Angolo θ in gradi','Angle θ in degrees'),180,policy?60:45)+
      (policy?slider('epsilon',tr('Esplorazione ε','Exploration ε'),100,0)+slider('base',tr('Riferimento b','Baseline b'),100,35):
      slider('eta',tr('Passo η','Step size η'),400,20))+
      '<div class="actions"><button type="button" id="vq-first" class="btn ghost">'+(policy?tr('Politica ferma a 0°','Fix the policy at 0°'):tr('Passo η = 4','Step size η = 4'))+'</button>'+
      '<button type="button" id="vq-last" class="btn">'+(policy?tr('Riferimento ottimo','Optimal baseline'):tr('Minimo a 90°','Minimum at 90°'))+'</button></div>'+
      '<p class="scala">'+(policy?tr('Probabilità dell’azione 1, premio medio e varianza del gradiente, scala da 0 a 1','Probability of action 1, mean reward and gradient variance on a scale from 0 to 1'):tr('Perdita media sui quattro vertici, scala da 0 a 0,5','Mean loss over the four vertices on a scale from 0 to 0.5'))+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5.4em minmax(0,1fr) 5.3em"><span>'+name+'</span>'+
        '<div><i id="vq-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="vq-val'+i+'"></b></div>').join('')+
      '<p id="vq-result" class="risposta" role="status"></p><figcaption>'+
      (policy?tr('L’esplorazione sostituisce la politica con una scelta uniforme in una frazione ε delle prove. Il pulsante sceglie il riferimento migliore sulla griglia dei centesimi.','Exploration replaces the policy with a uniform choice in a fraction ε of trials. The button selects the best baseline on a grid with spacing 0.01.'):
      tr('I calcoli usano valori medi ideali e derivate rispetto ai radianti. L’angolo aggiornato può uscire dall’intervallo iniziale. La perdita si ripete ogni 180°.','The calculations use ideal expectations and derivatives with respect to angles in radians. An update may take the angle outside the initial interval. The loss repeats every 180°.'))+'</figcaption></figure>';
  }
  function bindVariational() {
    const g=id=>document.getElementById('vq-'+id), policy=!!g('base');
    const fmt=v=>(Math.abs(v)<1e-12?0:v).toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:5});
    function read(id,scale=1) {
      const v=Number(g(id).value)/scale;
      g(id+'-out').value=fmt(v);
      g(id).setAttribute('aria-valuetext',fmt(v));
      return v;
    }
    function show(i,value) {
      g('bar'+i).style.width=(value===null?0:Math.min(100,Math.max(0,value*(policy?100:200))))+'%';
      g('val'+i).textContent=value===null?tr('n.d.','N/A'):fmt(value);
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
        g('result').textContent=tr('La derivata del ritorno è ','The derivative of the return is ')+fmt(grad)+'. '+
          (!supported?tr('Una delle due azioni ha probabilità nulla. La formula logaritmica a due rami non è definita.','One action has zero probability. The two-branch log-derivative formula is undefined.'):
          dp===0?tr('La pendenza è nulla per entrambe le probabilità. Qualunque riferimento dà varianza zero.','Both probabilities have zero slope. Every baseline gives zero variance.'):
          tr('Il riferimento di varianza minima è ','The minimum-variance baseline is ')+fmt(.8-.6*p)+tr('. Il rimpianto atteso in 100 prove a politica fissa è ','. Expected regret over 100 trials with the policy held fixed is ')+fmt(100*(.8-j))+'.');
      }else{
        const eta=read('eta',100), score=Math.sin(a)**2;
        const df=deg%90===0?0:Math.sin(2*a);
        const grad=(score-1)*df;
        const ordinary=a-eta*grad, natural=a-2*eta*grad;
        [a,ordinary,natural].forEach((t,i)=>show(i,.5*Math.cos(t)**4));
        g('result').textContent=tr('In A il punteggio è ','At A the score is ')+fmt(score)+tr('. Le porte contribuiscono ciascuna per ','. Each gate contributes ')+fmt(df/2)+tr(' alla sua derivata. La derivata della perdita è ',' to its derivative. The loss derivative is ')+fmt(grad)+tr('. Gli angoli dopo il passo ordinario e quello naturale sono ','. The ordinary and natural steps give respective angles of ')+fmt(ordinary)+tr(' e ',' and ')+fmt(natural)+tr(' radianti.',' radians.');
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
    const names=iris?[tr('Accuratezza','Accuracy'),tr('Precisione','Precision'),tr('Richiamo','Recall')]:[tr('Angoli','Angles'),tr('Misure','Shots')];
    return '<figure id="gp-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M21 / '+(iris?'IRIS':tr('GRADIENTE','GRADIENT'))+'</span>'+
      '<button type="button" id="gp-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (iris?'<h2>'+tr('Una soglia per le due specie','A threshold for two species')+'</h2><p>'+tr('Il kernel assegna un fiore a virginica se il suo punteggio supera la soglia. Segui come cambiano le decisioni sui venti fiori del test, dieci per specie.','The kernel assigns a flower to virginica when its score exceeds the threshold. Follow the decisions on the twenty test flowers, ten of each species.')+'</p>'+
      slider('cut',tr('Soglia sul punteggio','Score threshold'),-60,40,0):
      '<h2>'+tr('La varianza del gradiente di parità','Variance of the parity gradient')+'</h2><p>'+tr('Ogni qubit ruota di un angolo indipendente e uniforme su un periodo. Stimiamo la derivata rispetto al primo angolo ripetendo S volte ciascuno dei due circuiti traslati.','Each qubit rotates through an independent angle drawn uniformly over one period. To estimate the derivative with respect to the first angle, we run each of the two shifted circuits S times.')+'</p>'+
      slider('n',tr('Qubit n','Qubits n'),2,14,8)+slider('s',tr('Misure per circuito S','Shots per circuit S'),1,8192,400))+
      '<div class="actions"><button type="button" id="gp-first" class="btn ghost">'+(iris?tr('Soglia −0,30','Threshold −0.30'):tr('12 qubit e 400 misure','12 qubits and 400 shots'))+'</button>'+
      '<button type="button" id="gp-last" class="btn">'+(iris?tr('Soglia −0,40','Threshold −0.40'):tr('Porta il rapporto sotto 1','Bring the ratio below 1'))+'</button></div>'+
      '<p class="scala">'+(iris?tr('Percentuali sul test. La classe positiva è virginica.','Test percentages with virginica as the positive class.'):tr('Quote percentuali della varianza totale della stima.','Percentage contributions to the total variance of the estimate.'))+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:6.4em minmax(0,1fr) 5em"><span>'+name+'</span>'+
        '<div><i id="gp-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="gp-val'+i+'"></b></div>').join('')+
      '<p id="gp-result" class="risposta" role="status"></p><figcaption>'+
      (iris?tr('La soglia prevista dal protocollo è zero. Le altre soglie servono a esplorare il test. Per valutare una soglia scelta qui occorrerebbe un nuovo campione indipendente.','The protocol sets the threshold at zero. Other thresholds let us explore the test data. Evaluating a threshold chosen here would require a new independent sample.'):
      tr('Il rapporto fra la varianza dovuta alle misure e quella dovuta agli angoli vale (2ⁿ − 1)/(2S). Il secondo pulsante imposta il minimo numero intero di prove che lo porta sotto uno.','The ratio of measurement variance to initialization variance is (2ⁿ − 1)/(2S). The second button sets the smallest integer shot count that brings the ratio below one.'))+'</figcaption></figure>';
  }
  function bindTrainability() {
    const g=id=>document.getElementById('gp-'+id), iris=!!g('cut');
    const fmt=(v,k=7)=>v.toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:k});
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
        g('result').textContent=tr('Veri positivi ','True positives ')+tp+tr(', falsi positivi ',', false positives ')+fp+tr(', veri negativi ',', true negatives ')+(10-fp)+tr(', falsi negativi ',', false negatives ')+(10-tp)+tr('. Il fiore 101, con punteggio −0,27429 circa, viene classificato come ','. Flower 101, with a score of about −0.27429, is classified as ')+(scores[17]>cut?'virginica.':'versicolor.');
      }else{
        const n=read('n'), s=read('s');
        const v=2**(-n), w=(1-v)/(2*s);
        show(0,v/(v+w));
        show(1,w/(v+w));
        g('result').textContent=tr('La varianza fra inizializzazioni è ','The variance across initializations is ')+fmt(v)+tr('. Le misure aggiungono in media ','. Measurements add an average of ')+fmt(w)+tr(', per un totale di ',', giving a total of ')+fmt(v+w)+tr('. Il rapporto vale ','. The ratio is ')+fmt(w/v,5)+tr('. Per queste due serie servono ','. The two sets of shots require ')+fmt(2*s)+tr(' preparazioni.',' preparations.');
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
    const labels=phase?['P(+)','P(A | +)','P(A | −)']:[tr('Locale','Local'),tr('Ideale','Ideal'),tr('Diretta','Direct'),tr('Corretta','Corrected')];
    function range(key,label,min,max,step,value) {
      return '<label for="qp-'+key+'">'+label+'<output id="qp-out-'+key+'" for="qp-'+key+'"></output></label>'+
        '<input type="range" id="qp-'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">';
    }
    return '<figure id="qp-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M24 / '+(phase?tr('STIMA DELLA FREQUENZA','FREQUENCY ESTIMATION'):tr('CANALE DI PAULI','PAULI CHANNEL'))+'</span>'+
      '<button type="button" id="qp-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (phase?'<h2>'+tr('La prossima misura della rotazione','The next measurement of the rotation')+'</h2><p>'+tr('Le frequenze candidate sono π/3 per A e 2π/3 per B, in radianti per unità di tempo. Prepariamo lo stato più. Al tempo due proviamo a misurare prima X e poi Y su due preparazioni distinte, partendo ogni volta dalla stessa probabilità di A.','The candidate frequencies are π/3 for A and 2π/3 for B in radians per unit time. Prepare the plus state. At time two, compare X and Y measurements on separate preparations, starting from the same prior probability of A.')+'</p>'+
        range('time',tr('Tempo di evoluzione','Evolution time'),1,3,1,2)+range('prior',tr('Probabilità iniziale di A','Prior probability of A'),1,99,1,90)+
        '<div class="actions"><button type="button" id="qp-axis" class="btn ghost">'+tr('Misura X','Measure X')+'</button></div>':
        '<h2>'+tr('La precisione della stima di p','Precision of the estimate of p')+'<sub>Z</sub></h2><p>'+tr('I pesi di I, X, Y e Z sono 0,70, 0,15, 0,05 e 0,10. Ripartiamo gli usi in tre gruppi uguali per le sonde locali. Ogni coppia di Bell attraversa il canale con un solo qubit, mentre il riferimento può subire un errore Z indipendente.','The weights of I, X, Y and Z are 0.70, 0.15, 0.05 and 0.10. Local probes divide the channel uses into three equal groups. One qubit of each Bell pair traverses the channel while the reference may undergo an independent Z error.')+'</p>'+
        range('total',tr('Usi del canale','Channel uses'),300,6000,300,1200)+range('noise',tr('Errore di memoria','Memory error'),0,45,1,3)+
        '<div class="actions"><button type="button" id="qp-clear" class="btn ghost">'+tr('Azzera il rumore','Remove noise')+'</button></div>')+
      '<p class="scala" id="qp-scale"></p>'+
      labels.map((label,i)=>'<div class="barra-errore" style="grid-template-columns:5em minmax(0,1fr) 5.2em">'+
        '<span>'+label+'</span><div><i id="qp-bar'+i+'" style="background:var(--'+['blue','gold','fg','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="qp-val'+i+'"></b></div>').join('')+
      '<p class="risposta" role="status" id="qp-result"></p><figcaption>'+
      (phase?tr('La prima barra dà la probabilità di un segno positivo. Le altre due danno il peso di A dopo ciascuno dei due possibili esiti. Il simulatore confronta singole misure alternative.','The first bar gives the probability of a positive sign. The other two give the posterior probability of A for each possible outcome. The simulation compares alternative single measurements.'):
       tr('Le barre indicano la radice dell’errore quadratico medio rispetto a 0,10. Le ultime due usano la stessa memoria rumorosa. La correzione presuppone che la probabilità di errore sia nota. La pagina 52 tratta il costo di stimarla.','The bars show the root mean squared error relative to 0.10. The last two use the same noisy memory. Correction assumes that the error probability is known. Page 52 examines the cost of estimating it.'))+
      '</figcaption></figure>';
  }

  function bindProcessPanel() {
    const g=id=>document.getElementById('qp-'+id), phase=!!g('time');
    const fmt=(v,k=5)=>v.toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:k});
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
        g('axis').dataset.axis=axis;
        g('axis').textContent=axis==='Y'?tr('Misura X','Measure X'):tr('Misura Y','Measure Y');
        g('scale').textContent=tr('Misura di ','Measuring ')+axis+tr(' al tempo ',' at time ')+n+tr('. Probabilità da 0 a 1.','. Probabilities range from 0 to 1.');
        g('result').textContent='P(+ | A) = '+fmt(a)+'. P(+ | B) = '+fmt(b)+'. '+
          (Math.abs(a-b)<1e-12?tr('Entrambi gli esiti lasciano invariato il peso di A.','Either outcome leaves the probability of A unchanged.'):
           Math.abs(a-b)>.999999?tr('Ogni segno identifica una delle due frequenze.','Each sign identifies one of the two frequencies.'):
           tr('Un segno positivo favorisce ','A positive sign favors ')+(a>b?'A':'B')+tr('. Un segno negativo favorisce ','. A negative sign favors ')+(a>b?'B':'A')+'.');
      } else {
        const z=.10+.60*r, identity=.70-.60*r;
        const variance=((1-r)**2*z+r*r*identity)/(1-2*r)**2-.01;
        values=[.35625/n,.09/n,z*(1-z)/n+(.60*r)**2,variance/n].map(Math.sqrt);
        scale=Math.ceil(Math.max(...values)*100)/100;
        g('scale').textContent=tr('RMSE teorico, scala da 0 a ','Theoretical RMSE on a scale from 0 to ')+fmt(scale)+'.';
        g('result').textContent=tr('Frequenza attesa di Z = ','Expected Z frequency = ')+fmt(z)+tr('. Distorsione diretta = ','. Bias of the direct estimate = ')+fmt(.60*r)+'. '+
          tr('Fra la stima corretta e quella locale è più precisa ','The more precise of the corrected and local estimates is ')+(values[3]<values[0]?tr('la corretta.','the corrected one.'):tr('la locale.','the local one.'));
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
    const labels=spins?[tr('Miscela','Mixture'),tr('Prodotto','Product'),tr('Media','Mean')]:[tr('Solo XX','XX only'),tr('Tre basi','Three bases'),tr('Ombra','Shadow')];
    function slider(id,title,max,step,v,min=0) {
      return '<label for="qs-'+id+'">'+title+'<output id="qs-out-'+id+'" for="qs-'+id+'"></output></label>'+
        '<input type="range" id="qs-'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'">';
    }
    return '<figure id="qs-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M23 / '+(spins?tr('QUATTRO SPIN','FOUR SPINS'):tr('STIMA DI XX','ESTIMATING XX'))+'</span>'+
      '<button type="button" id="qs-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (spins?'<h2>'+tr('La scelta delle basi per riconoscere tre sorgenti','Choosing bases to distinguish three sources')+'</h2><p>'+tr('Le sorgenti sono equiprobabili. Un disaccordo in Z identifica il prodotto di quattro stati più. Una parità negativa in X identifica la miscela. Negli altri casi si sceglie GHZ.','The sources are equally likely. A mismatch in Z identifies the product of four plus states. Negative X parity identifies the mixture. In all other cases choose GHZ.')+'</p>'+
        slider('total',tr('Copie disponibili','Available copies'),20,1,4,1)+slider('z',tr('Copie misurate in Z','Copies measured in Z'),4,1,1):
        '<h2>'+tr('La precisione della stima di XX','Precision of the XX estimate')+'</h2><p>'+tr('La sorgente emette Φ⁻ con probabilità p e Φ⁺ negli altri casi. Confronta la dispersione delle medie quando tutte le copie, un terzo delle copie o una frazione casuale servono a stimare XX.','The source emits Φ⁻ with probability p and Φ⁺ otherwise. Compare the spread of the means when all copies, one third of them or a random fraction contribute to estimating XX.')+'</p>'+
        slider('total',tr('Copie disponibili','Available copies'),9000,90,900,90)+slider('p',tr('Probabilità p','Probability p'),100,1,10))+
      '<div class="actions"><button type="button" id="qs-try" class="btn ghost">'+(spins?tr('Minimizza il rischio','Minimize risk'):tr('Miscela uniforme','Equal mixture'))+'</button></div>'+
      '<p class="scala">'+(spins?tr('Probabilità di errore, da 0 a 100%. Per GHZ la regola è sempre corretta.','Error probability from 0 to 100%. The rule always identifies GHZ correctly when GHZ is the source.'):tr('Errore standard della media, da 0 a 0,32.','Standard error of the mean from 0 to 0.32.'))+'</p>'+
      labels.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5em minmax(0,1fr) 5.5em"><span>'+name+'</span>'+
        '<div><i id="qs-bar'+i+'" style="background:var(--'+['blue','gold','mint'][i]+')"></i></div>'+
        '<b style="grid-column:3" id="qs-val'+i+'"></b></div>').join('')+
      '<p id="qs-result" class="risposta" role="status"></p><figcaption>'+
      (spins?tr('Per k copie in Z e ℓ copie in X le probabilità di confondere la miscela e il prodotto con GHZ sono rispettivamente 2⁻ˡ e 8⁻ᵏ. Il rischio medio comprende tutte e tre le sorgenti.','For k copies in Z and ℓ copies in X, the probabilities of mistaking the mixture and the product state for GHZ are 2⁻ˡ and 8⁻ᵏ, respectively. Mean risk covers all three sources.'):
       tr('Le tre barre usano varianze teoriche. Nelle basi locali casuali ogni riga XX contribuisce con nove volte il prodotto dei segni. Le altre righe contribuiscono con zero e restano disponibili per stime diverse.','All bars use theoretical variances. With random local bases, each XX row contributes nine times the product of the signs. Other rows contribute zero and remain available for other estimates.'))+
      '</figcaption></figure>';
  }

  function bindStatePanel() {
    const g=id=>document.getElementById('qs-'+id), spins=!!g('z'), id=spins?'z':'p';
    const fmt=(v,k=5)=>v.toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:k});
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
        g('val'+i).textContent=spins?(v>0&&v<.000001?tr('<0,0001%','<0.0001%'):fmt(100*v,4)+'%'):fmt(v);
      });
      g('result').textContent=spins?tr('Copie in Z = ','Copies in Z = ')+k+tr('. Copie in X = ','. Copies in X = ')+(n-k)+tr('. Successo medio = ','. Mean success = ')+fmt(100*(1-values[2]),4)+'%.':
        tr('Media di XX = ','Mean XX = ')+fmt(m)+tr('. Con tre basi si usano ','. With three bases we use ')+(n/3)+tr(' coppie XX. Con le basi casuali se ne attendono ',' XX pairs. With random bases we expect ')+(n/9)+'.';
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
    const names=compare?[tr('Base Z','Z basis'),tr('Parità X','X parity'),tr('Base X','X basis'),tr('Inversa','Inverse'),tr('Ottima','Optimal')]:['00','01','10','11'];
    return '<figure id="bm-panel" class="wave codice rumore">'+
      '<div class="stat"><span class="blue">M22 / '+(compare?tr('MISURA','READOUT'):tr('GENERATORE','GENERATOR'))+'</span>'+
      '<button type="button" id="bm-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (compare?'<h2>'+tr('Lo stato puro e la miscela','The pure state and the mixture')+'</h2><p>'+tr('Le sorgenti sono equiprobabili e si dispone di una copia. Il circuito prepara lo stato puro con ampiezze reali non negative. La miscela estrae una stringa con le stesse probabilità nella base di calcolo.','We receive one copy from two equally likely sources. The circuit prepares a pure state with nonnegative real amplitudes. The mixture draws a string with the same computational-basis probabilities.')+'</p>':
      '<h2>'+tr('Le quattro probabilità del circuito','The four circuit probabilities')+'</h2><p>'+tr('Il primo bit è equo. La CNOT copia il primo bit sul secondo se il secondo era zero, lo inverte altrimenti. Varia la probabilità di inversione e confronta le frequenze con quelle dell’archivio.','The first bit is fair. The CNOT writes a copy of the first bit on the second wire if the second bit was zero and its complement otherwise. Vary the flip probability and compare the frequencies with the data.')+'</p>')+
      '<label for="bm-q">'+tr('Probabilità di inversione q','Flip probability q')+'<output id="bm-out" for="bm-q"></output></label>'+
      '<input type="range" id="bm-q" min="0" max="1000" step="1" value="'+(compare?100:500)+'">'+
      '<div class="actions"><button type="button" id="bm-first" class="btn ghost">'+(compare?tr('Stato di Bell','Bell state'):tr('Primo passo di discesa','First descent step'))+'</button>'+
      '<button type="button" id="bm-target" class="btn">'+tr('Archivio con q = 0,10','Data with q = 0.10')+'</button></div>'+
      '<p class="scala">'+(compare?tr('Probabilità di riconoscere la sorgente, da 0 a 100%.','Probability of identifying the source from 0 to 100%.'):tr('Probabilità di ciascuna stringa, da 0 a 100%.','Probability of each string from 0 to 100%.'))+'</p>'+
      names.map((name,i)=>'<div class="barra-errore" style="grid-template-columns:5em minmax(0,1fr) 5.5em"><span>'+name+'</span>'+
        '<div><i id="bm-bar'+i+'" style="background:var(--'+(compare?['blue','blue','gold','gold','mint'][i]:['blue','gold','gold','blue'][i])+')"></i></div>'+
        '<b style="grid-column:3" id="bm-val'+i+'"></b></div>').join('')+
      '<p id="bm-result" class="risposta" role="status"></p><figcaption>'+
      (compare?tr('La parità conserva il solo prodotto dei segni, mentre la lettura completa in base X conserva entrambi i segni. Il circuito inverso riconosce lo stato puro al ritorno in 00. La misura ottima usa il limite di Helstrom.','Parity retains only the product of the signs, while a full X readout retains both. The inverse circuit selects the pure state on a return to 00. The optimal measurement attains the Helstrom bound.'):
      tr('La MMD² usa il kernel di uguaglianza. Il primo passo parte sempre da π/2, con passo unitario e derivata esatta. Il cursore arrotonda q al millesimo più vicino.','MMD² uses the equality kernel. The first step always starts at π/2 with unit step size and the exact derivative. The slider rounds q to the nearest thousandth.'))+'</figcaption></figure>';
  }
  function bindBornMachine() {
    const g=id=>document.getElementById('bm-'+id), compare=!!g('bar4');
    const fmt=(v,k=5)=>v.toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:k});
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
      g('result').textContent=tr('Angolo φ = ','Angle φ = ')+fmt(phi)+' rad. '+(compare?
        tr('Per lo stato puro, ++ ha probabilità ','For the pure state, ++ has probability ')+fmt(plus)+tr(' e −− ha probabilità ',' and −− has probability ')+fmt(minus)+tr('. Per la miscela ciascuna coppia ha probabilità 0,25 in base X. Alla lettura −− conviene scegliere ','. For the mixture, each pair has probability 0.25 in the X basis. On reading −− choose ')+(minus>.25?tr('lo stato puro.','the pure state.'):tr('la miscela.','the mixture.')):
        tr('Correlazione ','Correlation ')+fmt(1-2*q)+tr('. Distanza di variazione totale ','. Total variation distance ')+fmt(Math.abs(q-.1))+'. MMD² = '+fmt((q-.1)**2,6)+tr('. Il successo ottimo nel distinguere queste stringhe dall’archivio con sorgenti equiprobabili è ','. With equal priors, the optimal probability of distinguishing these strings from the data is ')+fmt(50*(1+Math.abs(q-.1)))+'%.');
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
      '<div class="stat"><span class="blue">M18 / '+(inverse?'HHL':tr('AMPIEZZE','AMPLITUDES'))+'</span>'+
      '<button type="button" id="enc-reset">'+tr('Ripristina ↺','Reset ↺')+'</button></div>'+
      (inverse?'<h2>'+tr('Il ramo di successo di HHL','The success branch of HHL')+'</h2><p>'+tr('Risolviamo il sistema diagonale con autovalori 4 e 1 e termine noto (1, b)ᵀ. L’indicatore seleziona la soluzione.','We solve a diagonal system with eigenvalues 4 and 1 and right-hand side (1, b)ᵀ. The flag selects the solution.')+'</p>'+
        slider('b',tr('Seconda componente b','Second component b'),-4,4,1)+slider('c',tr('Costante C in centesimi','Constant C in hundredths'),1,100,100)+
        '<div class="actions"><button type="button" class="btn ghost" id="enc-half">'+tr('Imposta C = 0,5','Set C = 0.5')+'</button><button type="button" class="btn" id="enc-neg">'+tr('Inverti b','Reverse the sign of b')+'</button></div>'+
        '<p class="scala">'+tr('Probabilità esatte nel circuito ideale','Exact probabilities in the ideal circuit')+'</p>'+
        bar(0,tr('Successo','Success'))+bar(1,'P(0 | succ.)')+bar(2,'P(1 | succ.)'):
        '<h2>'+tr('La fase relativa e la misura','Relative phase and measurement')+'</h2><p>'+tr('Il vettore di partenza è s · (3, 4e','The initial vector is s · (3, 4e')+'<sup>iφ</sup>'+tr(')ᵀ. Confronta le probabilità degli esiti positivi di X, Y e Z dopo la normalizzazione.',')ᵀ. Compare the probabilities of positive X, Y and Z outcomes after normalization.')+'</p>'+
        slider('s',tr('Scala s','Scale s'),1,10,1)+slider('angle',tr('Fase φ in gradi','Phase φ in degrees'),-180,180,0)+
        '<div class="actions"><button type="button" class="btn ghost" id="enc-imag">'+tr('Fase di 90°','Phase of 90°')+'</button><button type="button" class="btn" id="enc-sign">'+tr('Fase di 180°','Phase of 180°')+'</button></div>'+
        '<p class="scala">'+tr('Probabilità dell’esito +1 nelle tre basi','Probability of outcome +1 in each basis')+'</p>'+
        bar(0,'P(X+)')+bar(1,'P(Y+)')+bar(2,'P(Z+)'))+
      '<p class="risposta" role="status" id="enc-result"></p>'+
      '<figcaption>'+(inverse?tr('Le ultime due barre sono condizionate al successo. Cambiando C si modifica il numero medio di tentativi. Le probabilità condizionate dipendono solo dal termine noto.','The last two bars are conditional on success. Changing C affects the expected number of attempts. The conditional probabilities depend only on the right-hand side for this system.'):
      tr('Le tre barre riguardano misure su copie distinte. La fase è convertita in radianti prima di calcolare il seno e il coseno. La scala rimane esterna al qubit.','Each bar represents measurements on separate copies. The phase is converted to radians before evaluating the sine and cosine. The scale is kept outside the qubit.'))+'</figcaption></figure>';
  }
  function bindEncoding() {
    const g=id=>document.getElementById('enc-'+id);
    const inverse=g('panel').dataset.mode==='inverse';
    const fmt=(v,n=4)=>(Math.abs(v)<1e-12?0:v).toLocaleString(tr('it-IT','en-US'),{maximumFractionDigits:n});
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
        g('result').textContent='C = '+fmt(c)+tr('. La soluzione (1/4, ','. The solution (1/4, ')+fmt(b)+tr(')ᵀ ha norma ',')ᵀ has norm ')+fmt(Math.sqrt(w2))+
          tr('. La media di X nello stato accettato è ','. The expectation of X in the accepted state is ')+fmt(b/(2*w2))+tr('. Tentativi medi per successo ','. Mean attempts per success ')+fmt(1/success,2)+'.';
      } else {
        const s=read('s'), phase=read('angle')*Math.PI/180;
        const mx=.96*Math.cos(phase), my=.96*Math.sin(phase);
        display(0,(1+mx)/2);
        display(1,(1+my)/2);
        display(2,.36);
        g('result').textContent=tr('La norma iniziale è ','The initial norm is ')+fmt(5*s)+tr('. Le medie di X, Y e Z valgono rispettivamente ','. The expectations of X, Y and Z are ')+
          fmt(mx)+', '+fmt(my)+tr(' e −0,28.',' and −0.28, respectively.');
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
      g('noise').setAttribute('aria-valuetext',pct(q));
      g('prior').setAttribute('aria-valuetext',pct(p));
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
      '<h2>'+t('Bilancio delle coppie di Bell','Bell pair budget')+'</h2>'+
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
  let english=false;
  const tr=(it,en)=>english?en:it;
  const enModule=m=>href(m)+'/en';
  const enLesson=l=>lesson(l)+'/en';
  const enSlides=(m,p)=>path(m.inglese.pdf)+'#page='+p;
  const enTitle=({m,l})=>m.inglese.lezioni[l.id].titolo;
  const englishCrumb=(...pieces)=>`<div class="crumb"><a href="#corso/en">Course</a> / ${pieces.join(' / ')}</div>`;
  const changeLang=(url,en)=>`<a class="lang-link" lang="${en?'en':'it'}" hreflang="${en?'en':'it'}" href="${url}">${en?'English':'Italiano'} →</a>`;
  const pageHeading=(text,url)=>`<div class="qml-head"><p class="kicker">${text}</p>${changeLang(url,!english)}</div>`;
  const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function englishModule(m,anchor) {
    const n=m.numero, doc=m.inglese, url=enModule(m);
    const jump=(c,i)=>`<a href="${url}/${i}" title="${doc.parti[i]}" aria-label="${doc.parti[i]}">${c.codice}</a>`;
    const topicLink=l=>`<a class="topic" href="${enLesson(l)}"><span class="num">${l.id.split('.')[1]}</span>
      <strong>${doc.lezioni[l.id].titolo}</strong><small>${range(l.da,l.a)}</small>${arrow}</a>`;
    const chapter=(c,i)=>`<section id="parte-${i}" class="chapter">
      <h3><small>CHAPTER ${c.codice}</small>${doc.parti[i]}</h3>
      <div>${m.lezioni.filter(l=>l.da>=c.inizio && l.da<(m.parti[i+1]?.inizio || Infinity)).map(topicLink).join('')}</div>
    </section>`;
    const position=moduli.indexOf(m);
    const adjacent=item=>item ? [enModule(item),item.inglese.titolo] : ['#qml/en','QML study guide'];
    return `${englishCrumb(trackCrumb(m),'<a href="#qml/en/'+n+'">QML</a>','<b>'+n+'</b>')}
      <div class="intro">${pageHeading('Module '+n+' · '+m.edizione,href(m)+anchor)}
      <h1>${doc.titolo}</h1>
      <p class="lead">${m.qml.en}</p>
      <div class="actions">${slides(m,1,'English slides','btn')}
        ${link(pdf(m),'Italian slides','btn ghost')}
        ${link(tex(m,'_en'),'TeX source','btn ghost')}
        <a href="${enLesson(m.lezioni[0])}">First lesson →</a>
        ${m.qml.esperimenti.map(a=>`<a href="${enLesson(a)}">${a.en} →</a>`).join('')}
        ${link(path('Slide/Modulo_'+n+'/Modulo_'+n+'_en.ipynb'),'Notebook EN')}
        ${link(path('Slide/Modulo_'+n+'/Modulo_'+n+'.ipynb'),'Notebook IT')}
      </div>
      <details class="indice-pdf"><summary>Chapters in the PDF</summary>
        ${m.capitoli.map(c=>`<a class="topic" href="${enSlides(m,c.inizio)}" target="_blank" rel="noopener">
          <span class="num">${c.codice}</span><strong>${doc.titoli[c.inizio-1]}</strong><small>p. ${c.inizio}</small>${arrow}</a>`).join('')}
        <p>${link(enSlides(m,m.pagine),doc.titoli[m.pagine-1]+' · p. '+m.pagine)}</p>
      </details></div>
      ${section('Lesson index',m.lezioni.length+' lessons · '+m.pagine+' pages')}
      <div class="tabs">${m.parti.map(jump).join('')}</div>${m.parti.map(chapter).join('')}
      ${foot(adjacent(moduli[position-1]),adjacent(moduli[position+1]))}`;
  }

  function englishLesson({m,l}) {
    const doc=m.inglese, entry=doc.lezioni[l.id], [prompt,answer]=entry.verifica;
    const pos=topics.findIndex(t=>t.l===l);
    const neighbor=t=>t ? [enLesson(t.l),enTitle(t)] : null;
    const slidesList=doc.titoli.slice(l.da-1,l.a).map((t,i)=>
      `<a class="topic" target="_blank" rel="noopener" href="${enSlides(m,l.da+i)}">
        <span class="num">${l.da+i}</span><strong>${escapeText(t)}</strong>${arrow}</a>`).join('');
    const author=item=>item.autori.replace(' e ',' and ');
    return `${englishCrumb('<a href="#qml/en/'+m.numero+'">QML</a>','<a href="'+enModule(m)+'">Module '+m.numero+'</a>','<b>'+l.id+'</b>')}
      <div class="intro">${pageHeading(doc.titolo+' · '+range(l.da,l.a),lesson(l))}
      <h1>${entry.titolo}</h1>
      <div class="actions">${slides(m,l.da,'Open at page '+l.da,'btn')}
        ${link(pdf(m,l.da),'Italian slides, p. '+l.da,'btn ghost')}
        <button id="segnalibro" class="btn ghost"></button></div>
      <span class="hint" id="conferma" role="status"></span></div>
      <div class="split"><div>
        <section><h2>Check your understanding</h2><p>${escapeText(prompt)}</p>
          <details><summary>Worked solution</summary><p>${escapeText(answer)}</p></details></section>
        ${qmlPanel(l)}
        <section><h2>Lesson slides</h2>${slidesList}</section>
      </div><aside><section><h2>Reading</h2>
        ${citations('Core reading',l.letture,l)}${citations('Further reading',l.approfondimenti,l)}
        ${l.letture.length+l.approfondimenti.length ? '<p class="hint">Page numbers refer to the print editions.</p>':'<p>The course slides are the main reference for this lesson.</p>'}
        ${l.fonte?'<p class="cite">'+link(l.fonte.url,author(l.fonte)+' · Original source')+'</p>':''}
        ${l.articolo?'<p class="cite">'+link('https://arxiv.org/abs/'+l.articolo.arxiv,author(l.articolo)+' · arXiv '+l.articolo.arxiv)+'</p>':''}
        <p class="actions"><a href="#libri/en">Bibliography →</a></p></section></aside></div>
      ${foot(neighbor(topics[pos-1]) || [enModule(m),doc.titolo],neighbor(topics[pos+1]) || ['#qml/en/exercises','Exercises and solutions'])}`;
  }

  const qmlModules = moduli.filter(m=>m.qml);
  const qmlCrumb = m=>m.qml ? ['<a href="#qml/it/'+m.numero+'">QML</a>'] : [];
  function qmlPage(en,part) {
    const lang=en?'en':'it', other=en?'it':'en';
    const target=['square','bell','exercises',...qmlModules.map(q=>String(q.numero))].includes(part)?'/'+part:'';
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
          <a href="${en?enModule(m):href(m)}">${tr('Indice delle lezioni','Lesson index')} →</a>
        </div>
        <div><p>${data[lang]}</p>
          <div class="links"><small>${tr('Simulatori','Simulations')}</small>
          ${data.esperimenti.map(a=>`<a href="${en?enLesson(a):lesson(a)}">${a[lang]} →</a>`).join('')}</div>
          <details${part==='exercises'?' open':''}><summary>${data.esercizi.length} ${tr('esercizi con soluzione','exercises with solutions')}</summary>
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
      ${courseCrumb('<a href="'+coursePage('moduli')+'">'+tr('Moduli','Modules')+'</a>','<b>17–24</b>')}
      <div class="intro">
        <div class="qml-head"><span class="kicker">${tr('Percorso di studio','Study guide')}</span>
          <a href="#qml/${other}${target}" lang="${other}">${tr('English guide','Guida italiana')} →</a></div>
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


  const coursePage=(slug,en=english)=>'#'+slug+(en?'/en':'');
  const courseCrumb=(...pieces)=>(english?englishCrumb:crumb)(...pieces);
  const titleOf=(m,en=english)=>en?m.inglese.titolo:m.titolo;
  const titleFor=(m,l,en=english)=>en?enTitle({m,l}):l.titolo;
  const authors=(b,en=english)=>en && b.authors ? b.authors : b.autori;
  const edition=b=>english && b.edition ? b.edition : b.edizione;
  // La pagina iniziale, il programma e la ricerca condividono la stessa suddivisione.
  const tracks = [
    {id:'qc', title:'Quantum Computing', first:1, last:8,
      alt:['Fronti d’onda di due fenditure e profilo dell’intensità sullo schermo.',
           'Wavefronts from two slits and the intensity profile on the screen.'],
      intro:['Nell’esperimento della doppia fenditura la probabilità di rivelare una particella in un punto dello schermo dipende dalla fase relativa fra i due cammini. Ritroviamo la stessa interferenza nei circuiti, dove la scelta delle porte determina quali esiti diventano più probabili.',
             'In the double-slit experiment, the probability of detecting a particle depends on the relative phase between the two paths. The same interference occurs in circuits, where the choice of gates determines which outcomes become more likely.'],
      link:['Interferenza di due onde','Interference of two waves'], lesson:'M1.08'},
    {id:'qi', title:'Quantum Information', first:9, last:16,
      alt:['Coppia di Bell. I due stati ridotti si trovano al centro delle rispettive sfere di Bloch.',
           'Bell pair. Each reduced state lies at the center of its Bloch sphere.'],
      intro:['Misurando nella base di calcolo uno dei due qubit della coppia di Bell in figura, otteniamo 0 oppure 1 con la stessa probabilità. Se misuriamo anche l’altro qubit nella stessa base, ritroviamo sempre il primo risultato. Lo studio di queste correlazioni permette di quantificare le risorse necessarie per comunicare.',
             'Measuring either qubit of the Bell pair shown here in the computational basis gives 0 or 1 with equal probability. Measuring the other qubit in the same basis always gives the same result. These correlations help us study the resources needed for communication.'],
      link:['Concentrazione dell’entanglement','Entanglement concentration'], lesson:'M13.12'},
    {id:'qml', title:'Quantum Machine Learning', first:17, last:24,
      alt:['Superficie f(x,y) = xy/2. Ai vertici del quadrato i cerchi indicano i valori positivi e i rombi quelli negativi.',
           'Surface f(x,y) = xy/2. At the corners of the square, circles mark positive values and diamonds mark negative ones.'],
      intro:['Associamo a ogni rivelatore un segno, +1 oppure −1. Ai vertici del quadrato, la funzione f(x, y) = xy/2 separa le coppie di segni uguali da quelle di segni opposti. Su questi stessi dati confrontiamo le previsioni di un circuito quantistico con quelle di un modello classico.',
             'Each detector returns a sign, +1 or −1. At the corners of the square, the function f(x, y) = xy/2 separates pairs of equal signs from pairs of opposite signs. We use the same data to compare the predictions of a quantum circuit and a classical model.'],
      link:['La parità sul quadrato','Parity on the square']}
  ].map(t=>({...t, theme:'area-'+t.id, modules:moduli.filter(m=>m.numero>=t.first && m.numero<=t.last),
              interval:pad(t.first)+'–'+pad(t.last)}));
  const trackURL=(t,en=english)=>'#moduli/'+(en?'en':'it')+'/'+t.id;
  const trackFor=m=>tracks.find(t=>t.modules.includes(m));
  const trackCrumb=m=>`<a href="${trackURL(trackFor(m))}" lang="en">${trackFor(m).title}</a>`;
  const trackArt=t=>`<img width="368" height="168" src="sito/${t.id}.svg" alt="${tr(...t.alt)}">`;
  const trackLabel=t=>`<span class="track-label">${tr('Moduli','Modules')} ${t.interval}</span>`;
  const trackName=t=>`<h2 lang="en" id="area-${t.id}">${t.title}</h2>`;
  const exampleURL=t=>t.lesson?coursePage('lezione/'+t.lesson):'#qml/'+tr('it','en')+'/square';
  const moduleLink=m=>english?enModule(m):href(m);
  function trackCover(t) {
    return `<section class="track ${t.theme}" aria-labelledby="area-${t.id}">
      <a class="cover" href="${trackURL(t)}">
        <div>${trackLabel(t)}${arrow}</div>
        ${trackName(t)}
        ${trackArt(t)}
      </a>
      ${t.modules.map(m=>`<a class="track-module" href="${moduleLink(m)}">
        <span class="num">${pad(m.numero)}</span><strong>${titleOf(m)}</strong>${arrow}</a>`).join('')}
    </section>`;
  }
  function trackNav() {
    return `<div class="track-nav">${tracks.map(t=>`<a class="${t.theme}" href="${trackURL(t)}">
        <small>${t.interval}</small><span lang="en">${t.title}</span>${arrow}</a>`).join('')}</div>`;
  }
  function home() {
    return `<div class="hero"><div>
      ${pageHeading(tr('Pagina didattica non ufficiale','Unofficial course page'),coursePage('corso',!english))}
      <h1>Quantum ${tr('e','and')}<br><span>post-quantum</span><br>computing</h1>
      <p class="lead">${tr('Il corso si articola in tre percorsi. Attraverso esempi svolti, esercizi e letture si passa dalla previsione del moto di una particella all’apprendimento di un processo quantistico.',
      'The three parts of the course use worked examples, exercises and readings to take students from predicting the motion of a particle to learning how a quantum process transforms a state.')}</p>
      <div class="actions"><a class="btn" href="${moduleLink(moduli[0])}">${tr('Inizia dal modulo 01','Start with Module 01')} →</a>
      ${english?slides(moduli[0],1,'Open the slides','btn ghost'):link(pdf(moduli[0]),'Apri le slide','btn ghost')}</div>
      ${saved?`<p class="actions"><a href="${savedEN?enLesson(saved.l):lesson(saved.l)}">${tr('Riprendi','Resume')} · <span lang="${savedEN?'en':'it'}">${titleFor(saved.m,saved.l,savedEN)}</span> →</a></p>`:''}
      </div>
      <a class="bloch" href="${coursePage('lezione/M2.29')}" aria-label="${tr('Sfera di Bloch. Apri il simulatore delle misure di Pauli','Bloch sphere. Open the Pauli measurement simulator')}">
        <img src="sito/bloch.svg" width="520" height="360" alt="${tr('Sfera di Bloch con il vettore di uno stato puro e le sue coordinate angolari.','Bloch sphere with a pure state vector and its angular coordinates.')}">
      </a></div>
      <div class="outline-top">
        <p class="kicker">${tr('Programma del corso','Course outline')}</p>
        <a href="${coursePage('moduli')}">${moduli.length}${tr(' moduli · ',' modules · ')}${topics.length}${tr(' argomenti',' topics')} →</a>
      </div>
      ${trackNav()}
      <div class="tracks">${tracks.map(trackCover).join('')}</div>
      <div class="home-lab">
        <div><p class="kicker">${tr('Esperimenti','Experiments')}</p>
        <h2>${tr('Dalle onde ai dati','From waves to data')}</h2>
        <p class="lead">${tr('Quando le due onde arrivano in fase, le ampiezze si sommano. Porta lo sfasamento a 180° e osserva che cosa accade all’intensità. Negli altri due percorsi puoi variare lo stato di una coppia di qubit e confrontare quattro modelli sugli stessi dati.',
          'When two waves arrive in phase, their amplitudes add. Set the phase difference to 180° and observe the intensity. In the other two parts of the course, you can vary the state of a qubit pair and compare four models on the same data.')}</p>
        <div class="links">${tracks.map(t=>`<a class="${t.theme}" href="${exampleURL(t)}">${tr(...t.link)} →</a>`).join('')}</div>
        <div class="links"><a href="${coursePage('qml')}">${tr('Guida QML','QML study guide')} →</a>
          <a href="${coursePage('qml',!english)}" lang="${tr('en','it')}">${tr('QML in English','Guida QML in italiano')} →</a>
          <a href="${coursePage('libri')}">${tr('Bibliografia','Reading list')} →</a></div></div>
        ${waves()}
      </div>`;
  }
  function trackSection(t) {
    const count=t.modules.reduce((n,m)=>n+m.lezioni.length,0);
    return `<section id="${trackURL(t).slice(1)}" tabindex="-1" class="track-section ${t.theme}" aria-labelledby="area-${t.id}">
      <div class="track-intro">
        <div>
          ${trackLabel(t)}${trackName(t)}
          <p class="lead">${tr(...t.intro)}</p>
          <div class="links">
            <a href="${exampleURL(t)}">${tr(...t.link)} →</a>
            ${t.id==='qml'?`<a href="${coursePage('qml')}">${tr('Guida QML','QML study guide')} →</a>
            <a href="${coursePage('qml',!english)}" lang="${tr('en','it')}">${tr('QML in English','Guida QML in italiano')} →</a>`:''}
            <span class="count">${count}${tr(' argomenti',' topics')}</span>
          </div>
        </div>${trackArt(t)}
      </div>
      ${t.modules.map(m=>`<a class="row" href="${moduleLink(m)}">
        <span class="num">${pad(m.numero)}</span><strong>${titleOf(m)}</strong>
        <span class="stamp ${m.edizione==='Edizione precedente'?'':'live'}">${m.edizione}</span>
        <span class="count">${m.lezioni.length} ${tr('argomenti','topics')}</span>${arrow}</a>`).join('')}
      <div class="track-foot"><a href="${coursePage('moduli')}">↑ ${tr('Indice dei moduli','Module index')}</a>
      ${changeLang(trackURL(t,!english),!english)}</div>
    </section>`;
  }
  function syllabus(selected) {
    return `${courseCrumb('<b>'+tr('Moduli','Modules')+'</b>')}<div class="intro">
      ${pageHeading(tr('Programma del corso','Course outline'),selected?trackURL(selected,!english):coursePage('moduli',!english))}
      <h1>${tr('Moduli','Modules')}</h1>
      <p class="lead">${tr('I '+moduli.length+' moduli comprendono slide, letture e verifiche con soluzione.',
      'All '+moduli.length+' modules have English slides and reading lists. Self-checks include worked solutions in English throughout the course, except for four exercises in Module 05 that link to the Italian edition.')}</p>
      ${trackNav()}
      </div>
      ${tracks.map(trackSection).join('')}`;
  }

  // I numeri delle pagine e i riferimenti bibliografici sono comuni alle due lingue.
  const simulations=[
    ['M1.08','Interference of two waves'], ['M2.29','Pauli measurements'],
    ['M3.09','Deutsch circuit'], ['M4.14','Measurement outcomes'],
    ['M6.05','Grover iterations'], ['M7.08','Superdense coding'],
    ['M7.10','Three-qubit code'], ['M8.03','Visibility and phase'], ['M8.11','Majority voting'],
    ['M9.04','Measurement basis'],
    ['M10.01','Excitation decay'], ['M11.04','Mutual information'],
    ['M12.03','Compression'], ['M13.12','Bell pair yield'],
    ['M14.03','Individual and collective measurements'], ['M14.18','Erasure channel'],
    ['M15.02','Parity bit'], ['M16.01','Communication resources']
  ];
  function readingIndex(m,anchor) {
    const doc=m.inglese, n=m.numero;
    const adjacent=item=>item ? [enModule(item),item.inglese.titolo] : ['#moduli/en','Modules'];
    const code=(c,i)=>c.codice==='Fonti'?'Refs':c.codice || (i?pad(i):'Intro');
    const chapter=(c,i)=>`<section id="parte-${i}" class="chapter">
      <h3><small>${code(c,i)} · p. ${c.inizio}</small>${doc.parti[i]}</h3>
      <div>${m.lezioni.filter(l=>l.da>=c.inizio && l.da<(m.parti[i+1]?.inizio || Infinity)).map(l=>
        `<a class="topic" href="${enLesson(l)}"><span class="num">${l.id.split('.')[1]}</span>
        <strong>${titleFor(m,l)}</strong><small>${range(l.da,l.a)}</small>${arrow}</a>`).join('')}</div>
    </section>`;
    return `${englishCrumb('<a href="#moduli/en">Modules</a>',trackCrumb(m),'<b>'+pad(n)+'</b>')}
      <div class="intro">${pageHeading('Module '+pad(n)+' · '+m.edizione,href(m)+anchor)}
      <h1>${doc.titolo}</h1>
      <p class="lead">${doc.introduzione}</p>
      <div class="actions">${slides(m,1,'English slides','btn')}
        ${link(pdf(m),'Italian slides','btn ghost')}${link(tex(m,'_en'),'TeX source','btn ghost')}
        <a href="${enLesson(m.lezioni[0])}">First topic →</a>
        ${simulations.filter(([id])=>id.startsWith('M'+n+'.')).map(([id,name])=>
          `<a href="#lezione/${id}/en">${name} →</a>`).join('')}</div></div>
      ${section('Topics and readings',m.lezioni.length+' topics · '+m.pagine+' pages')}
      <div class="tabs">${m.parti.map((c,i)=>`<a href="${enModule(m)}/${i}" aria-label="${doc.parti[i]}" title="${doc.parti[i]}">${code(c,i)}</a>`).join('')}</div>
      ${m.parti.map(chapter).join('')}
      ${foot(adjacent(moduli[n-2]),adjacent(moduli[n]))}`;
  }
  function readingPage({m,l}) {
    const pos=topics.findIndex(t=>t.l===l), n=m.numero;
    const near=t=>t?[enLesson(t.l),enTitle(t)]:[enModule(m),m.inglese.titolo];
    const unit=m.parti.findLastIndex(c=>c.inizio<=l.da);
    const pages=Array.from({length:l.a-l.da+1},(_,i)=>l.da+i);
    const exercise=m.inglese.lezioni[l.id].verifica;
    return `${englishCrumb('<a href="#moduli/en">Modules</a>','<a href="'+enModule(m)+'">Module '+pad(n)+'</a>','<b>'+l.id+'</b>')}
      <div class="intro">${pageHeading(m.inglese.titolo+' · '+range(l.da,l.a),lesson(l))}
      <h1>${titleFor(m,l)}</h1>
      <div class="actions">${slides(m,l.da,'Open at page '+l.da,'btn')}
        ${link(pdf(m,l.da),'Italian slides, p. '+l.da,'btn ghost')}
        <button id="segnalibro" class="btn ghost"></button></div>
      <span class="hint" id="conferma" role="status"></span></div>
      <div class="split"><div>
        ${exercise?`<section><h2>Check your understanding</h2>
          <p>${escapeText(exercise[0])}</p>
          <details><summary>Worked solution</summary><p>${escapeText(exercise[1])}</p></details></section>`:
          `<p><a href="${lesson(l)}">Self-check and worked solution in Italian →</a></p>`}
        ${lessonExperiment(l)}
        <section><h2>Lesson slides</h2>
          <p><a href="${enModule(m)}/${unit}">${m.inglese.parti[unit]} →</a></p>
          <div class="tabs page-links">${pages.map(p=>`<a target="_blank" rel="noopener" aria-label="English slides, page ${p}" href="${enSlides(m,p)}">${p}</a>`).join('')}</div>
        </section>
      </div><aside><section><h2>Reading</h2>
        ${citations('Core reading',l.letture,l)}${citations('Further reading',l.approfondimenti,l)}
        <p class="hint">${l.letture.length+l.approfondimenti.length?'The page numbers in these references refer to the print editions.':'The course slides are the main reference for this topic.'}</p>
        <p class="actions"><a href="#libri/en">Bibliography →</a></p>
      </section></aside></div>
      ${foot(near(topics[pos-1]),near(topics[pos+1]))}`;
  }

  function modulePage(m,anchor) {
    const n = m.numero;
    const chapters = m.parti ? `<div class="tabs">${m.parti.map((c,i) =>
      `<a href="#modulo/${n}/${i}" title="${c.titolo}" aria-label="${c.titolo}">${c.codice || (i?pad(i):'Intro')}</a>`).join('')}</div>` +
      m.parti.map((c,i) => `<section id="parte-${i}" class="chapter"><h3><small>${c.etichetta || (i?(n===2?'PARTE ':'CAPITOLO ')+pad(i):'APERTURA')}</small>${c.titolo}</h3>
        <div>${m.lezioni.filter(l=>l.da>=c.inizio && l.da<(m.parti[i+1]?.inizio || Infinity)).map(l=>topic(l)).join('')}</div></section>`).join('')
      : m.lezioni.map(l=>topic(l)).join('');
    return `${crumb('<a href="#moduli">Moduli</a>',trackCrumb(m),...qmlCrumb(m),'<b>'+pad(n)+'</b>')}
      <div class="intro">${pageHeading('Modulo '+pad(n)+' · '+m.edizione,enModule(m)+anchor)}
      <h1>${m.titolo}</h1>
      <p class="lead">${n===1?'Come cambia una previsione quando si passa dalle traiettorie alle probabilità e alle ampiezze? Il percorso segue gli esperimenti, i calcoli e gli apparati che rendono possibile la misura.':n===2?'Se le ampiezze della polarizzazione orizzontale e verticale sono 0,6 e 0,8i, le probabilità dei due esiti valgono 0,36 e 0,64. Per prevedere le frequenze che si osserveranno ruotando l’apparato occorre esprimere lo stesso vettore nella nuova base. Le matrici descrivono questa trasformazione e permettono di calcolare lo stato che si ottiene dopo la misura.':n===3?'Segui le ampiezze lungo i fili di un circuito. Le prime porte preparano una coppia di Bell, la logica reversibile permette di costruire gli oracoli e l’interferenza rivela la classe di una funzione.':n===4?'In Bernstein–Vazirani la misura restituisce i coefficienti di una parità. In Simon ogni misura fornisce un’equazione sui bit della stringa nascosta. Gli esempi a due e tre bit mostrano come si passa dalle ampiezze alle probabilità.':n===5?'Il periodo delle potenze di un cifrato RSA permette di recuperare il messaggio. La trasformata di Fourier quantistica rende osservabile quel periodo. Segui l’esempio con modulo 55 dalla cifratura alla misura e alla decifrazione.':n===6?'L’oracolo cambia il segno delle ampiezze delle soluzioni. Il diffusore riflette le ampiezze rispetto alla media. Segui i due passaggi su quattro e otto candidati e confronta le probabilità prima e dopo il primo massimo.':n===7?'In BB84 si confrontano le basi di misura. Nella codifica superdensa si distinguono quattro stati di Bell. Nei codici di correzione si misurano le parità per individuare un errore conservando le ampiezze logiche.':n===8?'Come cambia la visibilità di una frangia quando il qubit perde coerenza? Confronta le previsioni con i conteggi e verifica quando un codice a tre qubit protegge la memoria.':n===9?'Nell’esempio iniziale Alice sceglie con uguale probabilità fra due stati non ortogonali. Misurando nella base Z, Bob riconosce in media 820 segnali su mille. Ruotando la base di misura, Bob porta il numero atteso di risposte corrette a 900. Dalle proiezioni si ricava la rotazione ottima e dal limite di Helstrom si vede come il risultato dipenda dalle probabilità iniziali. Per distinguere due canali occorre scegliere anche lo stato della sonda.':n===10?'Quando un qubit perde energia, che cosa rimane a Bob e che cosa arriva al campo? Segui il decadimento dalla misura dei singoli fili fino al test di Bell.':n===11?'Con un errore ogni dieci bit Bob legge correttamente il 90% dei segnali. Quanta informazione riceve? Il percorso va dalle monete di Shannon alle correlazioni quantistiche e al recupero di Petz.':n===12?'Quanti qubit bastano per memorizzare un blocco di segnali? Dai conteggi su quattro simboli arriviamo al teorema di Schumacher e al test con un riferimento.':n===13?'Da due coppie parzialmente entangled, con quale probabilità possiamo ricavare una coppia di Bell? Confrontiamo tre misure e calcoliamo quanto costa il percorso inverso.':n===14?'Bob riconosce nove lettere su dieci. Quanti bit riceve? Confrontiamo la misura di un qubit, la lettura congiunta di tre segnali e il limite dei codici lunghi.':n===15?'Che cosa riceve l’ambiente quando Bob perde un segnale? Seguiamo la parità di un messaggio, il recupero di un qubit e i limiti di trasmissione.':n===16?'Cento usi del canale ideale e quaranta coppie di Bell bastano per 120 bit e 30 qubit? Costruiamo il protocollo e calcoliamo il limite.':n===17?'Dalle letture di una coppia di Bell ricaviamo un problema di classificazione. Seguiamo la stessa regola su quattro vertici, poi su campioni indipendenti e infine su un circuito a due qubit.':n===18?'I vettori (3, 4) e (6, 8) hanno norme diverse e danno lo stesso stato normalizzato. Per ricostruire una previsione numerica occorre conservare la scala dei dati e tener conto della probabilità di successo del circuito. Il confronto fra i quattro vertici del Modulo 17 conduce infine alla matrice di Gram del Modulo 19.':n===19?'Confrontiamo i quattro vertici con il circuito di ritorno. Dalla matrice di Gram ricaviamo le previsioni, poi togliamo le etichette per studiare la geometria dei gruppi e delle componenti principali.':n===20?'Sul quadrato seguiamo come varia la previsione dopo un passo di discesa. Quando al posto delle etichette riceviamo un premio, il circuito diventa una politica per scegliere le azioni.':n===21?'Partiamo da una derivata vicina a zero e calcoliamo quante misure occorrono per stabilirne il segno. Sul quadrato e sui fiori di Iris confrontiamo poi le decisioni dei modelli su dati nuovi.':n===24?'Un errore di fase può avvenire sul qubit che attraversa il canale o su quello che resta in memoria. Dalle stesse letture ricaviamo stime diverse a seconda di quanto sappiamo sul rumore della memoria e di quanto tempo possiamo dedicare a misurarlo.':n===23?'Una coppia di Bell e una miscela producono le stesse stringhe nella base di calcolo. Cambiamo base per distinguerle, stimiamo le correlazioni e seguiamo la stessa idea fino alle catene di spin.':n===22?'In un archivio di mille coppie, i due bit concordano nove volte su dieci. Riproduciamo le frequenze con un circuito e con un modello termico, poi scegliamo la misura con cui riconoscere la sorgente.':'Seleziona un argomento per aprire la dispensa alla pagina indicata e consultare le letture associate.'}</p>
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

  function citations(label,keys,l) {
    if (!keys.length) return '';
    const items = keys.map(k => {
      const r=letture[k], b=libri[r.libro];
      return `<p class="cite"><a href="${bookUrl(r.libro,english,l.id)}">${b.titolo}</a>
        <span>${b.sigla} · § ${r.sezione} · ${range(...r.stampa)}</span></p>`;
    });
    return `<div class="read"><h3>${label}</h3>${items.join('')}</div>`;
  }
  function lessonExperiment(l) {
    if(l.id==='M1.08') return waves();
    if(['M2.23','M2.24','M2.27','M2.29','M2.31'].includes(l.id)) return born();
    if(['M3.09','M3.10','M3.13'].includes(l.id)) return deutsch();
    if(['M4.08','M4.09','M4.10','M4.14'].includes(l.id)) return confronto(l.id);
    if(['M6.04','M6.05','M6.07','M6.10'].includes(l.id)) return grover(l.id);
    if(['M7.08','M7.09'].includes(l.id)) return messaggi();
    if(['M7.10','M7.16'].includes(l.id)) return ripetizione(l.id);
    if(['M8.03','M8.05','M8.08','M8.11'].includes(l.id)) return rumore(l.id);
    return informationPanel(l);
  }
  function informationPanel(l) {
    if(['M9.04','M9.05','M9.11','M9.12'].includes(l.id)) return qitPanel(english,l.id==='M9.04');
    if(['M10.01','M10.03','M10.05','M10.19','M10.20'].includes(l.id)) return decayPanel(english);
    if(['M11.04','M11.05','M11.06','M11.14'].includes(l.id)) return entropyPanel(english);
    if(['M12.03','M12.15','M12.17','M12.18','M12.20','M12.24'].includes(l.id)) return compressionPanel(english);
    if(['M13.12','M13.13','M13.14','M13.15','M13.17','M13.18','M13.20'].includes(l.id)) return pairsPanel(english);
    if(['M14.03','M14.05','M14.06','M14.08','M14.09','M14.14','M14.18','M14.20','M14.22','M14.23','M14.24'].includes(l.id)) return cqPanel(english,Number(l.id.split('.')[1])>=18);
    if(['M15.02', 'M15.03', 'M15.04', 'M15.05', 'M15.06', 'M15.09', 'M15.11', 'M15.12', 'M15.14', 'M15.18', 'M15.21', 'M15.22'].includes(l.id)) return privacyPanel(english);
    if(['M16.01', 'M16.03', 'M16.06', 'M16.07', 'M16.08', 'M16.09', 'M16.22', 'M16.23', 'M16.24'].includes(l.id)) return tradePanel(english);
    return '';
  }
  function qmlPanel(l) {
    if(['M17.02','M17.04','M17.05','M17.06','M17.07','M17.09','M17.10','M17.15','M17.24'].includes(l.id)) return parityPanel(english);
    if(['M18.02','M18.03','M18.04','M18.05','M18.06'].includes(l.id)) return encodingPanel(false);
    if(['M18.19','M18.20','M18.21','M18.23'].includes(l.id)) return encodingPanel(true);
    if(['M19.05','M19.07','M19.08','M19.09','M19.12'].includes(l.id)) return kernelPanel(false);
    if(['M19.16','M19.17','M19.18','M19.21'].includes(l.id)) return kernelPanel(true);
    if(['M20.01','M20.04','M20.05','M20.10','M20.14'].includes(l.id)) return variationalPanel(false);
    if(['M20.16','M20.17','M20.19','M20.20'].includes(l.id)) return variationalPanel(true);
    if(['M21.06','M21.07','M21.08','M21.09'].includes(l.id)) return trainabilityPanel(false);
    if(['M21.23','M21.24'].includes(l.id)) return trainabilityPanel(true);
    if(['M24.08','M24.10','M24.11','M24.12','M24.24'].includes(l.id)) return processPanel(false);
    if(['M24.19','M24.20','M24.21'].includes(l.id)) return processPanel(true);
    if(['M23.07','M23.08','M23.11','M23.13','M23.14'].includes(l.id)) return statePanel(false);
    if(['M23.19','M23.21'].includes(l.id)) return statePanel(true);
    if(['M22.03','M22.04','M22.05','M22.07','M22.11','M22.12','M22.22'].includes(l.id)) return bornPanel(false);
    if(['M22.06','M22.24'].includes(l.id)) return bornPanel(true);
    return '';
  }

  function lessonPage({m,l}) {
    const pos = topics.findIndex(t=>t.l===l), entry = i => topics[i] && [lesson(topics[i].l),topics[i].l.titolo];
    const exercise = window.VERIFICHE[l.id];
    const list = m.titoli?.slice(l.da-1,l.a).map((t,i) =>
      `<a class="topic" href="${pdf(m,l.da+i)}" target="_blank" rel="noopener"><span class="num">${l.da+i}</span><strong>${t}</strong><i>→</i></a>`);
    return `${crumb(...qmlCrumb(m),'<a href="'+href(m)+'">Modulo '+pad(m.numero)+'</a>','<b>'+l.id+'</b>')}
      <div class="intro">${pageHeading(m.titolo+' · '+range(l.da,l.a),enLesson(l))}
      <h1>${l.titolo}</h1>
      <div class="actions">${link(pdf(m,l.da),'Apri a pagina '+l.da,'btn')}
      ${slides(m,l.da,'English slides, p. '+l.da,'btn ghost')}
      <button id="segnalibro" class="btn ghost"></button></div>
      <span class="hint" id="conferma" role="status"></span></div>
      <div class="split"><div>
      ${exercise ? `<section><h2>Verifica</h2><p>${exercise[0]}</p><details><summary>Soluzione ragionata</summary><p>${exercise[1]}</p></details></section>`:''}
      ${lessonExperiment(l)}
      ${m.qml?qmlPanel(l):''}
      ${list ? `<section><h2>Slide dell’argomento</h2>${list.join('')}</section>`:
        `<section><h2>Dispensa</h2><p>${link(pdf(m,l.da),m.titolo+' · '+range(l.da,l.a))}</p><p class="hint">Se il lettore apre la copertina, inserisci il numero ${l.da} nel campo della pagina.</p></section>`}
      </div><aside><section><h2>Letture</h2>
      ${citations('Testi di riferimento',l.letture,l)}${citations('Approfondimenti',l.approfondimenti,l)}
      ${l.letture.length+l.approfondimenti.length ? '<p class="hint">Le pagine si riferiscono alle edizioni a stampa.</p>':'<p>Per questo argomento il riferimento è la dispensa del corso.</p>'}
      ${l.fonte?'<p class="cite">'+link(l.fonte.url,l.fonte.autori+' · Articolo originale')+'</p>':''}
      ${l.articolo?'<p class="cite">'+link('https://arxiv.org/abs/'+l.articolo.arxiv,l.articolo.autori+' · arXiv '+l.articolo.arxiv)+'</p>':''}
      <p class="actions"><a href="#libri">Bibliografia →</a></p></section></aside></div>
      ${foot(entry(pos-1) || [href(m),m.titolo],entry(pos+1) || ['#esercizi','Esercizi'])}`;
  }
  function bookUrl(key,en=english,target='') {
    return '#libri/'+key+(en?'/en':target?'/it':'')+(target?'/'+target:'');
  }
  function bibliography() {
    return `${courseCrumb('<b>'+tr('Libri','Books')+'</b>')}<div class="intro">
      ${pageHeading(tr('Bibliografia','Bibliography'),coursePage('libri',!english))}
      <h1>${tr('Libri di riferimento','Reference books')}</h1>
      <p class="lead">${tr('Scegli un volume per trovare gli argomenti del corso che lo richiamano. I numeri di pagina seguono le edizioni a stampa indicate qui.',
      'Choose a book to see where each module uses it. Section and page numbers refer to the print editions listed here. Each entry leads back to the corresponding topic.')}</p></div>
      ${Object.entries(libri).map(([k,b])=>`<a href="${bookUrl(k)}" class="book">
        <span class="spine">${b.sigla}</span><div><h3 lang="en">${b.titolo}</h3>
        <span class="sub">${edition(b)}</span>${authors(b)}</div>${arrow}</a>`).join('')}`;
  }
  const readingRef=r=>'§ '+r.sezione+' · '+range(...r.stampa);
  function book(key,target) {
    const b=libri[key];
    const rows=moduli.map(m=>{
      const lessons=m.lezioni.map(l=>{
        const entries=keys=>keys.map(k=>letture[k]).filter(r=>r.libro===key);
        return {l,core:entries(l.letture),extra:entries(l.approfondimenti)};
      }).filter(t=>t.core.length+t.extra.length);
      return {m,lessons};
    }).filter(row=>row.lessons.length);
    const valid=rows.some(({m,lessons})=>String(m.numero)===target || lessons.some(t=>t.l.id===target));
    const list=(text,refs)=>refs.length?`<span class="sub">${text} · ${refs.map(readingRef).join(' / ')}</span>`:'';
    const entry=(m,{l,core,extra})=>`<a id="ref-${l.id}" class="topic book-ref${l.id===target?' current':''}" href="${english?enLesson(l):lesson(l)}">
      <span class="num">${l.id}</span><strong>${titleFor(m,l)}
      ${list(tr('Letture','Core reading'),core)}
      ${list(tr('Approfondimenti','Further reading'),extra)}</strong>${arrow}</a>`;
    return `${courseCrumb('<a href="'+coursePage('libri')+'">'+tr('Libri','Books')+'</a>',b.sigla)}
      <div class="intro">${pageHeading(authors(b),bookUrl(key,!english,valid?target:''))}
      <h1 lang="en">${b.titolo}</h1>
      ${edition(b)?'<p class="lead">'+edition(b)+'</p>':''}
      <p class="hint">${tr('Pagine dell’edizione a stampa','Pages in the print edition')}</p></div>
      ${section(tr('Moduli','Modules'),rows.reduce((n,x)=>n+x.lessons.length,0)+tr(' argomenti',' topics'))}
      <div class="tabs">${rows.map(({m})=>`<a href="${bookUrl(key,english,m.numero)}" title="${titleOf(m)}" aria-label="${tr('Modulo ','Module ')}${pad(m.numero)} · ${titleOf(m)}">${pad(m.numero)}</a>`).join('')}</div>
      ${rows.map(({m,lessons})=>`<section id="ref-${m.numero}" class="book-group">
        ${section(pad(m.numero)+' · '+titleOf(m),'<a href="'+(english?enModule(m):href(m))+'">'+tr('Indice','Index')+' →</a>')}
        ${lessons.map(t=>entry(m,t)).join('')}</section>`).join('')}`;
  }

  // Le due edizioni di ogni dispensa usano la stessa cartella. I materiali
  // aggiuntivi (quaderno, programmi) sono registrati su una sola delle due voci.
  const editions=guide.filter(g=>g.lingua==='it').map(it=>{
    const en=guide.find(h=>h.lingua==='en' && h.pdf===it.pdf.replace(/\.pdf$/,'_en.pdf'));
    const extra=it.programmi||it.notebook?it:en;
    return {it,en,extra};
  });
  const guideName=g=>g.titolo.replace(/ \((?:EN|IT)\)$/,'');
  const programName=g=>tr(g.titoloProgrammi,g.programTitle);
  const twoEditions=pair=>english?[pair.en,pair.it]:[pair.it,pair.en];
  const sheets=guide.filter(g=>g.formato==='A4');
  const activityUrl=(id,en=english)=>'#esercizi/'+id+(en?'/en':'');
  function printLinks(it,en,label) {
    return (english?[[en,'EN'],[it,'IT']]:[[it,'IT'],[en,'EN']])
      .map(([file,lang])=>link(path(file),label+' '+lang)).join('');
  }
  function labNotebookLinks(g) {
    const original=link(path(g.notebook),'Notebook IT/EN');
    if(!g.notebookEN) return original;
    const en=link(path(g.starterEN),tr('Notebook da completare EN','Starter notebook EN'))+
      link(path(g.notebookEN),tr('Notebook svolto EN','Worked notebook EN'));
    return english?en+original:original+en;
  }
  function labNotebookIndex(en) {
    return editions.filter(pair=>pair.extra.notebookEN).flatMap(pair=>{
      const g=pair.extra;
      const lab='LAB '+g.lab+' · ';
      const activity=guideName(en?pair.en:pair.it).replace(/^LAB \d+\s*[–-]\s*/,'');
      return [
        [lab+(en?'Starter notebook':'Notebook da completare'),activity+' · EN',path(g.starterEN)],
        [lab+(en?'Worked notebook':'Notebook svolto'),activity+' · EN',path(g.notebookEN)],
        [lab+'Notebook IT/EN',activity,path(g.notebook)]
      ];
    });
  }
  function archiveLinks(g,compact=false) {
    if(!g.programmiEN) return link(path(g.programmi),compact?'ZIP':programName(g)+' (ZIP)');
    const label=compact?'ZIP':'Notebook ZIP';
    const original=link(path(g.programmi),label+' IT/EN');
    const translated=link(path(g.programmiEN),label+' EN');
    return english?translated+original:original+translated;
  }
  function practice(selected) {
    const collections=editions.filter(g=>g.it.raccolta);
    const group=(title,rows)=>section(title)+rows.map(pair=>{
      const g=pair.extra, label=guideName(english?pair.en:pair.it);
      return `<div class="resource"><strong>${label}</strong><div class="links">
        ${twoEditions(pair).map(h=>link(path(h.pdf),'PDF '+h.lingua.toUpperCase())).join('')}
        ${g.notebook?labNotebookLinks(g):''}
        ${g.programmi?archiveLinks(g):''}
      </div></div>`;
    }).join('');
    const task=e=>{
      const sheet=pair=>{
        const question=pair.it.raccolta==='Problemi';
        const page=question?e.paginaProblema:e.paginaSoluzione;
        return twoEditions(pair).map(g=>link(path(g.pdf)+'#page='+page,
          (question?tr('Testo ','Problem '):tr('Soluzione ','Solution '))+g.lingua.toUpperCase())).join('');
      };
      return `<div id="es-${e.id}" class="row exercise${selected===e.id?' current':''}">
        <span class="num">${e.id}</span><strong>${tr(e.titolo,e.en)}</strong>
        <div class="links">${collections.map(sheet).join('')}
        ${printLinks(e.testo,e.problemPDF,tr('Testo A4','A4 problem'))}
        ${printLinks(e.soluzione,e.solutionPDF,tr('Soluzione A4','A4 solution'))}
        ${link(path(e.problemNotebook),tr('Notebook da completare EN','Starter notebook EN'))}
        ${link(path(e.solutionNotebook),tr('Notebook svolto EN','Worked notebook EN'))}
        </div></div>`;
    };
    return `${courseCrumb('<b>'+tr('Esercizi','Exercises')+'</b>')}<div class="intro">
      ${pageHeading(tr('Materiali del corso','Course materials'),selected?activityUrl(selected,!english):coursePage('esercizi',!english))}
      <h1>${tr('Esercizi e guide','Exercises and guides')}</h1>
      <p class="lead">${tr('Ogni problema ha un testo e una soluzione separati. Le schede dei moduli collegano le slide alle letture e alle verifiche.',
      'Each problem has a separate worked solution. The module pages link the slides to the readings and show where to find the self-checks.')}</p>
      <div class="actions"><a href="${coursePage('moduli')}">${tr('Moduli','Modules')} →</a>
      <a href="${activityUrl(esercizi[0].id)}">QK15 · ${tr('Attività','Activities')} →</a>
      <a href="#qml/${tr('it','en')}/exercises">QML · ${tr('Esercizi e soluzioni','Exercises and solutions')} →</a></div></div>
      ${group(tr('Laboratorio e linguaggi','Labs and programming languages'),editions.filter(p=>!p.it.raccolta&&!p.en.siglaProgrammi?.startsWith('A')))}
      ${group(tr('Quaderni avanzati','Advanced notebooks'),editions.filter(p=>p.en.siglaProgrammi?.startsWith('A')))}
      ${group(tr('QK15 · Problemi e soluzioni','QK15 · Problems and solutions'),collections)}
      <p class="hint">${tr('Gli ZIP IT/EN conservano i notebook originali con le indicazioni bilingui. Gli ZIP EN contengono le edizioni interamente in inglese. Nelle attività qui sotto puoi aprire i singoli notebook.',
        'The EN archives contain English notebooks, including code comments and output labels. The IT/EN archives retain the original Italian text with English guidance. Open individual English notebooks under Activities.')}</p>
      ${section(tr('Schede da stampare','Printable worksheets'),'A4 · IT/EN')}
      ${sheets.map(g=>`<div class="resource"><strong>${tr(g.titolo,g.en)}</strong>
        <div class="links">${printLinks(g.pdf,g.pdfEN,'PDF')}</div></div>`).join('')}
      ${section(tr('Attività','Activities'),tr('5 esercizi guidati e 10 esperimenti','5 guided exercises and 10 experiments'))}
      ${esercizi.map(task).join('')}`;
  }

  function sources() {
    function listings(en) {
      return section(en?tr('Dispense in inglese','English slides'):tr('Dispense in italiano','Italian slides'),moduli.length+tr(' file',' files'))+
        moduli.map(m=>`<div class="row exercise"><span class="num">${pad(m.numero)}</span>
        <strong lang="${en?'en':'it'}">${titleOf(m,en)}</strong><div class="links">${link(tex(m,en?'_en':''),'TeX')}${en?slides(m,1,'PDF'):link(pdf(m),'PDF')}</div></div>`).join('');
    }
    const example=english?'Modulo_08_en.tex':'Modulo_08.tex';
    return `${courseCrumb('<b>'+tr('Sorgenti','Sources')+'</b>')}<div class="intro">
      ${pageHeading('LaTeX Beamer',coursePage('sorgenti',!english))}
      <h1>${tr('Sorgenti delle dispense','LaTeX source files')}</h1>
      <p class="lead">${tr('Per ciascuno dei '+moduli.length+' moduli la cartella <b>Sorgenti</b> contiene un file TeX italiano e uno inglese. Vi si trovano anche i laboratori, le guide a Qiskit e Q#, i quaderni avanzati da 00 a 11 e la raccolta QK15 con le soluzioni. Tutte le dispense usano la stessa cartella per disegni, caratteri e marchio.',
      'The <b>Sorgenti</b> folder contains one Italian and one English TeX file for each of the '+moduli.length+' modules. It also contains the labs, the Qiskit and Q# guides, advanced notebooks 00–11 and the QK15 problems and solutions. All editions share a folder for figures, fonts and the course logo.')}</p>
      <div class="actions">${link(repoURL.replace('/blob/','/tree/')+'Sorgenti',tr('Apri la cartella','Open folder'),'btn')}
      ${link(repoURL+'Sorgenti/README.md',tr('Guida alla compilazione','Build instructions (IT)'),'btn ghost')}</div></div>
      ${listings(english)}${listings(!english)}
      ${section(tr('Laboratorio e problemi','Labs and problems'),guide.filter(g=>g.tex).length+tr(' dispense',' handouts'))}
      ${editions.flatMap(twoEditions).map(g=>`<div class="row exercise"><span class="num">${g.lingua.toUpperCase()}</span>
        <strong lang="${g.lingua}">${g.titolo}</strong><div class="links">${link(path(g.tex),'TeX')}${link(path(g.pdf),'PDF')}</div></div>`).join('')}
      ${guide.filter(g=>g.notebook).map(g=>`<div class="row exercise"><span class="num">${g.lab}</span>
        <strong>${tr(g.attivita,g.activity)}</strong><div class="links">${labNotebookLinks(g)}</div></div>`).join('')}
      ${guide.filter(g=>g.programmi).map(g=>`<div class="row exercise"><span class="num">${g.siglaProgrammi}</span>
        <strong>${programName(g)}</strong><div class="links">${archiveLinks(g,true)}</div></div>`).join('')}
      <div class="row exercise"><span class="num">A4</span><strong>${tr('QK15 · Schede stampabili in inglese','QK15 · Printable English worksheets')}</strong>
        <div class="links">${link(path('Sorgenti/QK15_A4/QK15_A4_en.tex'),'TeX')}</div></div>
      ${section(tr('File comuni','Shared files'),tr('cartella comune','comune'))}
      <div class="row exercise"><span class="num">TikZ</span><strong>${tr('Disegni di tutti i moduli','Figures for all modules')}</strong><div class="links">${link(path('Sorgenti/comune/grafici.tex'),'grafici.tex')}</div></div>
      <div class="row exercise"><span class="num">TikZ</span><strong>${tr('Sfera di Bloch e figure dei tre percorsi','Bloch sphere and the three course illustrations')}</strong><div class="links">${link(path('Sorgenti/Sito/Percorsi.tex'),'Percorsi.tex')}</div></div>
      <div class="row exercise"><span class="num">PDF</span><strong>${tr('Marchio del corso','Course logo')}</strong><div class="links">${link(path('Sorgenti/comune/marchio.pdf'),'marchio.pdf')}</div></div>
      <div class="row exercise"><span class="num">TTF</span><strong>IBM Plex ${tr('e','and')} Chakra Petch</strong><div class="links">${link(repoURL.replace('/blob/','/tree/')+'Sorgenti/comune/fonts','fonts')}</div></div>
      ${section(tr('Compilare','Compiling the slides'))}
      <p>${tr('Servono XeLaTeX e latexmk, inclusi in TeX Live, MacTeX e MiKTeX. Dalla cartella Sorgenti si compila un modulo con il primo comando e l’intero corso con il secondo.',
      'Use XeLaTeX and latexmk from TeX Live, MacTeX or MiKTeX. In the Sorgenti folder, the first command builds one module and the second builds the whole course.')}</p>
      <pre class="comandi"><code>latexmk ${example}
latexmk</code></pre>
      <p>${tr('I file inglesi terminano con <b>_en</b> e si compilano allo stesso modo, per esempio <code>latexmk Modulo_08_en.tex</code>. Ogni disegno contiene le etichette in entrambe le lingue.',
      'English source filenames end in <b>_en</b> before the extension. To build the Italian edition, run <code>latexmk Modulo_08.tex</code>. Each figure contains labels in both languages.')}</p>
      <p>${tr('Per Overleaf si carica uno ZIP con il file del modulo e la cartella comune, poi si sceglie XeLaTeX come compilatore. Senza latexmk occorrono tre passate di XeLaTeX.',
      'For Overleaf, upload a ZIP containing the module source and the comune folder, then select XeLaTeX. Without latexmk, run XeLaTeX three times.')}</p>`;
  }

  // Ricerca nei metadati locali. Nessuna richiesta a servizi esterni.
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
  const index = [
    ...moduli.map(m=>[m.titolo,'Modulo '+pad(m.numero),href(m)]),
    ...tracks.map(t=>[t.title,t.id.toUpperCase()+' · Moduli '+t.interval,trackURL(t,false)]),
    ['Quantum Machine Learning','QML · Moduli 17–24 · esercizi e simulatori','#qml'],
    ['Quantum Machine Learning · Study guide','QML · English · exercises and solutions','#qml/en'],
    ...topics.map(({m,l})=>[l.titolo,l.id+' · Modulo '+pad(m.numero)+' · '+range(l.da,l.a),lesson(l)]),
    ...qmlModules.flatMap(m=>m.lezioni.map(l=>[enTitle({m,l}),l.id+' · English · '+range(l.da,l.a),enLesson(l)])),
    ...Object.entries(libri).map(([k,b])=>[b.titolo,b.sigla+' · '+b.autori,bookUrl(k,false)]),
    ...labNotebookIndex(false),
    ...guide.filter(g=>g.programmiEN).map(g=>[g.titoloProgrammi+' in inglese','QK15 · Notebook EN · ZIP',path(g.programmiEN)]),
    ...sheets.map(g=>[g.titolo,'QK15 · A4 · PDF',path(g.pdf)]),
    ...esercizi.map(e=>[e.titolo,'Esercizio '+e.id,'#esercizi/'+e.id]),
    ...guide.map(g=>[g.titolo,'Guida o raccolta','#esercizi']),
    ['Sorgenti TeX delle dispense','LaTeX Beamer · compilazione','#sorgenti'],
    ...moduli.map(m=>[m.inglese.titolo,'Modulo '+pad(m.numero)+' · dispensa in inglese · English slides',path(m.inglese.pdf)]),
    ...moduli.flatMap(m=>(m.titoli || []).map((s,i)=>[s,'Modulo '+pad(m.numero)+' · pagina '+(i+1),pdf(m,i+1)]))
  ].map(([title,desc,url])=>({title,desc,url,key:norm(title+' '+desc)}));
  const englishIndex=[
    ...moduli.map(m=>[m.inglese.titolo,'Module '+pad(m.numero),enModule(m)]),
    ...tracks.map(t=>[t.title,t.id.toUpperCase()+' · Modules '+t.interval,trackURL(t,true)]),
    ['Quantum Machine Learning','Study guide · exercises and solutions','#qml/en'],
    ['QML exercises and solutions','Modules 17–24','#qml/en/exercises'],
    ...topics.map(({m,l})=>[enTitle({m,l}),l.id+' · Module '+pad(m.numero)+' · '+range(l.da,l.a),enLesson(l)]),
    ...simulations.map(([id,name])=>[name,'Simulation · '+id,'#lezione/'+id+'/en']),
    ...qmlModules.flatMap(m=>m.qml.esperimenti.map(a=>[a.en,'Simulation · '+a.id,enLesson(a)])),
    ['Bibliography','Reference books and reading lists','#libri/en'],
    ...Object.entries(libri).map(([k,b])=>[b.titolo,b.sigla+' · '+authors(b,true),bookUrl(k,true)]),
    ...labNotebookIndex(true),
    ...guide.filter(g=>g.programmiEN).map(g=>[g.programTitle,'QK15 · English notebooks · ZIP',path(g.programmiEN)]),
    ...sheets.map(g=>[g.en,'QK15 · Printable A4 · English PDF',path(g.pdfEN)]),
    ...esercizi.map(e=>[e.en,'QK15 · '+e.id+' · PDF & notebooks',activityUrl(e.id,true)]),
    ...editions.map(p=>[guideName(p.en),'Guide · English PDF',path(p.en.pdf)]),
    ['Exercises and guides','Labs, programs and advanced notebooks','#esercizi/en'],
    ['LaTeX source files','LaTeX Beamer · build instructions','#sorgenti/en'],
    ...qmlModules.flatMap(m=>m.inglese.titoli.map((s,i)=>[s,'Module '+m.numero+' · page '+(i+1),enSlides(m,i+1)]))
  ].map(([title,desc,url])=>({title,desc,url,key:norm(title+' '+desc)}));
  // La ricerca per pagina usa l’intervallo della lezione anche quando manca
  // l’indice delle singole diapositive nella lingua richiesta.
  function pageResults(number,moduleNumber) {
    return moduli.filter(m=>(!moduleNumber||m.numero===moduleNumber) && number>0 && number<=m.pagine).map(m=>{
      const l=m.lezioni.find(l=>l.da<=number && number<=l.a);
      const pageTitle=(english?m.inglese:m).titoli?.[number-1];
      return {title:pageTitle || (l?titleFor(m,l):titleOf(m)),
        desc:tr('Modulo ','Module ')+pad(m.numero)+tr(' · pagina ',' · page ')+number,
        url:english?enSlides(m,number):pdf(m,number)};
    });
  }
  function results() {
    const q=norm(query.value.trim()), words=q.split(/\s+/);
    const pageRef=q.match(/^m?0*([1-9]\d*)\s*:\s*(\d+)$/);
    const code=q.match(/^m0*([1-9]\d*)\.(\d{1,2})$/);
    const lessonRef=code && findLesson('M'+code[1]+'.'+pad(code[2]));
    const data=english?englishIndex:index;
    const matches=pageRef ? pageResults(Number(pageRef[2]),Number(pageRef[1]))
      : !q ? data.slice(0,moduli.length)
      : /^\d+$/.test(q) ? pageResults(Number(q))
      : lessonRef ? data.filter(r=>r.url===(english?enLesson(lessonRef.l):lesson(lessonRef.l))).slice(0,1)
      : data.filter(r=>words.every(w=>r.key.includes(w)));

    $('#conteggio').textContent = !q ? tr('Seleziona un modulo o scrivi per cercare.','Choose a module or type to search.') :
      matches.length===0?tr('Nessun risultato. Prova con un altro termine.','No results. Try another term.'):
      matches.length===1?tr('Un risultato','One result'):matches.length+tr(' risultati',' results');
    $('#risultati').innerHTML = matches.map(r=>`<a href="${r.url}" ${r.url.startsWith('#')?'':'target="_blank" rel="noopener"'}>${r.title}<small>${r.desc}</small></a>`).join('');
    $('#risultati').scrollTop=0;
  }
  function navigation() {
    const lang=tr('it','en');
    document.documentElement.lang=main.lang=dialog.lang=lang;
    $('meta[name="description"]')?.setAttribute('content',tr(
      'Pagina non ufficiale del corso Quantum e post-quantum computing. Slide, letture, verifiche ed esperimenti interattivi in italiano e in inglese.',
      'Unofficial page for the Quantum and Post-Quantum Computing course. Slides, readings, self-checks and interactive experiments in English and Italian.'));
    $('header .brand')?.setAttribute('href',coursePage('corso'));
    const labels=[
      ['.skip','Vai al contenuto','Skip to content'],['#cerca span','Cerca','Search'],
      ['#titolo-ricerca','Cerca nel corso','Search the course'],
      ['#docenti','Marzio De Corato e Danilo Bruschi','Marzio De Corato and Danilo Bruschi'],
      ['#ateneo','Corso tenuto all’Università degli Studi di Milano (UNIMI).','Course taught at the University of Milan (UNIMI).'],
      ['#avviso-sito','Questa non è una pagina ufficiale dell’Ateneo.','This is not an official university page.'],
      ['footer a:last-child','Repository del corso →','Course repository →'],
      ['footer a:first-child','Materiali didattici · CC BY-NC-SA 4.0','Teaching materials · CC BY-NC-SA 4.0']
    ];
    labels.forEach(([sel,it,en])=>{
      const element=$(sel);
      if(element){element.textContent=tr(it,en);element.lang=lang}
    });
    const license=$('footer a:first-child');
    if(license) license.href='https://creativecommons.org/licenses/by-nc-sa/4.0/deed.'+lang;
    query.placeholder=tr('Argomento, libro o pagina (es. 2:321)','Topic, book or page (e.g. 19:36)');
    $('#ricerca button')?.setAttribute('aria-label',tr('Chiudi','Close'));
    const nav=$('header nav');
    if(nav){
      nav.lang=lang;
      nav.setAttribute('aria-label',tr('Navigazione del corso','Course navigation'));
      const urls=['corso','moduli','esercizi','libri','sorgenti'].map(slug=>coursePage(slug));
      const names=english?['Course','Modules','Exercises','Books','Sources']:['Corso','Moduli','Esercizi','Libri','Sorgenti'];
      nav.querySelectorAll('a').forEach((a,i)=>{
        a.textContent=names[i];
        a.setAttribute('href',urls[i]);
        a.hreflang=lang;
      });
    }
  }
  // Il cambio di lingua sulla stessa lezione conserva la configurazione corrente.
  let previousLesson;
  function captureLesson(id) {
    if(!id || id!==previousLesson) return;
    return {
      open:main.querySelector('details')?.open,
      values:Array.from(document.querySelectorAll('main figure input[type="range"]'),el=>[el.id,el.value]),
      selects:Array.from(document.querySelectorAll('main figure select'),el=>[el.id,el.value]),
      buttons:Array.from(document.querySelectorAll('.messaggi button,.errori button'),el=>el.getAttribute('aria-pressed')),
      cqMode:$('#cq-erase')?.getAttribute('aria-pressed'),
      axisX:$('#qp-axis')?.dataset.axis==='X'
    };
  }
  function restoreLesson(state) {
    if(!state) return;
    const solution=main.querySelector('details');
    if(solution) solution.open=state.open;
    for(const [id,value] of state.selects){
      const select=document.getElementById(id);
      if(select){select.value=value;select.dispatchEvent(new Event('change'))}
    }
    Array.from(document.querySelectorAll('.messaggi button,.errori button')).forEach((el,i)=>{
      if(el.getAttribute('aria-pressed')!==state.buttons[i] &&
          (state.buttons[i]==='true'||el.closest('.errori'))) el.click();
    });
    for(const [id,value] of state.values){
      const input=document.getElementById(id);
      if(input){input.value=value;input.dispatchEvent(new Event('input'))}
    }
    if(state.cqMode) $(state.cqMode==='true'?'#cq-erase':'#cq-pure')?.click();
    if(state.axisX) $('#qp-axis')?.click();
  }

  $('.skip')?.addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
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
    let [route,id,part,chapter]=location.hash.slice(1).split('/'), html, jump;
    const m=moduli.find(x=>String(x.numero)===id);
    const ref=findLesson(id);
    const currentLesson=route==='corso'||!route?'home':route==='qml'?'qml':
      route==='lezione' && ref ? id : undefined;
    const state=captureLesson(currentLesson);
    previousLesson=currentLesson;
    const selected=route==='esercizi' && esercizi.find(e=>e.id===id)?.id;
    const hasBook=route==='libri' && Object.hasOwn(libri,id);
    english=!!((id==='en' && ['corso','moduli','qml','esercizi','libri','sorgenti'].includes(route)) ||
      (part==='en' && ((route==='modulo' && m) || (route==='lezione' && ref) || hasBook || selected)));
    navigation();
    if(route==='moduli') {
      const area=tracks.find(t=>t.id===part);
      html=syllabus(area);
      if(area) jump=trackURL(area).slice(1);
    }
    else if(route==='qml') {
      html=qmlPage(english,part);
      if(part==='exercises') jump='qml-17';
      if(['square','bell',...qmlModules.map(q=>String(q.numero))].includes(part)) jump='qml-'+part;
    } else if(route==='modulo' && m) {
      if(english) part=chapter;
      if(m.parti.some((_,i)=>String(i)===part)) jump='parte-'+part;
      const moduleView=english?(m.qml?englishModule:readingIndex):modulePage;
      html=moduleView(m,jump?'/'+part:'');
    } else if(route==='lezione' && ref) html=english?(ref.m.qml?englishLesson(ref):readingPage(ref)):lessonPage(ref);
    else if(route==='libri') {
      html=hasBook ? book(id,chapter) : bibliography();
      if(hasBook && chapter && (findLesson(chapter) || moduli.some(m=>String(m.numero)===chapter))) jump='ref-'+chapter;
    }
    else if(route==='sorgenti') html=sources();
    else if(route==='esercizi') {
      html=practice(selected);
      if(selected) jump='es-'+selected;
    } else {route='corso';html=home();}
    main.innerHTML=html;
    const active=coursePage(route==='qml' && part==='exercises'?'esercizi':
      ['modulo','lezione','qml'].includes(route)?'moduli':route);
    document.querySelectorAll('nav a').forEach(el=>{
      if(el.hash===active) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    document.title=(route==='corso'?tr(course,'Quantum and post-quantum computing'):main.querySelector('h1').textContent)+' · Ars Computandi Quantica · Lectiones';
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
    restoreLesson(state);
    if(location.hash) main.focus({preventScroll:true});
    if(jump && document.getElementById(jump)) {
      const target=document.getElementById(jump);
      if(route==='moduli') target.focus({preventScroll:true});
      target.scrollIntoView();
    }
    else window.scrollTo(0,0);
  }
  if (localModule && !location.hash) location.replace('#modulo/'+localModule);
  window.addEventListener('hashchange',render);
  render();
})();

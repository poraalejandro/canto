/* ---------- oído musical ---------- */
const INT=['Unísono','2ª menor','2ª mayor','3ª menor','3ª mayor','4ª justa','Tritono','5ª justa','6ª menor','6ª mayor','7ª menor','7ª mayor','Octava'];
const EARM=[{id:'asc',n:'Intervalos ascendentes',d:'Dos notas, de grave a aguda.'},{id:'desc',n:'Intervalos descendentes',d:'Dos notas, de aguda a grave.'},{id:'arm',n:'Intervalos a la vez',d:'Las dos notas suenan juntas.'},{id:'acor',n:'Acorde mayor o menor',d:'¿Suena alegre (mayor) o más triste (menor)?'}];
let EAC=null,E=null;
function tone(ac,m,t,d,v=0.3){const f=440*2**((m-69)/12),g=ac.createGain(),a=ac.createOscillator(),b=ac.createOscillator(),bg=ac.createGain();a.type='triangle';b.type='sine';a.frequency.value=f;b.frequency.value=f*2;bg.gain.value=0.3;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+0.02);g.gain.exponentialRampToValueAtTime(v*0.35,t+0.3);g.gain.setValueAtTime(v*0.35,t+d-0.08);g.gain.linearRampToValueAtTime(0,t+d);
 a.connect(g);b.connect(bg).connect(g);g.connect(ac.destination);a.start(t);b.start(t);a.stop(t+d+0.05);b.stop(t+d+0.05)}
function earPlay(){
 if(!EAC)EAC=new AudioContext();if(EAC.state==='suspended')EAC.resume();const t=EAC.currentTime+0.05,q=E.q;
 if(E.mode==='acor'){[0,q.minor?3:4,7].forEach(s=>tone(EAC,q.root+s,t,1.6,0.22))}
 else if(E.mode==='arm'){tone(EAC,q.root,t,1.6,0.25);tone(EAC,q.root+q.iv,t,1.6,0.25)}
 else{const a=E.mode==='asc'?q.root:q.root+q.iv,b=E.mode==='asc'?q.root+q.iv:q.root;tone(EAC,a,t,0.8);tone(EAC,b,t+0.9,0.8)}
}
function earNew(){
 const set=E.all?[1,2,3,4,5,6,7,8,9,10,11,12]:[2,4,5,7,12];
 E.q={root:50+Math.floor(Math.random()*12),iv:set[Math.floor(Math.random()*set.length)],minor:Math.random()<0.5};E.ans=null;earPlay();
}
function ear(){
 setTop('Oído musical',true);
 if(!E){const H=getHist();app.innerHTML=`<p class="lead">Reconocer intervalos te ayuda a afinar: si sabes cómo suena la distancia entre dos notas, la cantas mejor. Empieza con pocos intervalos y amplía cuando aciertes casi siempre.</p>
  ${EARM.map(x=>{const a=H['oido:'+x.id]||[];return `<div class="card"><b>${x.n}</b><p class="lead" style="margin:4px 0 10px">${x.d}${a.length?` Última: ${a[a.length-1].s} %.`:''}</p><div class="ctl" style="margin-top:0"><button class="btn ghost" data-m="${x.id}" data-all="0" style="min-height:46px">${x.id==='acor'?'Empezar':'Básico (5)'}</button>${x.id==='acor'?'':`<button class="btn ghost" data-m="${x.id}" data-all="1" style="min-height:46px">Todos (12)</button>`}</div></div>`}).join('')}`;
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{E={mode:b.dataset.m,all:b.dataset.all==='1',n:0,ok:0,at:Date.now()};ear();earNew()});return}
 const opts=E.mode==='acor'?['Mayor','Menor']:(E.all?[1,2,3,4,5,6,7,8,9,10,11,12]:[2,4,5,7,12]).map(i=>INT[i]);
 const right=E.mode==='acor'?(E.q.minor?'Menor':'Mayor'):INT[E.q.iv];
 app.innerHTML=`<div class="score"><span>${EARM.find(x=>x.id===E.mode).n}</span><span>Aciertos <b>${E.n?Math.round(E.ok/E.n*100)+' %':'–'}</b> (${E.ok}/${E.n})</span></div>
 <div class="card" style="text-align:center;margin-top:10px"><button class="btn ghost" id="erp" style="width:auto;display:inline-block">Escuchar otra vez</button>${E.ans?`<p style="margin:12px 0 0;font-size:18px">${E.ans===right?'<span style="color:var(--hit)">¡Correcto!</span>':`<span style="color:var(--bad)">Era ${right}</span>`}</p>`:''}</div>
 <div class="ctl">${opts.map(o=>`<button class="btn ${E.ans?(o===right?'':'ghost'):'ghost'}" data-o="${o}" ${E.ans?'disabled':''} style="min-height:50px;font-size:15px">${o}</button>`).join('')}</div>
 ${E.ans?'<button class="btn" id="enx" style="margin-top:12px">Siguiente</button>':''}<button class="btn ghost" id="eend" style="margin-top:10px">Terminar</button>`;
 $('#erp').onclick=earPlay;
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{E.ans=b.dataset.o;E.n++;if(E.ans===right)E.ok++;
  const H=getHist(),k='oido:'+E.mode,arr=H[k]||(H[k]=[]),e={at:E.at,s:Math.round(E.ok/E.n*100)},i=arr.findIndex(x=>x.at===E.at);if(E.n>=5){if(i>=0)arr[i]=e;else arr.push(e);try{localStorage.setItem(HK,JSON.stringify(H))}catch(_){}}
  ear();if(E.ans!==right){const t=EAC.currentTime+0.6;if(E.mode==='acor'){[0,E.q.minor?3:4,7].forEach(s=>tone(EAC,E.q.root+s,t,1.4,0.2))}else{tone(EAC,E.q.root,t,0.7);tone(EAC,E.q.root+E.q.iv,t+0.8,0.7)}}});
 if($('#enx'))$('#enx').onclick=()=>{earNew();ear()};
 $('#eend').onclick=()=>{E=null;ear()};
}

/* ---------- respiración ---------- */
let BR=null;
async function breath(){
 setTop('Respiración',true);const H=getHist(),arr=H['resp']||[],best=arr.length?Math.max(...arr.map(x=>x.s)):0;
 app.innerHTML=`<p class="lead">Coge aire llenando la parte baja (abdomen y costados, sin subir los hombros) y sostén una «aaa» suave a volumen medio todo lo que puedas, sin forzar. La app mide el tiempo y cuánto se mueve la nota.</p>
 <div class="card" style="text-align:center"><div style="font-size:64px;font-weight:800;line-height:1.1" id="bt">0,0 s</div><div class="lead" id="bs" style="margin:6px 0 0">Pulsa Empezar y espera la cuenta</div></div>
 <button class="btn" id="bgo">Empezar</button>
 ${arr.length?`<div class="card" style="margin-top:12px"><b>Tu mejor marca: ${best.toFixed(1).replace('.',',')} s</b><p class="lead" style="margin:4px 0 0">Últimos intentos: ${arr.slice(-6).map(x=>x.s.toFixed(1).replace('.',',')+' s').join(' · ')}</p></div>`:''}
 <p class="note">Como referencia, una persona adulta suele sostener una vocal entre 15 y 25 segundos; con práctica se alarga. Lo importante es que el sonido salga parejo de principio a fin. Si te mareas, para y respira con normalidad.</p>`;
 $('#bgo').onclick=async()=>{
  const b=$('#bgo');b.disabled=true;let ac,stream;
  try{ac=new AudioContext();stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){$('#bs').textContent='Sin permiso de micrófono';b.disabled=false;return}
  const an=ac.createAnalyser();an.fftSize=2048;ac.createMediaStreamSource(stream).connect(an);const buf=new Float32Array(2048),D=await pitchy(),det=D.forFloat32Array(2048);
  const rms=()=>{an.getFloatTimeDomainData(buf);let e=0;for(let i=0;i<2048;i+=4)e+=buf[i]*buf[i];return e/512};
  let floor=0,k=0;const t0=performance.now();
  await new Promise(ok=>{const f=()=>{const el=(performance.now()-t0)/1000;floor=Math.max(floor,rms());k++;$('#bs').textContent=`Respira… ${Math.ceil(2-el)}`;if(el>=2)ok();else requestAnimationFrame(f)};f()});
  const th=Math.max(floor*6,2e-5);$('#bs').textContent='¡Ya! Canta «aaa»';
  let start=null,lastOn=0;const ps=[];
  await new Promise(ok=>{const f=()=>{const now=performance.now(),e=rms();
   if(e>th){if(start==null)start=now;lastOn=now;const[fq,c]=det.findPitch(buf,ac.sampleRate);if(c>0.85&&fq>60&&fq<1200)ps.push(69+12*Math.log2(fq/440))}
   if(start!=null)$('#bt').textContent=((lastOn-start)/1000).toFixed(1).replace('.',',')+' s';
   if(start!=null&&now-lastOn>600)ok();else if(start==null&&now-t0>12000)ok();else requestAnimationFrame(f)};f()});
  stream.getTracks().forEach(t=>t.stop());ac.close();b.disabled=false;
  if(start==null){$('#bs').textContent='No te he oído. Prueba un poco más fuerte.';return}
  const secs=(lastOn-start)/1000;let dev='';if(ps.length>30){const mid=ps.slice(Math.floor(ps.length*.1),Math.floor(ps.length*.9)),m=mid.reduce((a,x)=>a+x,0)/mid.length,sd=Math.sqrt(mid.reduce((a,x)=>a+(x-m)**2,0)/mid.length)*100;dev=` La nota se movió ±${Math.round(sd)} cents${sd<15?': muy estable':sd<35?': bastante estable':': intenta soltar el aire más parejo'}.`}
  const H2=getHist();(H2['resp']=H2['resp']||[]).push({at:Date.now(),s:+secs.toFixed(1)});try{localStorage.setItem(HK,JSON.stringify(H2))}catch(_){}
  breath().then(()=>{$('#bt').textContent=secs.toFixed(1).replace('.',',')+' s';$('#bs').textContent=(secs>=best&&best?'¡Nueva mejor marca!':'Hecho.')+dev});
 };
}

/* ---------- armonías ---------- */
const MAJ=[0,2,4,5,7,9,11],KPROF=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88];
function detectKey(m){
 if(m._key!=null)return m._key;const h=new Array(12).fill(0);m.pitch.forEach(v=>{if(v!=null)h[((Math.round(v)%12)+12)%12]++});
 let best=0,bs=-1e9;for(let k=0;k<12;k++){let s=0;for(let i=0;i<12;i++)s+=h[(i+k)%12]*KPROF[i];if(s>bs){bs=s;best=k}}return m._key=best;
}
function harm(m,v){
 if(!m.hm)return v;const k=detectKey(m),n=Math.round(v),off=v-n,pc=((n-k)%12+12)%12,i=MAJ.indexOf(pc);
 const steps=m.hm==='3a'?2:m.hm==='3b'?-2:4;
 if(i<0)return v+(m.hm==='3a'?4:m.hm==='3b'?-3:7);
 const j=i+steps,oct=Math.floor(j/7),deg=((j%7)+7)%7;return n-pc+MAJ[deg]+12*oct+off;
}

/* ---------- técnica ---------- */
const TIPS=[
 {t:'Postura',p:'De pie, con los pies a la anchura de las caderas, las rodillas sin bloquear, la espalda larga, los hombros sueltos y la barbilla paralela al suelo. Si te encorvas o levantas la barbilla para llegar a una nota, la garganta se cierra y el aire no fluye.'},
 {t:'Respiración y apoyo',p:'Coge aire llenando la parte baja: se expanden el abdomen y los costados, los hombros no suben. Al cantar, suelta el aire lento y constante intentando mantener las costillas abiertas: eso es el «apoyo». Una voz sin apoyo suena floja y se desafina al final de las frases.',x:['breath','Ejercicio de respiración']},
 {t:'Calienta siempre',p:'Dedica 5 o 10 minutos a ejercicios suaves antes de cantar canciones: zumbidos con la boca cerrada, vibrar los labios («brrr»), sirenas de grave a agudo y escalas. La voz es un músculo: en frío se fuerza y se desafina.',x:['rut','Calentamiento de hoy']},
 {t:'Afinación',p:'Escucha primero y canta después. Si una nota te sale desafinada, sostenla despacio comparándola con la referencia hasta que encaje; luego vuelve a la frase. Grabarte y escucharte (o mirar la línea de la app) es la forma más rápida de mejorar.',x:['ear','Oído musical']},
 {t:'Resonancia y vocales',p:'Mantén la garganta abierta, como al empezar un bostezo, y la lengua relajada con la punta tocando los dientes de abajo. Las vocales redondas y espaciosas suenan más llenas que las aplastadas. En los agudos, abre un poco más la boca en lugar de apretar.'},
 {t:'Registros: pecho, cabeza y mixta',p:'La voz de pecho es la de los graves (notas vibración en el pecho); la de cabeza, la de los agudos, más ligera. La voz mixta las combina para pasar de una a otra sin el típico «quiebre». Ese paso se suaviza practicando escalas y arpegios suaves por esa zona, sin empujar.',x:['arp','Arpegio']},
 {t:'No fuerces',p:'Si para llegar a una nota aprietas el cuello, levantas la barbilla o te duele, baja el tono de la canción (puedes cambiarlo en la práctica) y trabaja esa zona poco a poco con ejercicios. Cantar no debe doler.'},
 {t:'El vibrato',p:'No lo fuerces moviendo la mandíbula o el abdomen: el vibrato natural aparece cuando la voz está relajada y bien apoyada. Primero consigue notas rectas y estables; la app te dice si ya aparece y a qué velocidad (lo habitual está entre 5 y 7 vibraciones por segundo).',x:['sost','Notas sostenidas']},
 {t:'Cuida tu voz',p:'Bebe agua a lo largo del día, duerme bien, evita gritar y carraspear, y descansa la voz tras sesiones largas. Si la ronquera o la molestia duran más de dos semanas, o pierdes la voz a menudo, consulta a un otorrino o a un logopeda.'}
];
function tips(){
 setTop('Técnica vocal',true);
 app.innerHTML=`<p class="lead">Fundamentos para cantar mejor y sin hacerte daño. Cada consejo enlaza con el ejercicio de la app que lo trabaja.</p>${TIPS.map((x,i)=>`<div class="card"><b>${i+1}. ${x.t}</b><p style="margin:6px 0 ${x.x?'10px':'0'}">${x.p}</p>${x.x?`<button class="btn ghost" data-go="${x.x[0]}" style="min-height:44px">${x.x[1]}</button>`:''}</div>`).join('')}`;
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=async()=>{const g=b.dataset.go;
  if(g==='breath'){V={v:'breath'};return render()}if(g==='ear'){E=null;V={v:'ear'};return render()}
  const R=getRange();if(!R){V={v:'range'};return render()}
  b.textContent='Preparando…';b.disabled=true;const m=g==='rut'?await buildRoutine(R):await buildEx(EX.find(e=>e.id===g),R);V={v:'prac',ex:m};render()});
}

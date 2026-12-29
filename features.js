// Simulated fill levels, unloading centre, coverage analysis
Object.assign(T.fr,{mode:'Mode de collecte',m0:'Remplissage uniforme (tous les points)',m1:'Niveaux simulés : tous les points',m2:'Niveaux simulés : points pleins seulement',th:'Seuil « plein » (%)',unload:'Vider au centre de traitement (🏭♻️ déplaçable, position hypothétique)',better:'Optimisation entre tournées',sim:'Niveau simulé',cov:'Analyser la couverture',hide:'Masquer',radius:'Rayon de couverture (m)',cmp:'Tous les points / points pleins',run:'Calculez les deux modes simulés pour comparer.'});
Object.assign(T.ar,{mode:'طريقة الجمع',m0:'امتلاء موحد (كل النقاط)',m1:'مستويات محاكاة: كل النقاط',m2:'مستويات محاكاة: الممتلئة فقط',th:'عتبة الامتلاء (%)',unload:'التفريغ في مركز المعالجة (علامة قابلة للتحريك، موقع افتراضي)',better:'تحسين بين الجولات',sim:'المستوى (محاكاة)',cov:'تحليل التغطية',hide:'إخفاء',radius:'نصف قطر التغطية (م)',cmp:'كل النقاط / الممتلئة',run:'احسب طريقتي المحاكاة للمقارنة.'});
Object.assign(T.en,{mode:'Collection mode',m0:'Uniform fill (all points)',m1:'Simulated levels: all points',m2:'Simulated levels: full points only',th:'Full threshold (%)',unload:'Empty at the treatment centre (draggable, hypothetical location)',better:'Optimise across tours',sim:'Simulated level',cov:'Analyse coverage',hide:'Hide',radius:'Coverage radius (m)',cmp:'All points / full points',run:'Run both simulated modes to compare.'});

Object.assign(T.fr,{busy:'Recherche des emplacements…',badr:'Le rayon doit être entre 50 et 1000 m.',none:'Aucun emplacement supplémentaire utile.',noroad:'Service de rues indisponible : positions en zone habitée, non alignées sur la voirie.',onsite:'à vérifier sur place',street:'Rue sans nom',newpts:'Exporter les emplacements (CSV)'});
Object.assign(T.ar,{busy:'جارٍ البحث عن المواقع…',badr:'يجب أن يكون نصف القطر بين 50 و1000 م.',none:'لا يوجد موقع إضافي مفيد.',noroad:'خدمة الشوارع غير متاحة: المواقع داخل مناطق السكن لكنها غير محاذية للطريق.',onsite:'يجب التحقق ميدانياً',street:'شارع بدون اسم',newpts:'تصدير المواقع (CSV)'});
Object.assign(T.en,{busy:'Searching for locations…',badr:'The radius must be between 50 and 1000 m.',none:'No further useful location.',noroad:'Street service unavailable: positions are in residential land but not aligned to a street.',onsite:'check on site',street:'Unnamed street',newpts:'Export locations (CSV)'});

Object.assign(T.fr,{kmplant:'vers le centre de traitement puis retour au dépôt (inclus dans le total)',perTour:'Par tournée'});
Object.assign(T.ar,{kmplant:'نحو مركز المعالجة ثم العودة إلى المستودع (ضمن المجموع)',perTour:'حسب الجولة'});
Object.assign(T.en,{kmplant:'to the treatment centre and back to depot (included in total)',perTour:'Per tour'});

// legal population per commune (INSEE, via @etalab/decoupage-administratif 6.1.0)
const POP={"Carquefou":20921,"La Chapelle-sur-Erdre":20690,"Mauves-sur-Loire":3409,"Brains":2709,"Indre":4160,"Orvault":28534,"Saint-Herblain":50973,"Bouaye":8343,"Bouguenais":20530,"Couëron":24103,"La Montagne":6505,"Nantes":327734,"Le Pellerin":5319,"Saint-Aignan de Grand Lieu":3996,"Saint-Jean-de-Boiseau":6067,"Saint-Léger-les-Vignes":2171,"Sautron":8555,"Sainte-Luce-sur-Loire":16400,"Saint-Sébastien-sur-Loire":28596,"Thouaré-sur-Loire":11004,"Basse-Goulaine":9679,"Rezé":43556,"Les Sorinières":9275,"Vertou":26227};
Object.assign(T.fr,{popl:'Population de la commune (INSEE, modifiable)',popf:'Option : population détaillée (GeoJSON WGS84, champ « ind » ou « population »)',res:'habitants couverts',out:'non couverts',covered:'des habitants à portée d’un point',after:'avec {n} emplacements proposés',est:'Estimation : population répartie sur les seules zones d’habitat (occupation du sol 2022), selon le type d’habitat. Distances à vol d’oiseau.',grid:'Calcul à partir du fichier de population ({n} mailles dans la commune).',per:'conteneurs pour 1 000 habitants',badf:'Fichier non reconnu : GeoJSON en longitude/latitude avec « ind » ou « population ».'});
Object.assign(T.ar,{popl:'عدد سكان البلدية (INSEE، قابل للتعديل)',popf:'اختياري: سكان مفصلون (GeoJSON WGS84، الحقل ind أو population)',res:'من السكان مغطَّون',out:'غير مغطَّين',covered:'من السكان قريبون من نقطة جمع',after:'بعد إضافة {n} مواقع مقترحة',est:'تقدير: السكان موزعون على مناطق السكن فقط (استعمال الأراضي 2022) حسب نوع السكن. المسافات خط مستقيم.',grid:'الحساب من ملف السكان ({n} خلية داخل البلدية).',per:'حاوية لكل 1000 نسمة',badf:'ملف غير معروف: GeoJSON بخطوط الطول والعرض مع ind أو population.'});
Object.assign(T.en,{popl:'Municipality population (INSEE, editable)',popf:'Optional: detailed population (WGS84 GeoJSON, field "ind" or "population")',res:'residents covered',out:'not covered',covered:'of residents within reach of a point',after:'with {n} suggested locations',est:'Estimate: population spread over residential land only (land use 2022), by housing type. Straight-line distances.',grid:'Computed from the population file ({n} cells in the municipality).',per:'containers per 1,000 residents',badf:'Unrecognised file: lon/lat GeoJSON with "ind" or "population".'});

// deterministic pseudo-random level, 20 to 100 %
const LV=new Map(P.map((p,i)=>[p,20+((i+1)*2654435761>>>0)%81]));
const level=p=>LV.get(p);
const selected=()=>$('mode').value==='2'?pts.filter(p=>level(p)>=+$('th').value):pts;
const loadOf=(p,f)=>p[3]*($('mode').value==='0'?f:level(p)/100);

const plant=L.marker([47.2165,-1.495],{draggable:true,icon:L.divIcon({className:'depot plant',html:'♻️',iconSize:[38,38]})}).on('dragend',()=>clear());
$('unload').onchange=()=>{$('unload').checked?plant.addTo(map):plant.remove();clear()};
$('better').onchange=()=>clear();

const marks=L.layerGroup().addTo(map),cover=L.layerGroup().addTo(map);
function mark(){marks.clearLayers();if($('mode').value==='2')selected().forEach(p=>L.circleMarker([p[1],p[2]],{radius:9,color:'#e11d48',weight:3,fill:false,interactive:false}).addTo(marks))}
['mode','th'].forEach(i=>$(i).addEventListener('change',()=>{clear();mark()}));
let popPts=null;
function setPop(){$('pop').value=POP[$('c').value]||''}
$('c').addEventListener('change',setPop);setPop();
$('popfile').onchange=async()=>{popPts=null;const file=$('popfile').files[0];if(!file)return;
try{popPts=JSON.parse(await file.text()).features.map(ft=>{const g=ft.geometry,c=g.type==='Point'?[g.coordinates]:g.type==='Polygon'?g.coordinates[0]:g.coordinates.flat(g.type==='MultiPolygon'?2:0),m=k=>c.reduce((s,v)=>s+v[k],0)/c.length;return{x:m(0),y:m(1),w:+(ft.properties.ind??ft.properties.population)}});
if(!popPts.length||popPts.some(p=>!(p.w>=0)||Math.abs(p.x)>180||Math.abs(p.y)>90))throw 0;$('covres').textContent=''}catch(e){popPts=null;$('popfile').value='';$('covres').textContent=t('badf')}};
let job=0;
function uncover(){job++;cover.clearLayers();$('covres').textContent='';$('cov').disabled=false}
function reset(){uncover();mark()}
['w','c','popfile'].forEach(i=>$(i).addEventListener('change',reset));['radius','pop'].forEach(i=>$(i).addEventListener('input',reset));$('reset').addEventListener('click',()=>{setPop();$('radius').value=200;reset()});

const lastRun={};let lastKey='';
function compare(){const m=$('mode').value;if(m==='0')return;
const key=[R.commune,$('w').value,R.cap,R.depot,$('unload').checked,plant.getLatLng(),$('better').checked].join('|');
if(key!==lastKey){delete lastRun[1];delete lastRun[2];lastKey=key}
lastRun[m]={km:R.km,n:R.tours.length,p:R.tours.reduce((a,x)=>a+x.stops.length,0),th:$('th').value};showCompare()}
function showCompare(){const a=lastRun[1],b=lastRun[2],f=x=>`${x.p} 📍 · ${x.n} 🚛 · ${x.km.toFixed(1)} km`;
$('cmp').innerHTML=!a&&!b?'':`<b>${t('cmp')}</b><br>${a&&b?`${f(a)}<br>${f(b)} (≥ ${b.th} %)<br><b>${(100*(b.km-a.km)/a.km).toFixed(1)} %</b> km`:t('run')}`}

function inside(x,y,g){const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;return polys.some(rings=>{let c=false;rings.forEach(r=>{for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}});return c})}
// inhabited land: only these cells carry residents and can receive a new collection point
const DENS=[1,.25,.45,1,.7]; // relative density: town centre, hamlet, houses, apartment blocks, mixed
const key=(r,c)=>r*100000+c;
const cellOf=(lat,lon)=>[Math.floor((lat-ZONES.lat0)/ZONES.dlat),Math.floor((lon-ZONES.lon0)/ZONES.dlon)];
const posOf=k=>[ZONES.lat0+(Math.floor(k/100000)+.5)*ZONES.dlat,ZONES.lon0+(k%100000+.5)*ZONES.dlon];
const home=new Map();
for(const[r,a]of Object.entries(ZONES.rows))for(let i=0;i<a.length;i+=3)for(let n=0;n<a[i+1];n++)home.set(key(+r,a[i]+n),a[i+2]);
const byCommune={};
function zonesOf(f){const n=f.properties.nom;if(!byCommune[n]){const b=L.geoJSON(f).getBounds();
byCommune[n]=[...home.keys()].filter(k=>{const[y,x]=posOf(k);return b.contains([y,x])&&inside(x,y,f.geometry)})}return byCommune[n]}
let proposals=[];
// nearest street point (OSRM) that is still in or next to inhabited land of the commune
async function street(lat,lon,f){const j=await api('nearest/v1/driving/'+lon+','+lat+'?number=5');
for(const w of j.waypoints){const[x,y]=w.location,[r,c]=cellOf(y,x);
if(w.distance<=100&&inside(x,y,f.geometry)&&[-1,0,1].some(i=>[-1,0,1].some(k=>home.has(key(r+i,c+k)))))return{lat:y,lon:x,name:w.name||''}}
return null}
$('cov').onclick=async()=>{uncover();const id=job,f=COMMUNES.features.find(f=>f.properties.nom===$('c').value),rad=+$('radius').value,type=$('w').value,town=$('c').value;
if(!f)return;if(!(rad>=50&&rad<=1000)){$('covres').textContent=t('badr');return}
const zone=zonesOf(f),kx=111320*Math.cos(47.22*Math.PI/180),ky=110540;
// demand per cell (residents)
const need=new Map(),add=(k,w)=>need.set(k,(need.get(k)||0)+w);
const file=popPts&&popPts.filter(p=>p.w>0&&inside(p.x,p.y,f.geometry));
if(file&&file.length)file.forEach(p=>add(key(...cellOf(p.y,p.x)),p.w));
else{const sum=zone.reduce((s,k)=>s+DENS[home.get(k)-1],0),pop=+$('pop').value>0?+$('pop').value:POP[town];zone.forEach(k=>add(k,pop*DENS[home.get(k)-1]/sum))}
const people=[...need.values()].reduce((a,b)=>a+b,0);if(!people)return;
// cell offsets inside the radius around any position
const around=(lat,lon,fn)=>{const[r,c]=cellOf(lat,lon),nr=Math.ceil(rad/(ZONES.dlat*ky))+1,nc=Math.ceil(rad/(ZONES.dlon*kx))+1;
for(let i=-nr;i<=nr;i++)for(let j=-nc;j<=nc;j++){const k=key(r+i,c+j),[y,x]=posOf(k);if(((x-lon)*kx)**2+((y-lat)*ky)**2<=rad*rad)fn(k)}};
const free=new Map(need),drop=(lat,lon)=>around(lat,lon,k=>free.delete(k)),left=()=>[...free.values()].reduce((a,b)=>a+b,0);
P.filter(p=>p[6]===type).forEach(p=>drop(p[1],p[2]));
const before=100*(1-left()/people);
P.filter(p=>p[6]===type&&p[5]===town).forEach(p=>L.circle([p[1],p[2]],{radius:rad,color:'#10a37f',weight:1,fillOpacity:.08,interactive:false}).addTo(cover));
free.forEach((w,k)=>{const[y,x]=posOf(k);L.rectangle([[y-ZONES.dlat/2,x-ZONES.dlon/2],[y+ZONES.dlat/2,x+ZONES.dlon/2]],{stroke:false,fillColor:'#e11d48',fillOpacity:.4,interactive:false}).addTo(cover)});
$('cov').disabled=true;$('covres').textContent=t('busy');
// candidates: inhabited cells only (every other cell in large municipalities)
const cand=zone.length>6000?zone.filter(k=>k%2===0&&Math.floor(k/100000)%2===0):zone;
const nr=Math.ceil(rad/(ZONES.dlat*ky)),nc=Math.ceil(rad/(ZONES.dlon*kx)),off=[];
for(let i=-nr;i<=nr;i++)for(let j=-nc;j<=nc;j++)if((i*ZONES.dlat*ky)**2+(j*ZONES.dlon*kx)**2<=rad*rad)off.push(key(i,j));
let online=true,last=0;const found=[],skip=new Set();
while(found.length<5&&free.size){
let best,score=0;for(const k of cand){if(skip.has(k))continue;let s=0;for(const o of off)s+=free.get(k+o)||0;if(s>score){score=s;best=k}}
if(!best||score<20)break;skip.add(best);
const[lat,lon]=posOf(best);let spot=null;
if(online){const pause=1100-(Date.now()-last);if(pause>0)await new Promise(z=>setTimeout(z,pause));if(id!==job)return;
try{spot=await street(lat,lon,f)}catch(e){online=false}last=Date.now();if(id!==job)return;
if(online&&!spot&&skip.size<15)continue}
const s=spot||{lat,lon,name:'',approx:true};
let gain=0;around(s.lat,s.lon,k=>{gain+=free.get(k)||0});if(gain<20)continue;drop(s.lat,s.lon);
found.push({...s,gain})}
proposals=found;
found.forEach((s,i)=>L.marker([s.lat,s.lon],{zIndexOffset:900,icon:L.divIcon({className:'sugg',html:i+1,iconSize:[26,26]})}).bindTooltip(esc((s.name||t('street'))+' · '+s.lat.toFixed(5)+', '+s.lon.toFixed(5))).addTo(cover));
const after=100*(1-left()/people),N=v=>Math.round(people*v/100).toLocaleString('fr-FR'),all=P.filter(p=>p[6]===type&&p[5]===town).length;
$('covres').innerHTML=`<b>${before.toFixed(1)} %</b> ${t('covered')}<br>👥 <b>${N(before)}</b> ${t('res')} · ${N(100-before)} ${t('out')}<br>→ <b>${after.toFixed(1)} %</b> ${t('after').replace('{n}',found.length)}<br>👥 <b>${N(after)}</b> ${t('res')}<br>${(1000*all/people).toFixed(2)} ${t('per')}`+
(found.length?`<ol>${found.map((s,i)=>`<li><a href="#" data-s="${i}">${esc(s.name||t('street'))}</a> (+${Math.round(s.gain).toLocaleString('fr-FR')} 👥)${s.approx?' · '+t('onsite'):''}<br><small dir="ltr">${s.lat.toFixed(5)}, ${s.lon.toFixed(5)}</small></li>`).join('')}</ol><button id="newcsv">${t('newpts')}</button>`:`<br>${t('none')}`)+
(online?'':`<p class="warn">${t('noroad')}</p>`)+`<small>${file&&file.length?t('grid').replace('{n}',file.length):t('est')}</small>`;
$('cov').disabled=false};
$('covres').onclick=e=>{const a=e.target.closest('[data-s]');if(a){e.preventDefault();const s=proposals[a.dataset.s];map.setView([s.lat,s.lon],17)}
if(e.target.id==='newcsv')download('emplacements.csv','text/csv;charset=utf-8','\ufeff'+['rang,rue,latitude,longitude,habitants_gagnes',...proposals.map((s,i)=>[i+1,'"'+s.name.replace(/"/g,'""')+'"',s.lat.toFixed(6),s.lon.toFixed(6),Math.round(s.gain)].join(','))].join('\n'))};
$('covoff').onclick=uncover;
$('langs').addEventListener('click',()=>{showCompare();uncover()});
document.querySelector('#langs .on').click();

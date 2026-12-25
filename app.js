const T={
fr:{spur:'Accès final aux points hors voie carrossable (inclus, à vérifier sur place)',heat:'Carte de chaleur (densité en volume)',off:'Désactivée',every:'Tous les déchets',low:'Faible',high:'Forte',waste:'Type de déchet',allpts:'Afficher tous les points (2 750)',many:'Calcul possible de 1 à 600 points. Choisissez une autre commune ou un autre déchet.',types:["Ordure ménagère", "Verre", "Déchet recyclable", "Papier-carton"],limits:'Limites des communes',legend:'Couleurs des communes',atelier:'Projet d’atelier professionnel · Master Géomatique Appliquée · FSBM Casablanca',assume:'Hypothèses de calcul',mstop:'Minutes par arrêt',l100:'Gazole (L / 100 km)',price:'Prix du gazole (€ / L)',shift:'Durée d’un poste (h)',save:'Garder ce scénario',print:'Imprimer / PDF',hours:'Durée',fuel:'Gazole',cost:'Coût gazole',saved:'Scénarios gardés',clear:'Effacer',over:'Tournées plus longues qu’un poste',order:'Ordre des arrêts',zoom:'Zoomer sur la tournée',dloc:'Emplacement du dépôt',dcoord:'Latitude, longitude',apply:'Appliquer',pick:'📍 Choisir sur la carte',centre:'Centre de la commune',dhelp:'Saisissez des coordonnées, cliquez sur la carte ou glissez le repère.',picking:'Cliquez sur la carte pour placer le dépôt (Échap pour annuler).',badpos:'Coordonnées invalides. Exemple : 47.18000, -1.55000',title:'Optimiser les tournées de collecte',commune:'Commune',base:'Fond de carte',cap:'Capacité du camion (m³)',fill:'Remplissage supposé (%)',go:'Calculer les tournées',play:'▶ Animer',pause:'⏸ Pause',csv:'Exporter CSV',reset:'Réinitialiser',speed:'Vitesse d’animation',method:'Méthode et limites',about:'CVRP sur distances routières (OSRM). Référence : plus proche voisin. Optimisation : Clarke et Wright puis 2-opt. Points réels (Nantes Métropole) ; dépôt, remplissage et capacité supposés. Profil routier voiture.',ready:'Déplacez le dépôt (🏭) si besoin, puis calculez.',wait:'Calcul en cours…',done:'Terminé. Cliquez sur une tournée pour la masquer.',bad:'Vérifiez le remplissage et la capacité.',err:'Service d’itinéraires indisponible. Vérifiez la connexion et réessayez.',tour:'Tournée',stops:'Arrêts',method2:'Méthode',nn:'Plus proche voisin',opt:'Optimisée',tours:'Tournées',gain:'Distance économisée',depot:'Dépôt (supposé)',maps:['Plan','Satellite','Relief','Clair','Sombre']},
ar:{spur:'الوصول الأخير إلى النقاط خارج طريق السيارات (محسوب، يجب التحقق ميدانياً)',heat:'الخريطة الحرارية (الكثافة حسب الحجم)',off:'معطلة',every:'كل النفايات',low:'ضعيفة',high:'قوية',waste:'نوع النفايات',allpts:'عرض كل النقاط (2750)',many:'الحساب ممكن من 1 إلى 600 نقطة. اختر بلدية أو نوعاً آخر.',types:["نفايات منزلية", "زجاج", "نفايات قابلة للتدوير", "ورق وكرتون"],limits:'حدود البلديات',legend:'ألوان البلديات',atelier:'مشروع الورشة المهنية · ماستر الجيوماتيك التطبيقية · FSBM الدار البيضاء',assume:'فرضيات الحساب',mstop:'دقائق لكل توقف',l100:'الديزل (لتر / 100 كم)',price:'سعر الديزل (€ / لتر)',shift:'مدة الوردية (ساعة)',save:'حفظ السيناريو',print:'طباعة / PDF',hours:'المدة',fuel:'الديزل',cost:'تكلفة الديزل',saved:'السيناريوهات المحفوظة',clear:'مسح',over:'جولات أطول من الوردية',order:'ترتيب التوقفات',zoom:'تكبير الجولة',dloc:'موقع المستودع',dcoord:'خط العرض، خط الطول',apply:'تطبيق',pick:'📍 اختيار على الخريطة',centre:'مركز البلدية',dhelp:'أدخل الإحداثيات أو اضغط على الخريطة أو اسحب العلامة.',picking:'اضغط على الخريطة لوضع المستودع (Esc للإلغاء).',badpos:'إحداثيات غير صالحة. مثال: 47.18000, -1.55000',title:'تحسين جولات جمع النفايات',commune:'البلدية',base:'خريطة الأساس',cap:'حمولة الشاحنة (م³)',fill:'نسبة الامتلاء المفترضة (%)',go:'احسب الجولات',play:'▶ تشغيل الحركة',pause:'⏸ إيقاف مؤقت',csv:'تصدير CSV',reset:'إعادة ضبط',speed:'سرعة الحركة',method:'المنهجية والحدود',about:'مسألة توجيه المركبات ذات السعة على مسافات طرقية (OSRM). المرجع: أقرب نقطة. التحسين: Clarke-Wright ثم 2-opt. النقاط حقيقية (نانت)، أما المستودع والامتلاء والحمولة فافتراضية. المسارات خاصة بالسيارات.',ready:'حرّك المستودع (🏭) عند الحاجة، ثم احسب.',wait:'جارٍ الحساب…',done:'تم الحساب. اضغط على جولة لإخفائها.',bad:'تحقق من نسبة الامتلاء والحمولة.',err:'خدمة المسارات غير متاحة. تحقق من الاتصال وأعد المحاولة.',tour:'الجولة',stops:'التوقفات',method2:'الطريقة',nn:'أقرب نقطة',opt:'المحسّنة',tours:'الجولات',gain:'المسافة الموفرة',depot:'المستودع (افتراضي)',maps:['الشوارع','القمر الاصطناعي','التضاريس','فاتحة','داكنة']},
en:{spur:'Final access to points off the drivable road (included, check on site)',heat:'Heat map (volume density)',off:'Off',every:'All waste types',low:'Low',high:'High',waste:'Waste type',allpts:'Show all points (2,750)',many:'Tours can be calculated for 1 to 600 points. Choose another municipality or waste type.',types:["Household waste", "Glass", "Recyclables", "Paper and cardboard"],limits:'Municipal boundaries',legend:'Municipality colours',atelier:'Professional workshop project · Master in Applied Geomatics · FSBM Casablanca',assume:'Calculation assumptions',mstop:'Minutes per stop',l100:'Diesel (L / 100 km)',price:'Diesel price (€ / L)',shift:'Shift length (h)',save:'Keep this scenario',print:'Print / PDF',hours:'Duration',fuel:'Diesel',cost:'Diesel cost',saved:'Saved scenarios',clear:'Clear',over:'Tours longer than a shift',order:'Stop order',zoom:'Zoom to tour',dloc:'Depot location',dcoord:'Latitude, longitude',apply:'Apply',pick:'📍 Pick on map',centre:'Municipality centre',dhelp:'Type coordinates, click the map or drag the marker.',picking:'Click the map to place the depot (Esc to cancel).',badpos:'Invalid coordinates. Example: 47.18000, -1.55000',title:'Optimize waste collection tours',commune:'Municipality',base:'Basemap',cap:'Truck capacity (m³)',fill:'Assumed fill level (%)',go:'Calculate tours',play:'▶ Animate',pause:'⏸ Pause',csv:'Export CSV',reset:'Reset',speed:'Animation speed',method:'Method and limits',about:'CVRP on road distances (OSRM). Baseline: nearest neighbour. Optimization: Clarke-Wright then 2-opt. Points are real (Nantes Métropole); depot, fill level and capacity are assumed. Car road profile.',ready:'Drag the depot (🏭) if needed, then calculate.',wait:'Calculating…',done:'Done. Click a tour to hide it.',bad:'Check the fill level and capacity.',err:'Routing service unavailable. Check your connection and retry.',tour:'Tour',stops:'Stops',method2:'Method',nn:'Nearest neighbour',opt:'Optimized',tours:'Tours',gain:'Distance saved',depot:'Depot (assumed)',maps:['Streets','Satellite','Topographic','Light','Dark']}};
const $=id=>document.getElementById(id),map=L.map('map',{preferCanvas:true});
const tiles=['World_Street_Map','World_Imagery','World_Topo_Map','Canvas/World_Light_Gray_Base','Canvas/World_Dark_Gray_Base'].map((n,i)=>L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/'+n+'/MapServer/tile/{z}/{y}/{x}',{attribution:'Esri',maxZoom:19,maxNativeZoom:i>2?16:19}));
tiles[0].addTo(map);
const layer=L.layerGroup().addTo(map),routes=L.layerGroup().addTo(map),col=['#d1495b','#1d4ed8','#e8871e','#7b2cbf','#0f766e','#8d5524','#c2185b','#333'];
let lang='fr',pts,depot,run=0,R=null,msg='ready',playing=false,last=0;
const t=k=>T[lang][k];
const TYPES=['Ordure ménagère','Verre','Déchet recyclable','Papier-carton'],TC=['#374151','#16a34a','#f2a900','#2563eb'];
function communes(){const keep=$('c').value||'Rezé',n={};P.forEach(p=>{n[p[5]]=(n[p[5]]||0)+(p[6]===$('w').value)});
$('c').replaceChildren(...Object.keys(n).sort((a,b)=>a.localeCompare(b,'fr')).map(k=>new Option(k+' ('+n[k]+')',k)));$('c').value=keep}
communes();
function say(k){msg=k;$('msg').textContent=t(k)}
function render(){
document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
if(playing)$('play').textContent=t('pause');
document.querySelectorAll('#langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
const i=Math.max($('b').selectedIndex,0);$('b').replaceChildren(...t('maps').map((n,k)=>new Option(n,k)));$('b').selectedIndex=i;
document.querySelectorAll('[data-al]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.al)));
[...$('w').options].forEach((o,i)=>o.textContent=T[lang].types[i]);
[...$('heat').options].forEach(o=>o.textContent=o.value===''?t('off'):o.value==='*'?t('every'):T[lang].types[TYPES.indexOf(o.value)]);
$('types').replaceChildren(...T[lang].types.map((n,i)=>{const s=document.createElement('span'),d=document.createElement('i');d.style.background=TC[i];s.append(d,n);return s}));
say(msg);map.invalidateSize();if(depot)depot.setTooltipContent(t('depot'));
$('play').disabled=$('csv').disabled=!R;
['save','geo','print'].forEach(i=>$(i).disabled=!R);scenarios();
if(!R){$('res').innerHTML='';return}
$('res').innerHTML=`<div class="kpis"><div class="kpi k1"><b>${R.tours.length}</b>${t('tours')}</div><div class="kpi k2"><b>${R.km.toFixed(1)}</b>km</div><div class="kpi k3"><b>${(100*(R.base[1]-R.km)/R.base[1]).toFixed(1)}%</b>${t('gain')}</div></div><div class="kpis"><div class="kpi"><b>${totals().h.toFixed(1)} h</b>${t('hours')}</div><div class="kpi"><b>${totals().l.toFixed(0)} L</b>${t('fuel')}</div><div class="kpi"><b>${totals().eur.toFixed(0)} €</b>${t('cost')}</div><div class="kpi"><b>${totals().co2.toFixed(0)} kg</b>CO₂</div></div>${R.tours.some(x=>hours(x)>+$('shift').value)?`<p class="warn">⚠️ ${t('over')}: ${R.tours.map((x,k)=>hours(x)>+$('shift').value?k+1:0).filter(Boolean).join(', ')}</p>`:''}${R.unload?`<div class="kpis"><div class="kpi"><b>${R.tours.reduce((a,x)=>a+x.plant,0).toFixed(1)} km</b>${t('kmplant')}</div></div><p class="note">${t('perTour')} : ${R.tours.map((x,k)=>(k+1)+' → '+x.plant.toFixed(1)+' km').join(' · ')}</p>`:''}<p><small>┄ ${t('spur')} : ${R.tours.reduce((a,x)=>a+x.access,0).toFixed(1)} km</small></p><div class="compare">${[['nn',R.base[1]],['opt',R.km]].map(([k,v])=>`<p>${t(k)}: ${v.toFixed(1)} km<i style="width:${100*v/Math.max(R.base[1],R.km)}%"></i></p>`).join('')}</div><table><tr><th>${t('tour')}</th><th>${t('stops')}</th><th>m³</th><th>km</th><th>h</th><th></th></tr>${R.tours.map((x,k)=>`<tr data-k="${k}" class="${x.hide?'off':''}"><td style="color:${col[k%8]}">● ${k+1}</td><td>${x.stops.length}</td><td>${x.load.toFixed(1)}</td><td>${x.km.toFixed(1)}</td><td>${hours(x).toFixed(1)}</td><td><button data-z="${k}" title="${t('zoom')}" aria-label="${t('zoom')}">🔍</button></td></tr>`).join('')}</table>${R.tours[R.sel]?`<h3>${t('order')} · ${t('tour')} ${R.sel+1}</h3><ol>${R.tours[R.sel].order.map(p=>`<li>${esc(p[0]+' '+p[4])} (${p[3]} m³)</li>`).join('')}</ol>`:''}`}
function clear(){run++;R=null;playing=false;routes.clearLayers();msg='ready';$('go').disabled=false;render()}
// one colour per commune (golden-angle hues keep neighbours apart)
const hue={};COMMUNES.features.map(f=>f.properties.nom).sort((a,b)=>a.localeCompare(b,'fr')).forEach((n,i)=>hue[n]='hsl('+Math.round(i*137.508%360)+',70%,42%)');
const limits=L.geoJSON(COMMUNES,{style:f=>({color:hue[f.properties.nom],weight:2,fillOpacity:.14}),onEachFeature:(f,l)=>l.bindTooltip(f.properties.nom,{sticky:true})}).addTo(map);
function highlight(){limits.eachLayer(l=>{const on=l.feature.properties.nom===$('c').value;l.setStyle({weight:on?4:2,fillOpacity:on?.26:.12})})}
Object.keys(hue).forEach(n=>{const li=document.createElement('li'),i=document.createElement('i');i.style.background=hue[n];li.append(i,n);$('leg').append(li)});
$('lim').onchange=()=>{if($('lim').checked){limits.addTo(map);limits.bringToBack()}else limits.remove()};
// full information sheet of one point
function info(p){const d=document.createElement('div');d.className='info';const h=document.createElement('b');h.textContent=p[6]+' · '+(p[0]||'—');const tb=document.createElement('table');
FIELDS.forEach((f,i)=>{const tr=tb.insertRow();tr.insertCell().textContent=f;tr.insertCell().textContent=p[7][i]||'—'});
[['Latitude',p[1]],['Longitude',p[2]]].forEach(([f,v])=>{const tr=tb.insertRow();tr.insertCell().textContent=f;tr.insertCell().textContent=v});const lv=tb.insertRow();lv.insertCell().textContent=t('sim');lv.insertCell().textContent=level(p)+' %';d.append(h,tb);return d}
const dot=(p,r)=>L.circleMarker([p[1],p[2]],{radius:r,color:'#fff',weight:1,fillColor:TC[TYPES.indexOf(p[6])],fillOpacity:.95}).bindPopup(()=>info(p),{maxWidth:320});
const all=L.layerGroup(P.map(p=>dot(p,4))).addTo(map);
$('all').onchange=()=>$('all').checked?all.addTo(map):all.remove();
// heat map over all municipalities, weighted by column volume
let heat;
function drawHeat(){const v=$('heat').value;if(heat)heat.remove();heat=null;$('scale').hidden=!v;if(!v)return;
heat=L.heatLayer(P.filter(p=>v==='*'||p[6]===v).map(p=>[p[1],p[2],Math.min(p[3]/5,1)]),{radius:16,blur:14,maxZoom:14,max:1.5,minOpacity:.3}).addTo(map);
heat._canvas.style.pointerEvents='none'}
$('heat').onchange=()=>{const on=!!$('heat').value;$('all').checked=!on;$('all').onchange();drawHeat();if(on)map.fitBounds(P.map(p=>[p[1],p[2]]))};
const area=()=>pts.length?pts:P.filter(p=>p[5]===$('c').value);
function show(){highlight();layer.clearLayers();pts=P.filter(p=>p[5]===$('c').value&&p[6]===$('w').value);
pts.forEach(p=>dot(p,6).addTo(layer));
const m=k=>area().reduce((s,p)=>s+p[k],0)/area().length;
depot=L.marker([m(1),m(2)],{draggable:true,zIndexOffset:1000,icon:L.divIcon({className:'depot',html:'🏭',iconSize:[38,38]})}).bindTooltip('').addTo(layer).on('dragend',()=>{fill();clear()});
picking(false);fill();
map.fitBounds(area().map(p=>[p[1],p[2]]),{padding:[30,30]});clear()}
$('w').onchange=()=>{communes();show()};
function fill(){const d=depot.getLatLng();$('pos').value=d.lat.toFixed(5)+', '+d.lng.toFixed(5)}
function setDepot(lat,lng){depot.setLatLng([lat,lng]);fill();clear();if(!map.getBounds().contains([lat,lng]))map.panTo([lat,lng])}
function picking(on){$('pick').setAttribute('aria-pressed',on);map.getContainer().classList.toggle('picking',on);if(on)say('picking');else if(msg==='picking')say('ready')}
function applyPos(){const m=$('pos').value.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)$/);
if(!m||Math.abs(m[1])>90||Math.abs(m[2])>180){say('badpos');return}picking(false);setDepot(+m[1],+m[2])}
$('apply').onclick=applyPos;
$('pos').onkeydown=e=>{if(e.key==='Enter')applyPos()};
$('pick').onclick=()=>picking($('pick').getAttribute('aria-pressed')!=='true');
$('centre').onclick=()=>{picking(false);const m=k=>area().reduce((s,p)=>s+p[k],0)/area().length;setDepot(m(1),m(2))};
map.on('click',e=>{if($('pick').getAttribute('aria-pressed')!=='true')return;const p=e.latlng.wrap();picking(false);setDepot(p.lat,p.lng)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')picking(false)});
const hours=x=>(x.drive+x.stops.length*60*(+$('mstop').value))/3600;
function totals(){const h=R.tours.reduce((a,x)=>a+hours(x),0),l=R.km*(+$('l100').value)/100;return{h,l,eur:l*(+$('price').value),co2:l*2.65}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let S=[];try{S=JSON.parse(localStorage.getItem('scen'))||[]}catch(e){}
function keep(){try{localStorage.setItem('scen',JSON.stringify(S))}catch(e){}}
function scenarios(){$('scen').innerHTML=S.length?`<h3>${t('saved')}</h3><div class="scroll"><table><tr><th>${t('commune')}</th><th>m³ / %</th><th>${t('tours')}</th><th>km</th><th>h</th><th>€</th></tr>${S.map(s=>`<tr><td>${esc(s.c)}</td><td>${s.q} / ${s.f}</td><td>${s.n}</td><td>${s.km}</td><td>${s.h}</td><td>${s.eur}</td></tr>`).join('')}</table></div><button id="wipe">${t('clear')}</button>`:''}
function download(name,type,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()}
$('save').onclick=()=>{const s=totals();S.push({c:R.commune,q:R.cap,f:Math.round(R.fill),n:R.tours.length,km:R.km.toFixed(1),h:s.h.toFixed(1),eur:s.eur.toFixed(0)});keep();scenarios()};
$('scen').onclick=e=>{if(e.target.id==='wipe'){S=[];keep();scenarios()}};
$('geo').onclick=()=>download('tournees.geojson','application/geo+json',JSON.stringify({type:'FeatureCollection',features:[{type:'Feature',properties:{type:'depot'},geometry:{type:'Point',coordinates:[R.depot[1],R.depot[0]]}},...R.tours.map((x,k)=>({type:'Feature',properties:{tour:k+1,stops:x.stops.length,load_m3:+x.load.toFixed(1),km:+x.km.toFixed(1),km_via_treatment_centre:+x.plant.toFixed(1),hours:+hours(x).toFixed(2)},geometry:{type:'LineString',coordinates:x.path.map(c=>[c[1],c[0]])}}))]}));
$('print').onclick=()=>print();
['mstop','l100','price','shift'].forEach(i=>$(i).oninput=render);
function frame(now){const dt=Math.min(now-last,100)/1000;last=now;
if(playing&&R){let moving=false;R.tours.forEach(x=>{if(x.hide)return;x.pos=Math.min(x.pos+dt*$('v').value*100,x.total);let i=1;while(i<x.d.length-1&&x.d[i]<x.pos)i++;
const a=x.path[i-1],b=x.path[i]||a,f=(x.pos-x.d[i-1])/(x.d[i]-x.d[i-1]||1);x.truck.setLatLng([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);if(x.pos<x.total)moving=true});
if(!moving){playing=false;render()}}requestAnimationFrame(frame)}
$('go').onclick=async()=>{clear();const id=run,Q=+$('q').value,f=+$('f').value/100,stops=selected(),w=[0,...stops.map(p=>loadOf(p,f))],U=$('unload').checked?plant.getLatLng():null;
if(!stops.length||stops.length>600){say('many');return}
if(!(f>0&&f<=1)||Math.max(...w)>Q){say('bad');return}
$('go').disabled=true;say('wait');
try{const d=depot.getLatLng(),C=[[d.lat,d.lng],...stops.map(p=>[p[1],p[2]])],s=a=>a.map(c=>c[1]+','+c[0]).join(';');
// sectors of 99 points at most, swept by angle around the depot (routing server limit)
const ang=i=>Math.atan2(C[i][0]-d.lat,(C[i][1]-d.lng)*Math.cos(d.lat*Math.PI/180));
const order=stops.map((_,i)=>i+1).sort((x,y)=>ang(x)-ang(y)),ns=Math.ceil(order.length/98),size=Math.ceil(order.length/ns);
const best=[],meters=[],toPlant=[];let baseN=0,baseM=0;
for(let z=0;z<ns;z++){const ids=[0,...order.slice(z*size,(z+1)*size)];
if(z){await new Promise(y=>setTimeout(y,1100))}if(id!==run)return;
if(ns>1)$('msg').textContent=t('wait')+' '+(z+1)+'/'+ns;
const pc=ids.map(i=>C[i]);if(U)pc.push([U.lat,U.lng]);
const M=(await api('table/v1/driving/'+s(pc)+'?annotations=distance')).distances;if(id!==run)return;
if(M.some(r=>r.includes(null)))throw Error('null');
// with unloading, every return goes stop -> treatment centre -> depot
const n=ids.length,D=M.slice(0,n).map((r,i)=>r.slice(0,n).map((v,k)=>U&&i&&!k?r[n]+M[n][0]:v));
const wl=ids.map(i=>w[i]),base=nearest(D,wl,Q);let sol=savings(D,wl,Q).map(r=>opt2(r,D));const alt=base.map(r=>opt2(r,D));if(total(alt,D)<total(sol,D))sol=alt;
if($('better').checked)sol=improve(sol,D,wl,Q);
baseN+=base.length;baseM+=total(base,D);sol.forEach(r=>{best.push(r.map(i=>ids[i]));meters.push(len(r,D));toPlant.push(U?M[r[r.length-1]][n]+M[n][0]:0)})}
const tours=[];footDown=false;
for(const r of best){await new Promise(z=>setTimeout(z,1100));if(id!==run)return;
if(best.length>15)$('msg').textContent=t('wait')+' '+(tours.length+1)+'/'+best.length;
const res=await api('route/v1/driving/'+s([C[0],...r.map(i=>C[i]),...(U?[[U.lat,U.lng]]:[]),C[0]])+'?overview=full&geometries=geojson&continue_straight=false');const leg=res.routes[0],g=leg.geometry;if(id!==run)return;
const road=g.coordinates.map(c=>[c[1],c[0]]),path=[],spurs=[];let from=0,done=0,extra=0;
// splice a there-and-back access into the road path at every stop the road does not touch
for(let n=0;n<r.length;n++){const w0=res.waypoints[n+1].location,snap=[w0[1],w0[0]],point=C[r[n]],gap=map.distance(snap,point),at=along(road,snap,from);from=at;
if(gap<=3)continue;const spur=await access(snap,point,gap);if(id!==run)return;
path.push(...road.slice(done,at+1),...spur,...[...spur].reverse());done=at+1;spurs.push(spur);for(let i=1;i<spur.length;i++)extra+=2*map.distance(spur[i-1],spur[i])}
path.push(...road.slice(done));const dist=[0];for(let i=1;i<path.length;i++)dist.push(dist[i-1]+map.distance(path[i-1],path[i]));
const c=col[tours.length%8],group=L.layerGroup().addTo(routes);L.polyline(road,{color:c,weight:4,opacity:.75}).addTo(group);spurs.forEach(s=>L.polyline(s,{color:c,weight:4,opacity:.9,dashArray:'2 7'}).addTo(group));
r.forEach(i=>L.circleMarker(C[i],{radius:6,color:c,fillOpacity:1}).addTo(group));
const truck=L.marker(path[0],{icon:L.divIcon({className:'truck',html:'🚛',iconSize:[30,30]})}).addTo(group);
tours.push({access:extra/1000,drive:leg.duration+extra/(8/3.6),stops:r,load:r.reduce((a,i)=>a+w[i],0),km:(meters[tours.length]+extra)/1000,plant:toPlant[tours.length]/1000,path,d:dist,total:dist[dist.length-1],pos:0,truck,group,order:r.map(i=>stops[i-1])})}
R={unload:!!U,depot:[d.lat,d.lng],commune:$('c').value,cap:Q,fill:f*100,tours,km:tours.reduce((a,x)=>a+x.km,0),base:[baseN,baseM/1000+tours.reduce((a,x)=>a+x.access,0)]};msg='done';render();compare()}
catch(e){if(id===run)say('err')}
finally{if(id===run)$('go').disabled=false}};
$('play').onclick=()=>{playing=!playing;if(playing&&R.tours.every(x=>x.hide||x.pos>=x.total))R.tours.forEach(x=>x.pos=0);render()};
$('res').onclick=e=>{const z=e.target.closest('button[data-z]');
if(z){const k=+z.dataset.z,x=R.tours[k];R.sel=k;if(x.hide){x.hide=false;routes.addLayer(x.group)}map.fitBounds(x.path,{padding:[30,30]});render();return}
const tr=e.target.closest('tr[data-k]');if(!tr)return;const x=R.tours[tr.dataset.k];x.hide=!x.hide;x.hide?routes.removeLayer(x.group):routes.addLayer(x.group);render()};
$('csv').onclick=()=>{const rows=['tour,stop,id,latitude,longitude'];R.tours.forEach((x,k)=>x.order.forEach((p,n)=>rows.push([k+1,n+1,p[0],p[1],p[2]].join(','))));
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));a.download='tournees.csv';a.click()};
$('b').onchange=()=>{tiles.forEach(x=>map.removeLayer(x));tiles[$('b').value].addTo(map)};
$('langs').onclick=e=>{if(e.target.dataset.l){lang=e.target.dataset.l;render()}};
$('c').onchange=show;$('reset').onclick=()=>{$('q').value=30;$('f').value=70;show()};
show();requestAnimationFrame(frame);

// interface helpers: section summaries, visual basemap picker, distance measurement
Object.assign(T.fr,{sec1:'Zone',sec2:'Collecte',sec3:'Dépôt',sec4:'Affichage',ms:'📏 Mesurer',msundo:'↶ Annuler',msclear:'Effacer',msroute:'Par la route',mshelp:'Cliquez sur la carte pour ajouter des points (Échap pour quitter).',msair:'{n} point(s) · à vol d’oiseau',msby:'Par la route : ',base:'Fond de carte'});
Object.assign(T.ar,{sec1:'المنطقة',sec2:'الجمع',sec3:'المستودع',sec4:'العرض',ms:'📏 قياس',msundo:'↶ تراجع',msclear:'مسح',msroute:'عبر الطريق',mshelp:'اضغط على الخريطة لإضافة نقاط (Esc للخروج).',msair:'{n} نقطة · خط مستقيم',msby:'عبر الطريق: '});
Object.assign(T.en,{sec1:'Area',sec2:'Collection',sec3:'Depot',sec4:'Display',ms:'📏 Measure',msundo:'↶ Undo',msclear:'Clear',msroute:'By road',mshelp:'Click the map to add points (Esc to quit).',msair:'{n} point(s) · straight line',msby:'By road: '});
(()=>{
// current values in each section header
const pick=id=>$(id).selectedOptions[0]?.textContent||'';
function summary(){const set=(n,v)=>{if($('sum'+n).textContent!==v)$('sum'+n).textContent=v};
set(1,$('c').value+' · '+pick('w'));set(2,$('q').value+' m³ · '+$('f').value+' %');set(3,$('pos').value);set(4,t('maps')[$('b').value]||'')}
// basemap picker (drives the original select, so the rest of the app is unchanged)
const thumb=i=>tiles[i]._url.replace('{z}','13').replace('{y}','2876').replace('{x}','4060');
function basemaps(){const cur=+$('b').value,names=t('maps');
$('bmbtn').querySelector('img').src=thumb(cur);$('bmbtn').querySelector('span').textContent=names[cur];$('bmbtn').title=t('base');
$('bmlist').replaceChildren(...names.map((n,i)=>{const b=document.createElement('button'),im=new Image(),s=document.createElement('span');im.src=thumb(i);im.alt='';s.textContent=n;b.append(im,s);b.setAttribute('aria-pressed',i===cur);
b.onclick=()=>{$('b').value=i;$('b').onchange();open(false);basemaps()};return b}))}
const open=v=>{$('bmlist').hidden=!v;$('bmbtn').setAttribute('aria-expanded',v)};
$('bmbtn').onclick=()=>open($('bmlist').hidden);
// distance measurement
map.createPane('measure').style.zIndex=450;map.getPane('measure').style.pointerEvents='none';
const svg=L.svg({pane:'measure'}),layer=L.layerGroup().addTo(map);let pts=[],req=0;window.measuring=false;
const fmt=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(2)+' km';
function draw(road){req++;layer.clearLayers();let total=0;
if(pts.length>1)L.polyline(pts,{renderer:svg,color:'#e11d48',weight:4,dashArray:'8 8',interactive:false}).addTo(layer);
pts.forEach((p,i)=>{const m=L.circleMarker(p,{renderer:svg,radius:5,color:'#e11d48',weight:3,fillColor:'#fff',fillOpacity:1,interactive:false}).addTo(layer);
if(i){const d=map.distance(pts[i-1],p);total+=d;m.bindTooltip(fmt(d),{permanent:true,direction:'top',className:'mslabel'})}});
$('mstotal').textContent=fmt(total);$('msinfo').textContent=pts.length?t('msair').replace('{n}',pts.length):t('mshelp');$('msroad').textContent='';
$('msundo').disabled=$('msclear').disabled=!pts.length;$('msroute').disabled=pts.length<2}
window.measureAdd=p=>{pts.push(p);draw()};
function measure(on){window.measuring=on;$('ms').setAttribute('aria-pressed',on);$('msbox').hidden=!on;map.getContainer().classList.toggle('measuring',on);
if(on){picking(false);map.doubleClickZoom.disable();map.closePopup()}else{map.doubleClickZoom.enable();pts=[]}draw()}
$('ms').onclick=()=>measure(!window.measuring);
map.on('click',e=>{if(window.measuring)window.measureAdd(e.latlng)});
map.on('popupopen',()=>{if(window.measuring)map.closePopup()});
$('msundo').onclick=()=>{pts.pop();draw()};$('msclear').onclick=()=>{pts=[];draw()};
$('msroute').onclick=async()=>{const id=req;$('msroad').textContent='…';
try{const j=await api('route/v1/driving/'+pts.map(p=>p.lng+','+p.lat).join(';')+'?overview=false');if(id===req)$('msroad').textContent=t('msby')+fmt(j.routes[0].distance)}
catch(e){if(id===req)$('msroad').textContent=t('err')}};
$('pick').addEventListener('click',()=>{if(window.measuring)measure(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(window.measuring)measure(false);open(false)}});
// keep the 3D state, translations and summaries in step
new MutationObserver(()=>$('stage').classList.toggle('in3d',!$('map3d').hidden)).observe($('map3d'),{attributes:true});
$('langs').addEventListener('click',()=>{basemaps();draw();summary()});
render();basemaps();draw();summary();setInterval(summary,400);
})();

// motion that answers an action: the header lorry hurries while tours are computed, result figures count up
(()=>{
const head=document.querySelector('header'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let stop;
$('go').addEventListener('click',()=>{head.classList.add('busy');clearTimeout(stop);stop=setTimeout(()=>head.classList.remove('busy'),60000)});
new MutationObserver(()=>{if($('go').disabled)return;head.classList.remove('busy')}).observe($('msg'),{childList:true,characterData:true,subtree:true});
new MutationObserver(()=>{const figures=$('res').querySelectorAll('.kpi b');if(!figures.length)return;head.classList.remove('busy');if(calm)return;
figures.forEach(el=>{const m=el.textContent.match(/^(-?\d+(?:\.(\d+))?)(.*)$/);if(!m)return;const final=el.textContent,to=+m[1],d=m[2]?.length||0,from=performance.now();
const step=now=>{const x=Math.min(1,(now-from)/800);el.textContent=x<1?(to*(1-Math.pow(1-x,3))).toFixed(d)+m[3]:final;if(x<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}).observe($('res'),{childList:true});
})();

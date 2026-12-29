// 3D buildings view: a MapLibre map laid over the Leaflet map, mirroring whatever Leaflet currently shows
Object.assign(T.fr,{v3d:'🏢 Vue 3D',v2d:'🗺️ Vue 2D',v3load:'Chargement de la 3D…',v3err:'Vue 3D indisponible. Vérifiez la connexion Internet et que WebGL est activé.',v3hint:'Clic droit (ou deux doigts) pour pivoter et incliner'});
Object.assign(T.ar,{v3d:'🏢 عرض ثلاثي الأبعاد',v2d:'🗺️ عرض ثنائي الأبعاد',v3load:'جارٍ تحميل العرض ثلاثي الأبعاد…',v3err:'العرض ثلاثي الأبعاد غير متاح. تحقق من الاتصال وتفعيل WebGL.',v3hint:'الزر الأيمن (أو إصبعان) للتدوير والإمالة'});
Object.assign(T.en,{v3d:'🏢 3D view',v2d:'🗺️ 2D view',v3load:'Loading 3D…',v3err:'3D view unavailable. Check your connection and that WebGL is enabled.',v3hint:'Right-drag (or two fingers) to rotate and tilt'});
Object.assign(T.fr,{v3real:'📷 Photo réelle',v3plan:'🗺️ Plan'});Object.assign(T.ar,{v3real:'📷 صورة حقيقية',v3plan:'🗺️ خريطة'});Object.assign(T.en,{v3real:'📷 Real imagery',v3plan:'🗺️ Street map'});
Object.assign(T.fr,{v3orbit:'🎥 Survol',v3stop:'⏹ Arrêter'});Object.assign(T.ar,{v3orbit:'🎥 جولة جوية',v3stop:'⏹ إيقاف'});Object.assign(T.en,{v3orbit:'🎥 Orbit',v3stop:'⏹ Stop'});
(()=>{
const IGN_PHOTO='https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}';
const IGN_BDTOPO='https://data.geopf.fr/tms/1.0.0/BDTOPO/{z}/{x}/{y}.pbf';
let real=false;
const LIB='https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/dist/maplibre-gl',STYLE='https://tiles.openfreemap.org/styles/liberty';
const mode=$('v3mode'),btn=$('v3'),box=$('map3d'),note=$('v3note');
let gl=null,ready=false,open=false,timer=0,moving=0,lib=null;const icons=new Map();
const load=()=>lib||(lib=new Promise((ok,ko)=>{const c=document.createElement('link');c.rel='stylesheet';c.href=LIB+'.css';document.head.append(c);
const s=document.createElement('script');s.src=LIB+'.js';s.onload=ok;s.onerror=()=>{s.remove();lib=null;ko()};document.head.append(s)}));
function label(k){btn.dataset.t=k;btn.textContent=t(k)}
function tell(k){note.hidden=!k;if(k){note.dataset.t=k;note.textContent=t(k)}}
// every vector layer visible in Leaflet, as GeoJSON
function collect(){const f=[],refs=[],add=(type,coordinates,o,layer)=>{const id=refs.push(layer)-1;
f.push({type:'Feature',properties:{id,color:o.color||'#333',fill:o.fillColor||o.color||'#333',width:o.weight??3,opacity:o.opacity??1,fillOpacity:o.fill===false?0:o.fillOpacity??.2,stroke:o.stroke===false?0:1,radius:o.radius||6,dash:o.dashArray?1:0},geometry:{type,coordinates}})};
const ll=p=>[p.lng,p.lat],ring=a=>{const r=a.map(ll);r.push(r[0]);return r};
map.eachLayer(l=>{const o=l.options;
if(l instanceof L.Circle){const c=l.getLatLng(),d=l.getRadius()/110540,k=Math.cos(c.lat*Math.PI/180);add('Polygon',[Array.from({length:49},(_,i)=>[c.lng+d*Math.cos(i*Math.PI/24)/k,c.lat+d*Math.sin(i*Math.PI/24)])],o,l)}
else if(l instanceof L.CircleMarker)add('Point',ll(l.getLatLng()),o,l);
else if(l instanceof L.Polygon){const a=l.getLatLngs();(L.LineUtil.isFlat(a)?[[a]]:L.LineUtil.isFlat(a[0])?[a]:a).forEach(p=>add('Polygon',p.map(ring),o,l))}
else if(l instanceof L.Polyline&&L.LineUtil.isFlat(l.getLatLngs()))add('LineString',l.getLatLngs().map(ll),o,l)});
return{data:{type:'FeatureCollection',features:f},refs}}
let refs=[];
function sync(){if(!ready)return;const c=collect();refs=c.refs;gl.getSource('app').setData(c.data)}
// HTML icons (depot, treatment centre, trucks, proposed locations) become MapLibre markers
function markers(){if(!ready)return;const seen=new Set();
map.eachLayer(l=>{if(!(l instanceof L.Marker)||!l.options.icon.options.className)return;seen.add(l);let m=icons.get(l);
if(!m){const o=l.options.icon.options,e=document.createElement('div');e.className=o.className;e.innerHTML=o.html;e.style.width=o.iconSize[0]+'px';e.style.height=o.iconSize[1]+'px';const tip=l.getTooltip();if(tip)e.title=String(tip.getContent()).replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n));
m=new maplibregl.Marker({element:e}).setLngLat([0,0]).addTo(gl);icons.set(l,m)}
const p=l.getLatLng();m.setLngLat([p.lng,p.lat])});
icons.forEach((m,l)=>{if(!seen.has(l)){m.remove();icons.delete(l)}})}
// two looks, same surveyed buildings: a light illustrated map (default), or IGN aerial imagery
const SKY={'sky-color':'#8fc4f2','horizon-color':'#e8f2fa','fog-color':'#eef1ee','sky-horizon-blend':.7,'horizon-fog-blend':.6,'fog-ground-blend':.75};
// recolour the OpenFreeMap style with soft, calm tones
function softMap(){for(const l of gl.getStyle().layers){const set=(k,v)=>gl.setPaintProperty(l.id,k,v),src=l['source-layer'];
if(l.type==='background')set('background-color','#f3f0e9');
else if(l.type==='fill'&&src==='water')set('fill-color','#a6d4f2');
else if(l.type==='fill'&&(src==='park'||/park|wood|grass|forest/.test(l.id))){set('fill-color','#c6e5b3');set('fill-opacity',.85)}
else if(l.type==='fill'&&src==='building')gl.setLayoutProperty(l.id,'visibility','none');
else if(l.type==='line'&&src==='transportation'&&!/rail|path|casing|hatching/.test(l.id))set('line-color',/motorway|trunk|primary/.test(l.id)?'#ffe29a':'#ffffff')}}
function apply(){if(!gl||!gl.getLayer('photo'))return;gl.setLayoutProperty('photo','visibility',real?'visible':'none');
if(gl.getLayer('app-fill'))gl.setPaintProperty('app-fill','fill-opacity',['*',['get','fillOpacity'],real?.15:.3]);
gl.setPaintProperty('ign-shadow','fill-opacity',real?.1:.16);label2()}
function label2(){mode.dataset.t=real?'v3plan':'v3real';mode.textContent=t(mode.dataset.t)}
// slow camera turn around the centre; any touch of the map stops it
const orbit=$('v3orbit');let spin=0;
function stopOrbit(){cancelAnimationFrame(spin);spin=0;orbit.dataset.t='v3orbit';orbit.textContent=t('v3orbit')}
orbit.onclick=()=>{if(spin){stopOrbit();return}if(!ready)return;gl.stop();orbit.dataset.t='v3stop';orbit.textContent=t('v3stop');let last=performance.now();
const step=now=>{gl.setBearing(gl.getBearing()+(now-last)*.006);last=now;spin=requestAnimationFrame(step)};spin=requestAnimationFrame(step)};
['pointerdown','wheel'].forEach(e=>box.addEventListener(e,()=>{if(spin)stopOrbit()},{passive:true}));
// entering 3D: the camera tilts down from a flat view
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function flyIn(view){if(calm){gl.jumpTo(view);return}gl.jumpTo({...view,pitch:0,bearing:0,zoom:view.zoom-.8});gl.easeTo({...view,duration:2200,easing:x=>1-Math.pow(1-x,3)})}
mode.onclick=()=>{real=!real;apply()};
function setup(){
if(!gl.getLayer('building-3d')&&gl.getSource('openmaptiles'))gl.addLayer({id:'building-3d',type:'fill-extrusion',source:'openmaptiles','source-layer':'building',minzoom:14});
if(gl.getLayer('building-3d')){const h=['coalesce',['get','render_height'],6];
gl.setLayerZoomRange('building-3d',13,24);
gl.setPaintProperty('building-3d','fill-extrusion-color','#eeeae2');
gl.setPaintProperty('building-3d','fill-extrusion-height',h);
gl.setPaintProperty('building-3d','fill-extrusion-base',['coalesce',['get','render_min_height'],0]);
gl.setPaintProperty('building-3d','fill-extrusion-opacity',.95);
gl.setLayerZoomRange('building-3d',13,15)}
softMap();
// real layers from IGN (France): aerial photography, and BD TOPO buildings with their surveyed height
const under=gl.getLayer('building-3d')?'building-3d':undefined,first=gl.getStyle().layers.find(l=>l.type==='symbol')?.id;
gl.addSource('photo',{type:'raster',tiles:[IGN_PHOTO],tileSize:256,maxzoom:19,attribution:'Orthophotos © IGN'});
gl.addLayer({id:'photo',type:'raster',source:'photo',layout:{visibility:real?'visible':'none'},paint:{'raster-saturation':.1,'raster-fade-duration':300}},under||first);
gl.addSource('bdtopo',{type:'vector',tiles:[IGN_BDTOPO],minzoom:15,maxzoom:18,attribution:'BD TOPO © IGN'});
const hb=['case',['has','hauteur'],['to-number',['get','hauteur'],3],['has','nombre_d_etages'],['*',3,['to-number',['get','nombre_d_etages'],1]],3];
// roof and wall colours follow the surveyed material codes when the tile has them
const code=k=>['slice',['to-string',['coalesce',['get',k],'']],0,1];
const wall=['match',code('materiaux_des_murs'),'1','#e9e1d1','2','#e6ddcb','3','#efeadd','4','#e9c9b4','#f1ede5'];
const roof=['match',code('materiaux_de_la_toiture'),'1','#cf8a6c','2','#8794a3','3','#c3cbd1','4','#d8d5cd',['step',hb,'#d9b7a2',9,'#dcd8d0',25,'#c5d0d8']];
const base={source:'bdtopo','source-layer':'batiment',minzoom:15};
gl.addLayer({...base,id:'ign-shadow',type:'fill',paint:{'fill-color':'#22343f','fill-opacity':.16,'fill-translate':[7,-5],'fill-translate-anchor':'map'}},under||first);
gl.addLayer({...base,id:'ign-buildings',type:'fill-extrusion',paint:{'fill-extrusion-color':wall,'fill-extrusion-height':hb,'fill-extrusion-opacity':1,'fill-extrusion-vertical-gradient':true}});
gl.addLayer({...base,id:'ign-roofs',type:'fill-extrusion',paint:{'fill-extrusion-color':roof,'fill-extrusion-base':hb,'fill-extrusion-height':['+',hb,.6],'fill-extrusion-opacity':1,'fill-extrusion-vertical-gradient':false}});
gl.setLight({anchor:'map',color:'#fff4e2',position:[1.3,215,40],intensity:.38});
gl.setSky(SKY);
gl.addSource('app',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
const is=g=>['==',['geometry-type'],g],below=under||'ign-shadow';
// areas and routes lie on the ground, under the buildings; points stay on top
gl.addLayer({id:'app-fill',type:'fill',source:'app',filter:is('Polygon'),paint:{'fill-color':['get','fill'],'fill-opacity':['get','fillOpacity']}},below);
gl.addLayer({id:'app-edge',type:'line',source:'app',filter:['all',is('Polygon'),['==',['get','stroke'],1]],paint:{'line-color':['get','color'],'line-width':['get','width']}},below);
for(const[id,dash]of[['app-line',0],['app-dash',1]])gl.addLayer({id,type:'line',source:'app',filter:['all',is('LineString'),['==',['get','dash'],dash]],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':['get','color'],'line-width':['get','width'],'line-opacity':['get','opacity'],...(dash?{'line-dasharray':[.5,1.8]}:{})}},below);
gl.addLayer({id:'app-point',type:'circle',source:'app',filter:is('Point'),paint:{'circle-radius':['get','radius'],'circle-color':['get','fill'],'circle-stroke-color':'#fff','circle-stroke-width':1.5}});
gl.on('click',e=>{if(window.measuring)window.measureAdd(L.latLng(e.lngLat.lat,e.lngLat.lng));sync()});
gl.on('click','app-point',e=>{if(window.measuring)return;const l=refs[e.features[0].properties.id],p=l&&l.getPopup();if(!p)return;const c=p.getContent(),v=typeof c==='function'?c(l):c,el=typeof v==='string'?Object.assign(document.createElement('div'),{textContent:v}):v;
new maplibregl.Popup({maxWidth:'320px'}).setLngLat(e.features[0].geometry.coordinates).setDOMContent(el).addTo(gl)});
apply();ready=true;tell('v3hint');setTimeout(()=>{if(note.dataset.t==='v3hint')tell('')},5000)}
function close(){open=false;stopOrbit();orbit.hidden=true;clearInterval(timer);clearInterval(moving);box.hidden=true;mode.hidden=true;label('v3d');tell('');
if(ready){const c=gl.getCenter();map.setView([c.lat,c.lng],Math.min(Math.round(gl.getZoom())+1,19),{animate:false})}}
function fail(){close();if(gl){gl.remove();gl=null}ready=false;icons.clear();tell('v3err');setTimeout(()=>tell(''),6000)}
btn.onclick=async()=>{if(open){close();return}open=true;label('v2d');tell('v3load');
try{await load();if(!open)return;box.hidden=false;mode.hidden=false;orbit.hidden=false;label2();stopOrbit();
const c=map.getCenter(),view={center:[c.lng,c.lat],zoom:Math.max(map.getZoom()-1,15.6),pitch:62,bearing:-20};
if(!gl){gl=new maplibregl.Map({container:box,style:STYLE,maxPitch:72,...view,pitch:0,bearing:0,canvasContextAttributes:{antialias:true}});gl.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-left');
gl.on('load',()=>{setup();sync();markers();flyIn(view)});
gl.on('error',()=>{if(!gl.isStyleLoaded()&&!ready)fail()})}
else{gl.resize();flyIn(view);if(ready)tell('')}
sync();markers();timer=setInterval(sync,700);moving=setInterval(markers,60)}
catch(e){fail()}};
// a change of commune in the panel also moves the 3D camera
$('c').addEventListener('change',()=>{if(open&&ready){const c=map.getCenter();gl.jumpTo({center:[c.lng,c.lat],zoom:15.6})}});
$('res').addEventListener('click',e=>{if(open&&ready&&e.target.closest('button[data-z]')){const c=map.getCenter();gl.easeTo({center:[c.lng,c.lat],zoom:Math.max(map.getZoom()-1,13.5)})}});
$('langs').addEventListener('click',()=>{if(!note.hidden)note.textContent=t(note.dataset.t)});
render();
})();

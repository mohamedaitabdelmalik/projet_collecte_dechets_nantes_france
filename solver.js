const len=(r,D)=>{let s=0,a=0;for(const i of r){s+=D[a][i];a=i}return s+D[a][0]};
const total=(R,D)=>R.reduce((s,r)=>s+len(r,D),0);
function nearest(D,w,Q){const left=new Set(w.map((_,i)=>i).slice(1)),R=[];while(left.size){let r=[],l=0,a=0;for(;;){let b=0;for(const i of left)if(l+w[i]<=Q&&(!b||D[a][i]<D[a][b]))b=i;if(!b)break;r.push(b);l+=w[b];a=b;left.delete(b)}R.push(r)}return R}
function savings(D,w,Q){let R=w.map((_,i)=>[i]).slice(1);for(;;){let best=1e-9,x,y;for(const a of R)for(const b of R){if(a===b)continue;const i=a[a.length-1],j=b[0],s=D[i][0]+D[0][j]-D[i][j];if(s>best&&[...a,...b].reduce((t,k)=>t+w[k],0)<=Q){best=s;x=a;y=b}}if(!x)return R;R=R.filter(r=>r!==x&&r!==y);R.push([...x,...y])}}
function opt2(r,D){let go=true;while(go){go=false;for(let i=0;i<r.length-1;i++)for(let j=i+1;j<r.length;j++){const n=[...r.slice(0,i),...r.slice(i,j+1).reverse(),...r.slice(j+1)];if(len(n,D)<len(r,D)-.1){r=n;go=true}}}return r}
async function api(u){const r=await fetch('https://router.project-osrm.org/'+u);const j=await r.json();if(j.code!=='Ok')throw Error(j.code);return j}
// final access to a container the car router cannot reach (pedestrian street, set-back site): follow the walking network, else a straight line
const accessCache=new Map();let footDown=false,footLast=0;
async function access(from,to,gap){if(gap<=25||footDown)return[from,to];const k=from.join()+'|'+to.join();
if(!accessCache.has(k)){const pause=1100-(Date.now()-footLast);if(pause>0)await new Promise(z=>setTimeout(z,pause));
try{const r=await fetch('https://routing.openstreetmap.de/routed-foot/route/v1/driving/'+from[1]+','+from[0]+';'+to[1]+','+to[0]+'?overview=full&geometries=geojson');const j=await r.json();if(j.code!=='Ok')throw Error(j.code);
const x=j.routes[0];accessCache.set(k,x.distance>3*gap+100?[from,to]:[from,...x.geometry.coordinates.map(c=>[c[1],c[0]]),to])}catch(e){footDown=true;return[from,to]}finally{footLast=Date.now()}}
return accessCache.get(k)}
// first segment of the path (from index i) that passes through point p
function along(path,p,i){const k=Math.cos(p[0]*Math.PI/180);let best=i,min=Infinity;
for(let n=i;n<path.length-1;n++){const ax=(path[n][1]-p[1])*k,ay=path[n][0]-p[0],dx=(path[n+1][1]-path[n][1])*k,dy=path[n+1][0]-path[n][0],u=Math.max(0,Math.min(1,-(ax*dx+ay*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(ax+u*dx,ay+u*dy)*111320;
if(d<min){min=d;best=n}if(d<2)break}
return best}
// move and swap stops between tours while the total distance drops
function improve(R,D,w,Q){R=R.map(r=>[...r]);const load=r=>r.reduce((a,i)=>a+w[i],0);
search:for(let k=0;k<400;k++){for(const a of R)for(const b of R){if(a===b)continue;for(let i=0;i<a.length;i++){const x=a[i],rest=a.filter((_,n)=>n!==i),old=len(a,D)+len(b,D);
if(load(b)+w[x]<=Q)for(let j=0;j<=b.length;j++){const nb=[...b.slice(0,j),x,...b.slice(j)];if((rest.length?len(rest,D):0)+len(nb,D)<old-1){a.splice(i,1);b.splice(j,0,x);R=R.filter(r=>r.length);continue search}}
for(let j=0;j<b.length;j++){const y=b[j],na=[...a],nb=[...b];na[i]=y;nb[j]=x;if(load(na)<=Q&&load(nb)<=Q&&len(na,D)+len(nb,D)<old-1){a[i]=y;b[j]=x;continue search}}}}break}
return R.map(r=>opt2(r,D))}

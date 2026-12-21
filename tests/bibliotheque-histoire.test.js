
global.DB={workouts:[],workout_sets:[],cardio_sessions:[]};global.OPS=[];
global.MOCK=t=>{const f=[];let upd=null,rng=null,op='select',lim=null;const rows=()=>{let r=(DB[t]||[]).filter(x=>f.every(g=>g(x)));if(rng)r=r.slice(rng[0],rng[1]+1);if(lim!=null)r=r.slice(0,lim);return r};
const q={select(){return q},gte(c,v){f.push(r=>r[c]>=v);return q},lt(c,v){f.push(r=>r[c]<v);return q},neq(c,v){f.push(r=>r[c]!=v);return q},eq(c,v){f.push(r=>r[c]==v);return q},in(c,vs){f.push(r=>vs.includes(r[c]));return q},order(){return q},limit(n){lim=n;return q},range(a,b){rng=[a,b];return q},delete(){op='delete';return q},insert(o){CAP.push(o);return Promise.resolve({data:null,error:null})},single(){return Promise.resolve({data:{id:'wid'},error:null})},
update(o){op='update';upd=o;return q},then(res,rej){if(!DB[t])return Promise.resolve({data:null,error:{message:'missing'}}).then(res,rej);let d;if(op=='update'){const u=rows();u.forEach(r=>Object.assign(r,upd));OPS.push('upd:'+t+':'+u.length);d=[]}else if(op=='delete'){const del=rows();DB[t]=DB[t].filter(x=>!del.includes(x));OPS.push('del:'+t+':'+del.length);d=[]}else d=rows();return Promise.resolve({data:d,error:null}).then(res,rej)}};return q};

const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(t,f){(global.LST=global.LST||[]).push([t,f])},querySelector:()=>el,querySelectorAll:(s)=>s=='.set'?SETS:s=='.nt'?NTS:[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
global.CAP=[];const mkp=(v)=>{const p=Promise.resolve(v);p.select=()=>({single:()=>Promise.resolve({data:{id:'wid'},error:null})});p.order=()=>p;p.limit=()=>p;p.eq=()=>p;return p};const stub={from:t=>global.MOCK(t),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
const mk=(ex,mu,o,n,w,r,ck,wu)=>({dataset:{ex,mu,o:String(o),n:String(n),wu:wu?'1':'0'},querySelector(s){return s=='.ck'?{checked:ck}:s=='.w'?{value:String(w)}:{value:String(r)}}});
store['forge_guest']='1';
const fs=require('fs');

let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src=src.replace("function ik(a,b,l1,l2,pr){","function ik(a,b,l1,l2,pr){{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d>l1+l2||d<Math.abs(l1-l2)){(globalThis.RCH=globalThis.RCH||[]).push([globalThis.CTX,Math.round(d),l1+l2])}}");
src+=`
globalThis.X={A,render,html:()=>el._h,EX,MAP,DG,CUE,HIS,DIRECT,hisCard:()=>hisCard(),setUser:u=>{user=u},setView:v=>{view=v},getXL:()=>XL,xlRes:()=>xlRes(),LIST7};`;
(0,eval)(src);
const X=globalThis.X,o={};const crypto=require('crypto');
o.count=X.EX.length>=180;o.names=new Set(X.EX.map(e=>e[0])).size==X.EX.length;
o.maps=X.EX.every(e=>X.MAP[e[0]]&&X.DG[X.MAP[e[0]]]&&X.CUE[X.MAP[e[0]]]);
const mus={};X.EX.forEach(e=>mus[e[1]]=(mus[e[1]]||0)+1);o.mus=Object.keys(mus).every(m=>mus[m]>=8)||JSON.stringify(mus);
o.cues=X.EX.filter(e=>String(X.CUE[X.MAP[e[0]]]).length>40).length==X.EX.length;
o.list7=Object.values(X.LIST7).every(a=>a.every(n=>X.EX.some(e=>e[0]==n)));
const files=X.HIS.filter(e=>e[2]);o.photos=files.length>=14;
o.hash=files.every(e=>{const m=crypto.createHash('md5').update(e[2]).digest('hex');return X.DIRECT[e[2]]==m[0]+'/'+m.slice(0,2)+'/'});
o.hist=X.HIS.length>=36&&X.HIS.every(e=>e[0]&&e[1]&&e[1].length>60);
X.setUser(null);
X.A.xlib();let h=X.html();o.lib=/Bibliothèque/.test(h)&&/data-a=xlm/.test(h)&&/data-a=xle/.test(h)&&/id=xlq/.test(h);
X.A.xlm('Dos');o.fmu=X.xlRes().every(e=>e[1]=='Dos')&&X.xlRes().length>=16;
X.A.xle('d');o.feq=X.xlRes().every(e=>e[1]=='Dos'&&e[2]=='d')&&X.xlRes().length>=3;
X.A.xlm('Dos');X.A.xle('d');X.getXL().q='smith';o.q=X.xlRes().length>=5&&X.xlRes().every(e=>/smith/i.test(e[0]));
X.getXL().q='';X.A.xlo('Squat Smith');h=X.html();o.open=/class=xlg/.test(h)&&/Pieds légèrement devant la barre/.test(h);
X.A.hgal();h=X.html();o.gal=(h.match(/class=hgi/g)||[]).length==X.HIS.length&&(h.match(/data-f=/g)||[]).length==files.length&&!/undefined|NaN|\[object/.test(h);
o.btn=/data-a='hgal'/.test(X.hisCard());
console.log(JSON.stringify(o))

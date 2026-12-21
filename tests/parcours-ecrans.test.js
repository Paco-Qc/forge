
const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(){},querySelector:()=>el,querySelectorAll:(s)=>s=='.set'?SETS:s=='.nt'?NTS:[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
global.CAP=[];const mkp=(v)=>{const p=Promise.resolve(v);p.select=()=>({single:()=>Promise.resolve({data:{id:'wid'},error:null})});p.order=()=>p;p.limit=()=>p;p.eq=()=>p;return p};const stub={from:()=>({insert:o=>{CAP.push(o);return mkp({data:null,error:null})},select:()=>mkp({data:[],error:null}),delete:()=>mkp({}),upsert:()=>mkp({})}),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
const mk=(ex,mu,o,n,w,r,ck,wu)=>({dataset:{ex,mu,o:String(o),n:String(n),wu:wu?'1':'0'},querySelector(s){return s=='.ck'?{checked:ck}:s=='.w'?{value:String(w)}:{value:String(r)}}});
store['forge_guest']='1';
const fs=require('fs');

let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src=src.replace("function ik(a,b,l1,l2,pr){","function ik(a,b,l1,l2,pr){{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d>l1+l2||d<Math.abs(l1-l2)){(globalThis.RCH=globalThis.RCH||[]).push([globalThis.CTX,Math.round(d),l1+l2])}}");
src+=`
globalThis.X={hero:()=>heroCard(),his:()=>hisCard(),HIS,THU,srcChain,EH:0,setView:v=>{view=v},setUser:u=>{user=u},A,render,gs:()=>gs,html:()=>el._h,setGres:v=>{gres=v},setBd:v=>{bd=v},sumv:()=>typeof sumv,SMYset:v=>{SMY=v},EX,MAP,DG,POSE,CUE,PD7,genAdv,SP7,LM7,gp,A,wk,setCur:v=>{cur=v},gsr:()=>gs,home,TP7,LIST7,sv,unit,B};`;
(0,eval)(src);

const X=globalThis.X,out={};store['forge_guest']='1';global.confirm=()=>true;
document.createElement=()=>({style:{},set innerHTML(v){this._h=v},get innerHTML(){return this._h},set textContent(v){this._h=String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}});
const seen={};const probs=[];
const grab=(tag)=>{const h=X.html()||'';(h.match(/data-a=['"]?([A-Za-z0-9_]+)/g)||[]).forEach(m=>{const a=m.replace(/data-a=['"]?/,'');seen[a]=(seen[a]||0)+1;if(!X.A[a])probs.push(['noaction',tag,a])});
 ['undefined','NaN','[object','null<','>null'].forEach(s=>{if(h.includes(s))probs.push(['str',tag,s,h.slice(Math.max(0,h.indexOf(s)-60),h.indexOf(s)+60)])})};
const views=['home','progs','prog','me','tools','cal','body','gen','build','cardio','sum'];
X.setUser(null);X.setView('auth');X.render();grab('auth');
views.forEach(v=>{try{X.setView(v);if(v=='build')X.A.bnew();if(v=='sum')X.SMYset({day:'Full A',vol:1200,sets:10,dur:40,prs:['Hack squat']});X.render();grab(v)}catch(e){probs.push(['throw',v,e.message.slice(0,120)])}});
// générateur: standard puis avancé + résultat
['std','adv'].forEach(m=>{try{X.setView('gen');X.A.gopt('mode:'+m);X.render();grab('gen-'+m);X.A.ggo();grab('genres-'+m);X.A.gre();grab('genre2-'+m)}catch(e){probs.push(['throw','gen-'+m,e.stack.slice(0,200)])}});
// séance avec programme avancé + standard
try{X.A.guse();X.A.start(Object.keys(JSON.parse(store['forge_progs']?store['forge_progs']:'{}')).length?Object.keys(Object.values(JSON.parse(store['forge_progs']))[0].d)[0]:'A');X.render();grab('wk-adv')}catch(e){probs.push(['throw','wk-adv',e.stack.slice(0,200)])}
const hh=X.hero(),hs=X.his(),hm=X.A.hist15&&true;const ch=X.srcChain(X.HIS.find(e=>e[2])[2],330);const o18={hero:/class=hbg/.test(hh)&&/fill-opacity='.62'/.test(hh)&&/<\/svg><\/div>/.test(hh),his:/class=hth/.test(hs)&&/class=hrow/.test(hs)&&/source<\/a>/.test(hs),chain:ch.length==3&&/\/thumb\//.test(ch[0])&&/330px-/.test(ch[0]),thu:ch[0]};X.A.xlib();grab('xlib');X.A.hgal();grab('hgal');console.log(JSON.stringify({o18,views:Object.keys(seen).length,probs:probs.slice(0,25),n:probs.length}));

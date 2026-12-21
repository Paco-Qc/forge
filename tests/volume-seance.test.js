
const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(){},querySelector:()=>el,querySelectorAll:(s)=>s=='.set'?SETS:s=='.nt'?NTS:[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
global.CAP=[];global.IN=[];const mkp=(v)=>{const p=Promise.resolve(v);p.select=()=>({single:()=>Promise.resolve({data:{id:'wid'},error:null})});p.order=()=>p;p.limit=()=>p;p.eq=()=>p;return p};const stub={from:t_=>({insert:o=>{CAP.push(o);IN.push([t_,o]);return mkp({data:null,error:null})},select:()=>mkp({data:[],error:null}),delete:()=>mkp({}),upsert:()=>mkp({})}),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
const mk=(ex,mu,o,n,w,r,ck,wu)=>({dataset:{ex,mu,o:String(o),n:String(n),wu:wu?'1':'0'},querySelector(s){return s=='.ck'?{checked:ck}:s=='.w'?{value:String(w)}:{value:String(r)}}});
store['forge_guest']='1';
const fs=require('fs');

let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src=src.replace("function ik(a,b,l1,l2,pr){","function ik(a,b,l1,l2,pr){{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d>l1+l2||d<Math.abs(l1-l2)){(globalThis.RCH=globalThis.RCH||[]).push([globalThis.CTX,Math.round(d),l1+l2])}}");
src+=`
globalThis.X={A,render,html:()=>el._h,setUser:u=>{user=u},setView:v=>{view=v},SMYget:()=>SMY,getView:()=>view,lv:()=>LV22};`;
(0,eval)(src);
const X=globalThis.X,o={};const tick=async()=>{for(let i=0;i<10;i++)await new Promise(r=>setImmediate(r))};
global.confirm=()=>true;
store['forge_lvl']=JSON.stringify({'Hack squat':1});
X.setView('gen');X.A.gopt('mode:std');X.render();X.A.ggo();X.A.guse();
const P=JSON.parse(store['forge_progs']);const pid=Object.keys(P)[0];const day=Object.keys(P[pid].d)[0];
X.A.start(day);
SETS=[mk('Développé couché barre','Pectoraux',0,1,95,5,true,true),mk('Développé couché barre','Pectoraux',0,2,100,10,true,false),mk('Développé couché barre','Pectoraux',0,3,100,8,true,false),mk('Hack squat','Quadriceps',1,1,4,10,true,false)];
X.setUser({id:'u1'});
(async()=>{await X.A.finish();await tick();
const w=IN.find(x=>x[1]&&x[1].volume!=null);const ws=IN.find(x=>Array.isArray(x[1]));
o.vol=w&&w[1].volume==1800;o.sets=w&&w[1].total_sets==3;o.rows=ws&&ws[1].length==4;
o.warm=ws&&ws[1].filter(r=>r.is_warmup).length==1;
const s=X.SMYget();o.sum=s&&s.vol==1800&&s.sets==3;o.view=X.getView()=='sum'&&/1800/.test(X.html());
console.log(JSON.stringify(o))})();

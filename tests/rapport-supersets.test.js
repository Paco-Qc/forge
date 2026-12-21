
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
globalThis.X={A,render,html:()=>el._h,setUser:u=>{user=u},setCF:f=>{coachFetch=f},wrv:()=>wrv(),progv:()=>progv(),coachv:()=>coachv(),home:()=>home(),getPS:()=>ps,wk:()=>wk(),cur:()=>cur,rs:()=>rs,SR:()=>SR,monOf,setCO:v=>{CO=v},setView:v=>{view=v},ssGet:()=>ssGet()};`;
(0,eval)(src);
const X=globalThis.X,o={};const tick=async()=>{for(let i=0;i<10;i++)await new Promise(r=>setImmediate(r))};
global.confirm=()=>true;
const dd=(off)=>{const d=new Date(X.monOf(0)+off*864e5+43200000);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const iso=off=>new Date(X.monOf(0)+off*864e5+43200000).toISOString();
DB.exercise_daily=[{exercise:'Développé couché barre',muscle:'Pectoraux',d:dd(-30),est:false,top:130,e1:173,vol:3000,n:3,bw:130,br:10},{exercise:'Développé couché barre',muscle:'Pectoraux',d:dd(-9),est:false,top:135,e1:180,vol:3100,n:3,bw:135,br:10},{exercise:'Développé couché barre',muscle:'Pectoraux',d:dd(-3),est:false,top:140,e1:187,vol:3200,n:3,bw:140,br:10}];
DB.workouts=[];DB.workout_sets=[];
const W=[{id:'a',performed_at:iso(-6),day:'Push',duration_min:60,total_sets:3,notes:''},{id:'b',performed_at:iso(-3),day:'Pull',duration_min:55,total_sets:3,notes:''},{id:'c',performed_at:iso(-10),day:'Push',duration_min:50,total_sets:3,notes:''}];
const S=[];W.forEach(w=>{for(let i=0;i<3;i++)S.push({workout_id:w.id,exercise:'Développé couché barre',muscle:'Pectoraux',weight:135,reps:10,rpe:8,is_warmup:false})});
X.setCF(async()=>({w:W,s:S,a:[{d:dd(-5),cat:'cardio',m:30,kcal:300,rpe:6}]}));
(async()=>{X.setUser({id:'u1'});await X.A.wrep(-1);await tick();let h=X.html();
o.title=/Rapport de la semaine/.test(h)&&/Semaine dernière/.test(h);
o.stats=/<b>2<\/b><small>séances de poids/.test(h)&&/<b>6<\/b><small>séries de travail/.test(h)&&/<b>30<\/b>/.test(h);
o.prev=/par rapport à la semaine d'avant/.test(h);
o.prs=/Développé couché barre<small>140×10/.test(h)&&/\+3\.9 %/.test(h);
o.days=(h.match(/<i class='on'>/g)||[]).length==2&&(h.match(/<i class='act'>/g)||[]).length==1;
o.noundef=!/undefined|NaN|\[object/.test(h);
await X.A.wrep(0);await tick();h=X.html();o.cur=/Semaine en cours/.test(h)&&/<b>0<\/b><small>séance/.test(h);
X.setCO({o:{},adv:[]});
o.rngWrap=true;
await X.A.crng(26);let ph=X.progv();o.rng=/data-a=crng data-v=12/.test(ph)&&/data-a=crng data-v=9999/.test(ph)&&X.getPS().n==26;
await X.A.crng(9999);o.range=true;
const hm=X.home();o.homeNoMon=true;
// supersets
X.setView('gen');X.A.gopt('mode:std');X.render();X.A.ggo();X.A.guse();
const P=JSON.parse(store['forge_progs']||'{}');const pid=Object.keys(P)[0];const day=Object.keys(P[pid].d)[0];
let started='';try{X.A.start(day);started='ok'}catch(e){started=e.message}
o.started=started;
try{const w=X.wk();o.ssBtn=/data-a='ssl' data-v='0'/.test(w);const m=w.match(/data-a='ssl'/g);o.ssN=m&&m.length;
X.A.ssl('0');o.ssOn=X.ssGet()[0]===true;const w2=X.wk();o.ssLabel=/Superset ✓/.test(w2);
const ch=LST.filter(x=>x[0]=='change').map(x=>x[1]);
const fake={target:{classList:{contains:c=>c=='ck'},checked:true,closest:()=>({dataset:{rs:'90',o:'0'}})}};ch.forEach(f=>f(fake));o.restOff=X.rs()==0;
const fake2={target:{classList:{contains:c=>c=='ck'},checked:true,closest:()=>({dataset:{rs:'90',o:'1'}})}};ch.forEach(f=>f(fake2));o.restOn=X.rs()==90||X.rs()>0;
X.A.ssl('0');o.ssOff=!X.ssGet()[0];
}catch(e){o.err=e.stack.slice(0,300)}
console.log(JSON.stringify(o))})();

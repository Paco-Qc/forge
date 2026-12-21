
global.DB={workouts:[],workout_sets:[],cardio_sessions:[]};global.OPS=[];
global.MOCK=t=>{const f=[];let upd=null,rng=null,op='select',lim=null;const rows=()=>{let r=(DB[t]||[]).filter(x=>f.every(g=>g(x)));if(rng)r=r.slice(rng[0],rng[1]+1);if(lim!=null)r=r.slice(0,lim);return r};
const q={select(){return q},gte(c,v){f.push(r=>r[c]>=v);return q},lt(c,v){f.push(r=>r[c]<v);return q},neq(c,v){f.push(r=>r[c]!=v);return q},eq(c,v){f.push(r=>r[c]==v);return q},in(c,vs){f.push(r=>vs.includes(r[c]));return q},order(){return q},limit(n){lim=n;return q},range(a,b){rng=[a,b];return q},delete(){op='delete';return q},insert(o){CAP.push(o);return Promise.resolve({data:null,error:null})},single(){return Promise.resolve({data:{id:'wid'},error:null})},
update(o){op='update';upd=o;return q},then(res,rej){if(!DB[t])return Promise.resolve({data:null,error:{message:'missing'}}).then(res,rej);let d;if(op=='update'){const u=rows();u.forEach(r=>Object.assign(r,upd));OPS.push('upd:'+t+':'+u.length);d=[]}else if(op=='delete'){const del=rows();DB[t]=DB[t].filter(x=>!del.includes(x));OPS.push('del:'+t+':'+del.length);d=[]}else d=rows();return Promise.resolve({data:d,error:null}).then(res,rej)}};return q};

const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(){},querySelector:()=>el,querySelectorAll:(s)=>s=='.set'?SETS:s=='.nt'?NTS:[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
global.CAP=[];const mkp=(v)=>{const p=Promise.resolve(v);p.select=()=>({single:()=>Promise.resolve({data:{id:'wid'},error:null})});p.order=()=>p;p.limit=()=>p;p.eq=()=>p;return p};const stub={from:t=>global.MOCK(t),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
const mk=(ex,mu,o,n,w,r,ck,wu)=>({dataset:{ex,mu,o:String(o),n:String(n),wu:wu?'1':'0'},querySelector(s){return s=='.ck'?{checked:ck}:s=='.w'?{value:String(w)}:{value:String(r)}}});
store['forge_guest']='1';
const fs=require('fs');

let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src=src.replace("function ik(a,b,l1,l2,pr){","function ik(a,b,l1,l2,pr){{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d>l1+l2||d<Math.abs(l1-l2)){(globalThis.RCH=globalThis.RCH||[]).push([globalThis.CTX,Math.round(d),l1+l2])}}");
src+=`
globalThis.X={A,render,html:()=>el._h,setUser:u=>{user=u},edSet,dayvf:()=>dayv(),ED:()=>ED,toasts:()=>TS};`;
global.TS=[];
(0,eval)(src);
const X=globalThis.X,o={};const tick=async()=>{for(let i=0;i<10;i++)await new Promise(r=>setImmediate(r))};
global.confirm=()=>true;const iso=(y,m,d,h)=>new Date(Date.UTC(y,m-1,d,h||15)).toISOString();
DB.workouts=[{id:'w9',performed_at:iso(2026,12,19),program:'PPL',day:'Push A',duration_min:50,total_sets:4,volume:1,notes:''}];
const S=[];const add=(ex,o2,n,w,r,wu,note)=>S.push({id:'s'+S.length,workout_id:'w9',exercise:ex,muscle:'Pectoraux',exercise_order:o2,set_number:n,weight:w,reps:r,is_warmup:wu,rpe:null,ex_note:note||''});
add('Développé couché barre',0,1,95,5,true);add('Développé couché barre',0,2,135,10,false);add('Développé couché barre',0,3,135,9,false);add('Hack squat',1,1,3,10,false);
DB.workout_sets=S;DB.cardio_sessions=[];store['forge_lvl']=JSON.stringify({'Hack squat':1});
(async()=>{X.setUser({id:'u1'});await X.A.dayo('2026-12-19');await tick();
o.btn=/data-a='dayed'/.test(X.html());
await X.A.dayed(0);await tick();let h=X.html();o.inputs=(h.match(/data-edk=w/g)||[]).length==4&&/niveaux/.test(h)&&/data-a='edsave'/.test(h);
X.edSet('s2','w','140,5');X.edSet('s2','r','8');X.edSet('Développé couché barre','note','plus lourd');
await X.A.edx('s3');await tick();h=X.html();o.gone=/edr gone/.test(h)&&/↺/.test(h)&&/value='140,5'/.test(h);
await X.A.edsave();await tick();
const w=DB.workouts[0],s2=DB.workout_sets.find(z=>z.id=='s2'),s1=DB.workout_sets.find(z=>z.id=='s1');
o.upd=s2&&s2.weight==140.5&&s2.reps==8;o.del=!DB.workout_sets.find(z=>z.id=='s3');o.note=DB.workout_sets.filter(z=>z.exercise=='Développé couché barre').every(z=>z.ex_note=='plus lourd');
o.tot=w.total_sets==2&&Math.abs(w.volume-(140.5*8+135*10))<1e-6;
o.back=X.ED()==null&&/Push A/.test(X.html());
await X.A.dayed(0);await tick();X.edSet('s1','w','abc');await X.A.edsave();await tick();o.reject=X.ED()!=null&&DB.workout_sets.find(z=>z.id=='s1').weight==135;
X.edSet('s1','w','135');X.edSet('s2','r','0');await X.A.edsave();await tick();o.reject2=DB.workout_sets.find(z=>z.id=='s2').reps==8;
o.ops=OPS.join(',');
console.log(JSON.stringify(o))})();

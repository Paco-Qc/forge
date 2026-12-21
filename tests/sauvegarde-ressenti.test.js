global.DB={workouts:[],workout_sets:[],cardio_sessions:[],body_weights:[],body_measurements:[],user_data:[]};global.NID=0;global.OPS=[];global.CAP=[];
global.MOCK=t=>{const f=[];let op='select',rng=null,pend=null,sel=false;const q={select(){sel=true;return q},order(){return q},range(a,b){rng=[a,b];return q},eq(c,v){f.push(r=>r[c]==v);return q},in(c,vs){f.push(r=>vs.includes(r[c]));return q},gte(c,v){f.push(r=>r[c]>=v);return q},limit(){return q},lt(){return q},delete(){op='delete';return q},insert(o){op='insert';pend=Array.isArray(o)?o:[o];return q},upsert(){return q},single(){return q},
then(res,rej){let d=null;const rows=()=>(DB[t]||[]).filter(x=>f.every(g=>g(x)));if(op=='insert'){const n=pend.map(x=>Object.assign({id:'n'+(++NID)},x));n.forEach(x=>DB[t].push(x));OPS.push('ins:'+t+':'+n.length);d=sel?n[0]:null}else if(op=='delete'){const del=rows();DB[t]=DB[t].filter(x=>!del.includes(x));OPS.push('del:'+t);d=[]}else{let r=rows();if(rng)r=r.slice(rng[0],rng[1]+1);d=r}return Promise.resolve({data:d,error:null}).then(res,rej)}};return q};
const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},get length(){return Object.keys(store).length},key:i=>Object.keys(store)[i]};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(){},querySelector:()=>el,querySelectorAll:()=>[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
const stub={from:t=>global.MOCK(t),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
store['forge_guest']='1';
const fs=require('fs');
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={A,render,html:()=>el._h,setUser:u=>{user=u},setView:v=>{view=v},bkBuild,bkHandle,feelGet,sumv:()=>sumv(),SMYset:v=>{SMY=v},dayvf:()=>dayv(),setDY:v=>{DY=v},mev:()=>mev(),SYNC:()=>SYNC,monOf,setWR:v=>{WR=v},wrvf:()=>wrv()};`;
(0,eval)(src);
const X=globalThis.X,o={};const tick=async()=>{for(let i=0;i<12;i++)await new Promise(r=>setImmediate(r))};
global.confirm=()=>true;global.TOASTS=[];
const dd=(off)=>{const d=new Date(X.monOf(0)+off*864e5+43200000);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
(async()=>{
/* ressenti */
X.SMYset({day:'Haut A',vol:1800,dur:50,sets:6,prs:[],ok:true});let h=X.sumv();
o.feelCard=/Comment tu te sens/.test(h)&&(h.match(/data-a=fe /g)||[]).length==15&&h.lastIndexOf('Comment tu te sens')<h.lastIndexOf('<button');
X.A.fe('0:4');X.A.fe('1:2');X.A.fe('2:5');const fm=X.feelGet();const today=Object.keys(fm)[0];o.feelSave=fm[today].k0==4&&fm[today].k1==2&&fm[today].k2==5&&X.SYNC().includes('feel');
o.feelOn=/class='chip on' data-a=fe data-v='0:4'/.test(X.sumv());
X.setDY({date:today,wait:0,ws:[]});o.feelDay=/Ressenti du jour/.test(X.dayvf())&&/Énergie 4\/5/.test(X.dayvf());
const m2={};for(let i=0;i<4;i++){m2[dd(-i)]={k0:3,k1:5,k2:2}};store['forge_feel']=JSON.stringify(m2);
X.setWR({s:X.monOf(0),e:X.monOf(1),p:0,n:1,np:0,sets:3,setsP:0,dur:50,mu:{},days:[{},{},{},{},{},{},{}],prs:[],am:0,an:0,ak:0,adv:[]});const w=X.wrvf();o.feelWeek=/Ressenti de la semaine/.test(w)&&/Courbatures élevées/.test(w)&&w.indexOf('Ressenti de la semaine')<w.indexOf('Priorités pour la suite');
/* sauvegarde */
X.setUser({id:'u1',email:'a@b.c'});
store['forge_unit']='"lb"';store['forge_pr']='{"x":1}';store['forge_vapid_token']='secret';store['forge_draft']='{"d":1}';
DB.workouts.push({id:'w1',performed_at:'2026-12-18T15:00:00+00:00',program:'P',day:'Push',duration_min:50,total_sets:2,volume:100,notes:'',user_id:'u',created_at:'x'});
DB.workout_sets.push({id:'s1',workout_id:'w1',exercise:'Développé couché barre',muscle:'Pectoraux',exercise_order:0,set_number:1,weight:50,reps:10,is_warmup:false,user_id:'u'});
DB.cardio_sessions.push({id:'c1',performed_on:'2026-12-17',kind:'Marche',minutes:30,user_id:'u'});
const b=await X.bkBuild();
o.exp=b.app=='forge'&&b.tables.workouts.length==1&&b.tables.workout_sets.length==1&&b.tables.cardio_sessions.length==1&&Object.keys(b.tables).length==6;
o.expLocal=b.local.forge_unit=='"lb"'&&b.local.forge_pr&&!('forge_vapid_token' in b.local)&&!('forge_draft' in b.local);
const backup={app:'forge',v:1,tables:{workouts:[{id:'a',performed_at:'2026-12-18T15:00:00.000Z',program:'P',day:'Push',duration_min:50,total_sets:2,volume:100,notes:'',user_id:'zz',created_at:'y'},{id:'b',performed_at:'2026-12-19T15:00:00.000Z',program:'P',day:'Pull',duration_min:60,total_sets:3,volume:300,notes:'',user_id:'zz',created_at:'y'}],
workout_sets:[{id:'x1',workout_id:'a',exercise:'Dup',muscle:'Dos',exercise_order:0,set_number:1,weight:1,reps:1,is_warmup:false},{id:'x2',workout_id:'b',exercise:'Tractions',muscle:'Dos',exercise_order:0,set_number:1,weight:0,reps:8,is_warmup:false,user_id:'zz'},{id:'x3',workout_id:'b',exercise:'Tractions',muscle:'Dos',exercise_order:0,set_number:2,weight:0,reps:7,is_warmup:false},{id:'x4',workout_id:'b',exercise:'Rowing câble assis',muscle:'Dos',exercise_order:1,set_number:1,weight:100,reps:10,is_warmup:false}],
cardio_sessions:[{id:'k1',performed_on:'2026-12-17',kind:'Marche',minutes:30},{id:'k2',performed_on:'2026-12-18',kind:'Vélo',minutes:20}],body_weights:[{id:'bw1',measured_on:'2026-12-01',weight:80}],body_measurements:[],user_data:[]},local:{forge_unit:'"kg"',forge_nouveau:'1',forge_vapid_token:'x'}};
const r=await X.bkHandle(JSON.stringify(backup));await tick();
o.wo=DB.workouts.length==2&&DB.workouts.filter(w=>w.day=='Pull').length==1;
const nw=DB.workouts.find(w=>w.day=='Pull');o.sets=DB.workout_sets.length==4&&DB.workout_sets.filter(s=>s.workout_id==nw.id).length==3&&!DB.workout_sets.some(s=>s.exercise=='Dup');
o.clean=!('user_id' in nw)&&nw.id!='b'&&DB.workout_sets.filter(s=>s.workout_id==nw.id).every(s=>!('user_id' in s));
o.cardio=DB.cardio_sessions.length==2&&DB.cardio_sessions.some(c=>c.kind=='Vélo');o.bw=DB.body_weights.length==1;
o.local=store['forge_nouveau']=='1'&&store['forge_unit']=='"lb"'&&!('forge_vapid_token' in store&&store['forge_vapid_token']=='x');
o.res=r&&r.ok.wo==1&&r.ok.sets==3&&r.fail==0;
const r2=await X.bkHandle(JSON.stringify(backup));o.idem=r2===undefined&&DB.workouts.length==2&&DB.cardio_sessions.length==2;
const bad=await X.bkHandle('pas du json');o.bad=bad===undefined&&DB.workouts.length==2;
const bad2=await X.bkHandle(JSON.stringify({app:'autre'}));o.bad2=bad2===undefined;
o.ui=/Exporter mes données/.test(X.mev())&&/id=bkf/.test(X.mev())&&/Forge v29/.test(X.mev());
console.log(JSON.stringify(o))})();

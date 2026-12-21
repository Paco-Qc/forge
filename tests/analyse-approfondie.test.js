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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={setCdl:v=>{cdl=v},loadH27:()=>loadH27(),deep27:()=>deep27(),cross27:(D,w)=>cross27(D,w),setH27:v=>{H27=v},deepHtml27:w=>deepHtml27(w),weekStart,ad24,ds24,setCdl:v=>{cdl=v},setSM:v=>{SM=v},setWR:v=>{WR=v},wrvf:()=>wrv(),anav:()=>anav26(),ana:(w)=>ana26(w),A2:()=>A.ana(),setView2:()=>{},htmlv:()=>el._h,SRC26:()=>SRC26,nocap:()=>{cap=function(){}},cardiov:()=>cardiov(),setCd:v=>{cd=v},getCd:()=>cd,setDY:v=>{DY=v},dayvf:()=>dayv(),cdsave:()=>A.cdsave(),cdl:()=>cdl,setWR:v=>{WR=v},wrvf:()=>wrv(),monOf,cdDay,A,render,html:()=>el._h,setUser:u=>{user=u},setView:v=>{view=v},home:()=>home(),plist:()=>plist(),calv:()=>calv(),setHist:h=>{hist=h},setCalM:v=>{calM=v},gp,mev:()=>mev(),LS,weekStart,phase,SRset:v=>{SR=v}};`;
(0,eval)(src);
const X=globalThis.X,o={};global.confirm=()=>true;
(async()=>{
const D=864e5,now=Date.now(),dstr=t=>X.cdDay(t);
const mon=X.weekStart();
const sess=(i,dayOff,ex)=>({d:new Date(X.ad24(mon,-i*7+dayOff)+43200000).toISOString(),prog:'P',day:'J',sets:ex.length,vol:1000,rows:ex});
const set=(ex,mu,w,r)=>({ex:ex,mu:mu,w:w,r:r,wu:false});
const H=[];
for(let i=1;i<=8;i++){
 const bench=60+(8-i)*2.5,squat=100,row=90-(8-i)*1.5;
 const e=[];
 for(let k=0;k<(i<=4?2:5);k++){e.push(set('Développé couché barre','Pectoraux',bench,8));}
 for(let k=0;k<3;k++){e.push(set('Squat Smith','Quadriceps',squat,8));}
 for(let k=0;k<(i<=4?2:4);k++){e.push(set('Rowing barre','Dos',row,8));}
 for(let k=0;k<4;k++){e.push(set('Barre au front','Triceps',30,10));}
 H.push(sess(i,1,e));
 if(i<=6)H.push(sess(i,3,[set('Curl barre','Biceps',30,10)]));
}
store['forge_hist']=JSON.stringify(H);
X.setUser(null);
await X.loadH27();
const D1=X.deep27();
o.ready=!!D1&&D1.act>=6;
o.up=D1.ex.up.some(x=>x.ex=='Développé couché barre');
o.flat=D1.ex.flat.some(x=>x.ex=='Squat Smith');
o.down=D1.ex.down.some(x=>x.ex=='Rowing barre');
const dos=D1.mus.find(x=>x.m=='Dos');o.trend=dos.a<dos.p*0.75&&dos.a==2;
o.tot=D1.ta<D1.tp;
/* croisement */
const to=X.ds24(Date.now())+D;const w={from:to-7*D,to:to,sets:{}};
const day=n=>dstr(Date.now()-n*D);
store['forge_feel']=JSON.stringify({[day(1)]:{k0:2,k1:5,k2:2},[day(2)]:{k0:2,k1:4,k2:2},[day(3)]:{k0:2,k1:4,k2:2}});
store['forge_steps']='{}';
X.setCdl&&0;
let cx=X.cross27(D1,w);
o.xsleep=cx.some(x=>x.t=='Sommeil et plateaux'&&x.s.includes('kno')&&x.s.includes('eas'));
o.xvol=cx.some(x=>x.t=='Volume en baisse');
o.xpush=cx.some(x=>x.t=='Poussée et tirage');
/* cardio croisé */
const ce=(n,m)=>({id:'l'+n,d:day(n),k:'Marche inclinée',cat:'cardio',sub:'',m:m,i:10,s:5.5,l:null,dist:null,rpe:null,kcal:100,n:''});
X.setCdl([ce(1,100),ce(2,100)]);store['forge_feel']=JSON.stringify({[day(1)]:{k0:3,k1:5,k2:4},[day(2)]:{k0:3,k1:4,k2:4}});
const cx2=X.cross27(D1,w);o.xcardio=cx2.some(x=>x.t=='Cardio élevé et courbatures'&&x.s.includes('held'));
store['forge_feel']='{}';const cx3=X.cross27(D1,w);o.xnone=!cx3.some(x=>x.t=='Cardio élevé et courbatures')&&!cx3.some(x=>x.t=='Sommeil et plateaux');
X.setCdl([]);
/* niveaux / âge */
store['forge_pf2']=JSON.stringify({age:'u60',lvl:'deb',goal:'hyper'});
let it=X.ana({from:to-7*D,to:to,sets:{Pectoraux:5,Dos:12,'Épaules':8,Quadriceps:10,Ischios:8,Biceps:8,Triceps:8,Mollets:6,Abdos:6,Fessiers:8}});
const mp=it.find(x=>x.k=='vol').mus.find(m=>m[0]=='Pectoraux');o.deb=mp[2]=='mid';
store['forge_pf2']=JSON.stringify({age:'u60',lvl:'av',goal:'hyper'});
it=X.ana({from:to-7*D,to:to,sets:{Pectoraux:5,Dos:12}});o.av=it.find(x=>x.k=='vol').mus.find(m=>m[0]=='Pectoraux')[2]=='lt'&&/moins de 8 séries/.test(it.find(x=>x.k=='vol').d);
store['forge_pf2']=JSON.stringify({age:'u60',lvl:'int',goal:'force'});
it=X.ana({from:to-7*D,to:to,sets:{Pectoraux:5}});o.force=/moins de 4 séries/.test(it.find(x=>x.k=='vol').d);
store['forge_steps']=JSON.stringify({[day(1)]:7000,[day(2)]:7000,[day(3)]:7000});
store['forge_pf2']=JSON.stringify({age:'u60',lvl:'int',goal:'hyper'});
let st=X.ana({from:to-7*D,to:to,sets:{}}).find(x=>x.k=='pas');o.stepsU=st.st=='mid';
store['forge_pf2']=JSON.stringify({age:'o60',lvl:'int',goal:'hyper'});
st=X.ana({from:to-7*D,to:to,sets:{}}).find(x=>x.k=='pas');o.stepsO=st.st=='ok'&&/60 ans et plus/.test(st.m);
store['forge_pf2']=JSON.stringify({age:'u60',lvl:'int',goal:'hyper'});
/* vue */
X.setCdl([]);X.setUser(null);X.setView('ana');X.render();const h=el._h||'';
o.view=/Ton profil d’analyse/.test(h)&&/Tendances sur 4 semaines/.test(h)&&/Progression par exercice/.test(h)&&/Croisement des données/.test(h)&&/data-a=pf2 data-v='lvl:deb'/.test(h);
o.sources=/Schumann M et al/.test(h)&&/Knowles OE et al/.test(h)&&(h.match(/target=_blank rel=noopener/g)||[]).length==Object.keys(X.SRC26()).length;
o.clean=!/undefined|NaN|\[object/.test(h);
o.pf=(()=>{X.A.pf2('lvl:av');return JSON.parse(store['forge_pf2']).lvl=='av'})();
/* peu de données */
store['forge_hist']='[]';await X.loadH27();X.setView('ana');X.render();o.few=/Pas encore assez de données/.test(el._h);
o.ver=/Forge v33/.test(X.mev());
console.log(JSON.stringify(o))})();

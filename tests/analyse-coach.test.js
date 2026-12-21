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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={setCdl:v=>{cdl=v},setSM:v=>{SM=v},setWR:v=>{WR=v},wrvf:()=>wrv(),anav:()=>anav26(),ana:(w)=>ana26(w),A2:()=>A.ana(),setView2:()=>{},htmlv:()=>el._h,SRC26:()=>SRC26,nocap:()=>{cap=function(){}},cardiov:()=>cardiov(),setCd:v=>{cd=v},getCd:()=>cd,setDY:v=>{DY=v},dayvf:()=>dayv(),cdsave:()=>A.cdsave(),cdl:()=>cdl,setWR:v=>{WR=v},wrvf:()=>wrv(),monOf,cdDay,A,render,html:()=>el._h,setUser:u=>{user=u},setView:v=>{view=v},home:()=>home(),plist:()=>plist(),calv:()=>calv(),setHist:h=>{hist=h},setCalM:v=>{calM=v},gp,mev:()=>mev(),LS,weekStart,phase,SRset:v=>{SR=v}};`;
(0,eval)(src);
const X=globalThis.X,o={};global.confirm=()=>true;
(async()=>{
const D=864e5,now=Date.now(),day=n=>X.cdDay(now-n*D);
const e=(n,k,m,s,i,cat)=>({id:'l'+n+k,d:day(n),k:k,cat:cat||'cardio',sub:'',m:m,i:i==null?null:i,s:s==null?null:s,l:null,dist:null,rpe:null,kcal:100,n:''});
X.setCdl([e(1,'Marche inclinée',60,5.5,10),e(3,'Marche inclinée',45,5,8),e(2,'Séance libre',45,null,null,'muscu')]);
X.setHist([{d:new Date(now-1*D).toISOString(),day:'Haut',sets:10,vol:1000},{d:new Date(now-3*D).toISOString(),day:'Bas',sets:10,vol:1000}]);
const SMv={Pectoraux:12,Dos:14,'Épaules':3,Quadriceps:10,Ischios:0,Biceps:8,Triceps:22};
store['forge_steps']=JSON.stringify({[day(1)]:9000,[day(2)]:8000,[day(3)]:10000});
store['forge_feel']=JSON.stringify({[day(1)]:{k1:5,k2:3},[day(2)]:{k1:4,k2:4}});
const to=(()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()+D})();
const it=X.ana({from:to-7*D,to:to,sets:SMv}),g=k=>it.find(x=>x.k==k);
o.aer=!!g('aer')&&g('aer').st=='ok'&&/min d’équivalent modéré/.test(g('aer').v)&&g('aer').s.includes('who');
o.frc=g('frc')&&g('frc').st=='ok'&&/2 jours/.test(g('frc').m);
o.vol=g('vol')&&g('vol').st!='ok'&&/Ischios/.test(g('vol').m)&&/Triceps/.test(g('vol').m)&&g('vol').s.includes('pel');
o.pas=g('pas')&&g('pas').st=='ok'&&g('pas').s.includes('pal');
o.rec=g('rec')&&g('rec').st=='lt'&&/professionnel/.test(g('rec').m);
/* cas faibles */
X.setCdl([]);X.setHist([]);store['forge_steps']='{}';store['forge_feel']='{}';
const it2=X.ana({from:to-7*D,to:to,sets:{}}),g2=k=>it2.find(x=>x.k==k);
o.low=g2('aer').st=='lt'&&g2('frc').st=='lt'&&!g2('vol')&&!g2('pas')&&!g2('rec');
X.setCdl([e(1,'Marche inclinée',60,5.5,10)]);const it3=X.ana({from:to-7*D,to:to,sets:{}});o.vig=/120|166|2\d\d|1\d\d/.test(it3[0].v)&&/vigoureuses/.test(it3[0].d);
/* vue */
X.setCdl([e(1,'Marche inclinée',60,5.5,10)]);X.setSM(SMv);X.setUser(null);X.setView('ana');X.render();const h=el._h||'';
o.view=/Analyse du coach/.test(h)&&/Principes d’entraînement/.test(h)&&/Sources/.test(h)&&/data-a='nav' data-v='home'/.test(h);
o.links=(h.match(/target=_blank rel=noopener/g)||[]).length==Object.keys(X.SRC26()).length&&/bjsm\.bmj\.com/.test(h)&&/pubmed\.ncbi\.nlm\.nih\.gov\/41343037/.test(h);
o.clean=!/undefined|NaN|\[object/.test(h);
o.nav=/data-a=nav data-v=home/.test(h)||/<nav>/.test(h);
X.setView('home');X.render();o.home=/data-a='ana'/.test(el._h);
X.setWR({s:to-7*D,e:to,p:0,n:1,np:0,sets:3,setsP:0,dur:50,mu:{Pectoraux:{n:12,a:10},Dos:{n:4,a:6}},days:[{},{},{},{},{},{},{}],prs:[],am:0,an:0,ak:0,adv:[]});
const wr=X.wrvf();o.report=/Bilan selon les recommandations/.test(wr)&&/data-a='ana'/.test(wr)&&wr.indexOf('Bilan selon')<wr.indexOf('Priorités pour la suite');
o.ver=/Forge v32/.test(X.mev())&&/Sources du coach/.test(X.mev());
console.log(JSON.stringify(o))})();

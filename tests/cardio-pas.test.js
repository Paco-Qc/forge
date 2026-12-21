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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={nocap:()=>{cap=function(){}},cardiov:()=>cardiov(),setCd:v=>{cd=v},getCd:()=>cd,setDY:v=>{DY=v},dayvf:()=>dayv(),cdsave:()=>A.cdsave(),cdl:()=>cdl,setWR:v=>{WR=v},wrvf:()=>wrv(),monOf,cdDay,A,render,html:()=>el._h,setUser:u=>{user=u},setView:v=>{view=v},home:()=>home(),plist:()=>plist(),calv:()=>calv(),setHist:h=>{hist=h},setCalM:v=>{calM=v},gp,mev:()=>mev(),LS,weekStart,phase,SRset:v=>{SR=v}};`;
(0,eval)(src);
const X=globalThis.X,o={};global.confirm=()=>true;
const tick=async()=>{for(let i=0;i<12;i++)await new Promise(r=>setImmediate(r))};
(async()=>{
X.A.cdq('Marche inclinée');let h=X.cardiov();
o.chips=/data-v='m:5'/.test(h)&&/data-v='m:10'/.test(h);
o.steppers=/data-a=cdn data-v='m:-5'/.test(h)&&/data-v='m:1'/.test(h)&&/data-v='i:0.5'/.test(h)&&/data-v='s:-0.1'/.test(h);
o.walkSpeed=/data-v='s:3'/.test(h)&&/data-v='s:7'/.test(h);o.stepAny=/id=cds[^>]*step=any/.test(h);o.noundef=!/undefined|NaN/.test(h);
X.setCd({k:'Marche inclinée',m:12,i:10,s:5.5,l:'',d:'',n:'',t:'',r:'',x:'',ret:''});el.value='';
X.nocap();X.A.cdn('m:-5');const m1=X.getCd().m;X.A.cdn('m:-5');X.A.cdn('m:-5');const m2=X.getCd().m;X.A.cdn('m:-1');const m3=X.getCd().m;
o.stepM=m1==7&&m2==1&&m3==1;
X.A.cdn('i:0.5');X.A.cdn('i:0.5');o.stepI=X.getCd().i==11;X.A.cdn('s:-0.1');o.stepS=X.getCd().s==5.4;
X.setCd({k:'Marche inclinée',m:7,i:10,s:5.4,l:'',d:'',n:'',t:'',r:'',x:'',ret:''});
await X.cdsave();await tick();const saved=JSON.parse(store['forge_cardio']||'[]');o.saveShort=saved.length>=1&&saved[0].m==7&&saved[0].k=='Marche inclinée';
el.value='';
/* pas */
const today=X.cdDay();X.setUser(null);X.setDY({date:today,wait:0,ws:[]});let d=X.dayvf();
o.stepsCard=/<b>Pas<\/b>/.test(d)&&/id=stpi/.test(d)&&/data-a='stp'/.test(d);
el.value='8500';X.A.stp();let sm=JSON.parse(store['forge_steps']);o.stepsSave=sm[today]==8500;
X.setDY({date:today,wait:0,ws:[]});d=X.dayvf();o.stepsShow=/8.?500 pas/.test(d)&&/data-a='stpx'/.test(d);
el.value='-5';X.A.stp();o.stepsBad=JSON.parse(store['forge_steps'])[today]==8500;
el.value='250000';X.A.stp();o.stepsBad2=JSON.parse(store['forge_steps'])[today]==8500;
X.setDY({date:'2999-01-01',wait:0,ws:[]});o.noFuture=!/id=stpi/.test(X.dayvf());
/* calendrier */
const t=new Date();X.setCalM({y:t.getFullYear(),m:t.getMonth()});const cv=X.calv();
o.calBtn=new RegExp("data-a=dayo data-v='"+today+"'").test(cv)&&/class='cd[^']* st'/.test(cv);o.calSum=/Pas du mois/.test(cv)&&!/undefined|NaN/.test(cv);
/* coach */
X.setHist([]);store['forge_start']=String(Date.now()-3*864e5);const hm=X.home();o.fact=/Cardio cette semaine : 7 min/.test(hm)&&/8.?500 pas par jour/.test(hm);
/* rapport */
X.setWR({s:X.monOf(0),e:X.monOf(1),p:0,n:1,np:0,sets:3,setsP:0,dur:50,mu:{},days:[{},{},{},{},{},{},{}],prs:[],am:0,an:0,ak:0,adv:[]});
const w=X.wrvf();o.report=/Pas de la semaine/.test(w);
o.ver=/Forge v31/.test(X.mev());
console.log(JSON.stringify(o))})();

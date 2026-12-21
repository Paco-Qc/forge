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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js','ext30.js','ext31.js','ext32.js','ext33.js','ext34.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={tcx:a=>tcx34(a),fname:a=>fname34(a),wrk:(w)=>wrk34(w),crd:e=>crd34(e),load:async d=>{GD34=d;G34=null;await loadG34();return G34},out:l=>out34(l),done:()=>gdone34(),card:()=>gxCard34(),A,mev:()=>mev(),setUser:u=>{user=u},unit:()=>unit(),kg:()=>kgNow(),pcard:()=>pushCard(),pst:()=>pstate33(),beep:()=>beep33(),toast:m=>toast(m),setAC:v=>{AC33=v}};`;
(0,eval)(src);

const X=globalThis.X,o={};global.confirm=()=>true;
const D=864e5,now=Date.now();
/* ---- XML ---- */
const a1={id:'w1',label:'Full A & <B>',start:Date.UTC(2026,11,21,18,0,0),min:55,kcal:312.6,km:0,sport:'Other',note:'Forge · Full A & <B> · "12" séries'};
const x=X.tcx(a1);
o.xmlHead=x.startsWith('<?xml version="1.0" encoding="UTF-8"?>')&&/<TrainingCenterDatabase xmlns="http:\/\/www\.garmin\.com\/xmlschemas\/TrainingCenterDatabase\/v2">/.test(x);
o.xmlTimes=/<Id>2026-12-21T18:00:00Z<\/Id>/.test(x)&&/<Lap StartTime="2026-12-21T18:00:00Z">/.test(x)&&/<Time>2026-12-21T18:55:00Z<\/Time>/.test(x);
o.xmlVals=/<TotalTimeSeconds>3300<\/TotalTimeSeconds>/.test(x)&&/<Calories>313<\/Calories>/.test(x)&&/<DistanceMeters>0<\/DistanceMeters>/.test(x);
o.xmlOrder=x.indexOf('<TotalTimeSeconds>')<x.indexOf('<DistanceMeters>')&&x.indexOf('<DistanceMeters>')<x.indexOf('<Calories>')&&x.indexOf('<Calories>')<x.indexOf('<Intensity>')&&x.indexOf('<Intensity>')<x.indexOf('<TriggerMethod>')&&x.indexOf('<TriggerMethod>')<x.indexOf('<Track>')&&x.indexOf('</Lap>')<x.indexOf('<Notes>');
o.xmlEsc=/<Notes>Forge · Full A &amp; &lt;B&gt; · &quot;12&quot; séries<\/Notes>/.test(x)&&!/Full A & </.test(x);
const open=(x.match(/<(?!\/|\?)[A-Za-z]/g)||[]).length,close=(x.match(/<\/[A-Za-z]/g)||[]).length,selfc=(x.match(/\/>/g)||[]).length;o.xmlBalanced=open===close+selfc;
const xr=X.tcx({id:'c1',label:'Course',start:Date.UTC(2026,11,20,17,0,0),min:30,kcal:0,km:5.25,sport:'Running',note:'x'});o.xmlRun=/Activity Sport="Running"/.test(xr)&&/<DistanceMeters>5250<\/DistanceMeters>/.test(xr)&&/<Calories>0<\/Calories>/.test(xr);
/* ---- conversion des activités ---- */
const w=X.wrk({d:new Date(now-D).toISOString(),day:'Full A',dur:50,sets:12,vol:5480});
o.wrk=w&&Math.abs((w.start+w.min*60000)-(now-D))<1000&&w.min==50&&w.kind=='muscu'&&!w.est&&w.kcal>0&&/12 séries/.test(w.note);
const we=X.wrk({d:new Date(now-D).toISOString(),day:'Haut',dur:0,sets:12,vol:100});o.wrkEst=we.est&&we.min==30&&/durée estimée/.test(we.note);
o.wrkBad=X.wrk({d:'pas une date',day:'x'})===null;
const c1=X.crd({id:'l1',d:'2026-12-19',k:'Course',m:30,dist:5,kcal:300,n:'matin'}),c2=X.crd({id:'l2',d:'2026-12-18',k:'Vélo',m:45,dist:null}),c3=X.crd({id:'l3',d:'2026-12-17',k:'Marche inclinée',m:20});
o.crd=c1.sport=='Running'&&c1.km==5&&new Date(c1.start).getHours()==12&&c2.sport=='Biking'&&c3.sport=='Other'&&/matin/.test(c1.note);
o.crdBad=X.crd({id:'z',d:'2026-12-17',k:'Rameur',m:0})===null&&X.crd({id:'z',d:'oops',k:'Rameur',m:10})===null;
const fn=X.fname(a1);o.fname=/^forge_2026-12-2[01]_\d{4}_full-a-b\.tcx$/.test(fn);
/* ---- chargement invité ---- */
const H=[0,2,10,40].map(n=>({d:new Date(now-n*D-3600000).toISOString(),day:'Full '+n,dur:50,sets:10,vol:1000,rows:[]}));
localStorage.setItem('forge_hist',JSON.stringify(H));
const day=n=>X.unit&&new Date(now-n*D).toISOString().slice(0,10);
localStorage.setItem('forge_cardio',JSON.stringify([{id:'a1',d:day(3),k:'Course',cat:'cardio',m:30,dist:4,kcal:250},{id:'a2',d:day(60),k:'Vélo',cat:'cardio',m:60}]));
X.setUser(null);
(async()=>{
 const l7=await X.load(7);o.l7=l7.length==3&&l7.every(a=>a.start>now-7*D-864e5)&&l7[0].start>=l7[1].start&&l7[1].start>=l7[2].start;
 const l30=await X.load(30);o.l30=l30.length==4&&l30.some(a=>a.kind=='cardio');
 const l90=await X.load(90);o.l90=l90.length==6;
 const cardH=X.card();o.card=/Exporter vers Garmin Connect/.test(cardH)&&/data-a=gxd data-v=7/.test(cardH)&&/data-a=gxe/.test(cardH)&&!/undefined|NaN|\[object/.test(cardH)&&/Importer des données/.test(cardH);
 o.mev=/Exporter vers Garmin Connect/.test(X.mev())&&/Forge v39/.test(X.mev());
 /* partage */
 let shared=null;global.navigator.canShare=o2=>!!(o2&&o2.files&&o2.files.length);global.navigator.share=async d=>{shared=d};
 await X.out(l30.slice(0,2));
 o.share=shared&&shared.files.length==2&&/\.tcx$/.test(shared.files[0].name)&&Object.keys(X.done()).length==2;
 o.sharedMark=/déjà exporté/.test((await X.load(30),X.card()));
 /* repli : téléchargement */
 global.navigator.canShare=undefined;global.navigator.share=undefined;let clicks=0,names=[];const oc=document.createElement;
 document.createElement=()=>({click(){clicks++},remove(){},set href(v){},set download(v){names.push(v)}});
 const st=global.setTimeout;global.setTimeout=f=>{try{f()}catch(e){}return 0};
 await X.out(l30.slice(0,3));global.setTimeout=st;document.createElement=oc;
 o.download=clicks==3&&names.length==3&&names.every(n=>/\.tcx$/.test(n));
 /* partage annulé : pas de marque */
 localStorage.setItem('forge_gexp','{}');global.navigator.canShare=()=>true;global.navigator.share=async()=>{const e=new Error('x');e.name='AbortError';throw e};
 await X.out(l30.slice(0,1));o.abort=Object.keys(X.done()).length==0;
 /* notifications */
 o.pstate=(await X.pst())==='unsupported';
 o.pcardNo=X.pcard()!==undefined;
 let oscN=0;X.setAC({state:'running',currentTime:0,destination:{},createOscillator:()=>({connect(){},start(){oscN++},stop(){},frequency:{}}),createGain:()=>({connect(){},gain:{}})});
 o.beep=X.beep()==3&&oscN==3;
 oscN=0;X.toast('Repos terminé');o.beepToast=oscN==3;oscN=0;X.toast('Autre message');o.noBeep=oscN==0;
 console.log(JSON.stringify(o));
})();

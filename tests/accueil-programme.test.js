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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={A,render,html:()=>el._h,setUser:u=>{user=u},setView:v=>{view=v},home:()=>home(),plist:()=>plist(),calv:()=>calv(),setHist:h=>{hist=h},setCalM:v=>{calM=v},gp,mev:()=>mev(),LS,weekStart,phase,SRset:v=>{SR=v}};`;
(0,eval)(src);
const X=globalThis.X,o={};global.confirm=()=>true;
const DAY=864e5,now=Date.now();const mkh=(offs)=>offs.map(n=>({d:new Date(now-n*DAY).toISOString(),day:'Haut A',sets:10,vol:1000}));
const P=X.gp(),ks=Object.keys(P.d);
/* bloc au jour 10 (semaine 2), libre, 3 séances sur 4/sem */
store['forge_start']=String(now-10*DAY);store['forge_profile']=JSON.stringify({goal:'hyper',days:4,split:'ul'});
X.setHist(mkh([1,3,8]));X.setUser(null);
let h=X.home();
o.noundef=!/undefined|NaN|\[object/.test(h);
o.coach=/Semaine 2 sur 8/.test(h)&&/fin le/.test(h);
o.stat=/class='v28 (ok|lt)'/.test(h)&&/class=rg/.test(h);
o.next=/Prochaine séance/.test(h)&&/data-a='start'/.test(h);
o.week=/wkstrip/.test(h)&&/Ouvrir le calendrier/.test(h);
o.moreCl=/class=tl28/.test(h)&&/data-a='cdq'/.test(h)&&/data-a='fr0'/.test(h)&&/data-a='ana'/.test(h);
o.noHero=/class='card hh'/.test(h)&&!/Histoire du muscle/.test(h)&&/class='card nx28'/.test(h);
o.light=h.length<25000;
/* statut : retard / avance / à jour */
X.setHist([]);store['forge_start']=String(now-20*DAY);let lt=X.home();o.late=/En retard de/.test(lt);
X.setHist(mkh([1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19]));let av=X.home();o.ahead=/En avance de|À jour/.test(av);
/* bloc terminé */
store['forge_start']=String(now-70*DAY);let dn=X.home();o.over=/Bloc terminé/.test(dn)&&/data-a='newblock'/.test(dn);
/* masquer une carte + photo */
store['forge_start']=String(now-3*DAY);X.setHist(mkh([1]));
X.A.uit('week');o.hideWeek=!/wkstrip/.test(X.home())&&/data-a=uit data-v=week/.test(X.mev());X.A.uit('week');o.showWeek=/wkstrip/.test(X.home());
X.A.uit('hero');o.heroOn=!/class='card hh'/.test(X.home());X.A.uit('hero');o.heroBack=/class='card hh'/.test(X.home());
/* Programmes */
let pl=X.plist();o.plist=/Séances du programme/.test(pl)&&/Ajuster mon suivi/.test(pl)&&/class='fw/.test(pl)&&pl.indexOf('Séances du programme')<pl.indexOf("data-a='gnew'")&&!/undefined|NaN/.test(pl);
o.frise=(pl.match(/class='fw/g)||[]).length==8&&/class='fw cur'/.test(pl);
/* jours fixes */
X.A.pmd('fixed');[0,2,4].forEach(i=>X.A.pdy(i));const pp=JSON.parse(store['forge_plan']);o.fixed=pp.mode=='fixed'&&pp.days.join()=='0,2,4';
pl=X.plist();o.fixedUi=/3 séances par semaine/.test(pl);
h=X.home();o.fixedWeek=/class='wd[^']* pl'/.test(h)||/class='wd pl'/.test(h)||(h.match(/class='wd/g)||[]).length==7;
const t=new Date();X.setCalM({y:t.getFullYear(),m:t.getMonth()});const cv=X.calv();o.cal=/class='cd[^']* (pl|ms)'/.test(cv)&&!/undefined|NaN/.test(cv);
X.A.pdy(2);o.unsel=JSON.parse(store['forge_plan']).days.join()=='0,4';
/* aller à la semaine */
X.A.pwk(5);o.pwk=Math.abs((Date.now()-(+store['forge_start']))/DAY-28)<1.01&&X.phase().w==5;
X.A.pwk(9);o.pwkBad=X.phase().w==5;
/* faits : plateau/record */
const sr={};sr[P.d[ks[0]].e[0][0]]=[1,2,3,4,5].map(i=>({d:new Date(now-(6-i)*DAY).toISOString().slice(0,10),top:100,e1:i==5?140:120,vol:1000,n:3,best:'100×8'}));X.SRset(sr);
X.setHist(mkh([1]));let f=X.home();o.fact=/Le coach/.test(f)&&/class=fact/.test(f);
o.ver=/Forge v35/.test(X.mev())&&/Affichage de l’accueil/.test(X.mev());
console.log(JSON.stringify(o));

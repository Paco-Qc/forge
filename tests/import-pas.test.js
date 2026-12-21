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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js','ext30.js','ext31.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={parse:s=>parsePas31(s),imp:s=>impPas31(s),A,mev:()=>mev(),STG:()=>STG(),setUser:u=>{user=u},cdDay};`;
(0,eval)(src);

const X=globalThis.X,o={};global.confirm=()=>true;
const day=n=>X.cdDay(Date.now()-n*864e5);
const p1=X.parse(day(1)+'=8234\n'+day(2)+'=7 560\n'+day(3)+'=10,432;'+day(4)+'=5000,'+day(5)+'=6000');
o.fmt=p1[day(1)]===8234&&p1[day(2)]===7560&&p1[day(3)]===10432&&p1[day(4)]===5000&&p1[day(5)]===6000;
const p2=X.parse('forge-pas:'+day(0)+' = 8\u202f234,0');o.dec=p2[day(0)]===8234;
const p3=X.parse(day(1)+'=8234.7');o.dec2=p3[day(1)]===8234;
o.bad=Object.keys(X.parse('n\'importe quoi 12345')).length==0&&Object.keys(X.parse(day(1)+'=-5')).length==0&&Object.keys(X.parse('2026-02-30=100')).length==0;
o.range=Object.keys(X.parse(day(1)+'=999999')).length==0&&Object.keys(X.parse('2019-01-01=5000')).length==0&&Object.keys(X.parse(X.cdDay(Date.now()+10*864e5)+'=5000')).length==0;
localStorage.setItem('forge_steps',JSON.stringify({[day(1)]:1000,[day(9)]:4000}));
const n=X.imp(day(1)+'=8234\n'+day(0)+'=2100');const st=JSON.parse(localStorage.getItem('forge_steps'));
o.merge=n==2&&st[day(1)]===8234&&st[day(0)]===2100&&st[day(9)]===4000;
const imp=JSON.parse(localStorage.getItem('forge_pas_imp'));o.meta=imp&&imp.n==2&&imp.d==day(0);
o.none=X.imp('rien')===0&&JSON.parse(localStorage.getItem('forge_steps'))[day(9)]===4000;
let h=X.mev();o.card=/Pas depuis Apple Santé/.test(h)&&/data-a='pimp'/.test(h)&&/data-a='ppaste'/.test(h)&&/id=pasi/.test(h)&&/shortcuts:\/\/run-shortcut\?name=Sant%C3%A9%20vers%20Forge/.test(h)&&/Dernier import/.test(h)&&/fusionner/.test(h);
o.clean=!/undefined|NaN|\[object/.test(h);
o.ver=/Forge v37/.test(h);
global.navigator.clipboard={readText:async()=>day(6)+'=3333'};
X.A.pimp().then(()=>{o.clip=JSON.parse(localStorage.getItem('forge_steps'))[day(6)]===3333;
 global.navigator.clipboard={readText:async()=>{throw new Error('refus')}};return X.A.pimp()}).then(()=>{o.clipDenied=JSON.parse(localStorage.getItem('forge_steps'))[day(6)]===3333;console.log(JSON.stringify(o))});

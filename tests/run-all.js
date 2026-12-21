'use strict';
/* Lance les tests de fumée de Forge. Usage : node tests/run-all.js (depuis la racine du dépôt) */
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const dir=__dirname,files=fs.readdirSync(dir).filter(f=>f.endsWith('.test.js')).sort();
const CHK={'parcours-ecrans.test.js':o=>o.probs.length===0&&o.views>=40};
let bad=0;
for(const f of files){const r=spawnSync('node',[path.join('tests',f)],{encoding:'utf8',timeout:60000});let ok=r.status===0&&!/Error/.test(r.stderr||''),det='';
if(ok&&CHK[f]){try{const line=(r.stdout||'').split('\n').find(l=>l.trim().startsWith('{'));ok=!!CHK[f](JSON.parse(line))}catch(e){ok=false;det=' (sortie illisible)'}}
if(!ok){bad++;det+=' '+String(r.stderr||'').slice(0,300)+String(r.stdout||'').slice(0,300)}
console.log((ok?'OK   ':'ÉCHEC ')+f+det)}
if(bad){console.log(bad+' test(s) en échec');process.exit(1)}console.log('Tous les tests passent ('+files.length+')')

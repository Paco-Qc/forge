'use strict';
/* Lance tous les tests de fumée de Forge. Usage : node tests/run-all.js (depuis la racine du dépôt) */
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
const dir=__dirname,files=fs.readdirSync(dir).filter(f=>f.endsWith('.test.js')).sort();
const CHK={
'parcours-ecrans.test.js':o=>o.probs.length===0&&o.views>=50&&o.o18.hero&&o.o18.his&&o.o18.chain,
'generateur.test.js':o=>o.nprobs===0&&o.noMap.length===0&&o.noDG.length===0&&o.combos===2592&&o.exN>=180,
'edition-series.test.js':o=>o.btn&&o.inputs&&o.gone&&o.upd&&o.del&&o.note&&o.tot&&o.back&&o.reject&&o.reject2,
'rapport-supersets.test.js':o=>!o.err&&o.title&&o.stats&&o.prev&&o.prs&&o.days&&o.noundef&&o.cur&&o.rng&&o.started==='ok'&&o.ssBtn&&o.ssOn&&o.ssLabel&&o.restOff&&o.restOn&&o.ssOff,
'bibliotheque-histoire.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'volume-seance.test.js':o=>o.vol&&o.sets&&o.rows&&o.warm&&o.sum&&o.view,
'sauvegarde-ressenti.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'accueil-programme.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'cardio-pas.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'analyse-coach.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'export-garmin.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'bibliotheque-fiches.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'import-pas.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'demarrage-rapide.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'recap-seance.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'seance-objectifs.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'analyse-seances.test.js':o=>Object.keys(o).every(k=>o[k]===true),
'analyse-approfondie.test.js':o=>Object.keys(o).every(k=>o[k]===true)};
let bad=0;
for(const f of files){const r=spawnSync('node',[path.join('tests',f)],{encoding:'utf8',timeout:60000});let ok=r.status===0&&!/Error/.test(r.stderr||''),det='';
if(ok&&CHK[f]){try{const line=(r.stdout||'').split('\n').find(l=>l.trim().startsWith('{'));ok=!!CHK[f](JSON.parse(line))}catch(e){ok=false;det=' (sortie illisible)'}}
if(!ok){bad++;det+=' '+String(r.stderr||'').slice(0,300)}
console.log((ok?'OK   ':'ÉCHEC ')+f+det)}
if(bad){console.log(bad+' test(s) en échec');process.exit(1)}console.log('Tous les tests passent ('+files.length+')')

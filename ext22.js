'use strict';
/* ---- v28 : volume de séance cohérent (séries de travail seulement, machines à niveaux exclues) ---- */
let LV22=null;
const push22=push;push=function(rec){if(rec&&rec.rows){const L=lvlMap(),v=rec.rows.reduce((t,x)=>t+((x.wu||L[x.ex])?0:x.w*x.r),0);LV22=v;Object.defineProperty(rec,'vol',{get:()=>v,set:()=>{},enumerable:true,configurable:true})}return push22(rec)};
const fin22=finish;finish=async function(){LV22=null;const r=await fin22();if(typeof SMY!='undefined'&&SMY&&LV22!=null&&view=='sum'){SMY.vol=LV22;render()}return r};
const mev22=mev;mev=function(){return mev22().replace(/Forge v\d+/,'Forge v28')};
render();

'use strict';
/* ---- v24 : photos d'epoque integrees (fond de l'affiche, vignette d'histoire) ---- */
const st18=document.createElement('style');st18.textContent=".hh .hp{position:relative;background:#120a10;overflow:hidden}.hh .hbg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:center 20%;filter:grayscale(1) contrast(1.15) brightness(.85);opacity:.55}.hh .hp svg{position:relative}.hh2 .hrow{display:flex;gap:12px;align-items:flex-start}.hh2 .hth{flex:0 0 84px;width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:center 18%;border:2px solid #ffb347;background:#241a12;filter:sepia(.3) contrast(1.05)}.hh2 .htx{flex:1;min-width:0}.hh2 .htx p{margin:2px 0 6px}.hh2 .cr{display:block;font-size:11px;line-height:1.35;color:#9a9aa8;margin:0 0 8px}.hh2 .cr a{color:#ffb347}";document.head.appendChild(st18);
const encF=f=>encodeURI(f).replace(/%2C/g,',').replace(/%28/g,'(').replace(/%29/g,')');
const THU=(f,w)=>UP+'thumb/'+DIRECT[f]+encF(f)+'/'+w+'px-'+encF(f);
const srcChain=(f,w)=>[THU(f,w),imgDirect(f),imgAlt(f)];
document.addEventListener('error',e=>{const t=e.target;if(!(t&&t.tagName=='IMG'&&t.dataset&&t.dataset.f))return;const s=(+t.dataset.s||0)+1,ch=srcChain(t.dataset.f,+t.dataset.w||330);if(s<ch.length){t.dataset.s=s;t.src=ch[s];return}t.style.display='none'},true);
const hero18=heroCard;heroCard=function(){const h=hero18(),ph=HIS.filter(e=>e[2]&&DIRECT[e[2]]);if(!ph.length)return h;const f=ph[(doy15()+1)%ph.length][2];
return h.replace(/(<div class='card hh'>)(<svg[\s\S]*?<\/svg>)/,(m,a,s)=>a+`<div class=hp><img class=hbg src='${escA(THU(f,500))}' data-f='${escA(f)}' data-w='500' alt='' aria-hidden=true decoding=async>`+s.replace("<rect width='360' height='150' fill='url(#sk)'/>","<rect width='360' height='150' fill='url(#sk)' fill-opacity='.62'/>")+'</div>')};
hisCard=function(){if(HI15==null){const ph=HIS.map((e,i)=>e[2]?i:-1).filter(i=>i>=0);HI15=ph[doy15()%ph.length]}const e=HIS[HI15%HIS.length],f=e[2],ok=f&&DIRECT[f],
th=ok?`<img class=hth src='${escA(THU(f,330))}' data-f='${escA(f)}' data-w='330' alt='${escA(e[3].replace(/<[^>]+>/g,''))}' decoding=async>`:'',
cr=ok?`<small class=cr>${e[3].indexOf('<a')>=0?e[3]:esc(e[3])} · <a href='${escA(CMP+encodeURIComponent(f))}' target=_blank rel=noopener>source</a></small>`:'';
return `<div class='card hh2'><span class=era>Histoire du muscle · ${esc(e[0])}</span><div class=hrow>${th}<div class=htx><p>${esc(e[1])}</p></div></div>${cr}${B('Une autre histoire','hist15',null,'ghost')}</div>`};
render();

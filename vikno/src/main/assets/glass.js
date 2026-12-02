/* Вікно: морозне скло. When it freezes in Lviv, frost ferns grow on the glass from the edges inward;
   a finger drawn across the glass thaws a clear trail that slowly freezes over again.
   Preview: ?frost=0..1 (fixed amount), e.g. ?h=8&m=12&wx=snow&frost=.8 */
"use strict";
const GL={ on:true, level:0, shown:-1, seg:null, n:0, cv:null, melt:null, view:null, dirty:true, refT:0, drops:[], drag:null,
           key:"", fs:1, sparks:[], wiped:0 };

function glassInit(){
  GL.on=store.get("frostOn",true); GL.level=+store.get("frostLevel",0);
  const q=new URLSearchParams(location.search).get("frost"); if (q!==null) GL.level=clamp(+q);
  setInterval(()=>store.set("frostLevel",GL.level),60000);
  // finger on the glass
  cv.addEventListener("pointerdown",e=>{ GL.drag={x:e.clientX,y:e.clientY,moved:0,id:e.pointerId}; });
  cv.addEventListener("pointermove",e=>{ const g=GL.drag; if (!g||g.id!==e.pointerId) return;
    const dx=e.clientX-g.x, dy=e.clientY-g.y, dd=Math.hypot(dx,dy); if (dd<1) return;
    if (g.moved<12 && g.moved+dd>=12) glassWipe(g.x,g.y,g.x,g.y);
    g.moved+=dd; if (g.moved>=12) glassWipe(g.x,g.y,e.clientX,e.clientY); g.x=e.clientX; g.y=e.clientY; });
  const up=e=>{ const g=GL.drag; if (g&&g.moved>=12) GL.swallow=performance.now(); GL.drag=null; };
  cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up);
  // a drag across the glass is not a tap: don't open the menu after drawing
  addEventListener("click",e=>{ if (e.target===cv && GL.swallow && performance.now()-GL.swallow<400){ GL.swallow=0; e.stopImmediatePropagation(); e.preventDefault(); } },true);
  if ($("optFrost")){ $("optFrost").checked=GL.on; $("optFrost").onchange=e=>{ GL.on=e.target.checked; store.set("frostOn",GL.on); renderGlassPanel(); }; }
  renderGlassPanel();
}

/* how much frost the weather wants: none above +1°, full at about −9° and below; nights and mornings frost harder */
function frostWant(d,W_,S){
  if (!GL.on) return 0;
  const q=new URLSearchParams(location.search).get("frost"); if (q!==null) return clamp(+q);
  let f=clamp((1-W_.temp)/10);
  if (f>0){ const hh=d.getHours()+d.getMinutes()/60; f*= .75+.25*(1-S.day) + (hh>=4&&hh<10?.15:0); if (W_.fog) f+=.1; }
  return clamp(f);
}

/* ---- the crystals: grown once per screen size, revealed by a "growth time" t from the edges inward ---- */
function glassBuild(){
  const r=rng(seed+777), segs=[], u=Math.min(W,H), push=(x1,y1,x2,y2,t,w)=>segs.push(x1,y1,x2,y2,t,w);
  function fern(x,y,a,len,t0,w,depth){
    let step=Math.max(3.5,u*.0075), n=Math.max(2,len/step|0), curl=(r()-.5)*.05;
    for(let i=0;i<n;i++){
      const nx=x+Math.cos(a)*step, ny=y+Math.sin(a)*step, t=t0+i*step/u;
      push(x,y,nx,ny,t,w*(1-i/n*.55));
      if (depth<2 && i>1 && i%2===0){ const left=len*(1-i/n)*(depth?.35:.42)*(.6+r()*.6);
        if (left>step*2){ fern(nx,ny,a-1.05+(r()-.5)*.2,left,t,w*.6,depth+1); fern(nx,ny,a+1.05+(r()-.5)*.2,left*(.7+r()*.4),t,w*.6,depth+1); } }
      if (depth===0 && r()<.04){ const s=len*(.3+r()*.4); fern(nx,ny,a+(r()<.5?-1:1)*(.4+r()*.5),s,t,w*.85,1); }
      x=nx; y=ny; a+=curl+(r()-.5)*.08;
    }
  }
  // seeds along the edges: thick at the bottom (the cold sill), lighter on the sides, sparse at the top
  const edges=[ // [count per 100px, reach as share of the short side, x(s), y(s), inward angle]
    [3.2,.42,s=>s*W,()=>H,-Math.PI/2],
    [2.2,.30,()=>0,s=>s*H,0],
    [2.2,.30,()=>W,s=>s*H,Math.PI],
    [1.1,.20,s=>s*W,()=>0,Math.PI/2]];
  for(const [dens,reach,fx,fy,ang] of edges){
    const span=(ang===0||ang===Math.PI)?H:W, n=Math.round(span/100*dens);
    for(let i=0;i<n;i++){ const s=(i+r())/n, x=fx(s), y=fy(s);
      // corners grow longer: frost loves corners
      const corner=1+1.2*Math.pow(Math.max(0,1-Math.min(s,1-s)*5),2);
      fern(x,y,ang+(r()-.5)*1.1,u*reach*(.35+r()*.75)*corner,r()*.08,.9+r()*.9,0); }
  }
  GL.seg=new Float32Array(segs); GL.n=segs.length/6;
  // tiny six-pointed stars of hoarfrost near the edges
  GL.sparks=[]; for(let i=0;i<Math.round(W*H/9000);i++){ const e=r()*4|0, d=Math.pow(r(),2)*u*.3;
    const x=e===1?d:e===2?W-d:r()*W, y=e===0?H-d:e===3?d:r()*H; GL.sparks.push([x,y,(1+r()*2.2),d/u+r()*.05,r()*6]); }
}

function glassCanvases(){
  const key=W+"x"+H; if (GL.key===key) return; GL.key=key;
  GL.fs=Math.min(1,DPR); const w=Math.ceil(W*GL.fs), h=Math.ceil(H*GL.fs);
  GL.cv=GL.cv||document.createElement("canvas"); GL.melt=GL.melt||document.createElement("canvas"); GL.view=GL.view||document.createElement("canvas");
  for(const c of [GL.cv,GL.melt,GL.view]){ c.width=w; c.height=h; c.getContext("2d").setTransform(GL.fs,0,0,GL.fs,0,0); }
  glassBuild(); GL.shown=-1; GL.dirty=true;
}

/* paint the crystals that have grown so far (only redone when the frost advances noticeably) */
function glassPaint(level){
  const g=GL.cv.getContext("2d"); g.clearRect(0,0,W,H); if (level<=.005) return;
  const u=Math.min(W,H), reachT=level*.5;   // growth time that has been reached
  // a thin hoar over the whole pane, so a finger trail reads as clear glass
  const all=g.createRadialGradient(W/2,H*.42,u*.1,W/2,H*.5,Math.hypot(W,H)*.55);
  all.addColorStop(0,`rgba(232,242,252,${.05*level})`); all.addColorStop(1,`rgba(232,242,252,${.22*level})`); g.fillStyle=all; g.fillRect(0,0,W,H);
  // the frosty bloom along the edges
  const e=u*(.05+.22*level), a=.10+.30*level;
  const lin=(x0,y0,x1,y1,rx,ry,rw,rh)=>{ const gr=g.createLinearGradient(x0,y0,x1,y1); gr.addColorStop(0,`rgba(235,245,255,${a})`); gr.addColorStop(1,"rgba(235,245,255,0)"); g.fillStyle=gr; g.fillRect(rx,ry,rw,rh); };
  lin(0,H,0,H-e*1.4,0,H-e*1.4,W,e*1.4); lin(0,0,e,0,0,0,e,H); lin(W,0,W-e,0,W-e,0,e,H); lin(0,0,0,e*.7,0,0,W,e*.7);
  for(const [cx,cy] of [[0,H],[W,H],[0,0],[W,0]]){ const rr=e*2.2, gr=g.createRadialGradient(cx,cy,0,cx,cy,rr);
    gr.addColorStop(0,`rgba(240,248,255,${a*1.2})`); gr.addColorStop(1,"rgba(240,248,255,0)"); g.fillStyle=gr; g.fillRect(cx-rr,cy-rr,rr*2,rr*2); }
  // crystals: a soft halo pass, then the crisp needles
  const s=GL.seg, n=GL.n;
  for(const [wm,al] of [[3.2,.07],[1,.55]]){
    for(let b=0;b<3;b++){ const lo=[0,1.05,1.45][b], hi=[1.05,1.45,9][b];
      g.beginPath();
      for(let i=0;i<n;i++){ const o=i*6, t=s[o+4], w=s[o+5]; if (t>reachT || w<lo || w>=hi) continue; g.moveTo(s[o],s[o+1]); g.lineTo(s[o+2],s[o+3]); }
      g.lineWidth=[.6,1.05,1.5][b]*wm; g.strokeStyle=`rgba(244,250,255,${al*(b?1:.85)})`; g.lineCap="round"; g.stroke(); } }
  g.fillStyle="rgba(255,255,255,.75)";
  for(const [x,y,r,t,rot] of GL.sparks){ if (t>reachT) continue; g.beginPath();
    for(let k=0;k<3;k++){ const an=rot+k*Math.PI/3; g.moveTo(x-Math.cos(an)*r*1.6,y-Math.sin(an)*r*1.6); g.lineTo(x+Math.cos(an)*r*1.6,y+Math.sin(an)*r*1.6); }
    g.strokeStyle="rgba(255,255,255,.6)"; g.lineWidth=.7; g.stroke(); }
}

/* thaw a trail under the finger, with a drop or two running down from it */
function glassWipe(x0,y0,x1,y1){
  if (GL.shown<.03 || !GL.melt) return;
  const g=GL.melt.getContext("2d"), r=Math.max(11,Math.min(W,H)*.022);
  g.globalCompositeOperation="source-over"; g.strokeStyle="#fff"; g.lineCap="round"; g.lineJoin="round";
  g.globalAlpha=.35; g.lineWidth=r*2.7; g.beginPath(); g.moveTo(x0,y0); g.lineTo(x1+.01,y1); g.stroke();
  g.globalAlpha=1; g.lineWidth=r*2; g.stroke(); g.globalAlpha=1;
  GL.dirty=true; GL.wiped+=Math.hypot(x1-x0,y1-y0);
  if (GL.drops.length<26 && Math.random()<.06) GL.drops.push({x:x1+(Math.random()-.5)*r,y:y1+r*.6,v:0,len:30+Math.random()*90,r:1.6+Math.random()*1.6,go:.3+Math.random()*1.2});
  if (!GL.told){ GL.told=1; store.set("frostDrawn",1); renderGlassPanel(); }
}

function lifeGlass(dt,d,S,W_,night){
  if (!world) return;
  const want=frostWant(d,W_,S), rate=(lapse?lapse.rate:1);
  // frost creeps in over ~20 minutes and thaws faster, quicker still in sunshine
  if (want>GL.level) GL.level=Math.min(want,GL.level+dt*rate/1200);
  else if (want<GL.level) GL.level=Math.max(want,GL.level-dt*rate/(S.day>.5&&W_.cloud<.6?240:600));
  if (GL.level<.01 && !GL.drops.length){ GL.shown=GL.level; return; }
  glassCanvases();
  if (Math.abs(GL.level-GL.shown)>.02 || (GL.level<.02&&GL.shown>=.02)){ GL.shown=GL.level; glassPaint(GL.level); GL.dirty=true; }
  // the thawed trail slowly freezes over again (about a minute), sooner in a hard frost
  GL.refT+=dt*rate; if (GL.refT>.5){ const m=GL.melt.getContext("2d"); m.globalCompositeOperation="destination-out";
    m.fillStyle=`rgba(0,0,0,${Math.min(.5,.006+.02*GL.level)*Math.min(4,GL.refT*2)})`; m.fillRect(0,0,W,H); m.globalCompositeOperation="source-over"; GL.refT=0; GL.dirty=true; }
  // drops crawl down the thawed glass, clearing a thin track
  if (GL.drops.length){ const m=GL.melt.getContext("2d"); m.fillStyle="#fff";
    for(const p of GL.drops){ if (p.go>0){ p.go-=dt; continue; } const v=(14+Math.sin(tsec*3+p.x)*10)*dt; p.y+=v; p.len-=v; p.x+=Math.sin(p.y*.08)*.15;
      m.beginPath(); m.arc(p.x,p.y,p.r*.9,0,7); m.fill(); }
    GL.drops=GL.drops.filter(p=>p.len>0&&p.y<H+8); GL.dirty=true; }
  if (GL.dirty){ GL.dirty=false; const v=GL.view.getContext("2d"); v.clearRect(0,0,W,H);
    v.globalCompositeOperation="source-over"; v.drawImage(GL.cv,0,0,W,H);
    v.globalCompositeOperation="destination-out"; v.drawImage(GL.melt,0,0,W,H); v.globalCompositeOperation="source-over"; }
  // the frost catches the light: bright by day, bluish under the moon, warm from the city lights
  ctx.save(); ctx.globalAlpha=.95-.4*night; ctx.drawImage(GL.view,0,0,W,H);
  ctx.restore();
  for(const p of GL.drops){ if (p.go>0) continue; ctx.fillStyle=`rgba(255,255,255,${.5-.25*night})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.85)"; ctx.beginPath(); ctx.arc(p.x-p.r*.3,p.y-p.r*.35,p.r*.35,0,7); ctx.fill(); }
  if (Math.abs(GL.level-(GL.panelL||0))>.05){ GL.panelL=GL.level; renderGlassPanel(); }
}

function renderGlassPanel(){
  const el=$("frostInfo"); if (!el) return;
  const t=weather?Math.round(weather.temp):null, p=Math.round(GL.level*100);
  const state=!GL.on?"Візерунки вимкнено":p>=5?`Зараз скло замерзло на ${p}%${t!==null?` · надворі ${t>0?"+":""}${t}°`:""}`:"Зараз скло чисте — візерунки з'являться, коли вдарить мороз";
  el.innerHTML=`Коли у Львові мороз, шибка поволі вкривається крижаними папоротями — від кутів і підвіконня до середини. Проведіть по ній пальцем або напишіть щось: відтане прозорий слід, по ньому збіжить крапля, а за хвилину скло знову замерзне.<br><b>${state}</b>`;
}

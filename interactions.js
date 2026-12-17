'use strict';
document.querySelectorAll('[data-explorer]').forEach(explorer => {
  const tabs = [...explorer.querySelectorAll('.step-button')];
  const panels = [...explorer.querySelectorAll('.step-panel')];
  const prev = explorer.querySelector('.step-prev');
  const next = explorer.querySelector('.step-next');
  const status = explorer.querySelector('.step-status');
  const map = explorer.querySelector('.mission-map');
  let current = 0;
  explorer.classList.add('is-enhanced');
  explorer.querySelector('.step-tabs').setAttribute('role','tablist');
  explorer.querySelector('.step-tabs').setAttribute('aria-label', ({mission:'Mission stages',perception:'Perception stages',control:'Control stages'})[explorer.dataset.explorer] || 'Walkthrough stages');
  tabs.forEach((tab,i) => {
    tab.setAttribute('role','tab'); tab.setAttribute('aria-controls',panels[i].id);
    panels[i].setAttribute('role','tabpanel'); panels[i].setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',() => show(i));
    tab.addEventListener('keydown',event => {
      const positions = {ArrowRight:(i+1)%tabs.length,ArrowDown:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowUp:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
      if (event.key in positions) {event.preventDefault();show(positions[event.key]);tabs[positions[event.key]].focus();}
    });
  });
  function show(i) {
    current=i;
    tabs.forEach((tab,index)=>{tab.setAttribute('aria-selected',String(index===i));tab.tabIndex=index===i?0:-1;});
    panels.forEach((panel,index)=>{panel.hidden=index!==i});
    if(map)map.dataset.stage=String(i);
    prev.disabled=i===0;next.disabled=i===tabs.length-1;
    status.textContent='Stage '+(i+1)+' of '+tabs.length;
  }
  prev.addEventListener('click',()=>show(Math.max(0,current-1)));
  next.addEventListener('click',()=>show(Math.min(tabs.length-1,current+1)));
  show(0);
});
const meter=document.querySelector('.reading-progress span');
if(meter){
  let pending=false;
  const update=()=>{pending=false;const total=document.documentElement.scrollHeight-innerHeight;meter.style.transform='scaleX('+(total>0?Math.min(1,Math.max(0,scrollY/total)):0)+')';};
  const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
}

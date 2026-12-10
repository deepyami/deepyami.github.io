(function gallery(){
const items = JSON.parse(document.querySelector('#gallery-data').textContent);
if (!items.length) {
  document.querySelector('#open-gallery').hidden = true;
  return;
}
const dialog = document.querySelector('dialog');
const stage = dialog.querySelector('.stage');
const slides = [...stage.children];
const sheet = dialog.querySelector('.sheet');
const handle = sheet.querySelector('.handle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let state, frame, previous, selected, drag;
function render(){
  const page = state.page.value;
  const drawer = state.drawer.value;
  const scale = 1 - 0.3 * drawer;
  for(const [i,slide] of slides.entries()){
    const d = ringDistance(i,page,items.length);
    const x = d * (slide.offsetWidth + 20) * scale;
    slide.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${-6*clamp01(drawer)}px) scale(${scale*(1 - .07*Math.min(1,Math.abs(d)))})`;
    slide.style.transformOrigin = 'center top';
  }
  sheet.style.transform = `translateY(${(1-drawer)*(sheet.offsetHeight-52)}px)`;
  handle.setAttribute('aria-expanded', String(drawer > .5));
  sheet.querySelector('a').tabIndex = drawer > .5 ? 0 : -1;
  const i = ((Math.round(page)%items.length)+items.length)%items.length;
  if(i!==selected){
    selected = i;
    sheet.querySelector('h2').textContent = items[i].title;
    sheet.querySelector('p').textContent = items[i].summary;
    sheet.querySelector('a').href = items[i].href;
    dialog.querySelector('#position').textContent = `${i+1} / ${items.length}`;
  }
}
function tick(time){
  if(!dialog.open)return;
  if(reduced.matches){
    touchStage(state);
    if(!drag){state.page.value=state.pageTarget.value;state.drawer.value=state.drawerTarget.value;}
  } else {
    stepStage(state,previous==null ? 1/60 : Math.min(.05,(time-previous)/1000));
  }
  previous=time;
  render();
  frame=requestAnimationFrame(tick);
}
function move(delta){
  touchStage(state);
  state.pageTarget.value=Math.round(state.page.value)+delta;
}
document.querySelector('#open-gallery').onclick=()=>{
  state=createStage(value=>({value}));
  selected=-1;previous=null;
  dialog.showModal();
  render();
  frame=requestAnimationFrame(tick);
};
dialog.querySelector('#close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);drag=null;});
dialog.querySelector('#prev').onclick=()=>move(-1);
dialog.querySelector('#next').onclick=()=>move(1);
dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}
});
function toggle(){touchStage(state);state.drawerTarget.value=state.drawerTarget.value>.5?0:1;}
handle.onclick=e=>{if(e.detail===0)toggle();};
function bind(surface,isSheet){
  const axis=isSheet?'clientY':'clientX';
  const flag=isSheet?'draggingDrawer':'draggingPage';
  const pos=isSheet?'drawer':'page';
  const vel=isSheet?'drawerVel':'pageVel';
  const target=isSheet?'drawerTarget':'pageTarget';
  surface.onpointerdown=e=>{
    if(drag || e.button!==0)return;
    touchStage(state);state[flag].value=true;state[vel].value=0;
    drag={id:e.pointerId,start:e[axis],last:e[axis],position:state[pos].value,time:e.timeStamp,velocity:0,
      travel:isSheet?sheet.offsetHeight-52:(slides[0].offsetWidth+20)*(1-.3*clamp01(state.drawer.value))};
    surface.setPointerCapture(e.pointerId);
  };
  surface.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dt=e.timeStamp-drag.time;
    if(dt>0)drag.velocity=(e[axis]-drag.last)*1000/dt;
    drag.time=e.timeStamp;drag.last=e[axis];state.idle.value=0;
    let x=drag.position-(e[axis]-drag.start)/drag.travel;
    if(isSheet && x>1)x=1+(x-1)*.25;
    if(isSheet && x<0)x*=.25;
    state[pos].value=x;
  };
  surface.onpointerup=surface.onpointercancel=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const d=e[axis]-drag.start;
    const v=e.timeStamp-drag.time>100?0:drag.velocity;
    const origin=Math.round(drag.position);
    const predicted=drag.position-(d+.22*v)/drag.travel;
    state[flag].value=false;
    if(e.type==='pointerup' && Math.abs(d)<6){
      state[pos].value=drag.position;toggle();
    }else{
      state[target].value=isSheet?Number(predicted>.5):Math.max(origin-1,Math.min(origin+1,Math.round(predicted)));
      state[vel].value=-v/drag.travel*.6;
    }
    drag=null;
  };
}
bind(stage,false);bind(handle,true);
})();

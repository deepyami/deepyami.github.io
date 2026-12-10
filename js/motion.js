// Physics and timing from Stringers' editorial-gallery-drawer Expo reference.
// Both renderers run this clock. In Expo each cell is a Reanimated shared value.
const LOOP = 5.5;
function clamp01(x) {
  'worklet';
  return Math.min(1, Math.max(0, x));
}
function easeInOut(x) {
  'worklet';
  const t = clamp01(x);
  return t * t * t * (t * (6 * t - 15) + 10);
}
function easeOut(x) {
  'worklet';
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
}
function springStep(x, l, w) {
  'worklet';
  return x <= 0 ? 0 : 1 - Math.exp(-l * x) * (Math.cos(w * x) + (l / w) * Math.sin(w * x));
}
function flick(x) {
  'worklet';
  const t = clamp01(x);
  return 1 - Math.pow(1 - Math.pow(t, 1.35), 3.4);
}
function touchStage(st) {
  'worklet';
  if (st.auto.value) {
    st.auto.value = false;
    st.pageTarget.value = Math.round(st.page.value);
    st.pageVel.value = 0;
    st.drawerTarget.value = st.drawer.value > 0.5 ? 1 : 0;
    st.drawerVel.value = 0;
    st.sizeTarget.value = Math.round(st.sizeSel.value);
    if (st.addP.value > 0.5) {
      st.hasAdd.value = true;
      st.addStart.value = st.amb.value - 10;
    } else {
      st.hasAdd.value = false;
    }
  }
  st.idle.value = 0;
}

function stepStage(st, dt) {
  'worklet';
  const amb = st.amb.value + dt;
  st.amb.value = amb;

  if (st.auto.value) {
    let t = st.t.value + dt;
    if (t >= LOOP) {
      t -= LOOP;
      st.base.value += 3;
    }
    st.t.value = t;
    st.page.value = st.base.value + springStep(t - 0.35, 7.5, 8.0) + 2 * flick((t - 3.95) / 1.42);
    st.drawer.value = springStep(t - 1.5, 9.0, 9.5) * (1 - easeInOut((t - 3.42) / 0.55));
    const live = t < 4.15;
    st.sizeSel.value = live ? 1 + springStep(t - 2.15, 15, 13) : 1;
    st.pressP.value = Math.sin(Math.PI * clamp01((t - 2.72) / 0.26));
    st.addP.value = live ? easeOut((t - 2.84) / 0.36) : 0;
    st.flyP.value = (t - 2.9) / 0.55;
    st.bagP.value = springStep(t - 3.42, 12, 15) * (1 - easeInOut((t - 4.7) / 0.5));
    return;
  }

  const idle = st.idle.value + dt;
  st.idle.value = idle;
  const dragging = st.draggingPage.value || st.draggingDrawer.value;
  if (idle > 3.5 && !dragging) st.drawerTarget.value = 0;

  let page = st.page.value;
  let pageVel = st.pageVel.value;
  if (!st.draggingPage.value) {
    pageVel += (-170 * (page - st.pageTarget.value) - 22 * pageVel) * dt;
    page += pageVel * dt;
    st.pageVel.value = pageVel;
    st.page.value = page;
  }
  let drawer = st.drawer.value;
  let drawerVel = st.drawerVel.value;
  if (!st.draggingDrawer.value) {
    drawerVel += (-210 * (drawer - st.drawerTarget.value) - 21 * drawerVel) * dt;
    drawer += drawerVel * dt;
    st.drawerVel.value = drawerVel;
    st.drawer.value = drawer;
  }
  const sizeSel = st.sizeSel.value + (st.sizeTarget.value - st.sizeSel.value) * (1 - Math.exp(-dt * 16));
  st.sizeSel.value = sizeSel;

  let bagP = st.bagP.value;
  if (st.hasAdd.value) {
    const e = amb - st.addStart.value;
    st.pressP.value = Math.sin(Math.PI * clamp01(e / 0.26));
    st.addP.value = easeOut((e - 0.1) / 0.36);
    st.flyP.value = (e - 0.16) / 0.55;
    bagP = springStep(e - 0.68, 12, 15);
  } else {
    st.pressP.value = 0;
    st.addP.value = 0;
    st.flyP.value = -1;
    bagP *= Math.exp(-dt * 7);
  }
  st.bagP.value = bagP;

  if (idle > 3.5 && !dragging) {
    if (Math.abs(drawer) < 0.01 && Math.abs(drawerVel) < 0.02) {
      st.hasAdd.value = false;
      st.sizeTarget.value = 1;
    }
    if (
      !st.hasAdd.value &&
      bagP < 0.01 &&
      Math.abs(sizeSel - 1) < 0.01 &&
      Math.abs(page - st.pageTarget.value) < 0.002 &&
      Math.abs(pageVel) < 0.01
    ) {
      st.base.value = st.pageTarget.value;
      st.page.value = st.pageTarget.value;
      st.drawer.value = 0;
      st.bagP.value = 0;
      st.sizeSel.value = 1;
      st.t.value = 0;
      st.auto.value = true;
    }
  }
}


function createStage(cell) {
  return {
    page: cell(0),
    drawer: cell(0),
    sizeSel: cell(1),
    addP: cell(0),
    pressP: cell(0),
    flyP: cell(-1),
    bagP: cell(0),
    amb: cell(0),
    auto: cell(true),
    t: cell(0),
    base: cell(0),
    idle: cell(0),
    draggingPage: cell(false),
    draggingDrawer: cell(false),
    pageTarget: cell(0),
    pageVel: cell(0),
    drawerTarget: cell(0),
    drawerVel: cell(0),
    sizeTarget: cell(1),
    hasAdd: cell(false),
    addStart: cell(0),
  };
}


function ringDistance(index, page, count) {
  'worklet';
  const delta = index - page;
  return delta - count * Math.floor(delta / count + 0.5);
}
if (typeof module !== 'undefined') {
  module.exports = {createStage, touchStage, stepStage, ringDistance, clamp01};
}

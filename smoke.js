// headless smoke harness: stub canvas/DOM/localStorage, drive update+draw
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/starbreak.html', 'utf8');
const src = html.match(/<script>([\s\S]*)<\/script>/)[1];

const lsData = {};
const listeners = {};
function ctxStub() {
  const noop = () => {};
  return new Proxy({}, {
    get(t, p) {
      if (p === 'createLinearGradient' || p === 'createRadialGradient') return () => ({ addColorStop: noop });
      if (p === 'createImageData') return (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) });
      if (p === 'measureText') return () => ({ width: 10 });
      if (typeof p === 'string' && !(p in t)) return noop;
      return t[p];
    },
    set(t, p, v) { t[p] = v; return true; },
  });
}
function canvasStub() {
  return {
    width: 0, height: 0, style: {},
    getContext: () => ctxStub(),
    addEventListener: (ev, fn) => { (listeners['cvs:' + ev] ||= []).push(fn); },
    setPointerCapture: () => {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 960, height: 540 }),
  };
}
const gameCvs = canvasStub();
global.document = {
  getElementById: () => gameCvs,
  createElement: () => canvasStub(),
};
global.window = {
  devicePixelRatio: 1,
  addEventListener: () => {},
  AudioContext: undefined,
};
global.localStorage = {
  getItem: (k) => (k in lsData ? lsData[k] : null),
  setItem: (k, v) => { lsData[k] = String(v); },
};
global.addEventListener = (ev, fn) => { (listeners[ev] ||= []).push(fn); };
let rafCb = null;
global.requestAnimationFrame = (fn) => { rafCb = fn; };
global.performance = { now: () => tNow };
let tNow = 0;

eval(src);

// drive frames
function frames(n, dt) {
  for (let i = 0; i < n; i++) { tNow += dt * 1000; rafCb(tNow); }
}

frames(30, 1 / 60);                    // title screen / attract
console.log('title ok, draw calls done');

// start a run
listeners.keydown.forEach(fn => fn({ code: 'Enter', repeat: false, preventDefault: () => {} }));
frames(30, 1 / 60);

// toggle mute (persist) — keydown handler
listeners.keydown.forEach(fn => fn({ code: 'KeyM', repeat: false, preventDefault: () => {} }));
console.log('mute stored:', lsData['starbreak.mute']);
frames(10, 1 / 60);

// force-clear wave 1: drain schedule + enemies, then let interT lapse
// (reach into scope via eval'd closures: use a long simulated run instead —
//  kill all enemies by parking a huge score path is hard; just run 90s of frames
//  with no movement — enemies will exit and wave can clear)
frames(60 * 90, 1 / 60);
console.log('after 90s, bestwaves:', lsData['starbreak.bestwaves']);
console.log('best:', lsData['starbreak.best']);

// simulate game over by draining lives: not directly reachable, so just check
// the persistence artifacts we expect after a long run
if (!lsData['starbreak.bestwaves']) throw new Error('no wave best written');
console.log('SMOKE OK');
// ---- reload pass: same localStorage, verify restore paths ----
// re-eval with the same stubs; lsData still holds mute=1 and the wave record
eval(src);
frames(30, 1 / 60);
listeners.keydown.forEach(fn => fn({ code: 'Enter', repeat: false, preventDefault: () => {} }));
frames(30, 1 / 60);
console.log('RELOAD PASS OK (muted indicator + record line drawn without error)');

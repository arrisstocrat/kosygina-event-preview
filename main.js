import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = (id) => document.getElementById(id);
gsap.registerPlugin(ScrollTrigger);

function setupMotion() {
  if (reducedMotion) return;
  document.documentElement.classList.add('enhanced');
  gsap.from('.hero-content > *, .hero-footer', {
    y: 23, opacity: 0, duration: .85, ease: 'power3.out', stagger: .075, clearProps: 'all'
  });
  document.querySelectorAll('.reveal').forEach((element) => {
    gsap.to(element, {
      opacity: 1, y: 0, duration: .8, ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 96%', once: true },
      onComplete: () => element.classList.add('visible')
    });
  });
}

function setupNavigation() {
  const header = document.querySelector('.header');
  const button = document.querySelector('.menu-toggle');
  function close() {
    header.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Открыть меню');
  }
  button.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  header.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
  const ticker = document.querySelector('.ticker');
  const pause = document.querySelector('.ticker-pause');
  pause.addEventListener('click', () => {
    const paused = ticker.classList.toggle('paused');
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', paused ? 'Продолжить бегущую строку' : 'Приостановить бегущую строку');
    pause.querySelector('.icon').dataset.icon = paused ? 'play' : 'pause';
  });
}

function setupCountdown() {
  const target = new Date('2026-12-24T00:00:00+03:00').getTime();
  const digits = Object.fromEntries([...document.querySelectorAll('[data-unit]')].map(el => [el.dataset.unit, el]));
  function tick() {
    let remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    const days = Math.floor(remaining / 86400);
    remaining %= 86400;
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;
    for (const [unit, value] of Object.entries({ days, hours, minutes, seconds })) {
      const next = String(value).padStart(2, '0');
      const el = digits[unit];
      if (el.textContent === next) continue;
      el.textContent = next;
      if (!reducedMotion) {
        el.classList.remove('tick');
        requestAnimationFrame(() => el.classList.add('tick'));
      }
    }
  }
  tick();
  setInterval(tick, 1000);
}

function drawPixelBanner() {
  const canvas = byId('pixel-canvas');
  const context = canvas.getContext('2d');
  let w = 0, h = 0, visible = true, mx = .55, my = .4, x = mx, y = my;
  let frame = 0;
  const palette = [[43,24,57], [73,32,89], [124,46,113], [179,67,140], [224,116,172], [246,186,213], [250,229,226]];
  const colors = palette.map(c => 'rgb(' + c.join(',') + ')');
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w;
    canvas.height = h;
    render(0);
  }
  function render(time) {
    if (!w || !h) return;
    const t = reducedMotion ? 1 : time / 1650;
    x += (mx - x) * .045; y += (my - y) * .045;
    context.fillStyle = '#21172d'; context.fillRect(0, 0, w, h);
    const size = w > 600 ? 8 : 6;
    const cols = Math.ceil(w / size), rows = Math.ceil(h / size);
    for (let i = 0; i < cols; i++) {
      const px = i / cols;
      for (let j = 0; j < rows; j++) {
        const py = j / rows;
        const wave = Math.sin(px * 15 - t * 1.15 + Math.sin(py * 7 + t * .6) * 2.2);
        const band = Math.cos(py * 13 + px * 8 + t * .85 + Math.sin(px * 8 - t) * 1.5);
        const pulse = Math.exp(-((px - x) ** 2 * 11 + (py - y) ** 2 * 9));
        const tone = Math.max(0, Math.min(6, Math.floor(2.6 + wave * 1.8 + band * 1.55 + pulse * 1.3)));
        context.fillStyle = colors[tone];
        context.fillRect(i * size + 1, j * size + 1, size - 2, size - 2);
      }
    }
  }
  function loop(time) {
    if (visible && !document.hidden && frame++ % 2 === 0) render(time);
    requestAnimationFrame(loop);
  }
  const banner = canvas.parentElement;
  banner.addEventListener('pointermove', (e) => {
    const rect = banner.getBoundingClientRect();
    mx = (e.clientX - rect.left) / rect.width;
    my = (e.clientY - rect.top) / rect.height;
  });
  banner.addEventListener('pointerleave', () => { mx = .55; my = .4; });
  new ResizeObserver(resize).observe(banner);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(banner);
  resize();
  if (!reducedMotion) requestAnimationFrame(loop);
}

function makeMask() {
  const root = new THREE.Group();
  const shellMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xcbb8df, metalness: .86, roughness: .21, clearcoat: .65, clearcoatRoughness: .15, side: THREE.DoubleSide
  });
  const edgeMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe9dcef, metalness: .94, roughness: .18, clearcoat: .8, side: THREE.DoubleSide
  });
  const purpleMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x7d528c, metalness: .8, roughness: .28, clearcoat: .6, side: THREE.DoubleSide
  });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x312438, metalness: .55, roughness: .32 });
  const gemMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe4c3df, metalness: .3, roughness: .12, clearcoat: 1, emissive: 0x6a2d70, emissiveIntensity: .16
  });
  function curvature(x, y) {
    return .35 - .137 * x * x - .046 * y * y + .24 * Math.exp(-x * x * 4.7 - (y + .14) ** 2 * 3);
  }
  function surface(shape, material, depth = .12, offset = 0, bevel = .035) {
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, steps: 1, curveSegments: 34
    });
    const position = geometry.attributes.position;
    for (let i = 0; i < position.count; i++) {
      position.setZ(i, position.getZ(i) + curvature(position.getX(i), position.getY(i)) + offset);
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, material);
    root.add(mesh);
    return mesh;
  }
  const outline = new THREE.Shape();
  outline.moveTo(0, 1.08);
  outline.bezierCurveTo(.26,.64,.50,.92,.79,1.13);
  outline.bezierCurveTo(1.11,1.37,1.58,1.19,2.1,1.83);
  outline.bezierCurveTo(2.25,1.08,2.42,.58,2.06,.08);
  outline.bezierCurveTo(1.82,-.26,1.67,-.79,1.10,-1.02);
  outline.bezierCurveTo(.68,-.85,.49,-.41,.29,-.45);
  outline.bezierCurveTo(.20,-.61,.12,-.93,0,-1.10);
  outline.bezierCurveTo(-.12,-.93,-.20,-.61,-.29,-.45);
  outline.bezierCurveTo(-.49,-.41,-.68,-.85,-1.10,-1.02);
  outline.bezierCurveTo(-1.67,-.79,-1.82,-.26,-2.06,.08);
  outline.bezierCurveTo(-2.42,.58,-2.25,1.08,-2.1,1.83);
  outline.bezierCurveTo(-1.58,1.19,-1.11,1.37,-.79,1.13);
  outline.bezierCurveTo(-.50,.92,-.26,.64,0,1.08);
  for (const sign of [-1,1]) {
    const eye = new THREE.Path();
    eye.moveTo(sign*.27,.10);
    eye.bezierCurveTo(sign*.46,.68,sign*1.12,.87,sign*1.65,.53);
    eye.bezierCurveTo(sign*1.45,.06,sign*.84,-.25,sign*.27,.10);
    outline.holes.push(eye);
  }
  surface(outline, shellMaterial, .15, 0, .06);
  function trim(points, radius, material) {
    const curve = new THREE.CatmullRomCurve3(points.map(([x,y,z]) => new THREE.Vector3(x,y,curvature(x,y)+z)));
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 44, radius, 8, false), material));
  }
  for (const sign of [-1,1]) {
    const wing = new THREE.Shape();
    const x = (n) => n * sign;
    wing.moveTo(x(.17),.54);
    wing.bezierCurveTo(x(.59),1.08,x(1.15),1.12,x(2.1),1.75);
    wing.bezierCurveTo(x(1.71),.91,x(1.99),.35,x(1.47),-.32);
    wing.bezierCurveTo(x(1.23),-.57,x(1.13),-.73,x(1.09),-.92);
    wing.bezierCurveTo(x(1.06),-.65,x(1.17),-.22,x(1.51),.21);
    wing.bezierCurveTo(x(1.77),.61,x(.93),1.00,x(.17),.54);
    surface(wing, purpleMaterial, .075, .14, .04);
    trim([[x(.29),.14,.20],[x(.60),.63,.24],[x(1.08),.72,.24],[x(1.59),.55,.20]], .036, edgeMaterial);
    trim([[x(.31),.08,.17],[x(.65),-.13,.19],[x(1.16),-.04,.19],[x(1.59),.31,.18]], .023, edgeMaterial);
    trim([[x(.46),-.36,.19],[x(.75),-.54,.23],[x(1.1),-.79,.19],[x(1.43),-.55,.18],[x(1.81),-.09,.16]], .028, edgeMaterial);
    trim([[x(1.84),.55,.2],[x(2.0),.9,.20],[x(2.1),1.30,.16],[x(2.07),1.66,.14]],.025,edgeMaterial);
    for (let i = 0; i < 6; i++) {
      const ax = x(1.10 + i*.12), ay = -.68+i*.105;
      const rivet = new THREE.Mesh(new THREE.SphereGeometry(.038, 14, 8), edgeMaterial);
      rivet.position.set(ax,ay,curvature(ax,ay)+.22);
      root.add(rivet);
    }
    const hinge = new THREE.Mesh(new THREE.TorusGeometry(.105,.025,10,26), darkMaterial);
    hinge.position.set(x(2.03),.17,curvature(x(2.03),.17)+.18);
    root.add(hinge);
    const chain = new THREE.Group();
    for (let i=0; i<7; i++) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(.073,.012,6,14), edgeMaterial);
      link.position.set(x(2.02 - i*.037), .035 - i*.116, -.43 + Math.sin(i*.65)*.065);
      link.rotation.y = i%2 ? .95 : 0;
      link.rotation.z = sign*.16;
      chain.add(link);
    }
    const charm = new THREE.Mesh(new THREE.OctahedronGeometry(.13,0), gemMaterial);
    charm.scale.y = 1.65;
    charm.position.set(x(1.79),-.88,-.43);
    chain.add(charm);
    root.add(chain);
  }
  const center = new THREE.Shape();
  center.moveTo(0,1.06); center.bezierCurveTo(.20,.49,.21,.24,.14,-.17);
  center.lineTo(0,-.96); center.lineTo(-.14,-.17);
  center.bezierCurveTo(-.21,.24,-.20,.49,0,1.06);
  surface(center, edgeMaterial, .10,.17,.025);
  const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(.16,0), gemMaterial);
  jewel.scale.set(.78,1.5,.58);
  jewel.position.set(0,.61,curvature(0,.61)+.39);
  root.add(jewel);
  root.position.y = -.13;
  return root;
}

function setupModel() {
  const model = byId('model');
  const canvas = byId('model-canvas');
  if (!canvas || !model) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    document.querySelector('.model-controls').hidden = true;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 70);
  camera.position.set(0,0,9.3);
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x5a4a69);
  const panel = (width,height,color,intensity,x,y,z,rx=0,ry=0) => {
    const light = new THREE.Mesh(new THREE.PlaneGeometry(width,height), new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(intensity),side:THREE.DoubleSide}));
    light.position.set(x,y,z); light.rotation.set(rx,ry,0); env.add(light);
  };
  panel(7,3,0xffe7ff,4.0,0,4,0,Math.PI/2,0);
  panel(2.3,9,0xc0adff,3.8,-5,0,1,0,Math.PI/2);
  panel(4,8,0xffaac5,4.6,5,0,1,0,-Math.PI/2);
  panel(6,4,0xdedffb,1.9,0,0,5);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, .045);
  scene.environment = target.texture;
  scene.add(new THREE.HemisphereLight(0xffe7f6,0x42304e,2.1));
  function spot(color,intensity,x,y,z) {
    const light = new THREE.DirectionalLight(color,intensity); light.position.set(x,y,z); scene.add(light);
  }
  spot(0xe5dcff,3.5,-4,4,6);
  spot(0xfaa7d8,3.0,4,3,-2);
  spot(0xdac6fc,1.5,0,-4,3);
  const mask = makeMask();
  const turntable = new THREE.Group();
  turntable.add(mask);
  scene.add(turntable);
  let rx = -.06, ry = -.22, rz = -.06, targetX = rx, targetY = ry, targetZ = rz;
  let drag = null, speed = 0, visible = true, lastPointer = -10000;
  function resize() {
    const w = Math.max(1, model.clientWidth), h = Math.max(1, model.clientHeight);
    renderer.setSize(w,h,false);
    camera.aspect = w/h;
    camera.position.z = Math.max(8.7, 8.8 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  function present() {
    model.classList.add('loaded');
  }
  new ResizeObserver(resize).observe(model);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(model);
  model.addEventListener('pointerdown', (event) => {
    drag = { x: event.clientX, y: event.clientY, id: event.pointerId };
    model.setPointerCapture(event.pointerId);
    lastPointer = performance.now(); speed = 0;
  });
  model.addEventListener('pointermove', (event) => {
    if (!drag) {
      if (event.pointerType === 'mouse') {
        const rect = model.getBoundingClientRect();
        targetX = -(event.clientY-rect.top-rect.height*.5)/rect.height*.24;
        lastPointer = performance.now();
      }
      return;
    }
    const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
    targetY += dx*.009; targetX = THREE.MathUtils.clamp(targetX+dy*.004,-.55,.55);
    speed = dx*.0019;
    drag.x = event.clientX; drag.y=event.clientY; lastPointer=performance.now();
  });
  const stop = () => { drag = null; lastPointer = performance.now(); };
  model.addEventListener('pointerup',stop); model.addEventListener('pointercancel',stop); model.addEventListener('lostpointercapture',stop);
  byId('rotate-left').addEventListener('click', () => { targetY -= Math.PI/4; speed=0; lastPointer=performance.now(); });
  byId('rotate-right').addEventListener('click', () => { targetY += Math.PI/4; speed=0; lastPointer=performance.now(); });
  function render(time) {
    if (visible && !document.hidden) {
      if (!reducedMotion && !drag && time-lastPointer>2800) {
        targetX = Math.sin(time*.00055)*.055-.04;
        targetY += .0031;
        targetZ = Math.sin(time*.00043)*.04-.06;
      }
      if (!drag && !reducedMotion) { targetY += speed; speed *= .94; }
      const smooth = reducedMotion ? 1 : .065;
      rx += (targetX-rx)*smooth; ry += (targetY-ry)*smooth; rz += (targetZ-rz)*smooth;
      turntable.rotation.set(rx,ry,rz);
      turntable.position.y = reducedMotion ? 0 : Math.sin(time*.00115)*.055;
      renderer.render(scene,camera);
    }
    requestAnimationFrame(render);
  }
  resize(); present(); requestAnimationFrame(render);
  canvas.addEventListener('webglcontextlost', () => { model.classList.remove('loaded'); });
}

function setupPlayer() {
  const audio = byId('audio');
  const toggle = byId('player-toggle');
  const player = byId('music-player');
  const progress = byId('audio-progress');
  const tracks = [
    { title: 'Backstage', file: 'backstage.wav' },
    { title: 'Silver Hour', file: 'silver-hour.wav' },
    { title: 'Afterimage', file: 'afterimage.wav' }
  ];
  let index = 0;
  audio.volume = .65;
  const format = (seconds) => Number.isFinite(seconds) ? Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0') : '0:00';
  const update = () => {
    progress.value = audio.duration ? (audio.currentTime/audio.duration*100) : 0;
    byId('current-time').textContent = format(audio.currentTime);
    byId('total-time').textContent = format(audio.duration);
  };
  async function play() {
    try { await audio.play(); } catch { toggle.setAttribute('aria-label','Не удалось воспроизвести. Попробовать снова'); }
  }
  function select(next, start) {
    index = (next+tracks.length)%tracks.length;
    audio.src = ''+tracks[index].file;
    byId('track-title').textContent = tracks[index].title;
    byId('track-artist').textContent = 'Демо-саундтрек / '+String(index+1).padStart(2,'0');
    audio.load(); update();
    if (start) play();
  }
  toggle.addEventListener('click', () => { if (audio.paused) play(); else audio.pause(); });
  byId('player-next').addEventListener('click', () => select(index+1,!audio.paused));
  byId('player-prev').addEventListener('click', () => select(index-1,!audio.paused));
  audio.addEventListener('play', () => { player.classList.add('playing'); toggle.querySelector('.icon').dataset.icon='pause'; toggle.setAttribute('aria-label','Приостановить музыку'); });
  audio.addEventListener('pause', () => { player.classList.remove('playing'); toggle.querySelector('.icon').dataset.icon='play'; toggle.setAttribute('aria-label','Воспроизвести музыку'); });
  audio.addEventListener('timeupdate',update);
  audio.addEventListener('loadedmetadata',update);
  audio.addEventListener('ended',() => select(index+1,true));
  progress.addEventListener('input', () => { if (audio.duration) audio.currentTime=audio.duration*progress.value/100; });
}

function setupMap() {
  const canvas = byId('map-art');
  const ctx = canvas.getContext('2d');
  function draw() {
    const width=canvas.clientWidth,height=canvas.clientHeight;
    canvas.width=width; canvas.height=height;
    ctx.fillStyle='#322d41';ctx.fillRect(0,0,width,height);
    ctx.save();ctx.translate(width/2,height/2);ctx.rotate(-.30);ctx.translate(-width/2,-height/2);
    for (let y=-height;y<height*2;y+=52) {
      for (let x=-width;x<width*2;x+=77) {
        ctx.fillStyle=(Math.abs(Math.floor(x/77)+Math.floor(y/52))%4===0) ? '#423b51' : '#3c354c';
        ctx.fillRect(x+4,y+4,65,41);
        ctx.fillStyle='#4b435b';ctx.fillRect(x+11,y+9,20,27);ctx.fillRect(x+37,y+12,24,13);
      }
    }
    ctx.strokeStyle='#6b5b79';ctx.lineWidth=7;
    for (let x=-width;x<width*2;x+=154){ctx.beginPath();ctx.moveTo(x,-height);ctx.lineTo(x,height*2);ctx.stroke();}
    ctx.strokeStyle='#5e516b';ctx.lineWidth=5;
    for (let y=-height;y<height*2;y+=104){ctx.beginPath();ctx.moveTo(-width,y);ctx.lineTo(width*2,y);ctx.stroke();}
    ctx.restore();
    ctx.strokeStyle='#90819e';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-10,height*.77);ctx.bezierCurveTo(width*.24,height*.35,width*.53,height*1.15,width+10,height*.12);ctx.stroke();
    ctx.strokeStyle='#676d90';ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(width*.12,-15);ctx.bezierCurveTo(width*.4,height*.35,width*.31,height*.8,width*.8,height+15);ctx.stroke();
    ctx.strokeStyle='#8084a6';ctx.lineWidth=2;ctx.stroke();
  }
  new ResizeObserver(draw).observe(canvas.parentElement);draw();
  const button=byId('load-map'), frame=byId('map-frame');
  const close=byId('close-map');
  button.addEventListener('click', () => {
    frame.src='https://yandex.ru/map-widget/v1/?ll=37.617635%2C55.755814&z=11&theme=dark';
    frame.hidden=false;
    close.hidden=false;
    button.setAttribute('aria-expanded','true');
    close.focus();
  });
  close.addEventListener('click', () => {
    frame.hidden=true;
    frame.removeAttribute('src');
    close.hidden=true;
    button.setAttribute('aria-expanded','false');
    button.focus();
  });
}

setupNavigation();
setupCountdown();
setupMotion();
setupPlayer();
setupMap();
drawPixelBanner();
setupModel();

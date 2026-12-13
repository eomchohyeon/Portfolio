/* CHOHYUN.OS — raymarched chrome object (WebGL, no dependencies) */
window.Metal = function (canvas, opts) {
  opts = opts || {};
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return null;

  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `
precision highp float;
uniform vec2 uR; uniform float uT; uniform vec2 uM; uniform float uS; uniform vec3 uO;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float tor(vec3 p,vec2 t){return length(vec2(length(p.xz)-t.x,p.y))-t.y;}
float map(vec3 p){
  p.xz*=rot(uT*.12+uM.x*.9+uS*1.4);
  p.yz*=rot(-uM.y*.7+.35+uS*.5);
  vec3 a=p; a.xy*=rot(.6);
  float d=tor(a,vec2(1.05,.17));
  vec3 b=p; b.yz*=rot(1.5708); b.xy*=rot(uT*.22); b.xz*=rot(.6);
  d=smin(d,tor(b,vec2(.7,.11)),.14);
  float w=.06*sin(3.*p.x+uT*.8)*sin(3.*p.y-uT*.6)*sin(3.*p.z+uT*.5);
  return smin(d,length(p)-.32+w,.16);
}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);
  return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float env(vec3 d){
  float c=.05+.16*smoothstep(-.6,1.,d.y);
  c+=smoothstep(.3,.85,d.y)*1.1;
  c+=(1.-smoothstep(0.,.06,abs(d.y-.05-.15*d.x)))*1.2;
  c+=smoothstep(.6,.95,d.x)*smoothstep(-.4,.4,d.y);
  c+=(1.-smoothstep(-.95,-.65,d.x))*.55;
  c+=(1.-smoothstep(0.,.07,abs(d.x+.25*d.y-.15)))*.6;
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uR)/uR.y-uO.xy;
  vec3 ro=vec3(0.,0.,uO.z+uS*1.2), rd=normalize(vec3(uv,-1.6));
  float t=0.,d=1.,m=1e3;
  for(int i=0;i<84;i++){d=map(ro+rd*t);m=min(m,d);if(d<.001||t>12.)break;t+=d;}
  if(d>.002){gl_FragColor=vec4(0.);return;}
  vec3 p=ro+rd*t,n=nor(p),r=reflect(rd,n);
  float fr=pow(1.-max(dot(n,-rd),0.),3.);
  vec3 col=vec3(env(r))*vec3(.94,.96,1.)*(.7+.3*fr);
  vec3 L=normalize(vec3(uM.x*2.,uM.y*2.+.6,1.5));
  col+=pow(max(dot(r,L),0.),70.)*1.3;
  col=col/(1.+col*.35);
  gl_FragColor=vec4(pow(col,vec3(.92)),1.);
}`;

  function sh(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = {};
  ['uR', 'uT', 'uM', 'uS', 'uO'].forEach(n => (U[n] = gl.getUniformLocation(prog, n)));

  const mobileQ = matchMedia('(max-width: 760px)');
  let w = 1, h = 1, offset = [0, 0, 5];
  let mx = 0, my = 0, tx = 0, ty = 0, scroll = 0, time = 8, last = performance.now();
  let visible = true, raf = 0;

  function resize() {
    const mobile = mobileQ.matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * (mobile ? 0.6 : 0.8);
    const r = canvas.getBoundingClientRect();
    w = canvas.width = Math.max(1, (r.width * dpr) | 0);
    h = canvas.height = Math.max(1, (r.height * dpr) | 0);
    gl.viewport(0, 0, w, h);
    const aspect = w / h;
    offset = mobile || aspect < 1 ? [0, 0.1, 7.2] : [0.2 * aspect, 0.0, 5];
  }

  function draw(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!opts.reduced) time += dt;
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    gl.uniform2f(U.uR, w, h);
    gl.uniform1f(U.uT, time);
    gl.uniform2f(U.uM, mx, my);
    gl.uniform1f(U.uS, scroll);
    gl.uniform3f(U.uO, offset[0], offset[1], offset[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (visible && !document.hidden) raf = requestAnimationFrame(draw);
  }
  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } }

  window.addEventListener('pointermove', e => {
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = -((e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(canvas);

  resize(); start();
  return { scroll(v) { scroll = v; } };
};

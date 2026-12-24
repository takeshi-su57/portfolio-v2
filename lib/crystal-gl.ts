/*
 * The moving scene behind a hero or a fire section: faceted crystals and
 * drifting particles in plain WebGL, so the site needs no 3D library.
 * `heat` runs from 0 (ice, falling snow) to 1 (molten, rising embers).
 */
export interface Crystal {
  /** Centre, as a share of the canvas: 0,0 is the top left corner. */
  x: number;
  y: number;
  /** Half height, as a share of the shorter canvas side (at most 900 px). */
  size: number;
  /** Nearer crystals move more with the pointer and the scroll. */
  depth: number;
  spin: number;
  tilt: number;
}

export interface Frame {
  time: number;
  /** Distance the particles have drifted: down is negative, up is positive. */
  drift: number;
  heat: number;
  /** 1 when the world has just changed, falling back to 0. */
  burst: number;
  pointerX: number;
  pointerY: number;
  scroll: number;
}

const CRYSTAL_VERTEX = `
attribute vec3 position;
attribute vec3 normal;
uniform vec2 center;
uniform vec2 scale;
uniform vec3 angles;
varying vec3 vNormal;
varying vec3 vLocal;
mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){
  mat3 turn = rz(angles.z)*rx(angles.x)*ry(angles.y);
  vec3 p = turn*position;
  vNormal = turn*normal;
  vLocal = position;
  float w = 1.0 - p.z*0.28;
  gl_Position = vec4(center*w + p.xy*scale, 0.0, w);
}`;

const CRYSTAL_FRAGMENT = `
precision highp float;
varying vec3 vNormal;
varying vec3 vLocal;
uniform float heat;
uniform float time;
float wave(vec3 p){
  return sin(p.x*7.+sin(p.y*5.+time*.5)*1.6)*sin(p.y*6.-time*.35+sin(p.z*8.)*1.3);
}
void main(){
  vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
  float facing = clamp(n.z,0.,1.);
  float rim = pow(1.-facing,2.2);
  float light = clamp(dot(n,normalize(vec3(-.45,.75,.5))),0.,1.);
  float glint = pow(light,18.);
  /* A band of light runs up the faces, and inner cracks catch it. */
  float sweep = pow(.5+.5*sin(vLocal.y*2.6-time*1.1+n.x*2.),22.);
  float crack = 1.-smoothstep(0.,.07,abs(sin(vLocal.x*5.+vLocal.y*3.2)*cos(vLocal.z*6.-vLocal.y*2.)));
  float bounce = .5+.5*sin(n.x*5.+n.y*7.+time*.25);

  vec3 ice = mix(vec3(.30,.66,.52),vec3(.98,1.,1.),clamp(light*.8+bounce*.35+vLocal.y*.12,0.,1.));
  ice = mix(ice,vec3(.16,.55,.41),rim*.4)+glint*.8+sweep*.55+crack*.16;
  float iceAlpha = gl_FrontFacing ? .50+rim*.35+glint*.4+sweep*.3 : .34;

  float vein = 1.-smoothstep(0.,.32,abs(wave(vLocal)));
  vec3 fire = mix(vec3(.10,.03,.015),vec3(.30,.08,.02),light);
  fire = mix(fire,vec3(1.,.42,.04),vein*(.65+.35*sin(time*1.7+vLocal.y*3.)));
  fire += vec3(1.,.55,.15)*(rim*.7+glint*.5+sweep*.45);
  float fireAlpha = gl_FrontFacing ? .94 : .6;

  /* Heat climbs the crystal from its foot, with a bright melting edge. */
  float front = heat*2.8-1.4;
  float hot = smoothstep(vLocal.y-.18,vLocal.y+.18,front);
  float edge = hot*(1.-hot)*4.;
  vec3 color = mix(ice,fire,hot)+vec3(1.,.6,.2)*edge*.6;
  float alpha = clamp(mix(iceAlpha,fireAlpha,hot)+edge*.3,0.,1.);
  gl_FragColor = vec4(min(color,1.)*alpha,alpha);
}`;

const PARTICLE_VERTEX = `
attribute vec4 seed;
uniform float time;
uniform float drift;
uniform float heat;
uniform float ratio;
uniform vec2 pointer;
varying float vFade;
varying float vWarm;
void main(){
  float y = fract(seed.y + drift*(.45+seed.z*.9));
  float sway = sin(time*(.4+seed.w)+seed.x*40.)*(.012+.02*heat);
  vec2 p = vec2(seed.x+sway, y)*2.-1.;
  p += pointer*vec2(.03,-.03)*seed.z;
  gl_Position = vec4(p,0.,1.);
  gl_PointSize = ratio*mix(4.+seed.z*10.,3.+seed.z*4.5,heat);
  vFade = mix(smoothstep(0.,.15,y)*smoothstep(1.,.85,y), smoothstep(0.,.05,y)*(1.-smoothstep(.35,.95,y)), heat);
  vFade *= mix(1.,.65+.35*sin(time*6.*seed.w+seed.x*90.),heat);
  vWarm = seed.w;
}`;

const PARTICLE_FRAGMENT = `
precision highp float;
varying float vFade;
varying float vWarm;
uniform float heat;
void main(){
  float d = length(gl_PointCoord-.5)*2.;
  float a = smoothstep(1.,.15,d)*vFade;
  vec3 snow = mix(vec3(1.),vec3(.50,.80,.67),vWarm*.8);
  vec3 ember = mix(vec3(1.,.36,.03),vec3(1.,.80,.36),vWarm);
  a *= mix(.75,.95,heat);
  gl_FragColor = vec4(mix(snow,ember,heat)*a,a);
}`;

/* An uneven six-sided crystal with two points, as flat-shaded triangles. */
function buildCrystal(): Float32Array {
  const sides = 6;
  const radii = [0.42, 0.36, 0.44, 0.38, 0.41, 0.35];
  const ring = (y: number, grow: number) =>
    radii.map((radius, index) => {
      const angle = (index / sides) * Math.PI * 2;
      return [Math.cos(angle) * radius * grow, y + (index % 2) * 0.09, Math.sin(angle) * radius * grow];
    });
  const top = ring(0.45, 0.86);
  const bottom = ring(-0.5, 1);
  const peak = [0.06, 1, -0.03];
  const foot = [-0.05, -1, 0.04];
  const out: number[] = [];

  const triangle = (a: number[], b: number[], c: number[]) => {
    const u = b.map((value, axis) => value - a[axis]);
    const v = c.map((value, axis) => value - a[axis]);
    let normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const middle = a.map((value, axis) => value + b[axis] + c[axis]);
    const outward = normal[0] * middle[0] + normal[1] * middle[1] + normal[2] * middle[2] > 0;
    const length = Math.hypot(...normal) * (outward ? 1 : -1);
    normal = normal.map((value) => value / length);
    for (const point of outward ? [a, b, c] : [a, c, b]) out.push(...point, ...normal);
  };

  for (let index = 0; index < sides; index += 1) {
    const next = (index + 1) % sides;
    triangle(peak, top[index], top[next]);
    triangle(top[index], bottom[index], bottom[next]);
    triangle(top[index], bottom[next], top[next]);
    triangle(foot, bottom[index], bottom[next]);
  }
  return new Float32Array(out);
}

function program(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const result = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(result, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(result);
  return gl.getProgramParameter(result, gl.LINK_STATUS) ? result : null;
}

/* Returns null where WebGL is missing; the page then keeps its still artwork. */
export function createCrystalScene(canvas: HTMLCanvasElement, crystals: Crystal[], phone: Crystal[], particles: number) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl) return null;
  const solid = program(gl, CRYSTAL_VERTEX, CRYSTAL_FRAGMENT);
  const points = program(gl, PARTICLE_VERTEX, PARTICLE_FRAGMENT);
  if (!solid || !points) return null;

  const mesh = buildCrystal();
  const meshBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, meshBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);

  const seeds = new Float32Array(particles * 4);
  for (let index = 0; index < seeds.length; index += 1) {
    seeds[index] = (Math.sin((index + 1) * 127.1) * 43758.5453) % 1;
    if (seeds[index] < 0) seeds[index] += 1;
  }
  const seedBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);

  const names = ["center", "scale", "angles", "heat", "time"] as const;
  const u = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(solid, name)]));
  const pointNames = ["time", "drift", "heat", "ratio", "pointer"] as const;
  const v = Object.fromEntries(pointNames.map((name) => [name, gl.getUniformLocation(points, name)]));
  const position = gl.getAttribLocation(solid, "position");
  const normal = gl.getAttribLocation(solid, "normal");
  const seed = gl.getAttribLocation(points, "seed");

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  let ratio = 1;

  return {
    resize() {
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw({ time, drift, heat, burst, pointerX, pointerY, scroll }: Frame) {
      const width = canvas.width / ratio;
      const height = canvas.height / ratio;
      /* Up to 47rem the page is one column, as in global.css. Above that the
         gutters close faster than the window, and so do the crystals. */
      const single = width <= 752;
      const unit = single ? Math.min(width, 480) : Math.min((width - 400) * 0.865, height, 900);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(solid);
      gl.bindBuffer(gl.ARRAY_BUFFER, meshBuffer);
      gl.enableVertexAttribArray(position);
      gl.enableVertexAttribArray(normal);
      gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 24, 12);
      gl.uniform1f(u.heat, heat);
      gl.uniform1f(u.time, time);
      gl.enable(gl.CULL_FACE);
      (single ? phone : crystals).forEach((crystal, index) => {
        const bob = Math.sin(time * 0.6 + index * 1.9) * 16;
        const x = crystal.x * width - pointerX * 44 * crystal.depth;
        const y = crystal.y * height - pointerY * 30 * crystal.depth + bob - scroll * 0.32 * (crystal.depth - 0.6);
        const size = crystal.size * unit * (1 + burst * 0.22);
        gl.uniform2f(u.center, (x / width) * 2 - 1, 1 - (y / height) * 2);
        gl.uniform2f(u.scale, (size / width) * 2, (size / height) * 2);
        gl.uniform3f(
          u.angles,
          0.28 + Math.sin(time * 0.4 + index) * 0.26 - pointerY * 0.3 + scroll * 0.0012,
          index * 1.3 + time * crystal.spin + pointerX * 0.7 + scroll * 0.006 * Math.sign(crystal.spin) + burst * 1.4,
          crystal.tilt,
        );
        /* A crystal is convex: its far faces, then its near ones, need no depth buffer. */
        for (const side of [gl.FRONT, gl.BACK]) {
          gl.cullFace(side);
          gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 6);
        }
      });
      gl.disable(gl.CULL_FACE);

      gl.useProgram(points);
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
      gl.enableVertexAttribArray(seed);
      gl.vertexAttribPointer(seed, 4, gl.FLOAT, false, 0, 0);
      gl.uniform1f(v.time, time);
      gl.uniform1f(v.drift, drift);
      gl.uniform1f(v.heat, heat);
      gl.uniform1f(v.ratio, ratio);
      gl.uniform2f(v.pointer, pointerX, pointerY);
      gl.drawArrays(gl.POINTS, 0, particles);
    },
    dispose() {
      gl.deleteBuffer(meshBuffer);
      gl.deleteBuffer(seedBuffer);
      gl.deleteProgram(solid);
      gl.deleteProgram(points);
    },
  };
}

// A tecla da Vetryn, feita por código: sem arquivo de modelo e sem licença de terceiros.
// Medidas em "meias teclas": a base vai de -1 a 1. O chão (y = 0) é a própria página.
import {
  BackSide, BoxGeometry, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  NoToneMapping, PerspectiveCamera, Plane, PlaneGeometry, PMREMGenerator, Scene, ShaderMaterial, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from 'three';

const ALTURA = 1.12, FUNDO_DO_PRATO = 0.15, TOPO = 0.76, QUINA = 0.085, CURSO = 0.6;
export const GIRO = 0.3, ELEVACAO = 0.82, VISTA = 2.15; // rotação da tecla, altura da câmera (rad) e meia largura do quadro
const mix = (a, b, k) => a + (b - a) * k, suave = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

// o topo é um prato raso: fundo no meio, mais alto nos cantos, como em tecla de verdade
const prato = (x, z) => -FUNDO_DO_PRATO * (1 - Math.min(1, (x * x + z * z) / (2 * TOPO * TOPO * 0.86)));

function contorno(meia, raio) {
  const pontos = [], arco = 12, reta = 10, c = meia - raio;
  for (let q = 0; q < 4; q++) {
    const a0 = (q * Math.PI) / 2, cx = [c, -c, -c, c][q], cz = [c, c, -c, -c][q];
    for (let i = 0; i <= arco; i++) { const a = a0 + (i / arco) * (Math.PI / 2); pontos.push([cx + Math.cos(a) * raio, cz + Math.sin(a) * raio]); }
    const [ux, uz] = pontos[pontos.length - 1], n = (q + 1) % 4, a1 = (n * Math.PI) / 2, vx = [c, -c, -c, c][n] + Math.cos(a1) * raio, vz = [c, c, -c, -c][n] + Math.sin(a1) * raio;
    for (let i = 1; i < reta; i++) pontos.push([mix(ux, vx, i / reta), mix(uz, vz, i / reta)]);
  }
  return pontos;
}

function corpoDaTecla() {
  const aneis = [], lado = 18, dobra = 10, tampa = 22;
  for (let i = 0; i <= lado; i++) { const t = i / lado; aneis.push([mix(1, TOPO + QUINA, t) - 0.022 * Math.sin(Math.PI * t), mix(0.17, 0.25, t), t * (ALTURA - QUINA)]); }
  for (let i = 1; i <= dobra; i++) { const a = (i / dobra) * (Math.PI / 2); aneis.push([TOPO + QUINA * Math.cos(a), 0.25 - QUINA * 0.6 * (1 - Math.cos(a)), ALTURA - QUINA + QUINA * Math.sin(a)]); }
  for (let i = 1; i < tampa; i++) { const k = 1 - i / tampa; aneis.push([TOPO * k, (0.25 - QUINA * 0.6) * k, ALTURA]); }
  const pos = [], idx = []; let n = 0;
  for (const [meia, raio, y] of aneis) { const p = contorno(meia, raio); n = p.length; for (const [x, z] of p) pos.push(x, y + prato(x, z) * suave(ALTURA * 0.25, ALTURA, y), z); }
  for (let r = 0; r < aneis.length - 1; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + ((i + 1) % n), c = a + n, d = b + n; idx.push(a, c, b, b, c, d); }
  const meio = pos.length / 3, u = (aneis.length - 1) * n; pos.push(0, ALTURA + prato(0, 0), 0); for (let i = 0; i < n; i++) idx.push(u + i, meio, u + ((i + 1) % n));
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

// o V da marca, impresso no topo e acompanhando a curva do prato
function letraV() {
  const W = 0.4, T = 0.215, B = 0.118, h = 0.37, zi = 0.13, linhas = 26, col = 8, pos = [], nor = [], idx = [];
  const zs = Array.from({ length: linhas + 1 }, (_, i) => mix(-h, h, i / linhas)); zs.push(zi); zs.sort((a, b) => a - b);
  for (const s of [-1, 1]) {
    const base = pos.length / 3;
    for (const z of zs) {
      const fora = mix(W, B, (z + h) / (2 * h)), dentro = z < zi ? mix(W - T, 0, (z + h) / (zi + h)) : 0;
      for (let i = 0; i <= col; i++) { const x = s * mix(dentro, fora, i / col), y = ALTURA + prato(x, z) + 0.004, k = (2 * FUNDO_DO_PRATO) / (2 * TOPO * TOPO * 0.86), nn = new Vector3(-x * k, 1, -z * k).normalize(); pos.push(x, y, z); nor.push(nn.x, nn.y, nn.z); }
    }
    for (let r = 0; r < zs.length - 1; r++) for (let i = 0; i < col; i++) { const a = base + r * (col + 1) + i, b = a + 1, c = a + col + 1, d = c + 1; s > 0 ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}

// estúdio: caixas de luz grandes e macias. É o reflexo delas que dá volume à tecla
function estudio(renderer) {
  const cena = new Scene(), caixa = new BoxGeometry(1, 1, 1);
  const poe = (cor, forca, [x, y, z], [a, b, c]) => { const m = new Mesh(caixa, new MeshBasicMaterial({ color: new Color(cor).multiplyScalar(forca), side: BackSide })); m.position.set(x, y, z); m.scale.set(a, b, c); if (forca > 1) m.material.side = 2; cena.add(m); };
  poe('#ffffff', 0.3, [0, 4, 0], [22, 14, 22]);
  poe('#ffffff', 4.4, [-3, 10.4, -4], [9, 0.2, 6]);
  poe('#ffffff', 2.6, [-9.5, 4.5, 1.5], [0.2, 6, 8]);
  poe('#ffffff', 1.05, [9.5, 3.5, -4], [0.2, 5, 5]);
  const gera = new PMREMGenerator(renderer), mapa = gera.fromScene(cena, 0.035).texture; gera.dispose(); return mapa;
}

export function criaTecla(canvas, { corpo, letra }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.localClippingEnabled = true;
  const cena = new Scene(), camera = new PerspectiveCamera(17, 1, 1, 60), alvo = new Vector3(0, 0.34, 0), longe = VISTA / Math.tan((17 * Math.PI) / 360);
  cena.environment = estudio(renderer);
  const sol = new DirectionalLight('#ffffff', 1.35); sol.position.set(-4, 7, 1.5); cena.add(sol);

  // a cor nova nasce no meio do V, desce pelos lados e só então segue pela página
  const onda = { value: 0 }, tinta = (cor) => ({ uDe: { value: new Color(cor) }, uPara: { value: new Color(cor) }, uOnda: onda });
  const cores = { corpo: tinta(corpo), letra: tinta(letra) }, chao = new Plane(new Vector3(0, 1, 0), 0);
  const pinta = (material, u) => { material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLocal;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocal = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLocal; uniform vec3 uDe, uPara; uniform float uOnda;')
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat dOnda = max(abs(vLocal.x), abs(vLocal.z)) + max(0., ${ALTURA.toFixed(2)} - vLocal.y) * .8;\ndiffuseColor.rgb = mix(uDe, uPara, 1. - smoothstep(uOnda - .06, uOnda, dOnda));`);
  }; return material; };
  const plastico = { roughness: 0.5, specularIntensity: 0.42, clearcoat: 0.12, clearcoatRoughness: 0.24, envMapIntensity: 0.9, clippingPlanes: [chao] };
  const tecla = new Group(); tecla.rotation.y = GIRO; cena.add(tecla);
  const bloco = new Group(); tecla.add(bloco);
  bloco.add(new Mesh(corpoDaTecla(), pinta(new MeshPhysicalMaterial(plastico), cores.corpo)), new Mesh(letraV(), pinta(new MeshPhysicalMaterial({ ...plastico, polygonOffset: true, polygonOffsetFactor: -2 }), cores.letra)));

  // chão: o vão escuro em volta da tecla, a sombra de contato e a sombra que ela projeta
  const sombra = new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uAlto: { value: 1 }, uForca: { value: 1 } },
    vertexShader: 'varying vec2 p; void main(){ p = position.xy * vec2(1., -1.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 p; uniform float uAlto, uForca;
      float caixa(vec2 q, float m, float r){ vec2 d = abs(q) - m + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
      void main(){
        float vao = 1. - smoothstep(-.006, .006, caixa(p, 1.035, .2));
        float contato = .5 * exp(-max(caixa(p, 1.03, .2), 0.) * 7.);
        float longa = 0.; vec2 dir = vec2(.86, .3) * uAlto;
        for (int i = 1; i <= 14; i++) { float k = float(i) / 14.; float d = caixa(p - dir * k, mix(1., .8, k), .24), m = mix(.05, .5, k); longa = max(longa, (1. - smoothstep(-m, m, d)) * mix(.5, .16, k)); }
        float a = max(max(contato, longa) * uForca, vao * .94);
        a *= 1. - smoothstep(1.7, 2.35, length(p));
        gl_FragColor = vec4(vec3(.008, .03, .018), a);
      }`,
  });
  const plano = new Mesh(new PlaneGeometry(5, 5), sombra); plano.rotation.x = -Math.PI / 2; plano.renderOrder = -1; tecla.add(plano);

  const api = {
    renderer,
    tamanho(px, nitidez) { renderer.setPixelRatio(nitidez); renderer.setSize(px, px, false); },
    /** fundo: 0 solta, 1 no fim do curso, mais que 1 some na página. inclina: x e z em rad. olhar: desvio da câmera em rad */
    desenha({ fundo, inclinaX = 0, inclinaZ = 0, olharX = 0, olharY = 0 }) {
      bloco.position.y = -fundo * CURSO; bloco.rotation.set(inclinaX, 0, inclinaZ);
      sombra.uniforms.uAlto.value = Math.max(0.02, 1 - fundo * 0.56);
      const e = ELEVACAO + olharY, r = Math.cos(e) * longe; camera.position.set(Math.sin(olharX) * r, alvo.y + Math.sin(e) * longe, Math.cos(olharX) * r); camera.lookAt(alvo);
      renderer.render(cena, camera);
    },
    /** espera a placa de vídeo terminar de verdade, para a abertura não engasgar no primeiro quadro */
    termina() { const gl = renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); },
    onda(v) { onda.value = v; },
    cor(novo) { for (const k of ['corpo', 'letra']) { cores[k].uDe.value.copy(cores[k].uPara.value); cores[k].uPara.value.set(novo[k]); } onda.value = 0; },
    /** onde um ponto do chão aparece no quadro, de -1 a 1 */
    projeta(x, y, z) { const v = new Vector3(x, y, z).applyAxisAngle(new Vector3(0, 1, 0), GIRO).project(camera); return new Vector2(v.x, v.y); },
    fim() { cena.environment.dispose(); cena.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); renderer.dispose(); },
  };
  return api;
}

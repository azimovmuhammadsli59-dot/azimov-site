import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const shade = 112 + Math.floor((Math.sin(y * 0.6) * 0.5 + 0.5) * 40 + (Math.random() - 0.5) * 24);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 512, 1);
    }
    for (let i = 0; i < 600; i++) {
      const y = Math.random() * 512;
      const w = 40 + Math.random() * 180;
      const x = Math.random() * 512;
      const alpha = 0.04 + Math.random() * 0.08;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function createParticleSprite(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(220, 220, 220, 0.55)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x050505, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.035);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    // Studio environment reflection for brushed titanium & chrome
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRenderTarget.texture;
    pmremGenerator.dispose();

    // 3-point monochrome studio lighting
    const hemiLight = new THREE.HemisphereLight(0xf5f5f5, 0x181818, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 5.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5e5e5, 1.9);
    rimLight.position.set(-5, 2.5, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xa3a3a3, 0.8);
    fillLight.position.set(-3.5, -3, 3.5);
    scene.add(fillLight);

    // Procedural textures (zero external 404s)
    const brushedTexture = createBrushedMetalTexture();
    brushedTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const particleSprite = createParticleSprite();

    // Composite 3D Sculpture Group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary Silhouette: Brushed Liquid-Titanium Sphere
    const coreGeo = new THREE.SphereGeometry(1.12, 64, 64);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d4,
      metalness: 0.96,
      roughness: 0.17,
      roughnessMap: brushedTexture,
      bumpMap: brushedTexture,
      bumpScale: 0.012,
      anisotropy: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.25,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Secondary Read: Inner Faceted Geodesic Edges
    const innerCageGeo = new THREE.IcosahedronGeometry(1.3, 1);
    const innerEdgesGeo = new THREE.EdgesGeometry(innerCageGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.34,
    });
    const innerCage = new THREE.LineSegments(innerEdgesGeo, innerEdgesMat);
    sculpture.add(innerCage);

    // 3. Outer Precision Geodesic Lattice
    const outerCageGeo = new THREE.IcosahedronGeometry(1.56, 2);
    const outerWireGeo = new THREE.WireframeGeometry(outerCageGeo);
    const outerWireMat = new THREE.LineBasicMaterial({
      color: 0x737373,
      transparent: true,
      opacity: 0.2,
    });
    const outerCage = new THREE.LineSegments(outerWireGeo, outerWireMat);
    sculpture.add(outerCage);

    // 4. Three Tilted Precision-Machined Orbital Rings (varied roughness >= 0.25 & metalness contrast)
    const ring1Geo = new THREE.TorusGeometry(1.76, 0.022, 24, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.14,
      envMapIntensity: 1.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
    sculpture.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.98, 0.014, 20, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x525252,
      metalness: 0.45,
      roughness: 0.58,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, Math.PI * 0.15);
    sculpture.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.16, 0.008, 16, 128);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d4,
      metalness: 0.85,
      roughness: 0.24,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.52, -Math.PI * 0.22, 0);
    sculpture.add(ring3);

    // 5. Accent Detail: Instanced Orbital Satellite Nodes
    const nodeCount = 18;
    const nodeGeo = new THREE.OctahedronGeometry(0.042, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.8,
      roughness: 0.2,
    });
    const nodesInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = i % 2 === 0 ? 1.76 : 1.98;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(angle, angle * 0.5, 0);
      dummy.scale.setScalar(i % 3 === 0 ? 1.25 : 0.8);
      dummy.updateMatrix();
      nodesInstanced.setMatrixAt(i, dummy.matrix);
    }
    nodesInstanced.instanceMatrix.needsUpdate = true;
    nodesInstanced.computeBoundingSphere();
    ring1.add(nodesInstanced);

    // 6. Subtle Monochrome Orbital Dust Particles
    const particleCount = 160;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      map: particleSprite,
      color: 0xe5e5e5,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer & Scroll state (updated outside render loop)
    const targetPointer = { x: 0, y: 0 };
    const smoothedPointer = { x: 0, y: 0 };
    let scrollProgress = 0;
    let smoothedScroll = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointer.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleScroll = () => {
      const maxHeroScroll = Math.max(window.innerHeight, 650);
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxHeroScroll, 0, 1.5);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };

    const handleContextRestored = () => {
      if (!prefersReducedMotion) {
        tick();
      } else {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      smoothedPointer.x = THREE.MathUtils.damp(smoothedPointer.x, targetPointer.x, 4.5, delta);
      smoothedPointer.y = THREE.MathUtils.damp(smoothedPointer.y, targetPointer.y, 4.5, delta);
      smoothedScroll = THREE.MathUtils.damp(smoothedScroll, scrollProgress, 5.0, delta);

      // Slow organic metallic rotation + mouse & scroll interaction
      coreMesh.rotation.y = elapsed * 0.22 + smoothedPointer.x * 0.35 + smoothedScroll * 1.4;
      coreMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.1 + smoothedPointer.y * -0.25;

      innerCage.rotation.y = -elapsed * 0.16 + smoothedPointer.x * 0.25;
      innerCage.rotation.x = elapsed * 0.12 + smoothedScroll * 0.6;

      outerCage.rotation.y = elapsed * 0.09;
      outerCage.rotation.z = -elapsed * 0.07;

      ring1.rotation.z += delta * 0.28;
      ring2.rotation.z -= delta * 0.2;
      ring3.rotation.x += delta * 0.15;

      sculpture.rotation.y = smoothedPointer.x * 0.38 + smoothedScroll * 0.85;
      sculpture.rotation.x = -smoothedPointer.y * 0.28 + smoothedScroll * 0.35;
      sculpture.position.y = Math.sin(elapsed * 0.9) * 0.06 - smoothedScroll * 0.55;

      const scaleFactor = 1 - Math.min(smoothedScroll * 0.14, 0.2);
      sculpture.scale.setScalar(scaleFactor);

      particles.rotation.y = elapsed * 0.04 + smoothedPointer.x * 0.12;
      particles.rotation.x = smoothedPointer.y * 0.08;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      innerCageGeo.dispose();
      innerEdgesGeo.dispose();
      innerEdgesMat.dispose();
      outerCageGeo.dispose();
      outerWireGeo.dispose();
      outerWireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      brushedTexture.dispose();
      particleSprite.dispose();
      envRenderTarget.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center" aria-hidden="true">
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#292929] bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#8a8a8a_26%,#242424_62%,#050505_100%)] shadow-[0_0_90px_rgba(255,255,255,0.08)]">
          <div className="absolute inset-[-18px] rounded-full border border-white/20 rotate-12" />
          <div className="absolute inset-[-38px] rounded-full border border-white/10 -rotate-12" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] cursor-grab active:cursor-grabbing"
      aria-label="Interaktiv 3D metall sfera va orbital geometrik obyekt"
      role="img"
    />
  );
}

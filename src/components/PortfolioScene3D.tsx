import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  ALL_SKILL_NODES,
  STATIONS,
  SectionId,
  StationMeta,
  ThemePalette,
} from '../data/portfolioData';

export interface HoverTooltipInfo {
  x: number;
  y: number;
  title: string;
  subtitle: string;
}

interface PortfolioScene3DProps {
  activeSection: SectionId;
  palette: ThemePalette;
  autoOrbit: boolean;
  warpPulse: boolean;
  highlightedSkill: string | null;
  panelOpen: boolean;
  onSelectSection: (section: SectionId) => void;
  onSelectSkill: (skillName: string) => void;
  onHoverChange: (tooltip: HoverTooltipInfo | null) => void;
  onWebGLError: () => void;
}

function createStationGeometry(type: StationMeta['geometryType']): THREE.BufferGeometry {
  switch (type) {
    case 'icosahedron':
      return new THREE.IcosahedronGeometry(1.18, 1);
    case 'octahedron':
      return new THREE.OctahedronGeometry(0.68, 0);
    case 'torusKnot':
      return new THREE.TorusKnotGeometry(0.46, 0.14, 72, 12);
    case 'dodecahedron':
      return new THREE.DodecahedronGeometry(0.62, 0);
    case 'box':
      return new THREE.BoxGeometry(0.86, 0.86, 0.86);
    case 'cone':
      return new THREE.ConeGeometry(0.62, 1.05, 6);
  }
}

export function PortfolioScene3D({
  activeSection,
  palette,
  autoOrbit,
  warpPulse,
  highlightedSkill,
  panelOpen,
  onSelectSection,
  onSelectSkill,
  onHoverChange,
  onWebGLError,
}: PortfolioScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Mutable refs so the Three.js animation loop reads fresh React props without recreating WebGL context
  const stateRef = useRef({
    activeSection,
    palette,
    autoOrbit,
    warpPulse,
    highlightedSkill,
    panelOpen,
  });
  stateRef.current = {
    activeSection,
    palette,
    autoOrbit,
    warpPulse,
    highlightedSkill,
    panelOpen,
  };

  const callbacksRef = useRef({
    onSelectSection,
    onSelectSkill,
    onHoverChange,
    onWebGLError,
  });
  callbacksRef.current = {
    onSelectSection,
    onSelectSkill,
    onHoverChange,
    onWebGLError,
  };

  // Trigger camera glide whenever activeSection or panelOpen changes
  const cameraFlyRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetLook: THREE.Vector3;
  }>({
    active: true,
    targetPos: new THREE.Vector3(1.6, 1.5, 9.4),
    targetLook: new THREE.Vector3(1.4, 0, 0),
  });

  useEffect(() => {
    const station = STATIONS.find((s) => s.id === activeSection) ?? STATIONS[0];
    const isDesktopWithPanel = window.innerWidth > 960 && panelOpen;
    const xFrameOffset = isDesktopWithPanel ? 1.55 : 0;

    if (station.id === 'overview') {
      cameraFlyRef.current = {
        active: true,
        targetPos: new THREE.Vector3(
          station.cameraOffset[0] + xFrameOffset * 0.8,
          station.cameraOffset[1],
          station.cameraOffset[2]
        ),
        targetLook: new THREE.Vector3(xFrameOffset, 0, 0),
      };
    } else {
      const sx = Math.cos(station.orbitAngle) * station.orbitRadius;
      const sz = Math.sin(station.orbitAngle) * station.orbitRadius;
      const sy = station.orbitHeight;
      const stationPos = new THREE.Vector3(sx, sy, sz);
      const radialDir = new THREE.Vector3(sx, 0, sz).normalize();
      const camPos = stationPos
        .clone()
        .addScaledVector(radialDir, 3.6)
        .add(new THREE.Vector3(xFrameOffset * 0.6, 1.45, 0));

      cameraFlyRef.current = {
        active: true,
        targetPos: camPos,
        targetLook: stationPos.clone().add(new THREE.Vector3(xFrameOffset * 0.55, 0, 0)),
      };
    }
  }, [activeSection, panelOpen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      callbacksRef.current.onWebGLError();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060d, 0.038);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    camera.position.set(1.5, 1.5, 9.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 17;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.minPolarAngle = Math.PI * 0.18;

    const stopCameraFly = () => {
      cameraFlyRef.current.active = false;
    };
    controls.addEventListener('start', stopCameraFly);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(palette.threePrimary, 38, 30, 1.6);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(palette.threeSecondary, 28, 30, 1.6);
    rimLight.position.set(-6, -3, -5);
    scene.add(rimLight);

    // Subtle cyber grid floor
    const gridHelper = new THREE.GridHelper(42, 42, 0x1e293b, 0x0f172a);
    gridHelper.position.y = -3.4;
    const gridMaterials = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.35;
    });
    scene.add(gridHelper);

    // Deep Starfield / Data Particles
    const particleCount = 1500;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 7 + Math.random() * 26;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.cos(phi) * 0.75;
      particlePositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: palette.threeGlow,
      size: 0.065,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starField = new THREE.Points(particleGeom, particleMat);
    scene.add(starField);

    // Central Neural Core + Rings
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreInnerGeom = new THREE.IcosahedronGeometry(1.02, 1);
    const coreInnerMat = new THREE.MeshStandardMaterial({
      color: 0x0b1324,
      emissive: palette.threePrimary,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.85,
      flatShading: true,
    });
    const coreInnerMesh = new THREE.Mesh(coreInnerGeom, coreInnerMat);
    coreInnerMesh.userData = {
      kind: 'station',
      stationId: 'overview' as SectionId,
      title: '01 · Neural Core',
      subtitle: 'Swaroop Roy — Profile Overview (Click to Pulse)',
    };
    coreGroup.add(coreInnerMesh);

    const coreShellGeom = new THREE.IcosahedronGeometry(1.42, 2);
    const coreShellMat = new THREE.MeshBasicMaterial({
      color: palette.threePrimary,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const coreShellMesh = new THREE.Mesh(coreShellGeom, coreShellMat);
    coreGroup.add(coreShellMesh);

    const ringGeom1 = new THREE.TorusGeometry(2.15, 0.022, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: palette.threePrimary,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeom1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    coreGroup.add(ring1);

    const ringGeom2 = new THREE.TorusGeometry(2.65, 0.018, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: palette.threeSecondary,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeom2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.22;
    coreGroup.add(ring2);

    // Shockwave ring on core click
    const pulseRingGeom = new THREE.RingGeometry(1.1, 1.24, 64);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: palette.threePrimary,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const pulseRing = new THREE.Mesh(pulseRingGeom, pulseRingMat);
    pulseRing.rotation.x = Math.PI / 2;
    scene.add(pulseRing);
    let pulseProgress = 1; // 1 = idle

    // Interactive Orbiting Station Nodes (02..06)
    interface StationObject {
      meta: StationMeta;
      group: THREE.Group;
      mesh: THREE.Mesh;
      wire: THREE.Mesh;
      halo: THREE.Mesh;
      solidMat: THREE.MeshStandardMaterial;
      wireMat: THREE.MeshBasicMaterial;
      haloMat: THREE.MeshBasicMaterial;
      basePos: THREE.Vector3;
    }

    const stationObjects: StationObject[] = [];
    const interactiveMeshes: THREE.Object3D[] = [coreInnerMesh];

    STATIONS.filter((s) => s.id !== 'overview').forEach((station) => {
      const group = new THREE.Group();
      const x = Math.cos(station.orbitAngle) * station.orbitRadius;
      const z = Math.sin(station.orbitAngle) * station.orbitRadius;
      const y = station.orbitHeight;
      const basePos = new THREE.Vector3(x, y, z);
      group.position.copy(basePos);

      const geom = createStationGeometry(station.geometryType);
      const solidMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: palette.threeSecondary,
        emissiveIntensity: 0.45,
        metalness: 0.78,
        roughness: 0.22,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(geom, solidMat);
      mesh.userData = {
        kind: 'station',
        stationId: station.id,
        title: `${station.code} · ${station.label}`,
        subtitle: station.subtitle,
      };
      group.add(mesh);

      const wireMat = new THREE.MeshBasicMaterial({
        color: palette.threePrimary,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      const wire = new THREE.Mesh(geom, wireMat);
      wire.scale.setScalar(1.24);
      group.add(wire);

      const haloGeom = new THREE.TorusGeometry(0.95, 0.014, 12, 64);
      const haloMat = new THREE.MeshBasicMaterial({
        color: palette.threePrimary,
        transparent: true,
        opacity: 0.35,
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      halo.rotation.x = Math.PI / 2;
      group.add(halo);

      // Tether beam to core
      const lineGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        basePos,
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: palette.threePrimary,
        transparent: true,
        opacity: 0.16,
      });
      const tether = new THREE.Line(lineGeom, lineMat);
      scene.add(tether);

      scene.add(group);
      interactiveMeshes.push(mesh);
      stationObjects.push({
        meta: station,
        group,
        mesh,
        wire,
        halo,
        solidMat,
        wireMat,
        haloMat,
        basePos,
      });
    });

    // Orbiting 3D Skill Constellation Nodes
    interface SkillNodeObj {
      name: string;
      category: string;
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      radius: number;
      angleOffset: number;
      yOffset: number;
      speed: number;
    }

    const skillNodes: SkillNodeObj[] = [];
    const skillGeom = new THREE.OctahedronGeometry(0.18, 0);
    ALL_SKILL_NODES.forEach((skill, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        emissive: palette.threePrimary,
        emissiveIntensity: 0.55,
        metalness: 0.7,
        roughness: 0.25,
      });
      const mesh = new THREE.Mesh(skillGeom, mat);
      const angleOffset = (idx / ALL_SKILL_NODES.length) * Math.PI * 2;
      const radius = 6.6 + (idx % 3) * 0.55;
      const yOffset = ((idx % 5) - 2) * 0.42;
      mesh.userData = {
        kind: 'skill',
        skillName: skill.name,
        title: skill.name,
        subtitle: `${skill.category} · Click to inspect`,
      };
      scene.add(mesh);
      interactiveMeshes.push(mesh);
      skillNodes.push({
        name: skill.name,
        category: skill.category,
        mesh,
        mat,
        radius,
        angleOffset,
        yOffset,
        speed: 0.06 + (idx % 4) * 0.012,
      });
    });

    // Raycasting for interactive hover & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-999, -999);
    let pointerScreen = { x: 0, y: 0 };
    let hoveredObj: THREE.Object3D | null = null;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerScreen = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e);
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      updatePointer(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Was an orbit drag, not a click

      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitData = hits[0].object.userData;
        if (hitData.kind === 'station') {
          if (hitData.stationId === 'overview') {
            pulseProgress = 0;
          }
          callbacksRef.current.onSelectSection(hitData.stationId as SectionId);
        } else if (hitData.kind === 'skill') {
          callbacksRef.current.onSelectSkill(hitData.skillName as string);
        }
      }
    };

    const handlePointerLeave = () => {
      pointer.set(-999, -999);
      hoveredObj = null;
      renderer.domElement.style.cursor = 'grab';
      callbacksRef.current.onHoverChange(null);
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    // Resize listener
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const {
        activeSection: curSection,
        palette: curPalette,
        autoOrbit: curAutoOrbit,
        warpPulse: curWarp,
        highlightedSkill: curSkill,
      } = stateRef.current;

      // Live-sync theme palette colors
      keyLight.color.setHex(curPalette.threePrimary);
      rimLight.color.setHex(curPalette.threeSecondary);
      particleMat.color.setHex(curPalette.threeGlow);
      coreInnerMat.emissive.setHex(curPalette.threePrimary);
      coreShellMat.color.setHex(curPalette.threePrimary);
      ringMat1.color.setHex(curPalette.threePrimary);
      ringMat2.color.setHex(curPalette.threeSecondary);
      pulseRingMat.color.setHex(curPalette.threePrimary);

      // Rotate central core
      const speedMult = curWarp ? 2.4 : 1;
      coreInnerMesh.rotation.y += delta * 0.35 * speedMult;
      coreInnerMesh.rotation.x += delta * 0.16 * speedMult;
      coreShellMesh.rotation.y -= delta * 0.22 * speedMult;
      coreShellMesh.rotation.z += delta * 0.14 * speedMult;
      ring1.rotation.z += delta * 0.28 * speedMult;
      ring2.rotation.z -= delta * 0.22 * speedMult;

      // Shockwave pulse animation
      if (pulseProgress < 1) {
        pulseProgress = Math.min(1, pulseProgress + delta * 1.15);
        const s = 1 + pulseProgress * 7.5;
        pulseRing.scale.set(s, s, 1);
        pulseRingMat.opacity = (1 - pulseProgress) * 0.75;
      } else {
        pulseRingMat.opacity = 0;
      }

      // Starfield gentle drift
      starField.rotation.y += delta * (curWarp ? 0.16 : 0.025);

      // Update station nodes
      stationObjects.forEach((st, idx) => {
        const isActive = curSection === st.meta.id;
        const isHovered = hoveredObj === st.mesh;
        const floatY = Math.sin(elapsed * 1.4 + idx * 1.1) * 0.18;
        st.group.position.y = st.basePos.y + floatY;

        st.mesh.rotation.y += delta * (isActive ? 0.95 : 0.42);
        st.mesh.rotation.x += delta * 0.22;
        st.wire.rotation.y -= delta * 0.35;
        st.halo.rotation.z += delta * 0.65;

        const targetScale = isHovered ? 1.28 : isActive ? 1.18 : 1.0;
        st.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);

        st.solidMat.emissive.setHex(
          isActive || isHovered ? curPalette.threePrimary : curPalette.threeSecondary
        );
        st.solidMat.emissiveIntensity = isActive ? 0.95 : isHovered ? 0.8 : 0.38;
        st.wireMat.color.setHex(curPalette.threePrimary);
        st.wireMat.opacity = isActive || isHovered ? 0.72 : 0.3;
        st.haloMat.color.setHex(curPalette.threePrimary);
        st.haloMat.opacity = isActive ? 0.85 : 0.26;
      });

      // Update skill constellation nodes
      skillNodes.forEach((sn, idx) => {
        const angle = sn.angleOffset + elapsed * sn.speed * (curWarp ? 2.1 : 1);
        sn.mesh.position.set(
          Math.cos(angle) * sn.radius,
          sn.yOffset + Math.sin(elapsed * 1.2 + idx) * 0.14,
          Math.sin(angle) * sn.radius
        );
        sn.mesh.rotation.y += delta * 0.9;
        const isSkillActive = curSkill === sn.name || hoveredObj === sn.mesh;
        const s = isSkillActive ? 1.75 : curSection === 'skills' ? 1.25 : 0.9;
        sn.mesh.scale.lerp(new THREE.Vector3(s, s, s), 0.14);
        sn.mat.emissive.setHex(
          isSkillActive ? curPalette.threeGlow : curPalette.threePrimary
        );
        sn.mat.emissiveIntensity = isSkillActive ? 1.3 : 0.5;
      });

      // Raycast hover detection
      if (pointer.x > -2) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        if (hits.length > 0) {
          const hit = hits[0].object;
          if (hoveredObj !== hit) {
            hoveredObj = hit;
            renderer.domElement.style.cursor = 'pointer';
          }
          callbacksRef.current.onHoverChange({
            x: pointerScreen.x,
            y: pointerScreen.y,
            title: String(hit.userData.title ?? ''),
            subtitle: String(hit.userData.subtitle ?? ''),
          });
        } else if (hoveredObj !== null) {
          hoveredObj = null;
          renderer.domElement.style.cursor = 'grab';
          callbacksRef.current.onHoverChange(null);
        }
      }

      // Smooth camera glide or auto-orbit
      if (cameraFlyRef.current.active) {
        camera.position.lerp(cameraFlyRef.current.targetPos, 0.065);
        controls.target.lerp(cameraFlyRef.current.targetLook, 0.075);
        if (
          camera.position.distanceTo(cameraFlyRef.current.targetPos) < 0.06 &&
          controls.target.distanceTo(cameraFlyRef.current.targetLook) < 0.06
        ) {
          cameraFlyRef.current.active = false;
        }
      } else if (curAutoOrbit) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = curWarp ? 1.8 : 0.55;
      } else {
        controls.autoRotate = false;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', stopCameraFly);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      controls.dispose();

      // Dispose all GPU resources cleanly
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="canvas-layer" aria-label="Interactive 3D Portfolio Scene" />;
}

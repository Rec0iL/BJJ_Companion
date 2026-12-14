import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  forceCenter,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  forceZ,
  SimLink,
  SimNode,
} from 'd3-force-3d';
import { LINK_TYPE_META, PROFICIENCY_META } from '../constants/taxonomy';
import { BjjEdge, BjjNode, GraphColorMode, NodeShape, NodeTypeConfig, PathResult } from '../types/graph';
import { getNeighborhood } from '../utils/graphAlgorithms';

export interface Graph3DHandle {
  focusNode: (nodeId: string, distance?: number) => void;
  resetCamera: () => void;
  focusPath: (nodeIds: string[]) => void;
}

interface Graph3DProps {
  nodes: BjjNode[];
  edges: BjjEdge[];
  typeMap: Map<string, NodeTypeConfig>;
  selectedNodeId: string | null;
  focusMode: boolean;
  focusDepth: 1 | 2;
  highlightedPath: PathResult | null;
  showAllLabels: boolean;
  colorMode: GraphColorMode;
  getNodeLabel: (node: BjjNode) => string;
  onSelectNode: (nodeId: string | null) => void;
}

interface LayoutNode extends SimNode {
  data: BjjNode;
}

interface LayoutEdge extends SimLink<LayoutNode> {
  id: string;
  data: BjjEdge;
}

function createGeometryForShape(shape: NodeShape): THREE.BufferGeometry {
  switch (shape) {
    case 'dodecahedron':
      return new THREE.DodecahedronGeometry(3.4, 0);
    case 'icosahedron':
      return new THREE.IcosahedronGeometry(3.2, 0);
    case 'octahedron':
      return new THREE.OctahedronGeometry(3.3, 0);
    case 'box':
      return new THREE.BoxGeometry(4.4, 4.4, 4.4);
    case 'cone':
      return new THREE.ConeGeometry(3.1, 5.6, 5);
    case 'tetrahedron':
      return new THREE.TetrahedronGeometry(3.8, 0);
    case 'torus':
      return new THREE.TorusGeometry(2.7, 1.0, 10, 20);
    case 'sphere':
    default:
      return new THREE.SphereGeometry(3.0, 16, 12);
  }
}

function createLabelSprite(text: string, accentHex: string, emphasized: boolean): THREE.Sprite {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  const fontSize = emphasized ? 34 : 26;
  const font = `${emphasized ? '600' : '500'} ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif`;
  ctx.font = font;
  const maxWidth = 440;
  const displayText = text.length > 30 ? `${text.slice(0, 28)}…` : text;
  const measured = Math.min(ctx.measureText(displayText).width, maxWidth);
  const padX = 20;
  const padY = 12;
  const width = Math.ceil(measured + padX * 2 + 16);
  const height = fontSize + padY * 2;

  canvas.width = width;
  canvas.height = height;

  // Matte tactical pill
  const r = 10;
  ctx.fillStyle = emphasized ? 'rgba(15, 20, 28, 0.92)' : 'rgba(12, 15, 20, 0.80)';
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(width - r, 0);
  ctx.quadraticCurveTo(width, 0, width, r);
  ctx.lineTo(width, height - r);
  ctx.quadraticCurveTo(width, height, width - r, height);
  ctx.lineTo(r, height);
  ctx.quadraticCurveTo(0, height, 0, height - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = emphasized ? accentHex : 'rgba(139, 149, 165, 0.32)';
  ctx.lineWidth = emphasized ? 3 : 2;
  ctx.stroke();

  // Accent dot
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(16, height / 2, emphasized ? 6 : 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = font;
  ctx.fillStyle = emphasized ? '#F5F3EE' : '#D5D9E0';
  ctx.textBaseline = 'middle';
  ctx.fillText(displayText, 30, height / 2 + 1, maxWidth);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  });

  const sprite = new THREE.Sprite(mat);
  const scaleFactor = emphasized ? 0.145 : 0.115;
  sprite.scale.set(width * scaleFactor, height * scaleFactor, 1);
  sprite.renderOrder = emphasized ? 20 : 10;
  return sprite;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 95, 290);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);
const PATH_COLOR = new THREE.Color('#F5C451');
const DIM_EDGE_COLOR = new THREE.Color('#1B222E');

export const Graph3D = forwardRef<Graph3DHandle, Graph3DProps>(function Graph3D(
  {
    nodes,
    edges,
    typeMap,
    selectedNodeId,
    focusMode,
    focusDepth,
    highlightedPath,
    showAllLabels,
    colorMode,
    getNodeLabel,
    onSelectNode,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const posCacheRef = useRef<Map<string, { x: number; y: number; z: number }>>(new Map());
  const onSelectNodeRef = useRef(onSelectNode);
  onSelectNodeRef.current = onSelectNode;

  // Imperative camera animation refs
  const cameraAnimRef = useRef<{
    active: boolean;
    startTime: number;
    duration: number;
    fromPos: THREE.Vector3;
    toPos: THREE.Vector3;
    fromTarget: THREE.Vector3;
    toTarget: THREE.Vector3;
  } | null>(null);

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    nodeGroup: THREE.Group;
    haloGroup: THREE.Group;
    labelGroup: THREE.Group;
    edgeLines: THREE.LineSegments | null;
    flowPoints: THREE.Points | null;
    meshById: Map<string, THREE.Mesh>;
    layoutNodes: LayoutNode[];
    layoutEdges: LayoutEdge[];
  } | null>(null);

  // Compute focus/path highlight sets
  const highlightState = useMemo(() => {
    const pathNodeIds = new Set(highlightedPath?.nodeIds ?? []);
    const pathEdgeIds = new Set(highlightedPath?.edgeIds ?? []);

    let focusNodeIds: Set<string> | null = null;
    let focusEdgeIds: Set<string> | null = null;

    if (highlightedPath && highlightedPath.nodeIds.length > 0) {
      focusNodeIds = pathNodeIds;
      focusEdgeIds = pathEdgeIds;
    } else if (selectedNodeId && focusMode) {
      const nb = getNeighborhood(edges, selectedNodeId, focusDepth);
      focusNodeIds = nb.nodeIds;
      focusEdgeIds = nb.edgeIds;
    }

    return { pathNodeIds, pathEdgeIds, focusNodeIds, focusEdgeIds };
  }, [edges, selectedNodeId, focusMode, focusDepth, highlightedPath]);

  const highlightStateRef = useRef(highlightState);
  highlightStateRef.current = highlightState;

  const selectedNodeIdRef = useRef(selectedNodeId);
  selectedNodeIdRef.current = selectedNodeId;

  const showAllLabelsRef = useRef(showAllLabels);
  showAllLabelsRef.current = showAllLabels;

  // Imperative camera controls
  const animateCameraTo = (toPos: THREE.Vector3, toTarget: THREE.Vector3, duration = 680) => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    cameraAnimRef.current = {
      active: true,
      startTime: performance.now(),
      duration,
      fromPos: ctx.camera.position.clone(),
      toPos,
      fromTarget: ctx.controls.target.clone(),
      toTarget,
    };
  };

  useImperativeHandle(ref, () => ({
    focusNode(nodeId: string, distance = 82) {
      const ctx = sceneRefs.current;
      if (!ctx) return;
      const mesh = ctx.meshById.get(nodeId);
      if (!mesh) return;
      const target = mesh.position.clone();
      const dir = ctx.camera.position.clone().sub(ctx.controls.target);
      if (dir.lengthSq() < 1) dir.set(0.3, 0.35, 1);
      dir.normalize().multiplyScalar(distance);
      animateCameraTo(target.clone().add(dir), target, 650);
    },
    resetCamera() {
      animateCameraTo(DEFAULT_CAMERA_POS.clone(), DEFAULT_TARGET.clone(), 700);
    },
    focusPath(nodeIds: string[]) {
      const ctx = sceneRefs.current;
      if (!ctx || nodeIds.length === 0) return;
      const box = new THREE.Box3();
      let found = 0;
      for (const id of nodeIds) {
        const m = ctx.meshById.get(id);
        if (m) {
          box.expandByPoint(m.position);
          found++;
        }
      }
      if (found === 0) return;
      const center = new THREE.Vector3();
      box.getCenter(center);
      const size = new THREE.Vector3();
      box.getSize(size);
      const radius = Math.max(size.length() * 0.72, 75);
      const offset = new THREE.Vector3(0.25, 0.32, 1).normalize().multiplyScalar(radius * 1.45);
      animateCameraTo(center.clone().add(offset), center, 720);
    },
  }));

  // 1. Initialize Three.js Renderer, Scene, Lights, OrbitControls, Pointer Raycasting
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0C0F14');
    scene.fog = new THREE.FogExp2('#0C0F14', 0.00125);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(54, width / height, 1, 2200);
    camera.position.copy(DEFAULT_CAMERA_POS);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.9;
    controls.panSpeed = 0.7;
    controls.minDistance = 26;
    controls.maxDistance = 760;

    // Cancel camera tween if user touches/drags
    const cancelAnim = () => {
      if (cameraAnimRef.current) cameraAnimRef.current.active = false;
    };
    controls.addEventListener('start', cancelAnim);

    // Subtle tactical studio lighting
    const ambient = new THREE.AmbientLight('#D8E0EE', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF6E8', 1.25);
    keyLight.position.set(160, 240, 180);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#4C7BD9', 0.7);
    rimLight.position.set(-180, -110, -160);
    scene.add(rimLight);

    // Subtle spatial reference grid ring far below for depth cues
    const grid = new THREE.PolarGridHelper(240, 12, 6, 48, 0x1b2432, 0x141b25);
    grid.position.y = -130;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    scene.add(grid);

    const nodeGroup = new THREE.Group();
    const haloGroup = new THREE.Group();
    const labelGroup = new THREE.Group();
    scene.add(nodeGroup);
    scene.add(haloGroup);
    scene.add(labelGroup);

    sceneRefs.current = {
      scene,
      camera,
      renderer,
      controls,
      nodeGroup,
      haloGroup,
      labelGroup,
      edgeLines: null,
      flowPoints: null,
      meshById: new Map(),
      layoutNodes: [],
      layoutEdges: [],
    };

    // Raycasting with clean tap vs drag disambiguation for mobile touch
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let downTime = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      downX = e.clientX;
      downY = e.clientY;
      downTime = performance.now();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      const elapsed = performance.now() - downTime;
      if (dist > 10 || elapsed > 450) return;

      const ctx = sceneRefs.current;
      if (!ctx) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(ctx.nodeGroup.children, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        const hitId = hitMesh.userData.nodeId as string | undefined;
        if (hitId) {
          onSelectNodeRef.current(hitId);
          return;
        }
      }
      onSelectNodeRef.current(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop (OrbitControls damping + camera fly-to + directional flow particles + gentle rotation)
    let rafId = 0;
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const ctx = sceneRefs.current;
      if (!ctx) return;

      // Camera smooth fly-to interpolation
      const anim = cameraAnimRef.current;
      if (anim && anim.active) {
        const t = Math.min(1, (now - anim.startTime) / anim.duration);
        const eased = 1 - Math.pow(1 - t, 3);
        camera.position.lerpVectors(anim.fromPos, anim.toPos, eased);
        controls.target.lerpVectors(anim.fromTarget, anim.toTarget, eased);
        if (t >= 1) anim.active = false;
      }

      controls.update();

      // Gentle alive rotation on highlighted/A-game rings
      ctx.haloGroup.children.forEach((ring, idx) => {
        ring.rotation.z = now * 0.0007 + idx * 0.4;
        ring.rotation.x = Math.PI * 0.35 + Math.sin(now * 0.0005 + idx) * 0.2;
      });

      // Animate directional flow particles along edges
      if (ctx.flowPoints && ctx.layoutEdges.length > 0) {
        const posAttr = ctx.flowPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const speedBase = 0.00038;
        const { pathEdgeIds, focusEdgeIds } = highlightStateRef.current;

        let pIdx = 0;
        for (let i = 0; i < ctx.layoutEdges.length; i++) {
          const edge = ctx.layoutEdges[i];
          const src = edge.source as LayoutNode;
          const tgt = edge.target as LayoutNode;
          const isPath = pathEdgeIds.has(edge.id);
          const isFocused = !focusEdgeIds || focusEdgeIds.has(edge.id);

          if (!isFocused && !isPath) {
            arr[pIdx * 3] = 99999;
            arr[pIdx * 3 + 1] = 99999;
            arr[pIdx * 3 + 2] = 99999;
            pIdx++;
            continue;
          }

          const speed = isPath ? speedBase * 2.1 : speedBase;
          const phase = ((now * speed + (i * 0.137)) % 1 + 1) % 1;
          const sx = src.x ?? 0;
          const sy = src.y ?? 0;
          const sz = src.z ?? 0;
          const tx = tgt.x ?? 0;
          const ty = tgt.y ?? 0;
          const tz = tgt.z ?? 0;

          arr[pIdx * 3] = sx + (tx - sx) * phase;
          arr[pIdx * 3 + 1] = sy + (ty - sy) * phase;
          arr[pIdx * 3 + 2] = sz + (tz - sz) * phase;
          pIdx++;
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.removeEventListener('start', cancelAnim);
      controls.dispose();
      renderer.dispose();
      sceneRefs.current = null;
    };
  }, []);

  // 2. Rebuild 3D force layout & meshes when visible nodes/edges/types change
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;

    // Clear previous scene groups cleanly
    const disposeGroup = (group: THREE.Group) => {
      while (group.children.length > 0) {
        const child = group.children[0];
        group.remove(child);
        if (child instanceof THREE.Mesh) {
          (child.material as THREE.Material).dispose();
        } else if (child instanceof THREE.Sprite) {
          child.material.map?.dispose();
          child.material.dispose();
        }
      }
    };

    disposeGroup(ctx.nodeGroup);
    disposeGroup(ctx.haloGroup);
    disposeGroup(ctx.labelGroup);

    if (ctx.edgeLines) {
      ctx.scene.remove(ctx.edgeLines);
      ctx.edgeLines.geometry.dispose();
      (ctx.edgeLines.material as THREE.Material).dispose();
      ctx.edgeLines = null;
    }
    if (ctx.flowPoints) {
      ctx.scene.remove(ctx.flowPoints);
      ctx.flowPoints.geometry.dispose();
      (ctx.flowPoints.material as THREE.Material).dispose();
      ctx.flowPoints = null;
    }

    ctx.meshById.clear();

    // Build layout nodes preserving cached coordinates for smooth continuity
    const layoutNodes: LayoutNode[] = nodes.map((n, idx) => {
      const cached = posCacheRef.current.get(n.id);
      if (cached) {
        return { id: n.id, x: cached.x, y: cached.y, z: cached.z, data: n };
      }
      // Deterministic golden-spiral spherical seed so layout starts balanced
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / Math.max(nodes.length, 1));
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const r = 75 + (idx % 5) * 14;
      return {
        id: n.id,
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.sin(theta),
        data: n,
      };
    });

    const nodeSet = new Set(layoutNodes.map((n) => n.id));
    const layoutEdges: LayoutEdge[] = edges
      .filter((e) => nodeSet.has(e.source) && nodeSet.has(e.target))
      .map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        data: e,
      }));

    // Organic 3D Force Simulation
    const sim = forceSimulation<LayoutNode>(layoutNodes, 3)
      .numDimensions(3)
      .force(
        'link',
        forceLink<LayoutNode, LayoutEdge>(layoutEdges)
          .id((d) => d.id)
          .distance((l) => {
            const t = l.data.type;
            if (t === 'chain') return 26;
            if (t === 'transition') return 36;
            return 42;
          })
          .strength(0.32),
      )
      .force('charge', forceManyBody<LayoutNode>().strength(-145).distanceMax(260))
      .force('center', forceCenter(0, 0, 0))
      .force('x', forceX(0).strength(0.035))
      .force('y', forceY(0).strength(0.035))
      .force('z', forceZ(0).strength(0.035))
      .alphaDecay(0.04);

    // Pre-settle synchronously so the 3D constellation opens crisp and stable
    sim.tick(115);
    sim.stop();

    for (const ln of layoutNodes) {
      posCacheRef.current.set(ln.id, {
        x: ln.x ?? 0,
        y: ln.y ?? 0,
        z: ln.z ?? 0,
      });
    }

    ctx.layoutNodes = layoutNodes;
    ctx.layoutEdges = layoutEdges;

    // Shared geometries cache per shape
    const shapeGeos = new Map<NodeShape, THREE.BufferGeometry>();
    const getGeo = (shape: NodeShape) => {
      let g = shapeGeos.get(shape);
      if (!g) {
        g = createGeometryForShape(shape);
        shapeGeos.set(shape, g);
      }
      return g;
    };

    const haloGeo = new THREE.TorusGeometry(5.5, 0.32, 8, 28);

    // Create Node Meshes + A-Game Halos
    for (const ln of layoutNodes) {
      const cfg = typeMap.get(ln.data.type);
      const colorHex = cfg?.color ?? '#94A3B8';
      const shape: NodeShape = cfg?.shape ?? 'sphere';
      const scale = cfg?.scale ?? 1.0;

      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.45,
        metalness: 0.18,
        flatShading: shape !== 'sphere' && shape !== 'torus',
        transparent: true,
        opacity: ln.data.hidden ? 0.35 : 0.96,
      });

      const mesh = new THREE.Mesh(getGeo(shape), mat);
      mesh.position.set(ln.x ?? 0, ln.y ?? 0, ln.z ?? 0);
      mesh.scale.setScalar(scale);
      mesh.userData = { nodeId: ln.id, baseScale: scale, baseColor: colorHex };
      ctx.nodeGroup.add(mesh);
      ctx.meshById.set(ln.id, mesh);

      if (ln.data.proficiency === 'a-game') {
        const haloMat = new THREE.MeshBasicMaterial({
          color: '#D4AF37',
          transparent: true,
          opacity: 0.85,
        });
        const ring = new THREE.Mesh(haloGeo, haloMat);
        ring.position.copy(mesh.position);
        ring.scale.setScalar(scale * 0.96);
        ring.userData = { nodeId: ln.id };
        ctx.haloGroup.add(ring);
      }
    }

    // Build single-draw-call Edge Lines
    const edgeCount = layoutEdges.length;
    const edgePositions = new Float32Array(edgeCount * 6);
    const edgeColors = new Float32Array(edgeCount * 6);
    const particlePositions = new Float32Array(edgeCount * 3);
    const particleColors = new Float32Array(edgeCount * 3);

    for (let i = 0; i < edgeCount; i++) {
      const edge = layoutEdges[i];
      const src = edge.source as LayoutNode;
      const tgt = edge.target as LayoutNode;

      edgePositions[i * 6] = src.x ?? 0;
      edgePositions[i * 6 + 1] = src.y ?? 0;
      edgePositions[i * 6 + 2] = src.z ?? 0;
      edgePositions[i * 6 + 3] = tgt.x ?? 0;
      edgePositions[i * 6 + 4] = tgt.y ?? 0;
      edgePositions[i * 6 + 5] = tgt.z ?? 0;

      const metaColor = new THREE.Color(LINK_TYPE_META[edge.data.type]?.color ?? '#64748B');
      edgeColors[i * 6] = metaColor.r * 0.65;
      edgeColors[i * 6 + 1] = metaColor.g * 0.65;
      edgeColors[i * 6 + 2] = metaColor.b * 0.65;
      edgeColors[i * 6 + 3] = metaColor.r;
      edgeColors[i * 6 + 4] = metaColor.g;
      edgeColors[i * 6 + 5] = metaColor.b;

      particlePositions[i * 3] = src.x ?? 0;
      particlePositions[i * 3 + 1] = src.y ?? 0;
      particlePositions[i * 3 + 2] = src.z ?? 0;

      particleColors[i * 3] = Math.min(1, metaColor.r * 1.35);
      particleColors[i * 3 + 1] = Math.min(1, metaColor.g * 1.35);
      particleColors[i * 3 + 2] = Math.min(1, metaColor.b * 1.35);
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(edgePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(edgeColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });

    const lines = new THREE.LineSegments(lineGeo, lineMat);
    ctx.scene.add(lines);
    ctx.edgeLines = lines;

    // Directional flow particles
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    ptGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const ptMat = new THREE.PointsMaterial({
      size: 2.3,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const points = new THREE.Points(ptGeo, ptMat);
    ctx.scene.add(points);
    ctx.flowPoints = points;
  }, [nodes, edges, typeMap]);

  // 3. Apply Focus / Selection / Path Highlighting & Smart Tactical Labels without resetting simulation
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;

    const { pathNodeIds, pathEdgeIds, focusNodeIds, focusEdgeIds } = highlightState;
    const isDimming = Boolean(focusNodeIds && focusNodeIds.size > 0);

    // Update node materials & scales
    for (const ln of ctx.layoutNodes) {
      const mesh = ctx.meshById.get(ln.id);
      if (!mesh) continue;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const baseScale = (mesh.userData.baseScale as number) || 1;
      const typeColor = (mesh.userData.baseColor as string) || '#94A3B8';
      const masteryColor =
        ln.data.proficiency === 'unseen'
          ? '#384152'
          : PROFICIENCY_META[ln.data.proficiency]?.color ?? '#64748B';
      const activeColor = colorMode === 'mastery' ? masteryColor : typeColor;

      const isSelected = ln.id === selectedNodeId;
      const isInPath = pathNodeIds.has(ln.id);
      const isFocused = !isDimming || (focusNodeIds?.has(ln.id) ?? false);

      if (isInPath) {
        mat.color.copy(PATH_COLOR);
        mat.emissive.set('#6E5111');
        mat.emissiveIntensity = 1;
        mat.opacity = 1;
        mesh.scale.setScalar(baseScale * (isSelected ? 1.42 : 1.25));
      } else if (isSelected) {
        mat.color.set(activeColor);
        mat.emissive.set(activeColor);
        mat.emissiveIntensity = 0.35;
        mat.opacity = 1;
        mesh.scale.setScalar(baseScale * 1.42);
      } else if (isFocused) {
        mat.color.set(activeColor);
        if (colorMode === 'mastery' && ln.data.proficiency !== 'unseen') {
          mat.emissive.set(activeColor);
          mat.emissiveIntensity = ln.data.proficiency === 'a-game' ? 0.32 : 0.16;
        } else {
          mat.emissive.set('#000000');
          mat.emissiveIntensity = 0;
        }
        mat.opacity = ln.data.hidden
          ? 0.42
          : colorMode === 'mastery' && ln.data.proficiency === 'unseen'
            ? 0.52
            : 0.96;
        mesh.scale.setScalar(
          colorMode === 'mastery' && ln.data.proficiency === 'a-game'
            ? baseScale * 1.12
            : baseScale,
        );
      } else {
        mat.color.set(activeColor);
        mat.emissive.set('#000000');
        mat.emissiveIntensity = 0;
        mat.opacity = 0.11;
        mesh.scale.setScalar(baseScale * 0.85);
      }
    }

    // Update A-Game halos opacity
    ctx.haloGroup.children.forEach((ring) => {
      const nid = ring.userData.nodeId as string;
      const mat = (ring as THREE.Mesh).material as THREE.MeshBasicMaterial;
      const isFocused = !isDimming || (focusNodeIds?.has(nid) ?? false);
      mat.opacity = isFocused ? 0.9 : 0.08;
    });

    // Update edge & particle colors cleanly
    if (ctx.edgeLines && ctx.flowPoints) {
      const edgeColors = ctx.edgeLines.geometry.getAttribute('color') as THREE.BufferAttribute;
      const ptColors = ctx.flowPoints.geometry.getAttribute('color') as THREE.BufferAttribute;
      const eArr = edgeColors.array as Float32Array;
      const pArr = ptColors.array as Float32Array;

      for (let i = 0; i < ctx.layoutEdges.length; i++) {
        const edge = ctx.layoutEdges[i];
        const isPath = pathEdgeIds.has(edge.id);
        const isFocused = !focusEdgeIds || focusEdgeIds.has(edge.id);

        let col: THREE.Color;
        if (isPath) {
          col = PATH_COLOR;
        } else if (isFocused) {
          col = new THREE.Color(
            edge.data.isAGame ? '#D4AF37' : LINK_TYPE_META[edge.data.type]?.color ?? '#64748B',
          );
        } else {
          col = DIM_EDGE_COLOR;
        }

        const srcMul = isPath ? 1.0 : isFocused ? 0.65 : 0.25;
        const tgtMul = isPath ? 1.0 : isFocused ? 1.0 : 0.25;

        eArr[i * 6] = col.r * srcMul;
        eArr[i * 6 + 1] = col.g * srcMul;
        eArr[i * 6 + 2] = col.b * srcMul;
        eArr[i * 6 + 3] = col.r * tgtMul;
        eArr[i * 6 + 4] = col.g * tgtMul;
        eArr[i * 6 + 5] = col.b * tgtMul;

        pArr[i * 3] = Math.min(1, col.r * (isPath ? 1.3 : 1.25));
        pArr[i * 3 + 1] = Math.min(1, col.g * (isPath ? 1.3 : 1.25));
        pArr[i * 3 + 2] = Math.min(1, col.b * (isPath ? 1.3 : 1.25));
      }

      edgeColors.needsUpdate = true;
      ptColors.needsUpdate = true;
      const lineMat = ctx.edgeLines.material as THREE.LineBasicMaterial;
      lineMat.opacity = pathEdgeIds.size > 0 ? 0.78 : isDimming ? 0.62 : 0.38;

      const ptMat = ctx.flowPoints.material as THREE.PointsMaterial;
      ptMat.size = pathEdgeIds.size > 0 ? 3.4 : isDimming ? 2.8 : 2.1;
    }

    // Rebuild clean floating labels only for relevant nodes (zero label soup!)
    while (ctx.labelGroup.children.length > 0) {
      const child = ctx.labelGroup.children[0] as THREE.Sprite;
      ctx.labelGroup.remove(child);
      child.material.map?.dispose();
      child.material.dispose();
    }

    const directNeighbors = selectedNodeId
      ? getNeighborhood(edges, selectedNodeId, 1).nodeIds
      : new Set<string>();

    for (const ln of ctx.layoutNodes) {
      const isSelected = ln.id === selectedNodeId;
      const isPath = pathNodeIds.has(ln.id);
      const isDirectNeighbor = directNeighbors.has(ln.id);
      const isMajorHub = ln.data.type === 'position' || ln.data.proficiency === 'a-game';

      const shouldShow =
        isSelected ||
        isPath ||
        (selectedNodeId && focusMode && isDirectNeighbor) ||
        (!isDimming && showAllLabels) ||
        (!isDimming && !selectedNodeId && isMajorHub);

      if (!shouldShow) continue;

      const mesh = ctx.meshById.get(ln.id);
      if (!mesh) continue;
      const cfg = typeMap.get(ln.data.type);
      const masteryAccent =
        ln.data.proficiency === 'unseen'
          ? '#64748B'
          : PROFICIENCY_META[ln.data.proficiency]?.color ?? '#94A3B8';
      const accent = isPath
        ? '#F5C451'
        : colorMode === 'mastery'
          ? masteryAccent
          : cfg?.color ?? '#E5E2D9';
      const sprite = createLabelSprite(getNodeLabel(ln.data), accent, isSelected || isPath);
      const scale = (mesh.userData.baseScale as number) || 1;
      sprite.position.set(mesh.position.x, mesh.position.y + 5.6 * scale, mesh.position.z);
      ctx.labelGroup.add(sprite);
    }
  }, [highlightState, selectedNodeId, focusMode, showAllLabels, colorMode, edges, typeMap, getNodeLabel]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full touch-none cursor-grab active:cursor-grabbing"
      aria-label="3D BJJ Positional Graph"
    />
  );
});

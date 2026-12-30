import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Maximize2, Minimize2, Sun, Compass, Mountain, Building2, Grid3X3 } from "lucide-react";

export function CityTopography3D({ setCursorState, onSectorSelect, compact = false }) {
  const containerRef = useRef(null);
  const canvasHolderRef = useRef(null);

  const [activePreset, setActivePreset] = useState("aerial");
  const [isWireframe, setIsWireframe] = useState(false);
  const [sunAngle, setSunAngle] = useState(35);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const threeRefs = useRef({
    scene: null,
    camera: null,
    renderer: null,
    dirLight: null,
    allMaterials: [],
    isWireframe: false,
    currentSpherical: { radius: 135, phi: Math.PI / 2 - 0.42, theta: 0.55 },
    targetSpherical: { radius: 135, phi: Math.PI / 2 - 0.42, theta: 0.55 },
    currentLookAt: new THREE.Vector3(0, 6, 0),
    targetLookAt: new THREE.Vector3(0, 6, 0),
  });

  const setCameraPreset = useCallback((type) => {
    const t = threeRefs.current;
    setActivePreset(type);

    if (type === "front") {
      t.targetLookAt.set(0, 7.5, -2);
      t.targetSpherical = { radius: 56, phi: Math.PI / 2 - 0.08, theta: 0 };
    } else if (type === "topography") {
      t.targetLookAt.set(0, 4, -10);
      t.targetSpherical = { radius: 225, phi: Math.PI / 2 - 0.52, theta: -0.68 };
    } else {
      // aerial
      t.targetLookAt.set(0, 6, 0);
      t.targetSpherical = { radius: 135, phi: Math.PI / 2 - 0.42, theta: 0.55 };
    }

    if (onSectorSelect) onSectorSelect(type);
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
  }, [onSectorSelect]);

  const toggleWireframe = useCallback(() => {
    const t = threeRefs.current;
    const nextVal = !t.isWireframe;
    t.isWireframe = nextVal;
    setIsWireframe(nextVal);
    t.allMaterials.forEach((m) => {
      m.wireframe = nextVal;
    });
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
  }, []);

  const handleSunAngleChange = useCallback((deg) => {
    setSunAngle(deg);
    const t = threeRefs.current;
    if (t.dirLight) {
      const rad = (deg * Math.PI) / 180;
      t.dirLight.position.x = Math.sin(rad) * 115;
      t.dirLight.position.z = Math.cos(rad) * 105;
    }
  }, []);

  useEffect(() => {
    const holder = canvasHolderRef.current;
    if (!holder) return;

    const t = threeRefs.current;
    t.allMaterials = [];

    const width = holder.clientWidth || 700;
    const height = holder.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);
    scene.fog = new THREE.FogExp2(0x0b1120, 0.0022);
    t.scene = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.5, 900);
    t.camera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    holder.appendChild(renderer.domElement);
    t.renderer = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.45);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.2);
    dirLight.position.set(75, 110, 85);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 10;
    dirLight.shadow.camera.far = 360;
    const d = 145;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);
    t.dirLight = dirLight;

    // 1. Topography & Roads (`buildTopographyAndRoads`)
    const topoGroup = new THREE.Group();

    const grassMat = new THREE.MeshStandardMaterial({ color: 0x2d4a3e, roughness: 0.92, metalness: 0.02 });
    const hillMat1 = new THREE.MeshStandardMaterial({ color: 0x36594a, roughness: 0.9 });
    const hillMat2 = new THREE.MeshStandardMaterial({ color: 0x416957, roughness: 0.88 });
    const plazaMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.8, metalness: 0.05 });
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.88, metalness: 0.08 });
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const stairMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });

    t.allMaterials.push(grassMat, hillMat1, hillMat2, plazaMat, roadMat, sidewalkMat, stairMat);

    const baseTerrain = new THREE.Mesh(new THREE.BoxGeometry(420, 2, 420), grassMat);
    baseTerrain.position.y = -1.0;
    baseTerrain.receiveShadow = true;
    topoGroup.add(baseTerrain);

    const contourTerraces = [
      { x: -95, z: -135, rTop: 34, rBot: 58, h: 12, mat: hillMat1 },
      { x: -105, z: -145, rTop: 18, rBot: 36, h: 20, mat: hillMat2 },
      { x: 15, z: -155, rTop: 42, rBot: 72, h: 15, mat: hillMat1 },
      { x: 115, z: -130, rTop: 36, rBot: 64, h: 14, mat: hillMat1 },
      { x: 125, z: -140, rTop: 20, rBot: 40, h: 24, mat: hillMat2 },
      { x: -155, z: -25, rTop: 30, rBot: 56, h: 11, mat: hillMat1 },
      { x: -162, z: 65, rTop: 28, rBot: 52, h: 9, mat: hillMat1 },
      { x: 158, z: 15, rTop: 34, rBot: 60, h: 13, mat: hillMat1 },
      { x: 150, z: 95, rTop: 26, rBot: 48, h: 10, mat: hillMat2 },
      { x: -110, z: 155, rTop: 35, rBot: 62, h: 10, mat: hillMat1 },
      { x: 95, z: 160, rTop: 38, rBot: 65, h: 11, mat: hillMat1 },
    ];

    contourTerraces.forEach((c) => {
      const mound = new THREE.Mesh(new THREE.CylinderGeometry(c.rTop, c.rBot, c.h, 7), c.mat);
      mound.position.set(c.x, c.h / 2 - 0.1, c.z);
      mound.rotation.y = Math.random() * Math.PI;
      mound.receiveShadow = true;
      mound.castShadow = true;
      topoGroup.add(mound);
    });

    const centralPlaza = new THREE.Mesh(new THREE.BoxGeometry(92, 0.35, 66), plazaMat);
    centralPlaza.position.set(0, 0.175, -4);
    centralPlaza.receiveShadow = true;
    topoGroup.add(centralPlaza);

    [-36, 36].forEach((gx) => {
      const parkStrip = new THREE.Mesh(new THREE.BoxGeometry(14, 0.42, 46), hillMat2);
      parkStrip.position.set(gx, 0.21, -4);
      parkStrip.receiveShadow = true;
      topoGroup.add(parkStrip);
    });

    const stepsCount = 6;
    for (let i = 0; i < stepsCount; i++) {
      const stepW = 26 - i * 0.4;
      const stepH = 0.18;
      const stepD = 0.75;
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(stepW, stepH * (stepsCount - i), stepD), stairMat);
      stepMesh.position.set(0, 0.35 + (stepH * (stepsCount - i)) / 2, 0.6 + i * stepD);
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      topoGroup.add(stepMesh);
    }

    [36, -46, 98, -102].forEach((rz) => {
      const hRoad = new THREE.Mesh(new THREE.BoxGeometry(340, 0.14, 14), roadMat);
      hRoad.position.set(0, 0.07, rz);
      hRoad.receiveShadow = true;
      topoGroup.add(hRoad);

      for (let rx = -160; rx <= 160; rx += 7) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 0.3), lineMat);
        dash.position.set(rx, 0.08, rz);
        topoGroup.add(dash);
      }
    });

    [-54, 54, -114, 114].forEach((rx) => {
      const vRoad = new THREE.Mesh(new THREE.BoxGeometry(14, 0.14, 240), roadMat);
      vRoad.position.set(rx, 0.07, -2);
      vRoad.receiveShadow = true;
      topoGroup.add(vRoad);

      for (let rz = -115; rz <= 115; rz += 7) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 3.2), lineMat);
        dash.position.set(rx, 0.08, rz);
        topoGroup.add(dash);
      }
    });

    const accessRoad = new THREE.Mesh(new THREE.BoxGeometry(16, 0.16, 25), roadMat);
    accessRoad.position.set(0, 0.08, 17.5);
    accessRoad.receiveShadow = true;
    topoGroup.add(accessRoad);

    scene.add(topoGroup);

    // 2. Central Monumental Bank Building (`buildCentralBankBuilding`)
    const bankGroup = new THREE.Group();
    bankGroup.position.y = 0.35;

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65, metalness: 0.08 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5, metalness: 0.1 });
    const windowGlassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.85 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 });

    t.allMaterials.push(stoneMat, trimMat, windowGlassMat, roofMat);

    const podium = new THREE.Mesh(new THREE.BoxGeometry(58, 0.6, 15), trimMat);
    podium.position.set(0, 0.3, -4.5);
    podium.castShadow = true;
    podium.receiveShadow = true;
    bankGroup.add(podium);

    const centerWidth = 28;
    const arcadeHeight = 4.2;
    const archCount = 9;
    const archSpan = centerWidth / archCount;

    for (let i = 0; i <= archCount; i++) {
      const px = -centerWidth / 2 + i * archSpan;
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, arcadeHeight, 1.2), stoneMat);
      pillar.position.set(px, 0.6 + arcadeHeight / 2, 0);
      pillar.castShadow = true;
      bankGroup.add(pillar);
    }

    const arcadeHeader = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 0.8, 1.1, 1.3), trimMat);
    arcadeHeader.position.set(0, 0.6 + arcadeHeight + 0.3, 0);
    bankGroup.add(arcadeHeader);

    const centerGroundWall = new THREE.Mesh(new THREE.BoxGeometry(centerWidth, arcadeHeight, 0.5), stoneMat);
    centerGroundWall.position.set(0, 0.6 + arcadeHeight / 2, -0.35);
    centerGroundWall.castShadow = true;
    centerGroundWall.receiveShadow = true;
    bankGroup.add(centerGroundWall);

    const mainDoor = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.2, 0.56), windowGlassMat);
    mainDoor.position.set(0, 0.6 + 1.6, -0.35);
    bankGroup.add(mainDoor);

    const balconyFloor = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 1.2, 0.35, 2.2), trimMat);
    balconyFloor.position.set(0, 5.5, 0.3);
    bankGroup.add(balconyFloor);

    for (let bx = -centerWidth / 2; bx <= centerWidth / 2; bx += 0.6) {
      const baluster = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.85, 6), trimMat);
      baluster.position.set(bx, 6.05, 1.25);
      bankGroup.add(baluster);
    }
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 1.2, 0.14, 0.22), trimMat);
    topRail.position.set(0, 6.52, 1.25);
    bankGroup.add(topRail);

    const centerBackWall = new THREE.Mesh(new THREE.BoxGeometry(centerWidth, 8.2, 10.2), stoneMat);
    centerBackWall.position.set(0, 9.6, -5.2);
    centerBackWall.castShadow = true;
    centerBackWall.receiveShadow = true;
    bankGroup.add(centerBackWall);

    for (let i = 0; i < archCount; i++) {
      const cx = -centerWidth / 2 + (i + 0.5) * archSpan;
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.3, 0.2), windowGlassMat);
      win.position.set(cx, 7.6, -0.05);
      bankGroup.add(win);

      const oculus = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 14), windowGlassMat);
      oculus.rotation.x = Math.PI / 2;
      oculus.position.set(cx, 9.6, -0.05);
      bankGroup.add(oculus);

      if (i < archCount - 1) {
        const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7.6, 0.45), trimMat);
        pilaster.position.set(cx + archSpan / 2, 9.5, -0.02);
        bankGroup.add(pilaster);
      }
    }

    [-21, 21].forEach((wingX) => {
      const wingW = 14;
      const wingD = 12;

      for (let wx = wingX - wingW / 2 + 0.6; wx <= wingX + wingW / 2 - 0.5; wx += 2.55) {
        const wPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, arcadeHeight, 1.1), stoneMat);
        wPillar.position.set(wx, 0.6 + arcadeHeight / 2, 0.6);
        wPillar.castShadow = true;
        bankGroup.add(wPillar);
      }

      const wingMass = new THREE.Mesh(new THREE.BoxGeometry(wingW, 13.4, wingD - 1.2), stoneMat);
      wingMass.position.set(wingX, 7.3, -5.2);
      wingMass.castShadow = true;
      wingMass.receiveShadow = true;
      bankGroup.add(wingMass);

      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const gx = wingX - 4.8 + col * 2.4;
          const gy = 6.2 + row * 1.45;
          const wPaneFront = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.15), windowGlassMat);
          wPaneFront.position.set(gx, gy, 0.22);
          bankGroup.add(wPaneFront);

          const wPaneBack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.15), windowGlassMat);
          wPaneBack.position.set(gx, gy, -10.62);
          bankGroup.add(wPaneBack);
        }
      }

      const wingCornice = new THREE.Mesh(new THREE.BoxGeometry(wingW + 1.4, 0.85, wingD + 1.4), trimMat);
      wingCornice.position.set(wingX, 14.3, -5.0);
      wingCornice.castShadow = true;
      bankGroup.add(wingCornice);
    });

    const centerRoof = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 0.5, 0.8, 11.5), roofMat);
    centerRoof.position.set(0, 13.8, -5.2);
    centerRoof.castShadow = true;
    bankGroup.add(centerRoof);

    scene.add(bankGroup);

    // 3. Surrounding City Buildings (`buildSurroundingCityBuildings`)
    const cityGroup = new THREE.Group();

    const bldgMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.25 }),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.65, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.75, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.8, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.25, metalness: 0.65 }),
    ];
    const roofPadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const treeCrownMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
    const treeTrunkMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });

    t.allMaterials.push(...bldgMaterials, roofPadMat, treeCrownMat, treeTrunkMat);

    function createCityBuilding(x, z, w, d, h, matIndex) {
      const bGroup = new THREE.Group();
      bGroup.position.set(x, 0, z);

      const mat = bldgMaterials[matIndex % bldgMaterials.length];
      const mainBody = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mainBody.position.y = h / 2;
      mainBody.castShadow = true;
      mainBody.receiveShadow = true;
      bGroup.add(mainBody);

      if (h > 14) {
        const crownH = 2.2;
        const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, crownH, d * 0.68), roofPadMat);
        crown.position.y = h + crownH / 2;
        crown.castShadow = true;
        bGroup.add(crown);
      }
      return bGroup;
    }

    function createTree(x, z, scale = 1) {
      const tree = new THREE.Group();
      tree.position.set(x, 0.35, z);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.3 * scale, 1.8 * scale, 6), treeTrunkMat);
      trunk.position.y = 0.9 * scale;
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.45 * scale, 0), treeCrownMat);
      crown.position.y = 2.6 * scale;
      crown.castShadow = true;
      tree.add(trunk, crown);
      return tree;
    }

    for (let tz = -22; tz <= 16; tz += 7.5) {
      cityGroup.add(createTree(-36, tz, 1.1));
      cityGroup.add(createTree(36, tz, 1.1));
    }

    const urbanBlocks = [
      { x: -34, z: 58, w: 18, d: 16, h: 22, m: 0 },
      { x: -14, z: 60, w: 14, d: 14, h: 16, m: 3 },
      { x: 16, z: 58, w: 16, d: 16, h: 26, m: 5 },
      { x: 36, z: 62, w: 18, d: 15, h: 19, m: 1 },
      { x: -32, z: 80, w: 20, d: 16, h: 30, m: 5 },
      { x: -6, z: 82, w: 22, d: 16, h: 14, m: 4 },
      { x: 24, z: 80, w: 20, d: 18, h: 24, m: 2 },
      { x: -74, z: -28, w: 18, d: 18, h: 28, m: 0 },
      { x: -94, z: -26, w: 16, d: 18, h: 20, m: 2 },
      { x: -75, z: -4, w: 20, d: 20, h: 34, m: 5 },
      { x: -96, z: -2, w: 16, d: 18, h: 18, m: 3 },
      { x: -74, z: 20, w: 18, d: 16, h: 24, m: 1 },
      { x: -95, z: 22, w: 17, d: 16, h: 15, m: 4 },
      { x: -76, z: 66, w: 20, d: 22, h: 29, m: 0 },
      { x: -96, z: 74, w: 16, d: 20, h: 21, m: 2 },
      { x: 74, z: -28, w: 18, d: 18, h: 25, m: 1 },
      { x: 95, z: -26, w: 16, d: 18, h: 32, m: 5 },
      { x: 75, z: -4, w: 20, d: 20, h: 21, m: 3 },
      { x: 96, z: -2, w: 16, d: 18, h: 27, m: 0 },
      { x: 74, z: 20, w: 18, d: 16, h: 17, m: 4 },
      { x: 95, z: 22, w: 17, d: 16, h: 23, m: 2 },
      { x: 76, z: 66, w: 20, d: 22, h: 31, m: 5 },
      { x: 96, z: 74, w: 16, d: 20, h: 18, m: 1 },
      { x: -34, z: -66, w: 20, d: 16, h: 32, m: 5 },
      { x: -10, z: -68, w: 20, d: 16, h: 38, m: 0 },
      { x: 14, z: -66, w: 18, d: 16, h: 28, m: 1 },
      { x: 36, z: -68, w: 18, d: 16, h: 35, m: 5 },
      { x: -78, z: -72, w: 22, d: 20, h: 26, m: 2 },
      { x: 78, z: -72, w: 22, d: 20, h: 29, m: 0 },
    ];

    urbanBlocks.forEach((b) => {
      cityGroup.add(createCityBuilding(b.x, b.z, b.w, b.d, b.h, b.m));
    });

    scene.add(cityGroup);

    // Controls
    let isDragging = false;
    let isPanning = false;
    let prevMouse = { x: 0, y: 0 };

    const domElement = renderer.domElement;

    const onPointerDown = (e) => {
      prevMouse = { x: e.clientX, y: e.clientY };
      if (e.button === 2 || e.shiftKey) {
        isPanning = true;
      } else {
        isDragging = true;
      }
    };

    const onPointerMove = (e) => {
      if (!isDragging && !isPanning) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      prevMouse = { x: e.clientX, y: e.clientY };

      if (isDragging) {
        t.targetSpherical.theta -= dx * 0.006;
        t.targetSpherical.phi = Math.max(0.12, Math.min(Math.PI / 2 - 0.02, t.targetSpherical.phi - dy * 0.006));
      } else if (isPanning) {
        t.targetLookAt.x -= dx * 0.08;
        t.targetLookAt.z -= dy * 0.08;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      isPanning = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      t.targetSpherical.radius = Math.max(22, Math.min(340, t.targetSpherical.radius + e.deltaY * 0.08));
    };

    const onContextMenu = (e) => e.preventDefault();

    domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domElement.addEventListener("wheel", onWheel, { passive: false });
    domElement.addEventListener("contextmenu", onContextMenu);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      t.currentSpherical.radius += (t.targetSpherical.radius - t.currentSpherical.radius) * 0.08;
      t.currentSpherical.phi += (t.targetSpherical.phi - t.currentSpherical.phi) * 0.08;
      t.currentSpherical.theta += (t.targetSpherical.theta - t.currentSpherical.theta) * 0.08;
      t.currentLookAt.lerp(t.targetLookAt, 0.08);

      const sinPhi = Math.sin(t.currentSpherical.phi);
      camera.position.set(
        t.currentLookAt.x + t.currentSpherical.radius * sinPhi * Math.sin(t.currentSpherical.theta),
        t.currentLookAt.y + t.currentSpherical.radius * Math.cos(t.currentSpherical.phi),
        t.currentLookAt.z + t.currentSpherical.radius * sinPhi * Math.cos(t.currentSpherical.theta)
      );
      camera.lookAt(t.currentLookAt);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!holder) return;
      const w = holder.clientWidth || 700;
      const h = holder.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domElement.removeEventListener("wheel", onWheel);
      domElement.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("resize", handleResize);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      scene.clear();
      renderer.domElement.remove();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl overflow-hidden border-2 border-[#A71920]/50 shadow-[0_30px_90px_rgba(0,0,0,0.95)] transition-all flex flex-col bg-[#090d16] ${
        isFullscreen
          ? "fixed inset-0 z-50 rounded-none border-none mb-0 h-screen"
          : compact
          ? "sm:block sm:h-[480px]"
          : "sm:block sm:h-[640px] lg:h-[700px]"
      }`}
    >
      {/* Top Left Header & Legend (Stacked on mobile, floating overlay on sm+) */}
      <div className="sm:absolute sm:top-4 sm:left-4 z-20 bg-[#0d121c]/95 sm:bg-[#0d121c]/85 backdrop-blur-md sm:rounded-2xl p-3.5 text-white sm:max-w-sm shadow-2xl border-b sm:border border-white/15 pointer-events-auto order-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-semibold tracking-widest uppercase text-neutral-400 font-mono">
            MASTERPLAN & TOPOGRAFI 3D // ZONA PENGAWASAN
          </span>
        </div>
        <h3 className="text-sm sm:text-base font-bold tracking-tight text-white font-mono">
          Kawasan Perkotaan & Gedung Bank
        </h3>
        <p className="text-[11px] text-neutral-300 mt-1 leading-relaxed">
          Topografi lahan 420m x 420m dengan blok gedung perkantoran, perumahan, perbukitan kontur, dan jalan raya bulevar.
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-2 pt-2 border-t border-white/10 text-[10px] font-mono text-neutral-300">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-200 inline-block" /> Gedung Bank
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" /> Gedung Kota
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block" /> Kontur Lahan
          </span>
        </div>
      </div>

      {/* 3D WebGL Canvas (Unobstructed on mobile) */}
      <div
        ref={canvasHolderRef}
        onMouseEnter={() => setCursorState?.("default")}
        className={`w-full cursor-grab active:cursor-grabbing bg-[#090d16] order-2 ${
          isFullscreen ? "flex-1 sm:h-full" : "h-[320px] sm:h-full"
        }`}
      />

      {/* Bottom Right Controls (Stacked on mobile, floating overlay on sm+) */}
      <div className="sm:absolute sm:bottom-4 sm:right-4 sm:w-80 z-20 bg-[#0d121c]/95 sm:bg-[#0d121c]/88 backdrop-blur-md sm:rounded-2xl p-3.5 text-white shadow-2xl border-t sm:border border-white/15 pointer-events-auto order-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 font-mono block mb-2">
          Sudut Pandang Kawasan:
        </span>
        <div className="grid grid-cols-2 gap-1.5 mb-2.5 text-xs font-mono">
          <button
            onClick={() => setCameraPreset("aerial")}
            type="button"
            className={`font-medium py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
              activePreset === "aerial"
                ? "bg-sky-500/40 border-sky-400 text-sky-100"
                : "bg-sky-500/20 hover:bg-sky-500/35 border-sky-400/30 text-sky-200"
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-sky-400" />
            <span>Kawasan Udara</span>
          </button>
          <button
            onClick={() => setCameraPreset("front")}
            type="button"
            className={`font-medium py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
              activePreset === "front"
                ? "bg-white/30 border-white text-white"
                : "bg-white/10 hover:bg-white/20 border-white/20 text-neutral-200"
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-neutral-200" />
            <span>Fasad Bank</span>
          </button>
          <button
            onClick={() => setCameraPreset("topography")}
            type="button"
            className={`font-medium py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
              activePreset === "topography"
                ? "bg-emerald-500/40 border-emerald-400 text-emerald-100"
                : "bg-emerald-500/20 hover:bg-emerald-500/35 border-emerald-400/30 text-emerald-200"
            }`}
          >
            <Mountain className="w-3.5 h-3.5 text-emerald-400" />
            <span>Topografi</span>
          </button>
          <button
            onClick={toggleWireframe}
            type="button"
            className={`font-medium py-1.5 px-2.5 rounded-xl transition cursor-pointer text-center flex items-center justify-center gap-1.5 border ${
              isWireframe
                ? "bg-amber-500 border-amber-400 text-black font-bold"
                : "bg-white/10 hover:bg-white/20 border-white/20 text-neutral-200"
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>Rangka</span>
          </button>
        </div>

        {/* Sunlight slider */}
        <div className="pt-1">
          <div className="flex justify-between text-[10px] text-neutral-400 mb-1 font-mono">
            <span className="flex items-center gap-1">
              <Sun className="w-3 h-3 text-amber-400" />
              Sudut Bayangan Matahari
            </span>
            <span className="text-neutral-200">{sunAngle}°</span>
          </div>
          <input
            type="range"
            min="-80"
            max="80"
            value={sunAngle}
            onChange={(e) => handleSunAngleChange(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-1.5 bg-white/20 rounded-lg"
          />
        </div>
      </div>

      {/* Fullscreen Button */}
      <div className="absolute top-4 right-4 z-20 pointer-events-auto">
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          type="button"
          title={isFullscreen ? "Keluar Layar Penuh" : "Mode Layar Penuh 3D"}
          className="p-2.5 rounded-xl bg-[#0d121c]/85 backdrop-blur-md text-white border border-white/20 hover:border-[#A71920] transition cursor-pointer shadow-lg"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Eye, Maximize2, Minimize2, Sun, Radio } from "lucide-react";

const ROOMS = {
  vault: {
    id: "level-0",
    name: "vault",
    title: "Brankas Utama Bawah Tanah (La Cámara Acorazada)",
    desc: "1 perampok merah berpatroli menjaga cadangan emas dan 14 tawanan biru yang diam di tempat.",
    icon: "🪙",
    markerPos: new THREE.Vector3(0, -1.2, -4),
    camLookAt: new THREE.Vector3(0, -1.8, -5.0),
    camSpherical: { radius: 13.5, phi: Math.PI / 2 - 0.24, theta: 0.15 },
    color: 0xfbbf24,
  },
  lobby: {
    id: "level-1",
    name: "lobby",
    title: "Lobi Utama & Sayap Kanan (Lantai 1)",
    desc: "Aula utama gedung dan 4 perampok merah mengawasi sandera di sayap kanan lantai 1.",
    icon: "🏛️",
    markerPos: new THREE.Vector3(8, 2.2, -3.5),
    camLookAt: new THREE.Vector3(10, 1.5, -4.0),
    camSpherical: { radius: 15, phi: Math.PI / 2 - 0.22, theta: -0.25 },
    color: 0x38bdf8,
  },
  printing: {
    id: "level-2",
    name: "printing",
    title: "Aula Mesin Cetak Uang (Sayap Kiri Lt. 2)",
    desc: "Deretan mesin cetak industri yang memproduksi lembaran Euro tanpa henti.",
    icon: "💵",
    markerPos: new THREE.Vector3(-22, 6.2, -3),
    camLookAt: new THREE.Vector3(-22, 5.6, -3.5),
    camSpherical: { radius: 13, phi: Math.PI / 2 - 0.26, theta: 0.45 },
    color: 0x34d399,
  },
  office: {
    id: "level-3",
    name: "office",
    title: "Ruang Komando & Negosiasi (Sayap Kanan Lt. 3)",
    desc: "2 perampok merah di lantai atas (1 berdiri mengawasi & 1 duduk di meja strategi).",
    icon: "🎯",
    markerPos: new THREE.Vector3(22, 10.2, -3),
    camLookAt: new THREE.Vector3(22, 9.6, -3.5),
    camSpherical: { radius: 13, phi: Math.PI / 2 - 0.28, theta: -0.45 },
    color: 0xc084fc,
  },
  robotBasement: {
    id: "level-4",
    name: "robotBasement",
    title: "Hangar Rahasia Bawah Tanah (Armada Mecha)",
    desc: "Fasilitas tersembunyi di basement dalam yang menyimpan barisan unit robot tempur Aerial.",
    icon: "🤖",
    markerPos: new THREE.Vector3(-18, -1.2, -4),
    camLookAt: new THREE.Vector3(-18, -1.6, -5.0),
    camSpherical: { radius: 14.5, phi: Math.PI / 2 - 0.24, theta: 0.42 },
    color: 0xf43f5e,
  },
};

export function BankMiniature3D({ setCursorState, selectedLevelId, onSelectLevel }) {
  const containerRef = useRef(null);
  const canvasHolderRef = useRef(null);

  // React state for HUD controls
  const [isXrayMode, setIsXrayMode] = useState(false);
  const [isWireframe, setIsWireframe] = useState(false);
  const [activeRoom, setActiveRoom] = useState(null);
  const [sunAngle, setSunAngle] = useState(40);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Three.js internal mutable references
  const threeRefs = useRef({
    scene: null,
    camera: null,
    renderer: null,
    dirLight: null,
    buildingGroup: null,
    robotHangarGroup: null,
    exteriorMaterials: [],
    allMaterials: [],
    hotspots: [],
    animatedFigures: [],
    policeSirens: [],
    isXray: false,
    isWireframe: false,
    activeRoomId: null,
    // Smooth camera spherical state
    currentSpherical: { radius: 48, phi: Math.PI / 2 - 0.16, theta: 0.25 },
    targetSpherical: { radius: 48, phi: Math.PI / 2 - 0.16, theta: 0.25 },
    currentLookAt: new THREE.Vector3(0, 5.5, 4),
    targetLookAt: new THREE.Vector3(0, 5.5, 4),
  });

  // Enter room helper
  const enterRoom = useCallback((roomId) => {
    const room = ROOMS[roomId];
    if (!room) return;
    const t = threeRefs.current;
    t.activeRoomId = roomId;
    setActiveRoom(room);

    // Auto enable X-ray when entering room
    if (!t.isXray) {
      t.isXray = true;
      setIsXrayMode(true);
      t.exteriorMaterials.forEach((mat) => {
        mat.transparent = true;
        mat.opacity = 0.15;
        mat.depthWrite = false;
        mat.needsUpdate = true;
      });
    }

    // Toggle Secret Robot Hangar visibility
    if (t.robotHangarGroup) {
      t.robotHangarGroup.visible = roomId === "robotBasement";
    }

    t.targetLookAt.copy(room.camLookAt);
    t.targetSpherical = { ...room.camSpherical };

    if (onSelectLevel && room.id) {
      onSelectLevel(room.id);
    }
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
  }, [onSelectLevel]);

  // Exit room helper
  const exitRoomView = useCallback(() => {
    const t = threeRefs.current;
    t.activeRoomId = null;
    setActiveRoom(null);
    if (t.robotHangarGroup) {
      t.robotHangarGroup.visible = false;
    }
    t.targetLookAt.set(0, 5.5, 4);
    t.targetSpherical = { radius: 48, phi: Math.PI / 2 - 0.16, theta: 0.25 };
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
  }, []);

  // Camera preset handler
  const setCameraPreset = useCallback((type) => {
    const t = threeRefs.current;
    t.activeRoomId = null;
    setActiveRoom(null);
    if (t.robotHangarGroup) {
      t.robotHangarGroup.visible = false;
    }

    if (type === "front") {
      t.targetLookAt.set(0, 6.2, 2);
      t.targetSpherical = { radius: 46, phi: Math.PI / 2 - 0.05, theta: 0 };
    } else if (type === "police") {
      t.targetLookAt.set(0, 2.2, 18);
      t.targetSpherical = { radius: 22, phi: Math.PI / 2 - 0.25, theta: 0.35 };
    } else {
      // 3D Angle
      t.targetLookAt.set(0, 5.5, 4);
      t.targetSpherical = { radius: 48, phi: Math.PI / 2 - 0.16, theta: 0.25 };
    }
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
  }, []);

  // X-Ray toggle
  const toggleXray = useCallback(() => {
    const t = threeRefs.current;
    const nextVal = !t.isXray;
    t.isXray = nextVal;
    setIsXrayMode(nextVal);

    t.exteriorMaterials.forEach((mat) => {
      mat.transparent = nextVal;
      mat.opacity = nextVal ? 0.15 : 1.0;
      mat.depthWrite = !nextVal;
      mat.needsUpdate = true;
    });
    if (window.__elPlanEnkiPlayClick) window.__elPlanEnkiPlayClick();
  }, []);

  // Wireframe toggle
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

  // Sunlight angle handler
  const handleSunAngleChange = useCallback((deg) => {
    setSunAngle(deg);
    const t = threeRefs.current;
    if (t.dirLight) {
      const rad = (deg * Math.PI) / 180;
      t.dirLight.position.x = Math.sin(rad) * 40;
      t.dirLight.position.z = Math.cos(rad) * 35;
    }
  }, []);

  // Synchronize when selectedLevelId changes from outside
  useEffect(() => {
    if (!selectedLevelId) return;
    const foundRoom = Object.values(ROOMS).find((r) => r.id === selectedLevelId);
    if (foundRoom && threeRefs.current.activeRoomId !== foundRoom.name) {
      enterRoom(foundRoom.name);
    }
  }, [selectedLevelId, enterRoom]);

  // Main Three.js Lifecycle
  useEffect(() => {
    const holder = canvasHolderRef.current;
    if (!holder) return;

    const t = threeRefs.current;
    t.exteriorMaterials = [];
    t.allMaterials = [];
    t.hotspots = [];
    t.animatedFigures = [];
    t.policeSirens = [];

    const width = holder.clientWidth || 800;
    const height = holder.clientHeight || 560;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080c);
    scene.fog = new THREE.FogExp2(0x07080c, 0.007);
    t.scene = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 300);
    t.camera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    holder.appendChild(renderer.domElement);
    t.renderer = renderer;

    // 2. Lighting Setup (Identical to bank.html)
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.55);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(25, 38, 30);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 5;
    dirLight.shadow.camera.far = 120;
    const d = 40;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);
    t.dirLight = dirLight;

    const interiorLight = new THREE.PointLight(0xfef08a, 0.9, 55);
    interiorLight.position.set(0, 7, -4);
    scene.add(interiorLight);

    // 3. Environment & Barricade (Plaza, stairs, road, police cars, SWAT box truck)
    const envGroup = new THREE.Group();
    const plazaMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85, metalness: 0.05 });
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9, metalness: 0.1 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const stairMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });
    t.allMaterials.push(plazaMat, roadMat, stairMat);

    const ground = new THREE.Mesh(new THREE.BoxGeometry(160, 0.5, 160), plazaMat);
    ground.position.y = -0.25;
    ground.receiveShadow = true;
    envGroup.add(ground);

    // Grand Stairs in front of bank (Z = 0.6 to 4.2)
    const stepsCount = 6;
    for (let i = 0; i < stepsCount; i++) {
      const stepW = 24 - i * 0.4;
      const stepH = 0.18;
      const stepD = 0.65;
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(stepW, stepH * (stepsCount - i), stepD), stairMat);
      stepMesh.position.set(0, (stepH * (stepsCount - i)) / 2, 0.6 + i * stepD);
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      envGroup.add(stepMesh);
    }

    // Asphalt Road in front of stairs
    const road = new THREE.Mesh(new THREE.BoxGeometry(16, 0.08, 21.5), roadMat);
    road.position.set(0, 0.04, 15.25);
    road.receiveShadow = true;
    envGroup.add(road);

    // Dashed road lane lines
    for (let z = 6; z <= 24; z += 3.2) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.09, 1.5), lineMat);
      dash.position.set(0, 0.05, z);
      envGroup.add(dash);
    }

    // Police Cars & SWAT truck materials
    const policeWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.2 });
    const policeBlue = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.3, metalness: 0.3 });
    const boxTruckMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.4 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.1, metalness: 0.8 });
    t.allMaterials.push(policeWhite, policeBlue, boxTruckMat, tireMat, glassMat);

    function createPoliceCar(x, z, rotY) {
      const car = new THREE.Group();
      car.position.set(x, 0.08, z);
      car.rotation.y = rotY;

      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.65, 4.3), policeWhite);
      chassis.position.y = 0.55;
      chassis.castShadow = true;

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.25, 4.32), policeBlue);
      stripe.position.y = 0.55;

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.55, 2.2), policeWhite);
      cabin.position.set(0, 1.12, -0.2);

      const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.45, 2.24), glassMat);
      windshield.position.set(0, 1.12, -0.2);

      // Flashing Sirens
      const sirenRed = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.22), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      sirenRed.position.set(-0.35, 1.46, -0.2);
      const sirenBlue = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.22), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
      sirenBlue.position.set(0.35, 1.46, -0.2);
      t.policeSirens.push({ red: sirenRed, blue: sirenBlue });

      [[-0.95, 1.3], [0.95, 1.3], [-0.95, -1.3], [0.95, -1.3]].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 14), tireMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.36, wz);
        car.add(wheel);
      });

      car.add(chassis, stripe, cabin, windshield, sirenRed, sirenBlue);
      return car;
    }

    envGroup.add(createPoliceCar(-4.2, 22.2, 0.45));
    envGroup.add(createPoliceCar(0.8, 23.0, -0.25));
    envGroup.add(createPoliceCar(5.2, 22.0, -0.65));

    // Tactical Box Truck
    const boxTruck = new THREE.Group();
    boxTruck.position.set(-3.2, 0.08, 25.4);
    boxTruck.rotation.y = 0.18;

    const truckCab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.8, 1.8), policeBlue);
    truckCab.position.set(0, 1.15, 2.1);
    const truckCargo = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.3, 4.4), boxTruckMat);
    truckCargo.position.set(0, 1.45, -1.0);
    truckCargo.castShadow = true;

    [[-1.15, 2.0], [1.15, 2.0], [-1.15, -1.8], [1.15, -1.8]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.32, 14), tireMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.45, wz);
      boxTruck.add(wheel);
    });
    boxTruck.add(truckCab, truckCargo);
    envGroup.add(boxTruck);
    scene.add(envGroup);

    // 4. Neoclassical Bank Building Architecture (`buildBankModel`)
    const buildingGroup = new THREE.Group();
    t.buildingGroup = buildingGroup;

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65, metalness: 0.08 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5, metalness: 0.1 });
    const windowGlassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.85 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 });

    t.exteriorMaterials.push(stoneMat, trimMat, windowGlassMat, roofMat);
    t.allMaterials.push(stoneMat, trimMat, windowGlassMat, roofMat);

    // Base Podium
    const podium = new THREE.Mesh(new THREE.BoxGeometry(58, 0.6, 15), trimMat);
    podium.position.set(0, 0.3, -4.5);
    podium.receiveShadow = true;
    buildingGroup.add(podium);

    // Center Arcade (9 arches)
    const centerWidth = 28;
    const arcadeHeight = 4.2;
    const archCount = 9;
    const archSpan = centerWidth / archCount;

    for (let i = 0; i <= archCount; i++) {
      const px = -centerWidth / 2 + i * archSpan;
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, arcadeHeight, 1.2), stoneMat);
      pillar.position.set(px, 0.6 + arcadeHeight / 2, 0);
      pillar.castShadow = true;
      buildingGroup.add(pillar);
    }

    const arcadeHeader = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 0.8, 1.1, 1.3), trimMat);
    arcadeHeader.position.set(0, 0.6 + arcadeHeight + 0.3, 0);
    buildingGroup.add(arcadeHeader);

    const centerGroundWall = new THREE.Mesh(new THREE.BoxGeometry(centerWidth, arcadeHeight, 0.45), stoneMat);
    centerGroundWall.position.set(0, 0.6 + arcadeHeight / 2, -0.35);
    centerGroundWall.castShadow = true;
    centerGroundWall.receiveShadow = true;
    buildingGroup.add(centerGroundWall);

    const mainDoor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.1, 0.52), windowGlassMat);
    mainDoor.position.set(0, 0.6 + 1.55, -0.35);
    buildingGroup.add(mainDoor);

    // Balcony & Balustrade Level 2
    const balconyFloor = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 1.2, 0.35, 2.2), trimMat);
    balconyFloor.position.set(0, 5.5, 0.3);
    buildingGroup.add(balconyFloor);

    for (let bx = -centerWidth / 2; bx <= centerWidth / 2; bx += 0.55) {
      const baluster = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.85, 8), trimMat);
      baluster.position.set(bx, 6.05, 1.25);
      buildingGroup.add(baluster);
    }
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 1.2, 0.14, 0.22), trimMat);
    topRail.position.set(0, 6.52, 1.25);
    buildingGroup.add(topRail);

    // Center Back Wall & Windows
    const centerBackWall = new THREE.Mesh(new THREE.BoxGeometry(centerWidth, 8.2, 0.6), stoneMat);
    centerBackWall.position.set(0, 9.6, -0.4);
    buildingGroup.add(centerBackWall);

    for (let i = 0; i < archCount; i++) {
      const cx = -centerWidth / 2 + (i + 0.5) * archSpan;
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.3, 0.2), windowGlassMat);
      win.position.set(cx, 7.6, -0.08);
      buildingGroup.add(win);

      const oculus = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 16), windowGlassMat);
      oculus.rotation.x = Math.PI / 2;
      oculus.position.set(cx, 9.6, -0.08);
      buildingGroup.add(oculus);

      if (i < archCount - 1) {
        const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7.6, 0.45), trimMat);
        pilaster.position.set(cx + archSpan / 2, 9.5, -0.05);
        buildingGroup.add(pilaster);
      }
    }

    // Wings (Left & Right)
    [-21, 21].forEach((wingX) => {
      const wingW = 14;
      const wingD = 12;

      for (let wx = wingX - wingW / 2 + 0.6; wx <= wingX + wingW / 2 - 0.5; wx += 2.55) {
        const wPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, arcadeHeight, 1.1), stoneMat);
        wPillar.position.set(wx, 0.6 + arcadeHeight / 2, 0.6);
        buildingGroup.add(wPillar);
      }

      const wingGroundWall = new THREE.Mesh(new THREE.BoxGeometry(wingW, arcadeHeight, 0.45), stoneMat);
      wingGroundWall.position.set(wingX, 0.6 + arcadeHeight / 2, 0.15);
      wingGroundWall.castShadow = true;
      wingGroundWall.receiveShadow = true;
      buildingGroup.add(wingGroundWall);

      const wingFrontWall = new THREE.Mesh(new THREE.BoxGeometry(wingW, 9.2, 0.6), stoneMat);
      wingFrontWall.position.set(wingX, 9.4, 0.5);
      buildingGroup.add(wingFrontWall);

      const wingBackWall = new THREE.Mesh(new THREE.BoxGeometry(wingW, 13.4, 0.6), stoneMat);
      wingBackWall.position.set(wingX, 7.3, -10.5);
      buildingGroup.add(wingBackWall);

      const outerSideX = wingX < 0 ? wingX - wingW / 2 : wingX + wingW / 2;
      const wingSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 13.4, wingD), stoneMat);
      wingSideWall.position.set(outerSideX, 7.3, -5.0);
      buildingGroup.add(wingSideWall);

      // Window grid (5x5)
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const gx = wingX - 4.8 + col * 2.4;
          const gy = 6.2 + row * 1.45;
          const wPane = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.15), windowGlassMat);
          wPane.position.set(gx, gy, 0.82);
          buildingGroup.add(wPane);
        }
      }

      const wingCornice = new THREE.Mesh(new THREE.BoxGeometry(wingW + 1.4, 0.85, wingD + 1.4), trimMat);
      wingCornice.position.set(wingX, 14.3, -5.0);
      buildingGroup.add(wingCornice);
    });

    const centerRoof = new THREE.Mesh(new THREE.BoxGeometry(centerWidth + 0.5, 0.8, 11.5), roofMat);
    centerRoof.position.set(0, 13.8, -5.2);
    buildingGroup.add(centerRoof);

    const mainBackWall = new THREE.Mesh(new THREE.BoxGeometry(centerWidth, 13.4, 0.6), stoneMat);
    mainBackWall.position.set(0, 7.3, -10.5);
    buildingGroup.add(mainBackWall);

    scene.add(buildingGroup);

    // 5. Interior Rooms (`buildInteriorRooms`)
    const interiorGroup = new THREE.Group();
    const floorSlabMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.85 });
    const carpetMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.85 });
    const machineMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.4, metalness: 0.5 });
    const holoMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
    t.allMaterials.push(floorSlabMat, goldMat, carpetMat, machineMat);

    // Floor slabs (Basement, Lt 1, Lt 2, Lt 3)
    [-3.3, 0.6, 4.8, 8.8].forEach((fy) => {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(54, 0.25, 10.2), floorSlabMat);
      slab.position.set(0, fy, -5.2);
      slab.receiveShadow = true;
      interiorGroup.add(slab);
    });

    // Vault (Gold Bullion Stacks)
    const vaultRoom = new THREE.Group();
    vaultRoom.position.set(0, -3.15, -6.5);
    for (let gx = -4; gx <= 4; gx += 2.0) {
      for (let gz = -1.5; gz <= 1.5; gz += 1.5) {
        const goldStack = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 0.8), goldMat);
        goldStack.position.set(gx, 0.38, gz);
        vaultRoom.add(goldStack);
      }
    }
    interiorGroup.add(vaultRoom);

    // Main Lobby (Red Carpet)
    const redCarpet = new THREE.Mesh(new THREE.BoxGeometry(6, 0.05, 8), carpetMat);
    redCarpet.position.set(0, 0.75, -4.5);
    interiorGroup.add(redCarpet);

    // Printing Hall
    for (let mx = -24; mx <= -18; mx += 3) {
      const printer = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.5, 3.2), machineMat);
      printer.position.set(mx, 5.65, -5.0);
      interiorGroup.add(printer);
    }

    // Strategy Room (Level 3)
    const strategyRoom = new THREE.Group();
    strategyRoom.position.set(21, 8.95, -5.0);
    const table = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.85, 20), floorSlabMat);
    table.position.y = 0.42;
    strategyRoom.add(table);

    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 0.65), floorSlabMat);
    chairSeat.position.set(-2.2, 0.48, 0);
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.75, 0.65), floorSlabMat);
    chairBack.position.set(-2.48, 0.85, 0);
    const chairLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.48, 10), floorSlabMat);
    chairLeg.position.set(-2.2, 0.24, 0);
    strategyRoom.add(chairSeat, chairBack, chairLeg);

    const holoModel = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 1.2), holoMat);
    holoModel.position.y = 1.35;
    strategyRoom.add(holoModel);
    interiorGroup.add(strategyRoom);
    scene.add(interiorGroup);

    // 6. Gundam Aerial Mecha Hangar Basement (`buildRobotBasement`)
    const robotHangarGroup = new THREE.Group();
    robotHangarGroup.position.set(-18, -3.3, -5.5);
    robotHangarGroup.visible = false;
    t.robotHangarGroup = robotHangarGroup;

    const hangarSteel = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.8 });
    const bayLightMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    t.allMaterials.push(hangarSteel);

    const hangarFloor = new THREE.Mesh(new THREE.BoxGeometry(16, 0.3, 8.5), hangarSteel);
    hangarFloor.position.y = -0.15;
    const hangarBackWall = new THREE.Mesh(new THREE.BoxGeometry(16, 3.4, 0.4), hangarSteel);
    hangarBackWall.position.set(0, 1.7, -4.0);
    robotHangarGroup.add(hangarFloor, hangarBackWall);

    function createRobotPrototype() {
      const robot = new THREE.Group();
      const whiteArmor = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.2 });
      const blueArmor = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.3 });
      const redAccent = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4, metalness: 0.2 });
      const yellowV = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.5 });
      const darkFrame = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.7 });
      const visorGlow = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      t.allMaterials.push(whiteArmor, blueArmor, redAccent, yellowV, darkFrame);

      [-0.22, 0.22].forEach((lx) => {
        const leg = new THREE.Group();
        leg.position.set(lx, 0, 0);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.38), redAccent);
        foot.position.set(0, 0.06, 0.05);
        const ankleGuard = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.24), whiteArmor);
        ankleGuard.position.set(0, 0.16, 0.02);
        const shin = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.58, 0.24), whiteArmor);
        shin.position.set(0, 0.48, -0.02);
        const knee = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.22), darkFrame);
        knee.position.set(0, 0.82, 0.03);
        const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.54, 0.26), whiteArmor);
        thigh.position.set(0, 1.14, 0);
        leg.add(foot, ankleGuard, shin, knee, thigh);
        robot.add(leg);
      });

      const waist = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.32), whiteArmor);
      waist.position.set(0, 1.48, 0);
      const waistRed = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.34), redAccent);
      waistRed.position.set(0, 1.56, 0);
      robot.add(waist, waistRed);

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.52, 0.36), blueArmor);
      torso.position.set(0, 1.86, 0);
      const chestV = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.39), yellowV);
      chestV.position.set(0, 1.9, 0.02);
      const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.22), whiteArmor);
      backpack.position.set(0, 1.9, -0.25);

      const saberHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), whiteArmor);
      saberHilt.position.set(0.16, 2.22, -0.28);
      saberHilt.rotation.z = -0.15;
      robot.add(torso, chestV, backpack, saberHilt);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.28), whiteArmor);
      head.position.set(0, 2.28, 0.02);
      const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.04), visorGlow);
      eyes.position.set(0, 2.28, 0.15);
      const chin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.06), redAccent);
      chin.position.set(0, 2.18, 0.14);

      [[-0.08, 0.18], [0.08, -0.18]].forEach(([hx, rz]) => {
        const hornMain = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.38, 0.05), whiteArmor);
        hornMain.position.set(hx, 2.52, 0.08);
        hornMain.rotation.z = rz;
        const hornSide = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.24, 0.04), whiteArmor);
        hornSide.position.set(hx * 1.8, 2.42, 0.1);
        hornSide.rotation.z = rz * 2.6;
        robot.add(hornMain, hornSide);
      });
      robot.add(head, eyes, chin);

      const rightArm = new THREE.Group();
      rightArm.position.set(-0.38, 2.02, 0);
      const rShoulder = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.26), whiteArmor);
      const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.14), darkFrame);
      rUpper.position.y = -0.25;
      const rForearm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.18), whiteArmor);
      rForearm.position.y = -0.58;
      const rifle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.78), darkFrame);
      rifle.position.set(0, -0.74, 0.24);
      rifle.rotation.x = 0.25;
      rightArm.add(rShoulder, rUpper, rForearm, rifle);
      robot.add(rightArm);

      const leftArm = new THREE.Group();
      leftArm.position.set(0.38, 2.02, 0);
      const lShoulder = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.26), whiteArmor);
      const lUpper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.14), darkFrame);
      lUpper.position.y = -0.25;
      const lForearm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.18), whiteArmor);
      lForearm.position.y = -0.58;

      const shieldGroup = new THREE.Group();
      shieldGroup.position.set(0.14, -0.55, 0.08);
      shieldGroup.rotation.y = Math.PI / 2 - 0.25;
      const shieldCore = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.05, 0.07), whiteArmor);
      const shieldBlueTrim = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.76, 0.05), blueArmor);
      const shieldGoldAccent = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.09), yellowV);
      shieldGoldAccent.position.y = 0.22;
      shieldGroup.add(shieldCore, shieldBlueTrim, shieldGoldAccent);
      leftArm.add(lShoulder, lUpper, lForearm, shieldGroup);
      robot.add(leftArm);

      return robot;
    }

    const robotProto = createRobotPrototype();
    const cols = [-5.6, -2.8, 0, 2.8, 5.6];
    const rows = [-2.4, 0.4];

    rows.forEach((rz) => {
      cols.forEach((rx) => {
        const unit = robotProto.clone();
        unit.position.set(rx, 0, rz);
        robotHangarGroup.add(unit);

        const dockStrip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 1.1), bayLightMat);
        dockStrip.position.set(rx, 0.02, rz);
        robotHangarGroup.add(dockStrip);
      });
    });
    scene.add(robotHangarGroup);

    // 7. Interactive 3D Room Hotspots (`buildRoomHotspots`)
    const hotspotGroup = new THREE.Group();
    Object.keys(ROOMS).forEach((key) => {
      const room = ROOMS[key];
      const markerGeo = new THREE.OctahedronGeometry(0.55, 0);
      const markerMat = new THREE.MeshBasicMaterial({ color: room.color });
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.copy(room.markerPos);
      marker.userData = { roomId: key };

      const ringGeo = new THREE.RingGeometry(0.7, 0.9, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: room.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(room.markerPos);

      hotspotGroup.add(marker, ring);
      t.hotspots.push({ marker, ring, baseY: room.markerPos.y });
    });
    scene.add(hotspotGroup);

    // 8. Animated Crowd Figures (`buildCrowdFigures`)
    const crowdGroup = new THREE.Group();

    function createFigurePrototype(hexColor) {
      const fig = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: hexColor, roughness: 0.4, metalness: 0.1 });
      t.allMaterials.push(mat);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), mat);
      head.position.y = 1.28;
      head.castShadow = true;

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.52, 14), mat);
      torso.position.y = 0.82;
      torso.castShadow = true;

      const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.44, 10), mat);
      leftArm.position.set(-0.23, 0.82, 0);
      leftArm.rotation.z = 0.14;

      const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.44, 10), mat);
      rightArm.position.set(0.23, 0.82, 0);
      rightArm.rotation.z = -0.14;

      const leftLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.54, 10), mat);
      leftLeg.position.set(-0.1, 0.28, 0);

      const rightLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.54, 10), mat);
      rightLeg.position.set(0.1, 0.28, 0);

      fig.add(head, torso, leftArm, rightArm, leftLeg, rightLeg);
      fig.userData = { leftArm, rightArm, leftLeg, rightLeg };
      return fig;
    }

    function spawnFigure(proto, x, y, z, isMoving, minX, maxX, minZ, maxZ) {
      const clone = proto.clone();
      clone.userData = {
        leftArm: clone.children[2],
        rightArm: clone.children[3],
        leftLeg: clone.children[4],
        rightLeg: clone.children[5],
      };
      clone.position.set(x, y, z);
      clone.rotation.y = Math.random() * Math.PI * 2;
      crowdGroup.add(clone);

      t.animatedFigures.push({
        mesh: clone,
        isMoving,
        speed: isMoving ? 0.015 + Math.random() * 0.012 : 0,
        phase: Math.random() * Math.PI * 2,
        bounds: { minX, maxX, minZ, maxZ },
      });
    }

    const redRobberProto = createFigurePrototype(0xdc2626);
    const blueHostageProto = createFigurePrototype(0x2563eb);
    const orangePoliceProto = createFigurePrototype(0xf97316);

    // 8A. Top Strategy Room (Level 3): 2 Robbers (1 Standing + 1 Sitting)
    const topStanding = redRobberProto.clone();
    topStanding.position.set(23.1, 8.95, -5.0);
    topStanding.rotation.y = -Math.PI / 2;
    crowdGroup.add(topStanding);

    const topSitting = redRobberProto.clone();
    topSitting.position.set(18.85, 8.75, -5.0);
    topSitting.rotation.y = Math.PI / 2;
    topSitting.children[2].rotation.x = -0.55;
    topSitting.children[3].rotation.x = -0.55;
    topSitting.children[4].rotation.x = -Math.PI / 2.2;
    topSitting.children[4].position.set(-0.1, 0.68, 0.22);
    topSitting.children[5].rotation.x = -Math.PI / 2.2;
    topSitting.children[5].position.set(0.1, 0.68, 0.22);
    crowdGroup.add(topSitting);

    // 8B. Vault Basement: 1 Patrolling Robber + 14 Hostages
    spawnFigure(redRobberProto, 0.0, -3.15, -2.8, true, -7.5, 7.5, -8.0, -2.3);
    for (let i = 0; i < 14; i++) {
      const hx = -6.5 + (i % 7) * 2.1;
      const hz = -3.2 - Math.floor(i / 7) * 1.4;
      spawnFigure(blueHostageProto, hx, -3.15, hz, false, 0, 0, 0, 0);
    }

    // 8C. Level 1 Right Wing: 4 Patrolling Robbers + 8 Hostages
    spawnFigure(redRobberProto, 16.5, 0.72, -3.5, true, 14.5, 26, -8.0, -2.0);
    spawnFigure(redRobberProto, 19.5, 0.72, -6.5, true, 14.5, 26, -8.0, -2.0);
    spawnFigure(redRobberProto, 22.5, 0.72, -3.5, true, 14.5, 26, -8.0, -2.0);
    spawnFigure(redRobberProto, 25.0, 0.72, -6.5, true, 14.5, 26, -8.0, -2.0);

    for (let j = 0; j < 8; j++) {
      const bx = 16.5 + (j % 4) * 2.2;
      const bz = -4.5 - Math.floor(j / 4) * 1.3;
      spawnFigure(blueHostageProto, bx, 0.72, bz, false, 0, 0, 0, 0);
    }

    // 8D. Barricade Police (12 Officers: hanya 3 yang berpatroli aktif, 9 lainnya berdiri diam berjaga di barikade)
    const orangeSpots = [
      [-5.5, 20.2], [-3.8, 19.8], [-2.0, 20.5], [0.2, 20.1],
      [2.1, 20.4], [4.0, 19.9], [5.8, 20.6], [-1.2, 24.5],
      [1.5, 24.8], [3.6, 24.2], [-5.2, 23.8], [6.2, 23.5],
    ];
    orangeSpots.forEach(([ox, oz], idx) => {
      // Hanya 3 polisi yang patroli (bergerak), sisanya diam berjaga di barikade
      const isMoving = idx === 1 || idx === 5 || idx === 9;
      spawnFigure(orangePoliceProto, ox, 0.08, oz, isMoving, ox - 1.2, ox + 1.2, oz - 1.0, oz + 1.0);
    });

    scene.add(crowdGroup);

    // 9. Interactive Controls Setup (Drag to Orbit, Pan, Wheel Zoom, Raycast Marker Clicks)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isDragging = false;
    let isPanning = false;
    let prevMouse = { x: 0, y: 0 };
    let downPos = { x: 0, y: 0 };

    const domElement = renderer.domElement;

    const onPointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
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
        t.targetSpherical.phi = Math.max(0.15, Math.min(Math.PI / 2 - 0.02, t.targetSpherical.phi - dy * 0.006));
      } else if (isPanning) {
        t.targetLookAt.x -= dx * 0.03;
        t.targetLookAt.y += dy * 0.03;
      }
    };

    const onPointerUp = (e) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist < 6) {
        const rect = domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);

        const markerMeshes = t.hotspots.map((h) => h.marker);
        const hits = raycaster.intersectObjects(markerMeshes);
        if (hits.length > 0 && hits[0].object.userData.roomId) {
          enterRoom(hits[0].object.userData.roomId);
        }
      }
      isDragging = false;
      isPanning = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      t.targetSpherical.radius = Math.max(6, Math.min(95, t.targetSpherical.radius + e.deltaY * 0.03));
    };

    const onContextMenu = (e) => e.preventDefault();

    domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domElement.addEventListener("wheel", onWheel, { passive: false });
    domElement.addEventListener("contextmenu", onContextMenu);

    // 10. Main Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = performance.now() * 0.003;

      // Camera Smooth Interpolation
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

      // 3D Hotspot markers animation
      t.hotspots.forEach((h, idx) => {
        h.marker.rotation.y += 0.03;
        h.marker.position.y = h.baseY + Math.sin(time + idx) * 0.14;
        h.ring.lookAt(camera.position);
      });

      // Police Sirens Alternating Blink
      const sirenBlink = Math.sin(time * 4) > 0;
      t.policeSirens.forEach((s) => {
        s.red.visible = sirenBlink;
        s.blue.visible = !sirenBlink;
      });

      // Walking Figures Leg & Arm Swing Animation
      t.animatedFigures.forEach((figObj) => {
        if (!figObj.isMoving) return;

        const m = figObj.mesh;
        const dirX = Math.sin(m.rotation.y);
        const dirZ = Math.cos(m.rotation.y);

        m.position.x += dirX * figObj.speed;
        m.position.z += dirZ * figObj.speed;

        // Bounce patrol limits
        if (
          m.position.x < figObj.bounds.minX ||
          m.position.x > figObj.bounds.maxX ||
          m.position.z < figObj.bounds.minZ ||
          m.position.z > figObj.bounds.maxZ
        ) {
          m.rotation.y += Math.PI * (0.75 + Math.random() * 0.5);
          m.position.x = Math.max(figObj.bounds.minX, Math.min(figObj.bounds.maxX, m.position.x));
          m.position.z = Math.max(figObj.bounds.minZ, Math.min(figObj.bounds.maxZ, m.position.z));
        }

        const swing = Math.sin(time * 3.5 + figObj.phase) * 0.45;
        if (m.userData.leftLeg) m.userData.leftLeg.rotation.x = swing;
        if (m.userData.rightLeg) m.userData.rightLeg.rotation.x = -swing;
        if (m.userData.leftArm) m.userData.leftArm.rotation.x = -swing * 0.7;
        if (m.userData.rightArm) m.userData.rightArm.rotation.x = swing * 0.7;
      });

      renderer.render(scene, camera);
    };
    animate();

    // 11. Handle Resizing
    const handleResize = () => {
      if (!holder) return;
      const w = holder.clientWidth || 800;
      const h = holder.clientHeight || 560;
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
  }, [enterRoom]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl overflow-hidden border-2 border-[#A71920]/60 shadow-[0_30px_90px_rgba(0,0,0,0.95)] mb-10 sm:mb-12 transition-all flex flex-col bg-[#060608] ${
        isFullscreen
          ? "fixed inset-0 z-50 rounded-none border-none mb-0 h-screen"
          : "sm:block sm:h-[680px] lg:h-[740px]"
      }`}
    >
      {/* Top Left Header & Figure Legend (Stacked on mobile, floating overlay on sm+) */}
      <div className="sm:absolute sm:top-4 sm:left-4 z-20 bg-[#0e0f14]/95 sm:bg-[#0e0f14]/85 backdrop-blur-md sm:rounded-2xl p-3.5 sm:p-4 text-white sm:max-w-sm shadow-2xl border-b sm:border border-white/15 pointer-events-auto order-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-[11px] font-semibold tracking-widest uppercase text-neutral-400">
            SIMULASI ARSITEKTUR & KERUMUNAN 3D
          </span>
        </div>
        <h2 className="text-sm sm:text-base font-bold tracking-tight text-white">
          Royal Mint of Spain (La Casa de Papel)
        </h2>
        <p className="text-[11px] text-neutral-300 mt-1 leading-relaxed">
          Aktifkan <strong>Mode X-Ray</strong> untuk melihat pergerakan perampok & tawanan di dalam lantai gedung, atau klik ruangan untuk masuk.
        </p>

        {/* Legend: 3 Figure Roles */}
        <div className="flex flex-wrap items-center gap-3 mt-2.5 pt-2 border-t border-white/10 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-600 border border-red-300 inline-block shadow" />
            <span className="text-neutral-200 font-medium">Perampok (Merah)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-500 border border-blue-200 inline-block shadow" />
            <span className="text-neutral-200 font-medium">Tawanan (Biru)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-orange-500 border border-orange-200 inline-block shadow" />
            <span className="text-neutral-200 font-medium">Polisi (Oranye)</span>
          </div>
        </div>
      </div>

      {/* Top Center Room Banner (Active when inside room) */}
      {activeRoom && (
        <div className="sm:absolute sm:top-4 sm:left-1/2 sm:-translate-x-1/2 z-20 bg-[#0e0f14]/95 sm:bg-[#0e0f14]/90 backdrop-blur-md sm:rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 text-white shadow-2xl border-b sm:border border-amber-400/50 flex items-center justify-between gap-3 sm:gap-4 sm:max-w-lg pointer-events-auto animate-fade-in order-2">
          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold flex items-center gap-1.5">
              <Radio className="w-3 h-3 animate-pulse text-amber-400 shrink-0" />
              KAMERA INTERIOR AKTIF // {activeRoom.icon}
            </span>
            <h3 className="text-xs sm:text-base font-bold text-white mt-0.5 truncate">{activeRoom.title}</h3>
            <p className="text-[11px] text-neutral-300 leading-relaxed mt-0.5 hidden sm:block">{activeRoom.desc}</p>
          </div>
          <button
            onClick={exitRoomView}
            type="button"
            className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-[11px] sm:text-xs px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl transition cursor-pointer shrink-0 shadow-lg"
          >
            Keluar
          </button>
        </div>
      )}

      {/* 3D WebGL Canvas Mount Container (Unobstructed on mobile) */}
      <div
        ref={canvasHolderRef}
        onMouseEnter={() => setCursorState?.("default")}
        className={`w-full cursor-grab active:cursor-grabbing bg-[#060608] order-3 ${
          isFullscreen ? "flex-1 sm:h-full" : "h-[320px] sm:h-full"
        }`}
      />

      {/* Bottom Right Control Panel (Stacked on mobile, floating overlay on sm+) */}
      <div className="sm:absolute sm:bottom-4 sm:right-4 sm:w-84 z-20 bg-[#0e0f14]/95 sm:bg-[#0e0f14]/88 backdrop-blur-md sm:rounded-2xl p-3.5 sm:p-4 text-white shadow-2xl border-t sm:border border-white/15 pointer-events-auto order-4">
        {/* X-Ray Mode Switch */}
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/10">
          <div>
            <span className="text-xs font-bold tracking-wide text-cyan-300 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-cyan-400" />
              Mode X-Ray (Tembus Pandang)
            </span>
            <span className="text-[10px] text-neutral-400 block">
              Lihat interior lantai & pergerakan figur
            </span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={isXrayMode}
              onChange={toggleXray}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-neutral-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500" />
          </label>
        </div>

        {/* Room Access Buttons */}
        <div className="mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1.5">
            Masuk ke Ruangan Utama:
          </span>
          <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
            <button
              onClick={() => enterRoom("vault")}
              type="button"
              className={`py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
                activeRoom?.name === "vault"
                  ? "bg-amber-500/40 border-amber-400 text-amber-100"
                  : "bg-amber-500/20 hover:bg-amber-500/35 border-amber-400/30 text-amber-200"
              }`}
            >
              <span>🪙</span> Brankas Emas
            </button>
            <button
              onClick={() => enterRoom("lobby")}
              type="button"
              className={`py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
                activeRoom?.name === "lobby"
                  ? "bg-cyan-500/40 border-cyan-400 text-cyan-100"
                  : "bg-cyan-500/20 hover:bg-cyan-500/35 border-cyan-400/30 text-cyan-200"
              }`}
            >
              <span>🏛️</span> Lobi Utama
            </button>
            <button
              onClick={() => enterRoom("printing")}
              type="button"
              className={`py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
                activeRoom?.name === "printing"
                  ? "bg-emerald-500/40 border-emerald-400 text-emerald-100"
                  : "bg-emerald-500/20 hover:bg-emerald-500/35 border-emerald-400/30 text-emerald-200"
              }`}
            >
              <span>💵</span> Mesin Cetak
            </button>
            <button
              onClick={() => enterRoom("office")}
              type="button"
              className={`py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center gap-1.5 border ${
                activeRoom?.name === "office"
                  ? "bg-purple-500/40 border-purple-400 text-purple-100"
                  : "bg-purple-500/20 hover:bg-purple-500/35 border-purple-400/30 text-purple-200"
              }`}
            >
              <span>🎯</span> Ruang Strategi
            </button>
            <button
              onClick={() => enterRoom("robotBasement")}
              type="button"
              className={`col-span-2 py-1.5 px-2.5 rounded-xl transition cursor-pointer text-left flex items-center justify-between font-semibold border ${
                activeRoom?.name === "robotBasement"
                  ? "bg-rose-500/45 border-rose-400 text-rose-100"
                  : "bg-rose-500/25 hover:bg-rose-500/40 border-rose-400/40 text-rose-200"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span>🤖</span> Hangar Robot (Basement Rahasia)
              </span>
              <span className="text-[10px] bg-rose-500/40 px-1.5 py-0.5 rounded text-white">
                {activeRoom?.name === "robotBasement" ? "Aktif" : "Klik Buka"}
              </span>
            </button>
          </div>
        </div>

        {/* Camera Presets & Wireframe */}
        <div className="flex items-center justify-between gap-1.5 mb-2.5">
          <button
            onClick={() => setCameraPreset("front")}
            type="button"
            className="flex-1 bg-white/10 hover:bg-white/20 text-[11px] font-medium py-1.5 px-2 rounded-lg transition cursor-pointer text-center"
          >
            Depan
          </button>
          <button
            onClick={() => setCameraPreset("angle")}
            type="button"
            className="flex-1 bg-white/10 hover:bg-white/20 text-[11px] font-medium py-1.5 px-2 rounded-lg transition cursor-pointer text-center"
          >
            Sudut 3D
          </button>
          <button
            onClick={() => setCameraPreset("police")}
            type="button"
            className="flex-1 bg-white/10 hover:bg-white/20 text-[11px] font-medium py-1.5 px-2 rounded-lg transition cursor-pointer text-center"
          >
            Barikade
          </button>
          <button
            onClick={toggleWireframe}
            type="button"
            className={`text-[11px] font-medium py-1.5 px-2.5 rounded-lg transition cursor-pointer ${
              isWireframe ? "bg-amber-500 text-black font-bold" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            Rangka
          </button>
        </div>

        {/* Sunlight Angle Slider */}
        <div className="pt-1">
          <div className="flex justify-between text-[10px] text-neutral-400 mb-1">
            <span className="flex items-center gap-1">
              <Sun className="w-3 h-3 text-amber-400" />
              Sudut Cahaya Matahari
            </span>
            <span className="font-mono text-neutral-200">{sunAngle}°</span>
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

      {/* Top Right Fullscreen & Help Toggle */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2 pointer-events-auto">
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          type="button"
          title={isFullscreen ? "Keluar Layar Penuh" : "Mode Layar Penuh 3D"}
          className="p-2.5 rounded-xl bg-[#0e0f14]/85 backdrop-blur-md text-white border border-white/20 hover:border-[#A71920] transition cursor-pointer shadow-lg"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

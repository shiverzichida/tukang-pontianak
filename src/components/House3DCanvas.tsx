"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RotateCw, RotateCcw, Eye, Layers } from "lucide-react";
import {
  generateFloorPlanRooms,
  type BuildPackage,
  type HouseStyle,
  type RoomRect,
  type SoilType,
} from "@/lib/simulatorData";

interface House3DCanvasProps {
  width: number;
  length: number;
  landWidth: number;
  landLength: number;
  bedrooms: number;
  bathrooms: number;
  floors: 1 | 2;
  soilType: SoilType;
  houseStyle: HouseStyle;
  pkg: BuildPackage;
}

export default function House3DCanvas({
  width,
  length,
  landWidth,
  landLength,
  bedrooms,
  bathrooms,
  floors,
  soilType,
  houseStyle,
  pkg,
}: House3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const houseGroupRef = useRef<THREE.Group | null>(null);

  const [autoRotate, setAutoRotate] = useState(true);
  const [xrayGround, setXrayGround] = useState(true);
  const [showWalls, setShowWalls] = useState(true);
  const [showRoof, setShowRoof] = useState(true);

  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Initialize Three.js scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#EEF2EC");

    const w = container.clientWidth || 600;
    const h = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 200);
    camera.position.set(13, 10, 14);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.0;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.minDistance = 6;
    controls.maxDistance = 40;
    controlsRef.current = controls;

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfffaf0, 1.15);
    dirLight.position.set(12, 20, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45);
    fillLight.position.set(-10, 8, -10);
    scene.add(fillLight);

    const houseGroup = new THREE.Group();
    scene.add(houseGroup);
    houseGroupRef.current = houseGroup;

    // ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (cw > 0 && ch > 0) {
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch);
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Rebuild 3D geometry when parameters change
  useEffect(() => {
    const group = houseGroupRef.current;
    if (!group) return;

    // Dispose old children
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }

    // Materials
    const landMat = new THREE.MeshStandardMaterial({
      color: soilType === "gambut" ? "#5C4033" : "#7C8B6E",
      transparent: xrayGround,
      opacity: xrayGround ? 0.35 : 0.95,
      roughness: 0.9,
    });
    const cerucukMat = new THREE.MeshStandardMaterial({
      color: "#8B5A2B",
      roughness: 0.85,
    });
    const concreteMat = new THREE.MeshStandardMaterial({
      color: "#94A3B8",
      roughness: 0.75,
    });
    const sloofMat = new THREE.MeshStandardMaterial({
      color: "#64748B",
      roughness: 0.7,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color:
        houseStyle === "minimalis"
          ? "#F8FAFC"
          : houseStyle === "tropis_japanese"
            ? "#FAF6EE"
            : "#FFFDF7",
      roughness: 0.8,
      transparent: true,
      opacity: 0.92,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color:
        houseStyle === "minimalis"
          ? "#1E293B"
          : houseStyle === "tropis_japanese"
            ? "#8B5A2B"
            : "#C8A253",
      roughness: 0.55,
    });
    const roofMat = new THREE.MeshStandardMaterial({
      color:
        houseStyle === "minimalis"
          ? "#334155"
          : houseStyle === "tropis_japanese"
            ? "#7C3F23"
            : "#27313F",
      roughness: 0.55,
    });

    // 1. Land Plane (Kavling)
    const lw = Math.max(landWidth, width + 1);
    const ll = Math.max(landLength, length + 1);
    const landGeo = new THREE.BoxGeometry(lw, 0.12, ll);
    const landMesh = new THREE.Mesh(landGeo, landMat);
    landMesh.position.set(0, -0.06, 0);
    landMesh.receiveShadow = true;
    group.add(landMesh);

    // Land Border Grid
    const borderGeo = new THREE.EdgesGeometry(landGeo);
    const borderMat = new THREE.LineBasicMaterial({ color: "#073F32" });
    const borderLines = new THREE.LineSegments(borderGeo, borderMat);
    borderLines.position.copy(landMesh.position);
    group.add(borderLines);

    // 2. Foundation Points Grid (Cerucuk + Tapak Cakar Ayam)
    const colsX = Math.max(3, Math.ceil(width / 3) + 1);
    const colsZ = Math.max(3, Math.ceil(length / 3) + 1);
    const cerucukLen = soilType === "gambut" ? 3.2 : 1.6;
    const cerucukCount = soilType === "gambut" ? (floors === 2 ? 9 : 6) : 2;
    const tapakW = soilType === "gambut" ? (floors === 2 ? 1.05 : 0.85) : 0.7;

    const cerucukGeo = new THREE.CylinderGeometry(0.055, 0.045, cerucukLen, 8);
    const tapakGeo = new THREE.BoxGeometry(tapakW, 0.24, tapakW);
    const colGeo = new THREE.BoxGeometry(0.22, 3.0 * floors, 0.22);

    const offsets =
      cerucukCount >= 9
        ? [
            [-0.28, -0.28],
            [0, -0.28],
            [0.28, -0.28],
            [-0.28, 0],
            [0, 0],
            [0.28, 0],
            [-0.28, 0.28],
            [0, 0.28],
            [0.28, 0.28],
          ]
        : cerucukCount >= 6
          ? [
              [-0.22, -0.2],
              [0.22, -0.2],
              [-0.22, 0],
              [0.22, 0],
              [-0.22, 0.2],
              [0.22, 0.2],
            ]
          : [
              [-0.14, 0],
              [0.14, 0],
            ];

    for (let ix = 0; ix < colsX; ix++) {
      for (let iz = 0; iz < colsZ; iz++) {
        const px = -width / 2 + (ix * width) / (colsX - 1);
        const pz = -length / 2 + (iz * length) / (colsZ - 1);

        // Tapak cakar ayam below ground
        const tapak = new THREE.Mesh(tapakGeo, concreteMat);
        tapak.position.set(px, -0.35, pz);
        group.add(tapak);

        // Cerucuk piles below tapak
        for (const [ox, oz] of offsets) {
          const pile = new THREE.Mesh(cerucukGeo, cerucukMat);
          pile.position.set(px + ox, -0.45 - cerucukLen / 2, pz + oz);
          group.add(pile);
        }

        // Columns for struktur / siap_huni
        if (pkg !== "pondasi") {
          const isCornerOrPerimeter =
            ix === 0 || ix === colsX - 1 || iz === 0 || iz === colsZ - 1;
          if (isCornerOrPerimeter) {
            const col = new THREE.Mesh(colGeo, trimMat);
            col.position.set(px, (3.0 * floors) / 2, pz);
            col.castShadow = true;
            group.add(col);
          }
        }
      }
    }

    // 3. Sloof Perimeter + Center Cross Beams
    const sloofH = 0.26;
    const sloofW = 0.18;
    const hBeamGeo = new THREE.BoxGeometry(width + sloofW, sloofH, sloofW);
    const vBeamGeo = new THREE.BoxGeometry(sloofW, sloofH, length + sloofW);

    const frontSloof = new THREE.Mesh(hBeamGeo, sloofMat);
    frontSloof.position.set(0, 0.05, length / 2);
    group.add(frontSloof);

    const backSloof = new THREE.Mesh(hBeamGeo, sloofMat);
    backSloof.position.set(0, 0.05, -length / 2);
    group.add(backSloof);

    const midSloofX = new THREE.Mesh(hBeamGeo, sloofMat);
    midSloofX.position.set(0, 0.05, 0);
    group.add(midSloofX);

    const leftSloof = new THREE.Mesh(vBeamGeo, sloofMat);
    leftSloof.position.set(-width / 2, 0.05, 0);
    group.add(leftSloof);

    const rightSloof = new THREE.Mesh(vBeamGeo, sloofMat);
    rightSloof.position.set(width / 2, 0.05, 0);
    group.add(rightSloof);

    const midSloofZ = new THREE.Mesh(vBeamGeo, sloofMat);
    midSloofZ.position.set(0, 0.05, 0);
    group.add(midSloofZ);

    // 4. Walls & Floor Slab (when pkg !== "pondasi" and showWalls)
    if (pkg !== "pondasi" && showWalls) {
      const wallH = 3.0 * floors;
      const wallThick = 0.13;

      const fWallGeo = new THREE.BoxGeometry(width, wallH, wallThick);
      const sWallGeo = new THREE.BoxGeometry(wallThick, wallH, length);

      const backWall = new THREE.Mesh(fWallGeo, wallMat);
      backWall.position.set(0, wallH / 2 + 0.12, -length / 2);
      backWall.castShadow = true;
      group.add(backWall);

      const leftWall = new THREE.Mesh(sWallGeo, wallMat);
      leftWall.position.set(-width / 2, wallH / 2 + 0.12, 0);
      leftWall.castShadow = true;
      group.add(leftWall);

      const rightWall = new THREE.Mesh(sWallGeo, wallMat);
      rightWall.position.set(width / 2, wallH / 2 + 0.12, 0);
      rightWall.castShadow = true;
      group.add(rightWall);

      // Front wall lower/door opening look
      const frontLeft = new THREE.Mesh(
        new THREE.BoxGeometry(width * 0.35, wallH, wallThick),
        wallMat
      );
      frontLeft.position.set(-width * 0.325, wallH / 2 + 0.12, length / 2);
      group.add(frontLeft);

      const frontRight = new THREE.Mesh(
        new THREE.BoxGeometry(width * 0.35, wallH, wallThick),
        wallMat
      );
      frontRight.position.set(width * 0.325, wallH / 2 + 0.12, length / 2);
      group.add(frontRight);

      // Ring Balk
      const ringGeo = new THREE.BoxGeometry(width + 0.2, 0.2, length + 0.2);
      const ringSlab = new THREE.Mesh(ringGeo, trimMat);
      ringSlab.position.set(0, wallH + 0.12, 0);
      group.add(ringSlab);
    }

    // 4b. Dynamic Interior Rooms (floor color tiles + interior partition walls)
    const rooms = generateFloorPlanRooms(width, length, bedrooms, bathrooms);
    const tileColors: Record<RoomRect["type"], string> = {
      bedroom: "#EFECE2",
      bathroom: "#BAE6FD",
      kitchen: "#FED7AA",
      living: "#F8FAFC",
    };

    for (const room of rooms) {
      const cx = -width / 2 + room.x + room.w / 2;
      const cz = -length / 2 + room.z + room.l / 2;

      const tileGeo = new THREE.BoxGeometry(
        Math.max(0.2, room.w - 0.1),
        0.04,
        Math.max(0.2, room.l - 0.1)
      );
      const tileMat = new THREE.MeshStandardMaterial({
        color: tileColors[room.type],
        roughness: 0.85,
      });
      const tileMesh = new THREE.Mesh(tileGeo, tileMat);
      tileMesh.position.set(cx, 0.14, cz);
      group.add(tileMesh);

      if (pkg !== "pondasi" && showWalls) {
        const partH = Math.min(2.6, 3.0 * floors - 0.2);
        const partThick = 0.08;
        // Draw inner edge partitions (avoid duplicating outer walls)
        if (room.x + room.w < width - 0.05) {
          const vPart = new THREE.Mesh(
            new THREE.BoxGeometry(partThick, partH, room.l),
            wallMat
          );
          vPart.position.set(-width / 2 + room.x + room.w, partH / 2 + 0.14, cz);
          group.add(vPart);
        }
        if (room.z + room.l < length - 0.05) {
          const hPart = new THREE.Mesh(
            new THREE.BoxGeometry(room.w, partH, partThick),
            wallMat
          );
          hPart.position.set(cx, partH / 2 + 0.14, -length / 2 + room.z + room.l);
          group.add(hPart);
        }
      }
    }

    // 4c. Architectural Style Facade Details (when pkg !== "pondasi" and showWalls)
    if (pkg !== "pondasi" && showWalls) {
      const wallH = 3.0 * floors;
      if (houseStyle === "minimalis") {
        // Sleek flat front canopy slab
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(width * 0.55, 0.14, 1.1),
          trimMat
        );
        canopy.position.set(0, 2.7, length / 2 + 0.55);
        group.add(canopy);
      } else if (houseStyle === "tropis_japanese") {
        // Warm wooden vertical louvers (kisi-kisi kayu) on front facade
        const slatGeo = new THREE.BoxGeometry(0.08, wallH * 0.85, 0.12);
        const slatCount = Math.max(4, Math.floor(width / 0.6));
        for (let i = 0; i < slatCount; i++) {
          const sx = -width * 0.42 + (i * (width * 0.25)) / Math.max(1, slatCount - 1);
          const slat = new THREE.Mesh(slatGeo, trimMat);
          slat.position.set(sx, (wallH * 0.85) / 2 + 0.25, length / 2 + 0.12);
          group.add(slat);
        }
      } else if (houseStyle === "klasik_mewah") {
        // Classical front pillars + cornice molding
        const pillarGeo = new THREE.CylinderGeometry(0.14, 0.16, wallH, 12);
        const pillarXs = [-width * 0.42, -width * 0.18, width * 0.18, width * 0.42];
        for (const px of pillarXs) {
          const pillar = new THREE.Mesh(pillarGeo, wallMat);
          pillar.position.set(px, wallH / 2 + 0.12, length / 2 + 0.45);
          group.add(pillar);
        }
        const cornice = new THREE.Mesh(
          new THREE.BoxGeometry(width + 0.4, 0.22, 1.0),
          trimMat
        );
        cornice.position.set(0, wallH + 0.15, length / 2 + 0.25);
        group.add(cornice);
      }
    }

    // 5. Roof (when pkg === "siap_huni" and showRoof)
    if (pkg === "siap_huni" && showRoof) {
      const roofBaseY = 3.0 * floors + 0.22;
      if (houseStyle === "minimalis") {
        // Modern monopitch / flat roof overhang with dark fascia
        const flatRoof = new THREE.Mesh(
          new THREE.BoxGeometry(width + 0.9, 0.35, length + 0.9),
          roofMat
        );
        flatRoof.position.set(0, roofBaseY + 0.25, 0);
        flatRoof.rotation.x = 0.06;
        flatRoof.castShadow = true;
        group.add(flatRoof);
      } else {
        const overhang = houseStyle === "tropis_japanese" ? 0.86 : 0.74;
        const height = houseStyle === "klasik_mewah" ? 2.6 : 2.1;
        const roofRadius = Math.max(width, length) * overhang;
        const roofGeo = new THREE.ConeGeometry(roofRadius, height, 4);
        const roof = new THREE.Mesh(roofGeo, roofMat);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set(
          width / Math.max(width, length),
          1,
          length / Math.max(width, length)
        );
        roof.position.set(0, roofBaseY + height / 2, 0);
        roof.castShadow = true;
        group.add(roof);
      }
    }
  }, [width, length, landWidth, landLength, bedrooms, bathrooms, floors, soilType, houseStyle, pkg, xrayGround, showWalls, showRoof]);

  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(13, 10, 14);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#073F32]/15 bg-white">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#073F32]/10 bg-[#F7F6F0] px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setXrayGround(!xrayGround)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
              xrayGround
                ? "bg-[#073F32] text-white"
                : "border border-[#073F32]/20 bg-white text-[#073F32]"
            }`}
          >
            <Eye className="h-4 w-4" />
            Lihat Pondasi Bawah Tanah
          </button>

          {pkg !== "pondasi" && (
            <button
              type="button"
              onClick={() => setShowWalls(!showWalls)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                showWalls
                  ? "bg-[#073F32]/15 text-[#073F32]"
                  : "border border-[#073F32]/20 bg-white text-[#073F32]/70"
              }`}
            >
              <Layers className="h-4 w-4" />
              Dinding
            </button>
          )}

          {pkg === "siap_huni" && (
            <button
              type="button"
              onClick={() => setShowRoof(!showRoof)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                showRoof
                  ? "bg-[#FF791C]/20 text-[#073F32]"
                  : "border border-[#073F32]/20 bg-white text-[#073F32]/70"
              }`}
            >
              Atap
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
              autoRotate
                ? "bg-[#FF791C] text-white"
                : "border border-[#073F32]/20 bg-white text-[#073F32]"
            }`}
          >
            <RotateCw className="h-4 w-4" />
            Putar
          </button>

          <button
            type="button"
            onClick={handleResetCamera}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#073F32]/20 bg-white px-3 py-2 text-xs font-bold text-[#073F32] hover:bg-[#073F32]/5"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      {/* 3D Viewport */}
      <div
        ref={containerRef}
        className="relative h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
      />

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[#073F32]/10 bg-white px-4 py-2.5 text-xs text-[#073F32]/80">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <span className="h-3 w-3 rounded-full bg-[#8B5A2B]" />
          Kayu Cerucuk ({soilType === "gambut" ? "Tanah Gambut" : "Tanah Keras"})
        </span>
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <span className="h-3 w-3 rounded-sm bg-[#94A3B8]" />
          Tapak Cakar Ayam &amp; Sloof Beton
        </span>
        <span className="ml-auto text-[11px] text-[#073F32]/60">
          Geser layar untuk putar 360° • Cubit / scroll untuk zoom
        </span>
      </div>
    </div>
  );
}

"use client";

import { generateFloorPlanRooms, type RoomRect } from "@/lib/simulatorData";

interface House2DPlanProps {
  width: number;
  length: number;
  landWidth: number;
  landLength: number;
  bedrooms: number;
  bathrooms: number;
}

const ROOM_FILL: Record<RoomRect["type"], string> = {
  bedroom: "#F7F6F0",
  bathroom: "#E0F2FE",
  kitchen: "#FFF7F0",
  living: "#FFFFFF",
};

export default function House2DPlan({
  width,
  length,
  landWidth,
  landLength,
  bedrooms,
  bathrooms,
}: House2DPlanProps) {
  const lw = Math.max(landWidth, width + 1);
  const ll = Math.max(landLength, length + 1);

  const svgW = 460;
  const svgH = 380;
  const pad = 34;

  const scale = Math.min((svgW - pad * 2) / lw, (svgH - pad * 2) / ll);
  const landPxW = lw * scale;
  const landPxH = ll * scale;
  const landX = (svgW - landPxW) / 2;
  const landY = (svgH - landPxH) / 2;

  const housePxW = width * scale;
  const housePxH = length * scale;
  const houseX = landX + (landPxW - housePxW) / 2;
  const houseY = landY + (landPxH - housePxH) * 0.45;

  const rooms = generateFloorPlanRooms(width, length, bedrooms, bathrooms);

  const colsX = Math.max(3, Math.ceil(width / 3) + 1);
  const colsZ = Math.max(3, Math.ceil(length / 3) + 1);

  const foundationDots: { x: number; y: number }[] = [];
  for (let ix = 0; ix < colsX; ix++) {
    for (let iz = 0; iz < colsZ; iz++) {
      foundationDots.push({
        x: houseX + (ix * housePxW) / (colsX - 1),
        y: houseY + (iz * housePxH) / (colsZ - 1),
      });
    }
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#073F32]/15 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#073F32]/10 bg-[#F7F6F0] px-4 py-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#073F32]">
            Denah Ruangan &amp; Posisi di Tanah (2D)
          </h3>
          <p className="text-xs text-[#073F32]/70">
            Titik oranye menunjukkan posisi pondasi cakar ayam &amp; cerucuk
          </p>
        </div>
        <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#073F32]">
          {bedrooms} KT • {bathrooms} KM • {width}m × {length}m
        </span>
      </div>

      <div className="flex items-center justify-center bg-[#FAF9F6] p-3">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-auto w-full max-w-[460px]"
          role="img"
          aria-label="Denah 2D Rumah dan Kavling Tanah"
        >
          {/* Kavling Tanah */}
          <rect
            x={landX}
            y={landY}
            width={landPxW}
            height={landPxH}
            fill="#E9EFE9"
            stroke="#073F32"
            strokeWidth="2"
            strokeDasharray="6 4"
            rx="4"
          />
          <text
            x={landX + landPxW / 2}
            y={landY - 10}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#073F32"
          >
            Batas Tanah Anda ({lw}m × {ll}m)
          </text>

          {/* Halaman Depan Label */}
          <text
            x={landX + landPxW / 2}
            y={landY + landPxH - 10}
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#073F32"
            opacity="0.7"
          >
            Area Depan / Teras &amp; Carport
          </text>

          {/* Ruangan Dinamis */}
          {rooms.map((room) => {
            const rx = houseX + room.x * scale;
            const ry = houseY + room.z * scale;
            const rw = room.w * scale;
            const rl = room.l * scale;
            const fontSize = Math.max(7, Math.min(10.5, rw / 5.5));
            return (
              <g key={room.id}>
                <rect
                  x={rx}
                  y={ry}
                  width={rw}
                  height={rl}
                  fill={ROOM_FILL[room.type]}
                  stroke="#073F32"
                  strokeWidth="1.2"
                />
                <text
                  x={rx + rw / 2}
                  y={ry + rl / 2 + fontSize / 3}
                  textAnchor="middle"
                  fontSize={fontSize}
                  fontWeight="700"
                  fill="#073F32"
                >
                  {room.label}
                </text>
              </g>
            );
          })}

          {/* Garis Luar Bangunan */}
          <rect
            x={houseX}
            y={houseY}
            width={housePxW}
            height={housePxH}
            fill="none"
            stroke="#073F32"
            strokeWidth="2.5"
          />

          {/* Titik Pondasi Cakar Ayam */}
          {foundationDots.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r="4"
              fill="#FF791C"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

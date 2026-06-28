import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { PARTS_LIBRARY } from '../data/parts';

export const MeasurementHUD: React.FC = () => {
  const { parts, selectedId } = useStore();

  const dimensions = useMemo(() => {
    if (parts.length === 0) return { w: 0, h: 0, d: 0 };
    
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;

    parts.forEach(part => {
      const def = PARTS_LIBRARY.find(p => p.id === part.partId);
      if (!def) return;
      
      const [x, y, z] = part.position;
      // Rough estimation using scale
      const w = def.dimensions.w / 100 * part.scale; // convert cm to m roughly
      const h = def.dimensions.h / 100 * part.scale;
      const d = def.dimensions.d / 100 * part.scale;

      minX = Math.min(minX, x - w);
      maxX = Math.max(maxX, x + w);
      minY = Math.min(minY, y - h);
      maxY = Math.max(maxY, y + h);
      minZ = Math.min(minZ, z - d);
      maxZ = Math.max(maxZ, z + d);
    });

    return {
      w: Math.max(0, Math.round((maxX - minX) * 100)),
      h: Math.max(0, Math.round((maxY - minY) * 100)),
      d: Math.max(0, Math.round((maxZ - minZ) * 100))
    };
  }, [parts]);

  const selectedPart = useMemo(() => {
    if (!selectedId) return null;
    const p = parts.find(p => p.instanceId === selectedId);
    if (!p) return null;
    const def = PARTS_LIBRARY.find(d => d.id === p.partId);
    return { p, def };
  }, [selectedId, parts]);

  return (
    <div className="absolute top-4 right-4 w-[240px] bg-[#12141A]/90 border border-[#E8C84A]/30 backdrop-blur-sm p-4 text-[#F0EDE6] shadow-xl pointer-events-none">
      <div className="border-b border-[#E8C84A]/20 pb-2 mb-3">
        <h3 className="text-[#E8C84A] text-xs font-bold tracking-widest uppercase">計測 / MEASURE</h3>
      </div>
      
      <div className="font-mono text-sm space-y-1">
        <div className="flex justify-between">
          <span className="text-[#F0EDE6]/60">部品数 / Parts</span>
          <span data-testid="hud-parts-count" className="text-[#E8C84A]">{parts.length}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#F0EDE6]/60">幅 / Width</span>
          <span data-testid="hud-total-width">{dimensions.w}cm</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#F0EDE6]/60">高さ / Height</span>
          <span data-testid="hud-total-height">{dimensions.h}cm</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#F0EDE6]/60">奥行 / Depth</span>
          <span data-testid="hud-total-depth">{dimensions.d}cm</span>
        </div>
      </div>

      {selectedPart && selectedPart.def && (
        <div className="mt-4 pt-4 border-t border-[#E8C84A]/20 font-mono text-xs">
          <div className="text-[#E8C84A] mb-1 font-sans">{selectedPart.def.kanji}</div>
          <div className="text-[#F0EDE6]/80 text-[10px] truncate">{selectedPart.def.name}</div>
          <div className="flex justify-between mt-2">
            <span className="text-[#F0EDE6]/60">寸法 / Dims</span>
            <span>{Math.round(selectedPart.def.dimensions.w * selectedPart.p.scale)}×{Math.round(selectedPart.def.dimensions.h * selectedPart.p.scale)}×{Math.round(selectedPart.def.dimensions.d * selectedPart.p.scale)}</span>
          </div>
        </div>
      )}
    </div>
  );
};
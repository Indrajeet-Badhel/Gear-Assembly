import React from 'react';
import { useStore } from '../store/useStore';
import { PARTS_LIBRARY } from '../data/parts';
import { PartPreview } from './PartPreview';
import { ScrollArea } from '@/components/ui/scroll-area';

export const Sidebar: React.FC = () => {
  const { addPart, parts } = useStore();
  
  const categories = ['構造', '動力', '接続', '外装', '特殊'] as const;
  
  const categoryTranslations: Record<string, string> = {
    '構造': 'Structure',
    '動力': 'Power',
    '接続': 'Connect',
    '外装': 'Body',
    '特殊': 'Special'
  };

  return (
    <div className="w-[280px] h-full bg-[#12141A] border-r border-[#1E2029] flex flex-col relative z-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.02) 1px, rgba(255,255,255,0.02) 2px)' }}>
      <div className="p-4 border-b border-[#1E2029]">
        <h2 className="text-[#E8C84A] font-bold text-lg tracking-wider">部品庫 / LIBRARY</h2>
        {parts.length >= 200 && (
          <div className="mt-2 text-xs text-[#C0392B] border border-[#C0392B]/30 bg-[#C0392B]/10 p-2 rounded">
            警告: 200部品を超えています (Warning: Part limit reached)
          </div>
        )}
      </div>
      
      <ScrollArea className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          {categories.map(cat => (
            <div key={cat}>
              <h3 className="text-[#E8C84A] mb-3 text-sm flex items-center border-b border-[#E8C84A]/20 pb-1">
                <span className="font-bold">{cat}</span>
                <span className="ml-2 text-xs opacity-70 uppercase tracking-widest">{categoryTranslations[cat]}</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-2">
                {PARTS_LIBRARY.filter(p => p.category === cat).map(part => (
                  <button
                    key={part.id}
                    data-testid={`sidebar-part-${part.id}`}
                    onClick={() => addPart(part.id, [0, 0.5, 0])}
                    className="flex flex-col items-center bg-[#1A1C23] border border-[#2A2D3A] rounded hover:border-[#E8C84A]/60 transition-colors p-2 group"
                  >
                    <div className="w-16 h-16 mb-2 rounded bg-black/30 overflow-hidden relative">
                      <PartPreview part={part} />
                    </div>
                    <span className="text-xs text-[#F0EDE6] truncate w-full text-center">{part.kanji}</span>
                    <span className="text-[10px] text-muted-foreground truncate w-full text-center">{part.name}</span>
                    <span className="text-[9px] font-mono text-[#E8C84A]/50 mt-1">{part.dimensions.w}×{part.dimensions.h}×{part.dimensions.d}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Copy, RotateCw, Move, Maximize2, Undo2, Redo2, Trash2, Download, Sparkles } from 'lucide-react';

export const TopBar: React.FC = () => {
  const { 
    buildName, setBuildName, 
    transformMode, setTransformMode,
    undo, redo, resetScene, duplicatePart,
    selectedId, kanseiMode, toggleKansei, parts
  } = useStore();

  const handleExport = () => {
    const data = {
      buildName,
      exportedAt: new Date().toISOString(),
      parts
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${buildName.replace(/[\/\\]/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || (e.target as HTMLElement).isContentEditable) return;
      
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
        if ((e.key === 'z' && e.shiftKey) || e.key === 'y') { e.preventDefault(); redo(); }
        if (e.key === 'd') { e.preventDefault(); if (selectedId) duplicatePart(selectedId); }
      } else {
        if (e.key === 'Delete' || e.key === 'Backspace') {
          if (selectedId) useStore.getState().removePart(selectedId);
        }
        if (e.key === 'Escape') {
          if (kanseiMode) toggleKansei();
          else useStore.getState().selectPart(null);
        }
        if (e.key === 'g') setTransformMode('translate');
        if (e.key === 'r') setTransformMode('rotate');
        if (e.key === 's') setTransformMode('scale');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, duplicatePart, selectedId, kanseiMode, toggleKansei, setTransformMode]);

  return (
    <div className="h-[50px] w-full bg-[#12141A] border-b border-[#1E2029] flex items-center justify-between px-4 z-20">
      <div className="flex items-center gap-2">
        <span className="text-[#E8C84A] font-bold text-xl tracking-widest">組み立て</span>
        <span className="text-[#F0EDE6]/50 text-sm tracking-widest">/ KUMITATE</span>
      </div>

      <div 
        data-testid="topbar-build-name"
        className="text-[#F0EDE6] text-sm font-medium px-4 py-1 rounded hover:bg-[#1E2029] cursor-text outline-none focus:ring-1 focus:ring-[#E8C84A] transition-all min-w-[200px] text-center"
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => setBuildName(e.currentTarget.textContent || '無題の構造 / Untitled Build')}
      >
        {buildName}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex bg-[#0D0D0F] border border-[#2A2D3A] rounded overflow-hidden">
          <button 
            data-testid="btn-translate"
            onClick={() => setTransformMode('translate')}
            className={`px-3 py-1.5 flex items-center gap-1.5 text-xs transition-colors ${transformMode === 'translate' ? 'bg-[#E8C84A] text-black font-bold' : 'text-[#F0EDE6] hover:bg-[#1E2029]'}`}
          >
            <Move size={14} /> 移動
          </button>
          <button 
            data-testid="btn-rotate"
            onClick={() => setTransformMode('rotate')}
            className={`px-3 py-1.5 flex items-center gap-1.5 text-xs border-l border-[#2A2D3A] transition-colors ${transformMode === 'rotate' ? 'bg-[#E8C84A] text-black font-bold' : 'text-[#F0EDE6] hover:bg-[#1E2029]'}`}
          >
            <RotateCw size={14} /> 回転
          </button>
          <button 
            data-testid="btn-scale"
            onClick={() => setTransformMode('scale')}
            className={`px-3 py-1.5 flex items-center gap-1.5 text-xs border-l border-[#2A2D3A] transition-colors ${transformMode === 'scale' ? 'bg-[#E8C84A] text-black font-bold' : 'text-[#F0EDE6] hover:bg-[#1E2029]'}`}
          >
            <Maximize2 size={14} /> 拡大
          </button>
        </div>

        <div className="w-px h-6 bg-[#2A2D3A] mx-1"></div>

        <button 
          data-testid="btn-duplicate"
          onClick={() => selectedId && duplicatePart(selectedId)}
          disabled={!selectedId}
          className="p-1.5 text-[#F0EDE6] hover:text-[#E8C84A] disabled:opacity-30 transition-colors"
          title="複製 (Ctrl+D)"
        >
          <Copy size={16} />
        </button>

        <button 
          data-testid="btn-undo"
          onClick={undo}
          className="p-1.5 text-[#F0EDE6] hover:text-[#E8C84A] transition-colors"
          title="元に戻す (Ctrl+Z)"
        >
          <Undo2 size={16} />
        </button>

        <button 
          data-testid="btn-redo"
          onClick={redo}
          className="p-1.5 text-[#F0EDE6] hover:text-[#E8C84A] transition-colors"
          title="やり直し (Ctrl+Shift+Z)"
        >
          <Redo2 size={16} />
        </button>

        <button 
          data-testid="btn-reset"
          onClick={() => {
            if (window.confirm('すべての部品を削除しますか？ / Clear all parts?')) {
              resetScene();
            }
          }}
          className="p-1.5 text-[#C0392B] hover:text-red-400 transition-colors"
          title="リセット"
        >
          <Trash2 size={16} />
        </button>

        <button 
          data-testid="btn-export"
          onClick={handleExport}
          className="p-1.5 text-[#F0EDE6] hover:text-[#E8C84A] transition-colors"
          title="書き出し"
        >
          <Download size={16} />
        </button>

        <button 
          data-testid="btn-kansei"
          onClick={toggleKansei}
          className={`ml-2 px-4 py-1.5 flex items-center gap-2 rounded text-sm font-bold transition-all ${kanseiMode ? 'bg-[#C0392B] text-white shadow-[0_0_15px_rgba(192,57,43,0.5)]' : 'bg-[#E8C84A] text-black hover:bg-[#F4D03F]'}`}
        >
          <Sparkles size={16} />
          完成
        </button>
      </div>
    </div>
  );
};
import { create } from 'zustand';
import { PARTS_LIBRARY } from '../data/parts';

export interface PlacedPart {
  instanceId: string;
  partId: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
}

interface StoreState {
  parts: PlacedPart[];
  selectedId: string | null;
  transformMode: 'translate' | 'rotate' | 'scale';
  buildName: string;
  kanseiMode: boolean;
  history: PlacedPart[][];
  future: PlacedPart[][];
  orbitEnabled: boolean;
  
  addPart: (partId: string, position: [number, number, number]) => void;
  removePart: (instanceId: string) => void;
  updatePart: (instanceId: string, updates: Partial<PlacedPart>) => void;
  selectPart: (instanceId: string | null) => void;
  setTransformMode: (mode: 'translate' | 'rotate' | 'scale') => void;
  setBuildName: (name: string) => void;
  toggleKansei: () => void;
  undo: () => void;
  redo: () => void;
  resetScene: () => void;
  duplicatePart: (instanceId: string) => void;
  setOrbitEnabled: (enabled: boolean) => void;
}

const MAX_HISTORY = 50;

export const useStore = create<StoreState>((set, get) => ({
  parts: [],
  selectedId: null,
  transformMode: 'translate',
  buildName: '無題の構造 / Untitled Build',
  kanseiMode: false,
  history: [],
  future: [],
  orbitEnabled: true,

  setOrbitEnabled: (enabled) => set({ orbitEnabled: enabled }),

  addPart: (partId, position) => set((state) => {
    const partDef = PARTS_LIBRARY.find(p => p.id === partId);
    if (!partDef) return state;
    
    const newPart: PlacedPart = {
      instanceId: crypto.randomUUID(),
      partId,
      position,
      rotation: [0, 0, 0],
      scale: 1,
      color: partDef.color,
    };
    
    const newParts = [...state.parts, newPart];
    const newHistory = [...state.history, state.parts].slice(-MAX_HISTORY);
    
    return {
      parts: newParts,
      history: newHistory,
      future: [],
      selectedId: newPart.instanceId
    };
  }),

  removePart: (instanceId) => set((state) => {
    const newParts = state.parts.filter(p => p.instanceId !== instanceId);
    const newHistory = [...state.history, state.parts].slice(-MAX_HISTORY);
    
    return {
      parts: newParts,
      history: newHistory,
      future: [],
      selectedId: state.selectedId === instanceId ? null : state.selectedId
    };
  }),

  updatePart: (instanceId, updates) => set((state) => {
    const newParts = state.parts.map(p => 
      p.instanceId === instanceId ? { ...p, ...updates } : p
    );
    // Note: To avoid huge history, maybe don't save history on every frame of dragging
    return { parts: newParts };
  }),

  selectPart: (instanceId) => set({ selectedId: instanceId }),

  setTransformMode: (mode) => set({ transformMode: mode }),
  
  setBuildName: (name) => set({ buildName: name }),
  
  toggleKansei: () => set((state) => ({ kanseiMode: !state.kanseiMode, selectedId: null })),

  undo: () => set((state) => {
    if (state.history.length === 0) return state;
    const previous = state.history[state.history.length - 1];
    const newHistory = state.history.slice(0, -1);
    const newFuture = [state.parts, ...state.future];
    
    return {
      parts: previous,
      history: newHistory,
      future: newFuture,
      selectedId: null
    };
  }),

  redo: () => set((state) => {
    if (state.future.length === 0) return state;
    const next = state.future[0];
    const newFuture = state.future.slice(1);
    const newHistory = [...state.history, state.parts];
    
    return {
      parts: next,
      history: newHistory,
      future: newFuture,
      selectedId: null
    };
  }),

  resetScene: () => set((state) => {
    const newHistory = [...state.history, state.parts].slice(-MAX_HISTORY);
    return {
      parts: [],
      history: newHistory,
      future: [],
      selectedId: null
    };
  }),

  duplicatePart: (instanceId) => set((state) => {
    const partToCopy = state.parts.find(p => p.instanceId === instanceId);
    if (!partToCopy) return state;
    
    const newPart = {
      ...partToCopy,
      instanceId: crypto.randomUUID(),
      position: [partToCopy.position[0] + 1, partToCopy.position[1] + 1, partToCopy.position[2] + 1] as [number, number, number]
    };
    
    const newParts = [...state.parts, newPart];
    const newHistory = [...state.history, state.parts].slice(-MAX_HISTORY);
    
    return {
      parts: newParts,
      history: newHistory,
      future: [],
      selectedId: newPart.instanceId
    };
  })
}));
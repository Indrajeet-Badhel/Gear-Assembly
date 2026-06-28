export interface GeometryDef {
  type: 'box' | 'cylinder' | 'sphere' | 'cone';
  width?: number;
  height?: number;
  depth?: number;
  radiusTop?: number;
  radiusBottom?: number;
  radius?: number;
  segments?: number;
}

export interface PartDefinition {
  id: string;
  name: string;
  kanji: string;
  category: '構造' | '動力' | '接続' | '外装' | '特殊';
  geometry: GeometryDef;
  dimensions: { w: number; h: number; d: number }; // cm
  color: string;
  accentColor: string;
}

export const PARTS_LIBRARY: PartDefinition[] = [
  // 構造 (Structure)
  { id: 'cube', name: 'Cube Block', kanji: '立方体', category: '構造', geometry: { type: 'box', width: 1, height: 1, depth: 1 }, dimensions: { w: 10, h: 10, d: 10 }, color: '#2A2A35', accentColor: '#E8C84A' },
  { id: 'beam', name: 'Beam', kanji: '梁', category: '構造', geometry: { type: 'box', width: 3, height: 0.5, depth: 0.5 }, dimensions: { w: 30, h: 5, d: 5 }, color: '#232330', accentColor: '#E8C84A' },
  { id: 'flat_plate', name: 'Flat Plate', kanji: '平板', category: '構造', geometry: { type: 'box', width: 2, height: 0.2, depth: 2 }, dimensions: { w: 20, h: 2, d: 20 }, color: '#2A2A35', accentColor: '#E8C84A' },
  { id: 'l_bracket', name: 'L-Bracket', kanji: 'Lブラケット', category: '構造', geometry: { type: 'box', width: 1, height: 1, depth: 0.3 }, dimensions: { w: 10, h: 10, d: 3 }, color: '#232330', accentColor: '#C0392B' },
  { id: 't_joint', name: 'T-Joint', kanji: 'T継手', category: '構造', geometry: { type: 'box', width: 1.5, height: 0.5, depth: 0.5 }, dimensions: { w: 15, h: 5, d: 5 }, color: '#2A2A35', accentColor: '#C0392B' },

  // 動力 (Power)
  { id: 'wheel_small', name: 'Small Wheel', kanji: '小車輪', category: '動力', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 0.4, height: 0.3, segments: 32 }, dimensions: { w: 8, h: 3, d: 8 }, color: '#1A1A25', accentColor: '#E8C84A' },
  { id: 'wheel_medium', name: 'Medium Wheel', kanji: '中車輪', category: '動力', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 0.7, height: 0.35, segments: 32 }, dimensions: { w: 14, h: 3.5, d: 14 }, color: '#1A1A25', accentColor: '#E8C84A' },
  { id: 'wheel_large', name: 'Large Wheel', kanji: '大車輪', category: '動力', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 1, height: 0.4, segments: 32 }, dimensions: { w: 20, h: 4, d: 20 }, color: '#1A1A25', accentColor: '#E8C84A' },
  { id: 'axle', name: 'Axle', kanji: '車軸', category: '動力', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 0.1, height: 2, segments: 16 }, dimensions: { w: 2, h: 20, d: 2 }, color: '#2A2A35', accentColor: '#C0392B' },
  { id: 'rotor', name: 'Rotor Blade', kanji: '回転翼', category: '動力', geometry: { type: 'box', width: 2, height: 0.1, depth: 0.3 }, dimensions: { w: 20, h: 1, d: 3 }, color: '#232330', accentColor: '#E8C84A' },
  { id: 'rocket_nozzle', name: 'Rocket Nozzle', kanji: 'ノズル', category: '動力', geometry: { type: 'cone', radius: 0.5, height: 1, segments: 24 }, dimensions: { w: 10, h: 10, d: 10 }, color: '#1A1A25', accentColor: '#C0392B' },

  // 接続 (Connect)
  { id: 'pin', name: 'Connector Pin', kanji: 'ピン', category: '接続', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 0.15, height: 0.6, segments: 16 }, dimensions: { w: 3, h: 6, d: 3 }, color: '#2A2A35', accentColor: '#E8C84A' },
  { id: 'hinge', name: 'Hinge Joint', kanji: 'ヒンジ', category: '接続', geometry: { type: 'box', width: 0.6, height: 0.4, depth: 0.8 }, dimensions: { w: 6, h: 4, d: 8 }, color: '#232330', accentColor: '#C0392B' },
  { id: 'ball_joint', name: 'Ball Joint', kanji: '球関節', category: '接続', geometry: { type: 'sphere', radius: 0.3, segments: 16 }, dimensions: { w: 6, h: 6, d: 6 }, color: '#2A2A35', accentColor: '#E8C84A' },

  // 外装 (Body)
  { id: 'curved_panel', name: 'Curved Panel', kanji: '曲面板', category: '外装', geometry: { type: 'box', width: 1.5, height: 0.15, depth: 1 }, dimensions: { w: 15, h: 1.5, d: 10 }, color: '#1A1A25', accentColor: '#E8C84A' },
  { id: 'window_block', name: 'Window Block', kanji: '窓ブロック', category: '外装', geometry: { type: 'box', width: 1, height: 0.8, depth: 0.2 }, dimensions: { w: 10, h: 8, d: 2 }, color: '#0D1B2A', accentColor: '#4FC3F7' },
  { id: 'dome', name: 'Dome', kanji: 'ドーム', category: '外装', geometry: { type: 'sphere', radius: 0.6, segments: 24 }, dimensions: { w: 12, h: 12, d: 12 }, color: '#1A1A25', accentColor: '#E8C84A' },
  { id: 'cone_nose', name: 'Cone Nose', kanji: '円錐鼻部', category: '外装', geometry: { type: 'cone', radius: 0.5, height: 1.5, segments: 24 }, dimensions: { w: 10, h: 15, d: 10 }, color: '#232330', accentColor: '#C0392B' },

  // 特殊 (Special)
  { id: 'cockpit', name: 'Cockpit Block', kanji: 'コックピット', category: '特殊', geometry: { type: 'box', width: 1.2, height: 0.8, depth: 1.5 }, dimensions: { w: 12, h: 8, d: 15 }, color: '#0D1A2A', accentColor: '#4FC3F7' },
  { id: 'fuel_tank', name: 'Fuel Tank', kanji: '燃料タンク', category: '特殊', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 0.5, height: 1.5, segments: 24 }, dimensions: { w: 10, h: 15, d: 10 }, color: '#1A1A25', accentColor: '#C0392B' },
  { id: 'wing_flat', name: 'Wing Flat', kanji: '翼', category: '特殊', geometry: { type: 'box', width: 2.5, height: 0.1, depth: 1 }, dimensions: { w: 25, h: 1, d: 10 }, color: '#232330', accentColor: '#E8C84A' },
  { id: 'antenna', name: 'Antenna', kanji: 'アンテナ', category: '特殊', geometry: { type: 'cylinder', radiusTop: 0, radiusBottom: 0.05, height: 1.2, segments: 8 }, dimensions: { w: 1, h: 12, d: 1 }, color: '#2A2A35', accentColor: '#E8C84A' }
];
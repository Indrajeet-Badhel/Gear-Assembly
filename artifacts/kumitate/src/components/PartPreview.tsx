import React from 'react';
import { PartDefinition } from '../data/parts';

const ShapeIcon: React.FC<{ part: PartDefinition }> = ({ part }) => {
  const { geometry, color, accentColor } = part;

  const containerStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `radial-gradient(circle at 30% 30%, ${color}cc, ${color}55)`,
    position: 'relative',
    overflow: 'hidden',
  };

  const glowStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    boxShadow: `inset 0 0 12px ${accentColor}33`,
    borderRadius: 'inherit',
    pointerEvents: 'none',
  };

  if (geometry.type === 'box') {
    const aspect = Math.min(geometry.width, geometry.height, geometry.depth);
    const w = Math.round((geometry.width / Math.max(geometry.width, 3)) * 48);
    const h = Math.round((geometry.height / Math.max(geometry.height, 3)) * 48);
    return (
      <div style={containerStyle}>
        <div style={glowStyle} />
        <div style={{
          width: `${Math.max(w, 10)}px`,
          height: `${Math.max(h, 6)}px`,
          background: `linear-gradient(135deg, ${accentColor}99 0%, ${color} 50%, ${color}88 100%)`,
          border: `1px solid ${accentColor}66`,
          borderRadius: '2px',
          boxShadow: `2px 2px 0 ${color}88, 0 0 8px ${accentColor}44`,
          transform: 'perspective(60px) rotateY(-15deg) rotateX(15deg)',
        }} />
      </div>
    );
  }

  if (geometry.type === 'cylinder') {
    const r = geometry.radiusBottom;
    const size = Math.round(Math.min(r * 36, 44));
    const h = Math.round(Math.min(geometry.height * 18, 40));
    return (
      <div style={containerStyle}>
        <div style={glowStyle} />
        <div style={{
          width: `${Math.max(size, 14)}px`,
          height: `${Math.max(h, 8)}px`,
          background: `linear-gradient(90deg, ${color}88, ${accentColor}88, ${color}88)`,
          border: `1px solid ${accentColor}66`,
          borderRadius: '50%',
          boxShadow: `0 0 10px ${accentColor}44`,
          transform: 'perspective(60px) rotateX(60deg)',
        }} />
      </div>
    );
  }

  if (geometry.type === 'sphere') {
    const size = Math.round(Math.min(geometry.radius * 72, 46));
    return (
      <div style={containerStyle}>
        <div style={glowStyle} />
        <div style={{
          width: `${Math.max(size, 20)}px`,
          height: `${Math.max(size, 20)}px`,
          background: `radial-gradient(circle at 35% 35%, ${accentColor}cc, ${color}88)`,
          border: `1px solid ${accentColor}55`,
          borderRadius: '50%',
          boxShadow: `0 0 12px ${accentColor}44`,
        }} />
      </div>
    );
  }

  if (geometry.type === 'cone') {
    const base = Math.round(Math.min(geometry.radius * 56, 44));
    return (
      <div style={containerStyle}>
        <div style={glowStyle} />
        <div style={{
          width: 0,
          height: 0,
          borderLeft: `${Math.max(base / 2, 10)}px solid transparent`,
          borderRight: `${Math.max(base / 2, 10)}px solid transparent`,
          borderBottom: `${Math.max(base, 20)}px solid ${accentColor}88`,
          filter: `drop-shadow(0 0 6px ${accentColor}66)`,
        }} />
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={glowStyle} />
      <div style={{
        width: 32,
        height: 32,
        background: accentColor,
        borderRadius: '4px',
        opacity: 0.7,
      }} />
    </div>
  );
};

export const PartPreview: React.FC<{ part: PartDefinition }> = React.memo(({ part }) => {
  return (
    <div className="w-full h-full rounded overflow-hidden">
      <ShapeIcon part={part} />
    </div>
  );
});

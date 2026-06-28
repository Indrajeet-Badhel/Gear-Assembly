import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { PlacedPart } from '../store/useStore';
import { PartDefinition } from '../data/parts';
import { useStore } from '../store/useStore';
import * as THREE from 'three';

interface PartMeshProps {
  part: PlacedPart;
  def: PartDefinition;
}

export const PartMesh: React.FC<PartMeshProps> = ({ part, def }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { selectedId, selectPart, kanseiMode } = useStore();
  
  const isSelected = selectedId === part.instanceId;

  const geometry = useMemo(() => {
    switch (def.geometry.type) {
      case 'box':
        return new THREE.BoxGeometry(def.geometry.width, def.geometry.height, def.geometry.depth);
      case 'cylinder':
        return new THREE.CylinderGeometry(def.geometry.radiusTop, def.geometry.radiusBottom, def.geometry.height, def.geometry.segments);
      case 'sphere':
        return new THREE.SphereGeometry(def.geometry.radius, def.geometry.segments, def.geometry.segments);
      case 'cone':
        return new THREE.ConeGeometry(def.geometry.radius, def.geometry.height, def.geometry.segments);
      default:
        return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [def]);

  // Initial scale animation state
  const targetScale = part.scale;
  const currentScale = useRef(0);

  useFrame((state) => {
    if (meshRef.current) {
      // Spring-in animation
      if (currentScale.current < targetScale - 0.01) {
        currentScale.current = THREE.MathUtils.lerp(currentScale.current, targetScale, 0.15);
        meshRef.current.scale.setScalar(currentScale.current);
      } else {
        meshRef.current.scale.setScalar(targetScale);
      }

      // Pulsing effect when selected or kansei mode
      if (kanseiMode) {
        const material = meshRef.current.material as THREE.MeshStandardMaterial;
        material.emissive.setHex(0xE8C84A);
        material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      } else if (isSelected) {
        const material = meshRef.current.material as THREE.MeshStandardMaterial;
        material.emissive.setHex(0xC0392B);
        material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 4) * 0.2;
      } else {
        const material = meshRef.current.material as THREE.MeshStandardMaterial;
        material.emissiveIntensity = 0;
      }
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={part.position}
      rotation={new THREE.Euler(...part.rotation)}
      castShadow
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        selectPart(part.instanceId);
      }}
    >
      <meshStandardMaterial 
        color={part.color} 
        roughness={0.6}
        metalness={0.4}
      />
    </mesh>
  );
};
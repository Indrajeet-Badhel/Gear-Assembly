import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Grid, TransformControls, Html } from '@react-three/drei';
import { useStore } from '../store/useStore';
import { PARTS_LIBRARY } from '../data/parts';
import { PartMesh } from './PartMesh';
import * as THREE from 'three';

const AxisGizmo = () => {
  return (
    <Html position={[0, 0, 0]} className="pointer-events-none select-none">
      <div className="absolute bottom-4 right-4 flex flex-col gap-1 text-xs font-mono font-bold">
        <div className="text-red-500">X (右)</div>
        <div className="text-green-500">Y (上)</div>
        <div className="text-blue-500">Z (前)</div>
      </div>
    </Html>
  );
};

const SakuraParticles = () => {
  const { kanseiMode } = useStore();
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  
  const particleCount = kanseiMode ? 80 : 30;
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    return Array.from({ length: 80 }, () => ({
      position: [
        (Math.random() - 0.5) * 20,
        Math.random() * 10 + 2,
        (Math.random() - 0.5) * 20
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ],
      speed: Math.random() * 0.02 + 0.01,
      rotSpeed: Math.random() * 0.05 - 0.025,
      active: false
    }));
  }, []);

  useEffect(() => {
    particles.forEach((p, i) => {
      p.active = i < particleCount;
    });
  }, [particleCount, particles]);

  useFrame(() => {
    if (particlesRef.current) {
      particles.forEach((p, i) => {
        if (!p.active) return;
        
        p.position[1] -= p.speed;
        p.position[0] += Math.sin(p.position[1]) * 0.01;
        p.rotation[0] += p.rotSpeed;
        p.rotation[1] += p.rotSpeed;
        
        if (p.position[1] < 0) {
          p.position[1] = 10;
          p.position[0] = (Math.random() - 0.5) * 20;
          p.position[2] = (Math.random() - 0.5) * 20;
        }

        dummy.position.set(p.position[0], p.position[1], p.position[2]);
        dummy.rotation.set(p.rotation[0], p.rotation[1], p.rotation[2]);
        dummy.updateMatrix();
        particlesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={particlesRef} args={[new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({ color: '#E8C84A', side: THREE.DoubleSide, transparent: true, opacity: 0.6 }), 80]}>
      <planeGeometry args={[0.15, 0.15]} />
      <meshBasicMaterial color="#E8C84A" side={THREE.DoubleSide} transparent opacity={kanseiMode ? 0.8 : 0.3} />
    </instancedMesh>
  );
};

const KanseiCamera = () => {
  const { kanseiMode } = useStore();
  const { camera } = useThree();

  useFrame((state) => {
    if (kanseiMode) {
      const time = state.clock.getElapsedTime();
      const radius = 15;
      camera.position.x = Math.sin(time * 0.2) * radius;
      camera.position.z = Math.cos(time * 0.2) * radius;
      camera.lookAt(0, 2, 0);
    }
  });

  return null;
};

const SceneContent = () => {
  const { 
    parts, selectedId, transformMode, 
    selectPart, updatePart, orbitEnabled, setOrbitEnabled,
    kanseiMode
  } = useStore();
  
  const transformRef = useRef<any>(null);

  const selectedPart = parts.find(p => p.instanceId === selectedId);

  useEffect(() => {
    if (transformRef.current) {
      const controls = transformRef.current;
      
      const onDraggingChanged = (event: any) => {
        setOrbitEnabled(!event.value);
        if (!event.value && selectedPart) {
          // Finished dragging, snap to integer position
          const object = controls.object;
          if (object) {
            const pos = [
              Math.round(object.position.x),
              Math.round(object.position.y * 2) / 2, // Allow 0.5 unit vertical snaps
              Math.round(object.position.z)
            ];
            
            updatePart(selectedPart.instanceId, {
              position: pos as [number, number, number],
              rotation: [object.rotation.x, object.rotation.y, object.rotation.z] as [number, number, number],
              scale: object.scale.x
            });
            
            // Snap visual representation immediately
            object.position.set(...pos);
          }
        }
      };

      controls.addEventListener('dragging-changed', onDraggingChanged);
      return () => controls.removeEventListener('dragging-changed', onDraggingChanged);
    }
  }, [selectedPart, setOrbitEnabled, updatePart]);

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      
      <Grid 
        args={[50, 50]} 
        cellColor="#E8C84A" 
        sectionColor="#E8C84A" 
        fadeDistance={30} 
        position={[0, -0.01, 0]} 
        infiniteGrid 
        cellThickness={1}
        sectionThickness={1.5}
      />
      <gridHelper args={[50, 50, '#E8C84A', '#E8C84A']} position={[0, -0.01, 0]} material-opacity={0.1} material-transparent />

      <group onPointerMissed={() => selectPart(null)}>
        {parts.map(part => {
          const def = PARTS_LIBRARY.find(d => d.id === part.partId);
          if (!def) return null;
          
          if (selectedId === part.instanceId) {
            return (
              <TransformControls
                key={part.instanceId}
                ref={transformRef}
                mode={transformMode}
                rotationSnap={Math.PI / 12}
                translationSnap={0.5}
                scaleSnap={0.1}
              >
                <PartMesh part={part} def={def} />
              </TransformControls>
            );
          }

          return <PartMesh key={part.instanceId} part={part} def={def} />;
        })}
      </group>

      {!kanseiMode && (
        <OrbitControls 
          makeDefault 
          enabled={orbitEnabled} 
          enableDamping 
          dampingFactor={0.05} 
        />
      )}
      
      <SakuraParticles />
      <KanseiCamera />
      
      {/* Simple Axis Gizmo (bottom right) */}
      {!kanseiMode && <AxisGizmo />}
    </>
  );
};

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#0D0D0F] text-[#F0EDE6]">
          <div className="text-[#E8C84A] text-4xl mb-4">⚠</div>
          <div className="text-lg font-bold text-[#E8C84A] mb-2">WebGL Unavailable</div>
          <div className="text-sm text-[#F0EDE6]/60 max-w-xs text-center">
            Your browser or environment does not support WebGL. Please open this app in a browser with GPU acceleration enabled.
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const ctx =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return !!ctx;
  } catch {
    return false;
  }
}

export const Scene: React.FC = () => {
  const { kanseiMode } = useStore();
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  if (webglSupported === false) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0D0D0F]">
        <div className="text-[#E8C84A] text-5xl mb-6">組み立て</div>
        <div className="text-lg font-bold text-[#E8C84A] mb-3 tracking-widest uppercase">WebGL Required</div>
        <div className="text-sm text-[#F0EDE6]/60 max-w-sm text-center leading-relaxed font-mono">
          This 3D builder requires GPU acceleration.<br />
          Please open in a browser with WebGL enabled,<br />
          or use the deployed version for best results.
        </div>
        <div className="mt-8 text-xs text-[#E8C84A]/40 font-mono">Chrome · Firefox · Safari · Edge</div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full bg-[#0D0D0F] relative ${kanseiMode ? 'ring-[4px] ring-[#E8C84A] ring-inset shadow-[inset_0_0_50px_rgba(232,200,74,0.3)] transition-all duration-1000' : ''}`}>
      {webglSupported === null ? (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-[#E8C84A]/60 font-mono text-sm animate-pulse">初期化中 / Initializing...</div>
        </div>
      ) : (
        <WebGLErrorBoundary>
          <Canvas
            camera={{ position: [8, 6, 8], fov: 60 }}
            shadows
            gl={{
              antialias: true,
              failIfMajorPerformanceCaveat: false,
              powerPreference: 'low-power',
            }}
          >
            <color attach="background" args={['#0D0D0F']} />
            <fog attach="fog" args={['#0D0D0F', 10, 40]} />
            <SceneContent />
          </Canvas>
        </WebGLErrorBoundary>
      )}

      {kanseiMode && (
        <div className="absolute inset-0 pointer-events-none border-[2px] border-[#E8C84A]/30 z-50 animate-pulse"></div>
      )}
    </div>
  );
};
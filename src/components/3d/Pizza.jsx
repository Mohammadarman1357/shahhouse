'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { makeNoiseTexture, seededRandom } from '@/lib/three-utils';

// Pepperoni: one in the centre, then two rings.
function pepperoniPositions() {
  const out = [[0, 0]];
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    out.push([Math.cos(a) * 0.52, Math.sin(a) * 0.52]);
  }
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    out.push([Math.cos(a) * 0.98, Math.sin(a) * 0.98]);
  }
  return out;
}

export default function Pizza(props) {
  const bump = useMemo(() => makeNoiseTexture({ repeat: [5, 5], seed: 21, contrast: 90 }), []);
  const blobRef = useRef(null);
  const pepperoni = useMemo(() => pepperoniPositions(), []);
  const basil = useMemo(() => [[-0.35, 0.3, 0.4], [0.5, -0.2, 1.8], [0.15, 0.7, 2.6], [-0.7, -0.45, 0.9], [0.8, 0.45, 3.4]], []);

  useEffect(() => () => bump.dispose(), [bump]);

  // Little mozzarella blobs scattered between the pepperoni.
  useLayoutEffect(() => {
    const mesh = blobRef.current;
    if (!mesh) return;
    const rnd = seededRandom(7);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 18; i += 1) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 1.15;
      dummy.position.set(Math.cos(a) * r, 0.145, Math.sin(a) * r);
      dummy.scale.set(0.18 + rnd() * 0.14, 0.05, 0.18 + rnd() * 0.14);
      dummy.rotation.set(0, rnd() * Math.PI, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group {...props} dispose={null}>
      {/* crust base + raised rim */}
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.14, 72]} />
        <meshStandardMaterial color="#dfae6a" roughness={0.85} bumpMap={bump} bumpScale={1.5} />
      </mesh>
      <mesh position={[0, 0.16, 0]} rotation-x={Math.PI / 2} castShadow>
        <torusGeometry args={[1.42, 0.17, 16, 72]} />
        <meshStandardMaterial color="#d79a4f" roughness={0.8} bumpMap={bump} bumpScale={2} />
      </mesh>
      {/* sauce and cheese */}
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <cylinderGeometry args={[1.28, 1.28, 0.03, 72]} />
        <meshStandardMaterial color="#c2321e" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.16, 0]} receiveShadow>
        <cylinderGeometry args={[1.22, 1.22, 0.02, 72]} />
        <meshStandardMaterial color="#f4d98f" roughness={0.45} />
      </mesh>
      <instancedMesh ref={blobRef} args={[undefined, undefined, 18]} castShadow>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#fff2cf" roughness={0.4} />
      </instancedMesh>
      {/* pepperoni */}
      {pepperoni.map(([x, z], i) => (
        <mesh key={`p-${i}`} position={[x, 0.19, z]} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 0.035, 24]} />
          <meshStandardMaterial color={i % 2 ? '#a82a24' : '#b8352b'} roughness={0.4} />
        </mesh>
      ))}
      {/* basil */}
      {basil.map(([x, z, rot], i) => (
        <mesh key={`b-${i}`} position={[x, 0.22, z]} rotation={[0.2, rot, 0.15]} scale={[0.3, 0.04, 0.17]} castShadow>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color="#3f8a2b" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { makeNoiseTexture, seededRandom } from '@/lib/three-utils';

const R = 1; // ring radius
const TUBE = 0.45; // dough thickness
const ICING_Y = 0.26;
const SPRINKLES = 70;
const SPRINKLE_COLORS = ['#ffffff', '#ffd84a', '#5bc0eb', '#7bd389', '#ff6b6b'];

export default function Doughnut(props) {
  const bump = useMemo(() => makeNoiseTexture({ repeat: [8, 3], seed: 31, contrast: 70 }), []);
  const sprinkleRef = useRef(null);

  useEffect(() => () => bump.dispose(), [bump]);

  useLayoutEffect(() => {
    const mesh = sprinkleRef.current;
    if (!mesh) return;
    const rnd = seededRandom(13);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < SPRINKLES; i += 1) {
      const theta = rnd() * Math.PI * 2; // around the ring
      const phi = 0.35 + rnd() * 2.45; // across the glazed top
      const radial = R + 0.47 * Math.cos(phi);
      const y = ICING_Y + 0.47 * 0.5 * Math.sin(phi) + 0.012;
      dummy.position.set(Math.cos(theta) * radial, y, Math.sin(theta) * radial);
      dummy.rotation.set(0, rnd() * Math.PI * 2, Math.PI / 2);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      color.set(SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]);
      mesh.setColorAt(i, color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  return (
    <group {...props} dispose={null}>
      {/* dough */}
      <mesh rotation-x={Math.PI / 2} castShadow receiveShadow>
        <torusGeometry args={[R, TUBE, 40, 96]} />
        <meshStandardMaterial color="#d99b52" roughness={0.7} bumpMap={bump} bumpScale={1} />
      </mesh>
      {/* glaze: a flattened torus sitting on top of the dough */}
      <mesh position={[0, ICING_Y, 0]} rotation-x={Math.PI / 2} scale={[1, 1, 0.5]} castShadow receiveShadow>
        <torusGeometry args={[R, 0.47, 32, 96]} />
        <meshPhysicalMaterial color="#e8588a" roughness={0.25} clearcoat={0.6} clearcoatRoughness={0.25} />
      </mesh>
      <instancedMesh ref={sprinkleRef} args={[undefined, undefined, SPRINKLES]} castShadow>
        <capsuleGeometry args={[0.018, 0.08, 2, 6]} />
        <meshStandardMaterial roughness={0.5} />
      </instancedMesh>
    </group>
  );
}

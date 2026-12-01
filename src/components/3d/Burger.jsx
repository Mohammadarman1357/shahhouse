'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BURGER_LAYERS, EXPLODE_CENTER_INDEX, EXPLODE_SPACING } from '@/lib/burgerLayers';
import { makeNoiseTexture, seededRandom } from '@/lib/three-utils';

const R = 1.2; // burger radius
const TOP_H = 0.78;
const BOTTOM_H = 0.38;

// Bun profile revolved with LatheGeometry. `inverted` mirrors it for the bottom bun.
function bunGeometry({ height, inverted, from, to }) {
  const steps = 20;
  const dome = [];
  for (let i = 0; i <= steps; i += 1) {
    const a = (i / steps) * (Math.PI / 2);
    dome.push(new THREE.Vector2(Math.max(R * Math.cos(a), 0.001), 0.03 + height * Math.pow(Math.sin(a), 0.8)));
  }
  let points = [new THREE.Vector2(0.001, 0), new THREE.Vector2(R * 0.92, 0), ...dome];
  if (inverted) {
    points = points.map((p) => new THREE.Vector2(p.x, -p.y)).reverse();
  }
  const geometry = new THREE.LatheGeometry(points, 72);

  // Paler crumb at the base, toasted gold toward the crown.
  const pos = geometry.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const low = new THREE.Color(from);
  const high = new THREE.Color(to);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i += 1) {
    const t = THREE.MathUtils.smoothstep(Math.abs(pos.getY(i)) / height, 0.1, 0.85);
    c.copy(low).lerp(high, t);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function pattyGeometry() {
  const geometry = new THREE.CylinderGeometry(1.08, 1.1, 0.3, 72, 4);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const wobble = 1 + 0.025 * Math.sin(angle * 7 + y * 9) + 0.02 * Math.sin(angle * 13);
    const lift = y > 0.14 ? 0.014 * Math.sin(x * 9) * Math.cos(z * 8) : 0;
    pos.setXYZ(i, x * wobble, y + lift, z * wobble);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function cheeseGeometry() {
  const geometry = new THREE.BoxGeometry(2.3, 0.05, 2.3, 16, 1, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const droop = Math.pow(Math.max(0, r - 0.8), 2) * 0.95;
    pos.setY(i, pos.getY(i) - droop);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function lettuceGeometry() {
  const geometry = new THREE.PlaneGeometry(3, 3, 56, 56);
  const pos = geometry.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const inner = new THREE.Color('#5f9a2f');
  const rim = new THREE.Color('#a4d05a');
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const r = Math.hypot(x, y) || 0.0001;
    const angle = Math.atan2(y, x);
    const rMax = 1.32 * (1 + 0.07 * Math.sin(5 * angle + 1) + 0.05 * Math.sin(11 * angle));
    const s = Math.min(1, rMax / r);
    const rr = Math.min(r, rMax);
    const edge = THREE.MathUtils.smoothstep(rr, 0.5, 1.3);
    const z = (Math.sin(rr * 6 + angle * 4) * 0.05 + Math.sin(angle * 9 + rr * 3) * 0.04) * (0.3 + edge);
    pos.setXYZ(i, x * s, y * s, z);
    c.copy(inner).lerp(rim, edge);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.rotateX(-Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
}

// Scatter sesame seeds across the bun dome, oriented to the surface normal.
function sesameSeeds(count = 42) {
  const rnd = seededRandom(11);
  const up = new THREE.Vector3(0, 1, 0);
  const seeds = [];
  for (let i = 0; i < count; i += 1) {
    const a = 0.5 + rnd() * 0.85;
    const theta = rnd() * Math.PI * 2;
    const radial = R * Math.cos(a);
    const y = 0.03 + TOP_H * Math.pow(Math.sin(a), 0.8);
    const dx = -R * Math.sin(a);
    const dy = TOP_H * 0.8 * Math.pow(Math.sin(a), -0.2) * Math.cos(a);
    const n2 = new THREE.Vector2(dy, -dx).normalize();
    const normal = new THREE.Vector3(n2.x * Math.cos(theta), n2.y, n2.x * Math.sin(theta)).normalize();
    const position = new THREE.Vector3(radial * Math.cos(theta), y, radial * Math.sin(theta)).addScaledVector(normal, 0.012);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal);
    quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(normal, rnd() * Math.PI * 2));
    seeds.push({ position, quaternion });
  }
  return seeds;
}

function TopBun({ geometry, bump }) {
  const seedRef = useRef(null);
  const seeds = useMemo(() => sesameSeeds(), []);

  useLayoutEffect(() => {
    const mesh = seedRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    seeds.forEach((seed, i) => {
      dummy.position.copy(seed.position);
      dummy.quaternion.copy(seed.quaternion);
      dummy.scale.set(0.07, 0.026, 0.04);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [seeds]);

  return (
    <group position={[0, -0.06, 0]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.55} bumpMap={bump} bumpScale={1} side={THREE.DoubleSide} />
      </mesh>
      <instancedMesh ref={seedRef} args={[undefined, undefined, seeds.length]} castShadow>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial color="#f1dfae" roughness={0.45} />
      </instancedMesh>
    </group>
  );
}

// Procedural burger. Each layer is its own group so GSAP can pull the stack
// apart: pass a mutable `story` object ({ explode: 0..1 }) and animate that,
// or use the static `explode` prop.
export default function Burger({ story, explode = 0, ...props }) {
  const layerRefs = useRef([]);
  const lastExplode = useRef(null);

  const assets = useMemo(
    () => ({
      topBun: bunGeometry({ height: TOP_H, inverted: false, from: '#e9bd78', to: '#b8641f' }),
      bottomBun: bunGeometry({ height: BOTTOM_H, inverted: true, from: '#c98a3d', to: '#ecc283' }),
      patty: pattyGeometry(),
      cheese: cheeseGeometry(),
      lettuce: lettuceGeometry(),
      bumpBun: makeNoiseTexture({ repeat: [10, 3], seed: 5 }),
      bumpMeat: makeNoiseTexture({ repeat: [6, 2], seed: 9, contrast: 100 }),
    }),
    [],
  );

  useEffect(
    () => () => {
      Object.values(assets).forEach((asset) => asset.dispose?.());
    },
    [assets],
  );

  const apply = (e) => {
    BURGER_LAYERS.forEach((layer, i) => {
      const group = layerRefs.current[i];
      if (!group) return;
      group.position.y = layer.baseY + e * (i - EXPLODE_CENTER_INDEX) * EXPLODE_SPACING;
      group.rotation.y = e * (i % 2 ? 0.5 : -0.5);
      group.rotation.x = e * Math.sin(i * 1.7) * 0.1;
    });
  };

  useLayoutEffect(() => {
    apply(explode);
    lastExplode.current = explode;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explode]);

  useFrame(() => {
    if (!story || story.explode === lastExplode.current) return;
    lastExplode.current = story.explode;
    apply(story.explode);
  });

  const setRef = (i) => (el) => {
    layerRefs.current[i] = el;
  };

  return (
    <group {...props} dispose={null}>
      {/* bottom bun: flat face at y = 0.2 */}
      <group ref={setRef(0)} position={[0, BURGER_LAYERS[0].baseY, 0]}>
        <mesh geometry={assets.bottomBun} position={[0, 0.2, 0]} castShadow receiveShadow>
          <meshStandardMaterial vertexColors roughness={0.6} bumpMap={assets.bumpBun} bumpScale={1} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group ref={setRef(1)} position={[0, BURGER_LAYERS[1].baseY, 0]}>
        <mesh geometry={assets.patty} castShadow receiveShadow>
          <meshStandardMaterial color="#4f2c1d" roughness={0.78} bumpMap={assets.bumpMeat} bumpScale={1.4} />
        </mesh>
      </group>

      <group ref={setRef(2)} position={[0, BURGER_LAYERS[2].baseY, 0]} rotation-y={0.3}>
        <mesh geometry={assets.cheese} castShadow receiveShadow>
          <meshStandardMaterial color="#f2a81d" roughness={0.3} />
        </mesh>
      </group>

      <group ref={setRef(3)} position={[0, BURGER_LAYERS[3].baseY, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.98, 0.98, 0.1, 56]} />
          <meshStandardMaterial color="#c8352b" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.052, 0]}>
          <cylinderGeometry args={[0.86, 0.86, 0.01, 56]} />
          <meshStandardMaterial color="#e5604a" roughness={0.3} />
        </mesh>
      </group>

      <group ref={setRef(4)} position={[0, BURGER_LAYERS[4].baseY, 0]}>
        {[0.96, 0.7, 0.46].map((radius, i) => (
          <mesh key={radius} position={[0, i * 0.01, 0]} rotation-x={Math.PI / 2} castShadow>
            <torusGeometry args={[radius, 0.04, 10, 56]} />
            <meshStandardMaterial color="#8a2b5c" roughness={0.4} />
          </mesh>
        ))}
      </group>

      <group ref={setRef(5)} position={[0, BURGER_LAYERS[5].baseY, 0]}>
        <mesh geometry={assets.lettuce} castShadow receiveShadow>
          <meshStandardMaterial vertexColors roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group ref={setRef(6)} position={[0, BURGER_LAYERS[6].baseY, 0]}>
        <TopBun geometry={assets.topBun} bump={assets.bumpBun} />
      </group>
    </group>
  );
}

// Assembled burger spans roughly y = -0.2 to 1.7, so its visual centre is ~0.75.
export const BURGER_CENTER_Y = 0.75;

'use client';

import { Float } from '@react-three/drei';

// Hand-placed so the composition stays balanced around the hero burger.
const ITEMS = [
  { type: 'tomato', position: [-3.4, 1.5, -0.5], scale: 0.9, speed: 1.2 },
  { type: 'leaf', position: [3.3, 1.9, -0.8], scale: 1, speed: 1.0 },
  { type: 'onion', position: [3.6, -0.7, 0.4], scale: 0.9, speed: 1.4 },
  { type: 'chili', position: [-3.2, -1.1, 0.6], scale: 1, speed: 1.1 },
  { type: 'seed', position: [-2.2, 2.3, 0.4], scale: 1, speed: 1.6 },
  { type: 'seed', position: [2.5, -1.5, 1], scale: 1.2, speed: 1.3 },
  { type: 'leaf', position: [-3.8, 0.2, -1.2], scale: 0.8, speed: 0.9 },
  { type: 'tomato', position: [2.2, 2.7, -1.4], scale: 0.7, speed: 1.1 },
  { type: 'onion', position: [-2.6, -2.1, -0.4], scale: 0.7, speed: 1.2 },
  { type: 'seed', position: [3.9, 0.9, 1], scale: 0.9, speed: 1.5 },
];

function Ingredient({ type }) {
  switch (type) {
    case 'tomato':
      return (
        <mesh castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.07, 28]} />
          <meshStandardMaterial color="#c8352b" roughness={0.35} />
        </mesh>
      );
    case 'leaf':
      return (
        <mesh scale={[0.5, 0.06, 0.34]} castShadow>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial color="#78b33f" roughness={0.55} />
        </mesh>
      );
    case 'onion':
      return (
        <mesh rotation-x={Math.PI / 2} castShadow>
          <torusGeometry args={[0.3, 0.05, 10, 32]} />
          <meshStandardMaterial color="#8a2b5c" roughness={0.4} />
        </mesh>
      );
    case 'chili':
      return (
        <mesh rotation-z={Math.PI / 3} castShadow>
          <capsuleGeometry args={[0.07, 0.42, 4, 10]} />
          <meshStandardMaterial color="#d0261b" roughness={0.35} />
        </mesh>
      );
    default:
      return (
        <mesh scale={[0.12, 0.045, 0.07]} castShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color="#f1dfae" roughness={0.45} />
        </mesh>
      );
  }
}

export default function FloatingIngredients({ count = ITEMS.length, animate = true }) {
  return (
    <>
      {ITEMS.slice(0, count).map((item, i) => (
        <Float
          key={`${item.type}-${i}`}
          speed={animate ? item.speed : 0}
          rotationIntensity={animate ? 1.2 : 0}
          floatIntensity={animate ? 1.1 : 0}
          position={item.position}
        >
          <group scale={item.scale}>
            <Ingredient type={item.type} />
          </group>
        </Float>
      ))}
    </>
  );
}

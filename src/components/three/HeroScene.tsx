'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Grid } from '@react-three/drei';
import * as THREE from 'three';

/* ── Gold palette ────────────────────────────────────────── */
const G = '#C9A84C';   // main gold
const GL = '#F5D878';   // gold light
const GD = '#6B5010';   // gold dark
const WH = '#F5F0E8';   // warm white
const SCR = '#0a0a0a';   // screen bg

/* ────────────────────────────────────────────────────────── *
 * ISOMETRIC LAPTOP                                           *
 * ────────────────────────────────────────────────────────── */
function IsometricLaptop() {
    const group = useRef<THREE.Group>(null);
    const { mouse } = useThree();

    useFrame(() => {
        if (!group.current) return;
        group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.x * 0.18, 0.04);
        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.y * 0.05 - 0.05, 0.04);
    });

    return (
        <Float speed={1.5} rotationIntensity={0.04} floatIntensity={0.5}>
            <group ref={group} rotation={[0.3, -0.5, 0.1]}>

                {/* ── PLATFORM LAYERS (isometric stacked blocks) ─── */}
                {[0, -0.22, -0.44].map((y, i) => (
                    <group key={i} position={[0, y, 0]}>
                        <mesh castShadow receiveShadow>
                            <boxGeometry args={[3.6 - i * 0.3, 0.12, 2.6 - i * 0.3]} />
                            <meshStandardMaterial color={i === 0 ? '#111' : i === 1 ? '#0c0c0c' : '#080808'} metalness={0.7} roughness={0.3} />
                        </mesh>
                        {/* Gold edge glow on top surface */}
                        <mesh position={[0, 0.062, 0]}>
                            <boxGeometry args={[3.62 - i * 0.3, 0.004, 2.62 - i * 0.3]} />
                            <meshStandardMaterial color={G} metalness={0.95} roughness={0.05} emissive={GD} emissiveIntensity={0.8} />
                        </mesh>
                    </group>
                ))}

                {/* Grid lines on top platform */}
                <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[3.5, 2.5, 8, 6]} />
                    <meshBasicMaterial color={G} wireframe transparent opacity={0.08} />
                </mesh>

                {/* ── LAPTOP BASE ──────────────────────────────────── */}
                <mesh position={[0, 0.19, 0.05]} castShadow>
                    <boxGeometry args={[2.6, 0.07, 1.85]} />
                    <meshStandardMaterial color="#0f0f0f" metalness={0.9} roughness={0.12} />
                </mesh>

                {/* Gold trim on laptop base */}
                <mesh position={[0, 0.197, 0.05]}>
                    <boxGeometry args={[2.62, 0.01, 1.87]} />
                    <meshStandardMaterial color={G} metalness={0.95} roughness={0.05} emissive={GD} emissiveIntensity={0.5} />
                </mesh>

                {/* Keyboard tray */}
                <mesh position={[0, 0.228, 0.12]}>
                    <boxGeometry args={[2.1, 0.005, 1.3]} />
                    <meshStandardMaterial color="#080808" roughness={0.7} />
                </mesh>

                {/* Keyboard rows */}
                {[-0.32, -0.2, -0.08, 0.04, 0.16].map((row, ri) =>
                    Array.from({ length: 11 }).map((_, ki) => (
                        <mesh key={`k${ri}-${ki}`} position={[-0.95 + ki * 0.19, 0.233, row + 0.08]}>
                            <boxGeometry args={[0.155, 0.008, 0.095]} />
                            <meshStandardMaterial color="#111" metalness={0.4} roughness={0.6} />
                        </mesh>
                    ))
                )}

                {/* Touchpad */}
                <mesh position={[0, 0.229, 0.58]}>
                    <boxGeometry args={[0.65, 0.006, 0.45]} />
                    <meshStandardMaterial color="#141414" metalness={0.5} roughness={0.4} />
                </mesh>

                {/* ── HINGE ─────────────────────────────────────────── */}
                <mesh position={[0, 0.23, -0.88]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.038, 0.038, 2.55, 20]} />
                    <meshStandardMaterial color={G} metalness={0.96} roughness={0.04} emissive={GD} emissiveIntensity={0.5} />
                </mesh>

                {/* ── SCREEN CHASSIS ───────────────────────────────── */}
                <group position={[0, 1.15, -0.85]} rotation={[-1.1, 0, 0]}>
                    {/* Back chassis */}
                    <mesh castShadow>
                        <boxGeometry args={[2.6, 1.78, 0.055]} />
                        <meshStandardMaterial color="#0d0d0d" metalness={0.88} roughness={0.12} />
                    </mesh>
                    {/* Gold edge */}
                    <mesh>
                        <boxGeometry args={[2.62, 1.80, 0.01]} />
                        <meshStandardMaterial color={G} metalness={0.95} roughness={0.05} emissive={GD} emissiveIntensity={0.35} />
                    </mesh>
                    {/* Bezel */}
                    <mesh position={[0, 0, 0.033]}>
                        <boxGeometry args={[2.5, 1.68, 0.008]} />
                        <meshStandardMaterial color={SCR} roughness={0.95} />
                    </mesh>
                    {/* Screen panel */}
                    <mesh position={[0, 0, 0.038]}>
                        <planeGeometry args={[2.34, 1.54]} />
                        <meshBasicMaterial color={SCR} />
                    </mesh>
                    {/* Screen glow (subtle gold) */}
                    <mesh position={[0, 0, 0.037]}>
                        <planeGeometry args={[2.34, 1.54]} />
                        <meshBasicMaterial color={GD} transparent opacity={0.12} />
                    </mesh>

                    {/* Browser header bar */}
                    <mesh position={[0, 0.65, 0.04]}>
                        <planeGeometry args={[2.34, 0.09]} />
                        <meshBasicMaterial color="#0c0c0c" />
                    </mesh>
                    {/* Traffic light dots */}
                    {[-1.06, -0.98, -0.9].map((x, i) => (
                        <mesh key={i} position={[x, 0.65, 0.041]}>
                            <circleGeometry args={[0.018, 12]} />
                            <meshBasicMaterial color={i === 0 ? '#ff5f57' : i === 1 ? '#febc2e' : '#28c840'} />
                        </mesh>
                    ))}

                    {/* Code lines on screen */}
                    {[
                        { w: 0.8, x: -0.65, y: 0.46, c: G },
                        { w: 1.2, x: -0.45, y: 0.34, c: WH },
                        { w: 0.6, x: -0.75, y: 0.22, c: '#6B9FFF' },
                        { w: 1.0, x: -0.55, y: 0.10, c: WH },
                        { w: 0.7, x: -0.70, y: -0.02, c: G },
                        { w: 0.9, x: -0.60, y: -0.14, c: '#6B9FFF' },
                        { w: 1.1, x: -0.50, y: -0.26, c: WH },
                        { w: 0.5, x: -0.80, y: -0.38, c: G },
                    ].map((l, i) => (
                        <mesh key={i} position={[l.x, l.y, 0.041]}>
                            <planeGeometry args={[l.w, 0.04]} />
                            <meshBasicMaterial color={l.c} transparent opacity={0.75} />
                        </mesh>
                    ))}

                    {/* Camera dot */}
                    <mesh position={[0, 0.81, 0.035]}>
                        <circleGeometry args={[0.016, 12]} />
                        <meshBasicMaterial color="#333" />
                    </mesh>

                    {/* Screen point light */}
                    <pointLight position={[0, 0, 0.5]} color={G} intensity={0.4} distance={3} />
                </group>

                {/* ── FLOATING CHART ABOVE SCREEN ──────────────────── */}
                <group position={[0.5, 2.4, -1.1]}>
                    <ChartLines />
                </group>

                {/* ── FLOATING ACCENT BOXES ────────────────────────── */}
                <FloatingBox position={[-1.9, 0.8, 0.5]} size={[0.38, 0.38, 0.38]} delay={0} />
                <FloatingBox position={[2.1, 0.6, 0.3]} size={[0.28, 0.28, 0.28]} delay={1} />
                <FloatingBox position={[-1.6, 1.4, -0.5]} size={[0.22, 0.22, 0.22]} delay={2} />
                <FloatingBox position={[1.8, 1.2, -0.4]} size={[0.18, 0.18, 0.18]} delay={0.5} />

                {/* ── DATA NODES (glowing spheres) ─────────────────── */}
                <DataNode position={[-2.2, 1.2, 0.8]} delay={0} />
                <DataNode position={[2.3, 0.9, 0.2]} delay={1.5} />
                <DataNode position={[-1.5, 2.1, -0.6]} delay={0.8} />
                <DataNode position={[2.0, 1.8, -1.0]} delay={2.2} />

                {/* Thin connection lines between nodes */}
                <ConnectionLine from={[-2.2, 1.2, 0.8]} to={[-1.5, 2.1, -0.6]} />
                <ConnectionLine from={[2.3, 0.9, 0.2]} to={[2.0, 1.8, -1.0]} />

            </group>
        </Float>
    );
}

/* ── 3D chart lines rising above laptop screen ───────────── */
function ChartLines() {
    const mesh = useRef<THREE.Mesh>(null);
    useFrame((state) => {
        if (mesh.current) mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    });

    // Build a line chart geometry manually
    const geo = useMemo(() => {
        const points = [
            new THREE.Vector3(-0.6, 0, 0),
            new THREE.Vector3(-0.3, 0.25, 0),
            new THREE.Vector3(0, 0.08, 0),
            new THREE.Vector3(0.3, 0.55, 0),
            new THREE.Vector3(0.6, 0.35, 0),
            new THREE.Vector3(0.9, 0.75, 0),
        ];
        return new THREE.BufferGeometry().setFromPoints(points);
    }, []);

    // Fill area under chart
    const fillGeo = useMemo(() => {
        const shape = new THREE.Shape();
        shape.moveTo(-0.6, 0);
        shape.lineTo(-0.3, 0.25);
        shape.lineTo(0, 0.08);
        shape.lineTo(0.3, 0.55);
        shape.lineTo(0.6, 0.35);
        shape.lineTo(0.9, 0.75);
        shape.lineTo(0.9, 0);
        shape.lineTo(-0.6, 0);
        return new THREE.ShapeGeometry(shape);
    }, []);

    return (
        <group ref={mesh}>
            {/* Fill under chart */}
            <mesh geometry={fillGeo}>
                <meshBasicMaterial color={G} transparent opacity={0.07} side={THREE.DoubleSide} />
            </mesh>
            {/* Chart line */}
            <primitive object={new THREE.Line(geo, new THREE.LineBasicMaterial({ color: GL, linewidth: 2 }))} />
            {/* Data points */}
            {[[-0.6, 0], [-0.3, 0.25], [0, 0.08], [0.3, 0.55], [0.6, 0.35], [0.9, 0.75]].map(([x, y], i) => (
                <mesh key={i} position={[x, y, 0]}>
                    <sphereGeometry args={[0.04, 10, 10]} />
                    <meshBasicMaterial color={GL} />
                </mesh>
            ))}
            {/* Axes */}
            <primitive object={new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.6, -0.05, 0), new THREE.Vector3(-0.6, 0.9, 0)]),
                new THREE.LineBasicMaterial({ color: G, transparent: true, opacity: 0.4 })
            )} />
            <primitive object={new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.6, -0.05, 0), new THREE.Vector3(1.0, -0.05, 0)]),
                new THREE.LineBasicMaterial({ color: G, transparent: true, opacity: 0.4 })
            )} />
            {/* Chart label backdrop */}
            <mesh position={[0.15, 0.85, 0]}>
                <planeGeometry args={[0.9, 0.18]} />
                <meshBasicMaterial color="#0a0a0a" transparent opacity={0.7} />
            </mesh>
        </group>
    );
}

/* ── Floating accent box ─────────────────────────────────── */
function FloatingBox({ position, size, delay }: { position: [number, number, number], size: [number, number, number], delay: number }) {
    const mesh = useRef<THREE.Mesh>(null);
    useFrame((s) => {
        if (!mesh.current) return;
        mesh.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 0.8 + delay) * 0.12;
        mesh.current.rotation.x = s.clock.elapsedTime * 0.3 + delay;
        mesh.current.rotation.y = s.clock.elapsedTime * 0.2 + delay;
    });
    return (
        <mesh ref={mesh} position={position}>
            <boxGeometry args={size} />
            <meshStandardMaterial color="#0f0f0f" metalness={0.8} roughness={0.2} emissive={GD} emissiveIntensity={0.5} />
            {/* Wireframe overlay */}
            <mesh>
                <boxGeometry args={[size[0] + 0.01, size[1] + 0.01, size[2] + 0.01]} />
                <meshBasicMaterial color={G} wireframe transparent opacity={0.6} />
            </mesh>
        </mesh>
    );
}

/* ── Glowing data node sphere ───────────────────────────── */
function DataNode({ position, delay }: { position: [number, number, number], delay: number }) {
    const mesh = useRef<THREE.Mesh>(null);
    useFrame((s) => {
        if (!mesh.current) return;
        mesh.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 0.7 + delay) * 0.1;
        const sc = 1 + Math.sin(s.clock.elapsedTime * 1.5 + delay) * 0.08;
        mesh.current.scale.setScalar(sc);
    });
    return (
        <mesh ref={mesh} position={position}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color={G} emissive={G} emissiveIntensity={1.2} metalness={0.2} roughness={0.4} />
            {/* Outer glow ring */}
            <mesh>
                <torusGeometry args={[0.15, 0.01, 8, 24]} />
                <meshBasicMaterial color={GL} transparent opacity={0.5} />
            </mesh>
        </mesh>
    );
}

/* ── Connection line between two points ─────────────────── */
function ConnectionLine({ from, to }: { from: [number, number, number], to: [number, number, number] }) {
    const geo = useMemo(() => {
        return new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(...from), new THREE.Vector3(...to)
        ]);
    }, [from, to]);
    return (
        <primitive object={new THREE.Line(geo, new THREE.LineBasicMaterial({ color: G, transparent: true, opacity: 0.3 }))} />
    );
}

/* ── Gold particle field ─────────────────────────────────── */
function GoldParticles() {
    const count = 300;
    const positions = useMemo(() => {
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            arr[i * 3] = (Math.random() - 0.5) * 20;
            arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
        }
        return arr;
    }, []);
    const ref = useRef<THREE.Points>(null);
    useFrame((s) => {
        if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.012;
    });
    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial size={0.04} color={G} transparent opacity={0.45} sizeAttenuation />
        </points>
    );
}

/* ── Orbit rings ─────────────────────────────────────────── */
function OrbitRings() {
    const r1 = useRef<THREE.Mesh>(null);
    const r2 = useRef<THREE.Mesh>(null);
    useFrame((s) => {
        const t = s.clock.elapsedTime;
        if (r1.current) { r1.current.rotation.z = t * 0.1; r1.current.rotation.x = 0.8; }
        if (r2.current) { r2.current.rotation.y = t * 0.08; r2.current.rotation.x = 1.2; }
    });
    return (
        <>
            <mesh ref={r1}>
                <torusGeometry args={[4.5, 0.015, 16, 100]} />
                <meshBasicMaterial color={G} transparent opacity={0.25} />
            </mesh>
            <mesh ref={r2}>
                <torusGeometry args={[5.5, 0.01, 16, 100]} />
                <meshBasicMaterial color={GL} transparent opacity={0.12} />
            </mesh>
        </>
    );
}

/* ── Main export ─────────────────────────────────────────── */
export default function HeroScene() {
    return (
        <Canvas
            camera={{ position: [0, 1.5, 7], fov: 50 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
            shadows
            style={{ background: 'transparent' }}
        >
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[6, 10, 6]} intensity={1.0} color="#ffffff" castShadow shadow-mapSize={[1024, 1024]} />
            <pointLight position={[-4, 4, 4]} intensity={0.8} color={GL} />
            <pointLight position={[4, -2, 3]} intensity={0.4} color={G} />
            <pointLight position={[0, 8, -4]} intensity={0.3} color="#ffffff" />

            {/* Scene */}
            <IsometricLaptop />
            <OrbitRings />
            <GoldParticles />
            <Stars radius={80} depth={60} count={1500} factor={2.5} saturation={0} fade speed={0.4} />
        </Canvas>
    );
}

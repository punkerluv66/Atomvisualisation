import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { psi } from './QuantumMath';

interface OrbitalDef {
    n: number;
    l: number;
    m: number;
    label: string;
    color: number;
}
const baseParticaleCount = 20000;

const ORBITAL_ORDER: OrbitalDef[] = [
    { n: 1, l: 0, m: 0, label: '1s', color: 0xff4444 },
    { n: 2, l: 0, m: 0, label: '2s', color: 0xff8844 },
    { n: 2, l: 1, m: 0, label: '2pz', color: 0x4488ff },
    { n: 2, l: 1, m: 1, label: '2px', color: 0xff00ff },
    { n: 2, l: 1, m: -1, label: '2py', color: 0x45ff14 },
    { n: 3, l: 0, m: 0, label: '3s', color: 0xffff44 },
    { n: 3, l: 1, m: 0, label: '3pz', color: 0x44ffff },
    { n: 3, l: 1, m: 1, label: '3px', color: 0x88ff44 },
    { n: 3, l: 1, m: -1, label: '3py', color: 0xff8888 },
    { n: 3, l: 2, m: 0, label: '3dz2', color: 0xffffff },
    { n: 3, l: 2, m: 1, label: '3dxz', color: 0xffaaaa },
    { n: 3, l: 2, m: -1, label: '3dyz', color: 0xaaaaff },
    { n: 3, l: 2, m: 2, label: '3dx2-y2', color: 0xaaffaa },
    { n: 3, l: 2, m: -2, label: '3dxy', color: 0xffffaa },
];

function particleCountFor(def: OrbitalDef): number {
    if (def.l === 0) return baseParticaleCount;
    if (def.l === 1) return baseParticaleCount * 1.5;
    return baseParticaleCount * 2;
}

function opacityFor(def: OrbitalDef): number {
    if (def.l === 0) return 0.15;
    return 0.2;
}

function getProbabilityFunc(def: OrbitalDef): (x: number, y: number, z: number) => number {
    const a0 = 1.0; 

    return (x: number, y: number, z: number) => {
        const r = Math.sqrt(x * x + y * y + z * z);
        if (r < 1e-8) return 0;

        const theta = Math.acos(z / r);
        const phi = Math.atan2(y, x);

        const waveVal = psi(def.n, def.l, def.m, r, theta, phi, a0);
        return waveVal * waveVal;
    };
}

function createOrbitalCloud(def: OrbitalDef, particleCount: number): THREE.Points {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const probFunc = getProbabilityFunc(def);

    const bounds = (def.n * def.n + 3 * def.n) * 1.2;
    let count = 0;

    let pMax = 0;
    const probeSamples = 10000;
    for (let i = 0; i < probeSamples; i++) {
        const x = (Math.random() - 0.5) * 2 * bounds;
        const y = (Math.random() - 0.5) * 2 * bounds;
        const z = (Math.random() - 0.5) * 2 * bounds;
        const p = probFunc(x, y, z);
        if (p > pMax) pMax = p;
    }
    if (pMax <= 0) pMax = 1;

    let attempts = 0;
    const maxAttempts = particleCount * 500;

    while (count < particleCount && attempts < maxAttempts) {
        attempts++;

        const x = (Math.random() - 0.5) * 2 * bounds;
        const y = (Math.random() - 0.5) * 2 * bounds;
        const z = (Math.random() - 0.5) * 2 * bounds;

        const p = probFunc(x, y, z) / pMax;

        if (Math.random() < p) {
            positions.push(x, y, z);
            count++;
        }
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        color: def.color,
        size: 0.1,
        transparent: true,
        opacity: opacityFor(def),
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    return new THREE.Points(geometry, material);
}

export class AtomSimulator {
    private scene: THREE.Scene;
    private camera: THREE.PerspectiveCamera;
    private renderer: THREE.WebGLRenderer;
    private controls: OrbitControls;
    private orbitalGroup: THREE.Group;

    constructor(container: HTMLElement) {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x111111);

        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
        this.camera.position.set(5, 5, 10);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);

        this.orbitalGroup = new THREE.Group();
        this.scene.add(this.orbitalGroup);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        this.animate();

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    public getOrbitalLabel(index: number): string {
        if (index < 0 || index >= ORBITAL_ORDER.length) return 'N/A';
        return ORBITAL_ORDER[index].label;
    }

    public setOrbitalCount(count: number) {
        this.orbitalGroup.clear();

        const limit = Math.min(count, ORBITAL_ORDER.length);

        for (let i = 0; i < limit; i++) {
            const def = ORBITAL_ORDER[i];
            const cloud = createOrbitalCloud(def, particleCountFor(def));
            this.orbitalGroup.add(cloud);
        }
    }

    private animate = () => {
        requestAnimationFrame(this.animate);
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}

"use client";

import React, { useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
    Clock, PerspectiveCamera, Scene, WebGLRenderer, SRGBColorSpace, MathUtils,
    Vector2, Vector3, MeshPhysicalMaterial, Color, Object3D, InstancedMesh,
    PMREMGenerator, SphereGeometry, AmbientLight, PointLight, ACESFilmicToneMapping,
    Raycaster, Plane, Mesh, MeshStandardMaterial, TorusKnotGeometry, RingGeometry,
    MeshBasicMaterial, AdditiveBlending, BufferGeometry, Float32BufferAttribute, Points,
    PointsMaterial,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useTheme } from "next-themes";
import { ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";

function HeroInteractivePanel() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrapper = wrapperRef.current;

        if (!canvas || !wrapper) return;

        const scene = new Scene();
        const camera = new PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, 0, 8);

        const renderer = new WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.outputColorSpace = SRGBColorSpace;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const ambient = new AmbientLight(0xffffff, 1.4);
        scene.add(ambient);

        const keyLight = new PointLight(0xa855f7, 18, 30, 2);
        keyLight.position.set(3, 2, 6);
        scene.add(keyLight);

        const fillLight = new PointLight(0x38bdf8, 12, 30, 2);
        fillLight.position.set(-4, -2, 5);
        scene.add(fillLight);

        const knot = new Mesh(
            new TorusKnotGeometry(1.45, 0.34, 220, 28),
            new MeshStandardMaterial({
                color: new Color("#c084fc"),
                emissive: new Color("#5b21b6"),
                emissiveIntensity: 0.45,
                metalness: 0.55,
                roughness: 0.18,
            }),
        );
        scene.add(knot);

        const outerRing = new Mesh(
            new RingGeometry(2.2, 2.38, 96),
            new MeshBasicMaterial({
                color: new Color("#38bdf8"),
                transparent: true,
                opacity: 0.26,
                side: 2,
                blending: AdditiveBlending,
            }),
        );
        outerRing.rotation.x = Math.PI / 2.5;
        outerRing.rotation.y = 0.4;
        scene.add(outerRing);

        const innerRing = new Mesh(
            new RingGeometry(1.8, 1.9, 72),
            new MeshBasicMaterial({
                color: new Color("#a855f7"),
                transparent: true,
                opacity: 0.34,
                side: 2,
                blending: AdditiveBlending,
            }),
        );
        innerRing.rotation.x = Math.PI / 1.7;
        innerRing.rotation.z = 0.6;
        scene.add(innerRing);

        const particleCount = 180;
        const particlePositions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i += 1) {
            const radius = 2.8 + Math.random() * 1.5;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
            particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            particlePositions[i * 3 + 2] = radius * Math.cos(phi);
        }

        const particleGeometry = new BufferGeometry();
        particleGeometry.setAttribute("position", new Float32BufferAttribute(particlePositions, 3));
        const particleSystem = new Points(
            particleGeometry,
            new PointsMaterial({
                color: new Color("#e9d5ff"),
                size: 0.045,
                transparent: true,
                opacity: 0.95,
            }),
        );
        scene.add(particleSystem);

        let frameId = 0;
        let targetX = 0;
        let targetY = 0;

        const resize = () => {
            const { width, height } = wrapper.getBoundingClientRect();
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        };

        const onPointerMove = (event: PointerEvent) => {
            const rect = wrapper.getBoundingClientRect();
            targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
            targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.9;
        };

        const animate = () => {
            knot.rotation.x += 0.004;
            knot.rotation.y += 0.006;
            knot.rotation.x += (targetY * 0.45 - knot.rotation.x * 0.08) * 0.018;
            knot.rotation.y += (targetX * 0.8 - knot.rotation.y * 0.08) * 0.018;
            outerRing.rotation.z += 0.003;
            innerRing.rotation.y -= 0.004;
            particleSystem.rotation.y += 0.0018;
            particleSystem.rotation.x -= 0.0009;
            renderer.render(scene, camera);
            frameId = window.requestAnimationFrame(animate);
        };

        resize();
        animate();

        wrapper.addEventListener("pointermove", onPointerMove);
        window.addEventListener("resize", resize);

        return () => {
            window.cancelAnimationFrame(frameId);
            wrapper.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("resize", resize);
            particleGeometry.dispose();
            knot.geometry.dispose();
            (knot.material as MeshStandardMaterial).dispose();
            outerRing.geometry.dispose();
            (outerRing.material as MeshBasicMaterial).dispose();
            innerRing.geometry.dispose();
            (innerRing.material as MeshBasicMaterial).dispose();
            (particleSystem.material as PointsMaterial).dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[540px]"
        >
            <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute right-8 top-8 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />
            <div
                ref={wrapperRef}
                className="relative h-[420px] overflow-hidden"
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.2),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.16),transparent_26%)]" />
                <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

                <motion.svg
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    viewBox="0 0 560 420"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="cloudStroke" x1="92" y1="136" x2="444" y2="292" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#E9D5FF" stopOpacity="0.95" />
                            <stop offset="0.55" stopColor="#A855F7" stopOpacity="0.9" />
                            <stop offset="1" stopColor="#38BDF8" stopOpacity="0.9" />
                        </linearGradient>
                        <linearGradient id="cloudFill" x1="140" y1="122" x2="412" y2="310" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#1B1430" stopOpacity="0.84" />
                            <stop offset="1" stopColor="#0D1322" stopOpacity="0.34" />
                        </linearGradient>
                    </defs>

                    <motion.path
                        d="M172 276C117 276 84 244 84 198C84 154 114 122 156 116C171 74 208 48 252 48C304 48 346 82 356 128C365 124 376 122 388 122C431 122 466 157 466 200C466 242 434 276 392 276H172Z"
                        fill="url(#cloudFill)"
                        stroke="url(#cloudStroke)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.4 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.4, delay: 0.25 }}
                    />

                    <motion.path
                        d="M168 202C208 174 242 166 278 178C312 188 336 186 370 166"
                        stroke="#C084FC"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeOpacity="0.9"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.1, delay: 0.6 }}
                    />
                    <motion.path
                        d="M156 230C202 214 246 216 284 232C328 250 360 248 404 216"
                        stroke="#38BDF8"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeOpacity="0.78"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.1, delay: 0.8 }}
                    />

                    <circle cx="196" cy="196" r="9" fill="#E9D5FF" />
                    <circle cx="286" cy="182" r="12" fill="#A855F7" />
                    <circle cx="382" cy="214" r="10" fill="#38BDF8" />

                    <motion.g
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <path
                            d="M136 318C136 299.222 151.222 284 170 284H388C406.778 284 422 299.222 422 318V320C422 338.778 406.778 354 388 354H170C151.222 354 136 338.778 136 320V318Z"
                            fill="#120D1D"
                            fillOpacity="0.72"
                            stroke="#A855F7"
                            strokeOpacity="0.28"
                        />
                        <path d="M172 320H242" stroke="#C084FC" strokeWidth="8" strokeLinecap="round" />
                        <path d="M264 320H332" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
                        <path d="M352 320H384" stroke="#E9D5FF" strokeWidth="8" strokeLinecap="round" />
                    </motion.g>
                </motion.svg>
            </div>
        </motion.div>
    );
}

class X {
    #config: any;
    #resizeObserver?: ResizeObserver;
    #intersectionObserver?: IntersectionObserver;
    #resizeTimer?: number;
    #animationFrameId: number = 0;
    #clock: Clock = new Clock();
    #animationState = { elapsed: 0, delta: 0 };
    #isAnimating: boolean = false;
    #isVisible: boolean = false;
    canvas: HTMLCanvasElement;
    camera: PerspectiveCamera;
    scene: Scene;
    renderer: WebGLRenderer;
    size: any = { width: 0, height: 0, wWidth: 0, wHeight: 0, ratio: 0, pixelRatio: 0 };
    onBeforeRender: (state: { elapsed: number; delta: number }) => void = () => {};
    onAfterResize: (size: any) => void = () => {};

    constructor(config: any) {
        this.#config = config;
        this.canvas = this.#config.canvas;
        this.camera = new PerspectiveCamera(50, 1, 0.1, 100);
        this.scene = new Scene();
        this.renderer = new WebGLRenderer({
            canvas: this.canvas,
            powerPreference: "high-performance",
            alpha: true,
            antialias: true,
            ...this.#config.rendererOptions,
        });
        this.renderer.outputColorSpace = SRGBColorSpace;
        this.canvas.style.display = "block";
        this.#initObservers();
        this.resize();
    }
    #initObservers() {
        const parentEl = this.#config.size === "parent" ? this.canvas.parentNode as Element : null;
        if(parentEl) {
            this.#resizeObserver = new ResizeObserver(this.#onResize.bind(this));
            this.#resizeObserver.observe(parentEl);
        } else {
            window.addEventListener("resize", this.#onResize.bind(this));
        }
        this.#intersectionObserver = new IntersectionObserver(this.#onIntersection.bind(this), { threshold: 0 });
        this.#intersectionObserver.observe(this.canvas);
        document.addEventListener("visibilitychange", this.#onVisibilityChange.bind(this));
    }
    #onResize() { if (this.#resizeTimer) clearTimeout(this.#resizeTimer); this.#resizeTimer = window.setTimeout(this.resize.bind(this), 100); }
    resize() {
        const parentEl = this.#config.size === "parent" ? this.canvas.parentNode as HTMLElement : null;
        const w = parentEl ? parentEl.offsetWidth : window.innerWidth;
        const h = parentEl ? parentEl.offsetHeight : window.innerHeight;
        this.size.width = w; this.size.height = h; this.size.ratio = w / h;
        this.camera.aspect = this.size.ratio; this.camera.updateProjectionMatrix();
        const fovRad = (this.camera.fov * Math.PI) / 180;
        this.size.wHeight = 2 * Math.tan(fovRad / 2) * this.camera.position.z; this.size.wWidth = this.size.wHeight * this.camera.aspect;
        this.renderer.setSize(w, h); this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.onAfterResize(this.size);
    }
    #onIntersection(e: any) { this.#isAnimating = e[0].isIntersecting; this.#isAnimating ? this.#startAnimation() : this.#stopAnimation(); }
    #onVisibilityChange() { if (this.#isAnimating) document.hidden ? this.#stopAnimation() : this.#startAnimation(); }
    #startAnimation() { if (this.#isVisible) return; this.#isVisible = true; this.#clock.start(); const f = () => { this.#animationFrameId = requestAnimationFrame(f); this.#animationState.delta = this.#clock.getDelta(); this.#animationState.elapsed += this.#animationState.delta; this.onBeforeRender(this.#animationState); this.renderer.render(this.scene, this.camera); }; f(); }
    #stopAnimation() { if (this.#isVisible) { cancelAnimationFrame(this.#animationFrameId); this.#isVisible = false; this.#clock.stop(); } }
    dispose() { this.#stopAnimation(); this.#resizeObserver?.disconnect(); this.#intersectionObserver?.disconnect(); window.removeEventListener("resize", this.#onResize.bind(this)); document.removeEventListener("visibilitychange", this.#onVisibilityChange.bind(this)); this.scene.clear(); this.renderer.dispose(); }
}

class W {
    config: any;
    positionData: Float32Array;
    velocityData: Float32Array;
    sizeData: Float32Array;
    center: Vector3 = new Vector3();

    constructor(config: any) {
        this.config = config;
        this.positionData = new Float32Array(3 * config.count);
        this.velocityData = new Float32Array(3 * config.count);
        this.sizeData = new Float32Array(config.count);
        this.#initializePositions(); this.#initializeVelocities(); this.setSizes();
    }
    #initializePositions() { const { count, maxX, maxY, maxZ } = this.config; this.center.toArray(this.positionData, 0); for (let i = 1; i < count; i++) { const idx = 3 * i; this.positionData[idx] = MathUtils.randFloatSpread(2 * maxX); this.positionData[idx + 1] = MathUtils.randFloatSpread(2 * maxY); this.positionData[idx + 2] = MathUtils.randFloatSpread(2 * maxZ); } }
    #initializeVelocities() {
        const { count, maxVelocity } = this.config;
        const speed = (maxVelocity ?? 0.05) * 0.5;
        for (let i = 1; i < count; i++) {
            const idx = 3 * i;
            this.velocityData[idx] = MathUtils.randFloatSpread(speed);
            this.velocityData[idx + 1] = MathUtils.randFloatSpread(speed);
            this.velocityData[idx + 2] = MathUtils.randFloatSpread(speed);
        }
    }
    setSizes() { const { count, size0, minSize, maxSize } = this.config; this.sizeData[0] = size0; for (let i = 1; i < count; i++) this.sizeData[i] = MathUtils.randFloat(minSize, maxSize); }
    update(deltaInfo: { delta: number }) {
        const { config, center, positionData, sizeData, velocityData } = this;
        const startIdx = config.controlSphere0 ? 1 : 0;
        if (config.controlSphere0) { new Vector3().fromArray(positionData, 0).lerp(center, 0.1).toArray(positionData, 0); new Vector3(0, 0, 0).toArray(velocityData, 0); }
        for (let i = startIdx; i < config.count; i++) {
            const base = 3 * i;
            const pos = new Vector3().fromArray(positionData, base); const vel = new Vector3().fromArray(velocityData, base);
            vel.y -= deltaInfo.delta * config.gravity * sizeData[i]; vel.multiplyScalar(config.friction); vel.clampLength(0, config.maxVelocity); pos.add(vel);
            for (let j = i + 1; j < config.count; j++) { const otherBase = 3 * j; const otherPos = new Vector3().fromArray(positionData, otherBase); const diff = new Vector3().subVectors(otherPos, pos); const dist = diff.length(); const sumRadius = sizeData[i] + sizeData[j]; if (dist < sumRadius) { const overlap = (sumRadius - dist) * 0.5; diff.normalize(); pos.addScaledVector(diff, -overlap); otherPos.addScaledVector(diff, overlap); pos.toArray(positionData, base); otherPos.toArray(positionData, otherBase); } }
            if (Math.abs(pos.x) + sizeData[i] > config.maxX) { pos.x = Math.sign(pos.x) * (config.maxX - sizeData[i]); vel.x *= -config.wallBounce; }
            if (pos.y - sizeData[i] < -config.maxY) { pos.y = -config.maxY + sizeData[i]; vel.y *= -config.wallBounce; }
            if (Math.abs(pos.z) + sizeData[i] > config.maxZ) { pos.z = Math.sign(pos.z) * (config.maxZ - sizeData[i]); vel.z *= -config.wallBounce; }
            pos.toArray(positionData, base); vel.toArray(velocityData, base);
        }
    }
}

const U = new Object3D();
class Z extends InstancedMesh {
    config: any;
    physics: W;
    ambientLight: AmbientLight;
    light: PointLight;
    constructor(renderer: WebGLRenderer, params: any) {
        const pmrem = new PMREMGenerator(renderer); const envTexture = pmrem.fromScene(new RoomEnvironment(renderer)).texture; pmrem.dispose();
        const geometry = new SphereGeometry(1, 24, 24);
        const material = new MeshPhysicalMaterial({ envMap: envTexture, ...params.materialParams });
        super(geometry, material, params.count);
        this.config = params; this.physics = new W(this.config);
        this.ambientLight = new AmbientLight(0xffffff, params.ambientIntensity); this.add(this.ambientLight);
        this.light = new PointLight(0xffffff, params.lightIntensity, 100, 1); this.add(this.light);
        this.setColors(this.config.colors);
    }
    setColors(colors: (string | Color)[]) {
        if (!Array.isArray(colors) || !colors.length) return;
        const colorObjs = colors.map(c => c instanceof Color ? c : new Color(c));
        for (let i = 0; i < this.count; i++) this.setColorAt(i, colorObjs[i % colorObjs.length]);
        if (this.instanceColor) this.instanceColor.needsUpdate = true;
    }
    update(deltaInfo: { delta: number }) {
        this.physics.update(deltaInfo);
        for (let i = 0; i < this.count; i++) {
            U.position.fromArray(this.physics.positionData, 3 * i);
            U.scale.setScalar(this.physics.sizeData[i]);
            U.updateMatrix();
            this.setMatrixAt(i, U.matrix);
        }
        this.instanceMatrix.needsUpdate = true;
        if (this.config.controlSphere0) this.light.position.fromArray(this.physics.positionData, 0);
    }
}

const pointer = new Vector2();
function onPointerMove(e: PointerEvent) {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
}

const defaultBallpitConfig = {
    count: 200,
    materialParams: { metalness: 0.7, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 },
    minSize: 0.3, maxSize: 0.8, size0: 1.0,
    gravity: 0, friction: 0.999, wallBounce: 1, maxVelocity: 0.08,
    maxX: 10, maxY: 10, maxZ: 10,
    controlSphere0: true, followCursor: true,
    lightIntensity: 3, ambientIntensity: 1.5,
};

const lightColors = ["#E5E5E5", "#CCCCCC", "#B2B2B2"];
const darkColors = ["#444444", "#222222", "#111111"];

type BallpitProps = Partial<typeof defaultBallpitConfig & { colors: (string | Color)[] }>;

interface InteractiveHeroProps {
    brandName?: string;
    heroTitle?: string;
    heroDescription?: string;
    className?: string;
    ballpitConfig?: BallpitProps;
}

export const InteractiveHero: React.FC<InteractiveHeroProps> = ({
    brandName = "DATA DYNAMO",
    heroTitle = "Cloud Intelligence Evolved",
    heroDescription = "Advanced cloud computing solutions powered by AWS expertise",
    className,
    ballpitConfig = {},
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { theme } = useTheme();

    const config = useMemo(() => ({
        ...defaultBallpitConfig,
        ...ballpitConfig,
        colors: theme === 'dark' ? darkColors : lightColors,
    }), [ballpitConfig, theme]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const three = new X({ canvas, size: "parent" });
        three.renderer.toneMapping = ACESFilmicToneMapping;
        three.camera.position.set(0, 0, 20);

        const spheres = new Z(three.renderer, config);
        three.scene.add(spheres);

        const raycaster = new Raycaster();
        const plane = new Plane(new Vector3(0, 0, 1), 0);
        const intersectionPoint = new Vector3();

        if (config.followCursor) {
            window.addEventListener("pointermove", onPointerMove);
        }

        three.onBeforeRender = (deltaInfo) => {
            if (config.followCursor) {
                raycaster.setFromCamera(pointer, three.camera);
                if (raycaster.ray.intersectPlane(plane, intersectionPoint)) {
                    spheres.physics.center.copy(intersectionPoint);
                }
            }
            spheres.update(deltaInfo);
        };
        
        three.onAfterResize = (size) => {
            spheres.physics.config.maxX = size.wWidth / 2;
            spheres.physics.config.maxY = size.wHeight / 2;
            spheres.physics.config.maxZ = size.wWidth / 4;
        };

        return () => {
            if (config.followCursor) {
                window.removeEventListener("pointermove", onPointerMove);
            }
            three.dispose();
        };
    }, [config]);

    return (
        <div className={cn("relative w-full min-h-[68vh] overflow-hidden bg-background sm:min-h-[72vh] lg:min-h-[78vh]", className)}>
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

            <main className="relative z-10 px-4 pb-16 pt-24 sm:pb-20 sm:pt-28">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75 }}
                        className="flex max-w-2xl flex-col items-start text-left ml-0 sm:ml-4 lg:ml-12 xl:ml-20 lg:max-w-3xl"
                    >
                        <div className="inline-flex items-center rounded-full border border-primary/20 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary/80 backdrop-blur-md">
                            Scalable Cloud Systems
                        </div>
                        <h1 className="mt-6 text-3xl font-black tracking-[-0.04em] text-foreground sm:text-4xl md:text-5xl lg:text-6xl lg:whitespace-nowrap lg:leading-[1]">
                            {heroTitle}
                        </h1>
                        <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-lg">
                            {heroDescription}
                        </p>
                        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
                            <a
                                href="#services"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-[1.03] hover:bg-primary/90"
                            >
                                Explore Services
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

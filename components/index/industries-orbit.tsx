"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Banknote,
  Building2,
  ShoppingBag,
  Truck,
  Tv,
} from "lucide-react";
import {
  AmbientLight,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
  WireframeGeometry,
} from "three";

const industries = [
  {
    name: "Financial Services",
    description: "Fraud-aware data platforms, transaction observability, and resilient workloads for regulated environments.",
    icon: Banknote,
  },
  {
    name: "Healthcare",
    description: "Secure analytics, governed patient data flows, and automation built around compliance requirements.",
    icon: Activity,
  },
  {
    name: "Retail & Commerce",
    description: "Demand forecasting, customer intelligence, and storefront infrastructure tuned for seasonal scale.",
    icon: ShoppingBag,
  },
  {
    name: "Logistics",
    description: "Fleet telemetry, route intelligence, and event-driven systems that reduce operational lag.",
    icon: Truck,
  },
  {
    name: "Public Sector",
    description: "Modern platforms for digital services, reporting, and infrastructure reliability across departments.",
    icon: Building2,
  },
  {
    name: "Media & Platforms",
    description: "Streaming-ready systems, content pipelines, and analytics that keep performance visible in real time.",
    icon: Tv,
  },
];

export function IndustriesOrbit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;

    if (!canvas || !wrapper) return;

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 11;

    const renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambient = new AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const group = new Group();
    scene.add(group);

    const wireframe = new LineSegments(
      new WireframeGeometry(new IcosahedronGeometry(3.2, 1)),
      new LineBasicMaterial({
        color: new Color("#9f67ff"),
        transparent: true,
        opacity: 0.45,
      }),
    );
    group.add(wireframe);

    const innerWireframe = new LineSegments(
      new WireframeGeometry(new IcosahedronGeometry(2.1, 0)),
      new LineBasicMaterial({
        color: new Color("#5f34c9"),
        transparent: true,
        opacity: 0.6,
      }),
    );
    innerWireframe.rotation.set(0.4, 0.2, 0.1);
    group.add(innerWireframe);

    const particleGeometry = new BufferGeometry();
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 4.2 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    particleGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));

    const particles = new Points(
      particleGeometry,
      new PointsMaterial({
        color: new Color("#d6c3ff"),
        size: 0.05,
        transparent: true,
        opacity: 0.9,
      }),
    );
    group.add(particles);

    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      const { width, height } = wrapper.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.9;
    };

    const animate = () => {
      group.rotation.y += 0.0025;
      group.rotation.x += 0.0012;
      group.rotation.y += (pointerX - group.rotation.y * 0.2) * 0.015;
      group.rotation.x += (-pointerY - group.rotation.x * 0.2) * 0.015;
      particles.rotation.y -= 0.0015;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    animate();

    wrapper.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      wrapper.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      particleGeometry.dispose();
      (
        wireframe.material as LineBasicMaterial
      ).dispose();
      (
        innerWireframe.material as LineBasicMaterial
      ).dispose();
      (particles.material as PointsMaterial).dispose();
      wireframe.geometry.dispose();
      innerWireframe.geometry.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-gradient-to-b from-background via-background to-primary/10 py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(124,58,237,0.14),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(91,33,182,0.16),transparent_24%)]" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold uppercase tracking-[0.32em] text-primary/75"
            >
              Industries We Serve
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="max-w-xl text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl"
            >
              Built for teams that run complex, high-stakes operations.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              We design data and cloud systems around the realities of your sector,
              from compliance pressure and uptime expectations to analytics maturity and scaling patterns.
            </motion.p>
            <div
              ref={wrapperRef}
              className="relative hidden h-[320px] overflow-hidden rounded-3xl border border-primary/15 bg-black/25 backdrop-blur-sm lg:block"
            >
              <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  whileHover={{ y: -6, rotateX: 5, rotateY: index % 2 === 0 ? 4 : -4 }}
                  className="rounded-3xl border border-border/80 bg-black/35 p-6 backdrop-blur-md"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">{industry.name}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">{industry.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

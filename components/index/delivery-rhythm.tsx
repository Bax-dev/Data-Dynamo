"use client";

import { motion } from "framer-motion";

const steps = [
  {
    label: "01",
    title: "Assess",
    description: "We map data flows, technical constraints, and business priorities before touching architecture.",
  },
  {
    label: "02",
    title: "Design",
    description: "Cloud topology, security controls, and analytics layers are shaped around your operating model.",
  },
  {
    label: "03",
    title: "Deploy",
    description: "Infrastructure, automation, and observability are rolled out in controlled phases with visibility built in.",
  },
  {
    label: "04",
    title: "Optimize",
    description: "We tune cost, performance, and reliability continuously as workloads and teams evolve.",
  },
];

export function DeliveryRhythm() {
  return (
    <section className="relative overflow-hidden bg-background py-24">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(124,58,237,0.06),transparent_28%,transparent_72%,rgba(91,33,182,0.08))]" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-primary/75"
          >
            Delivery Rhythm
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.04 }}
            className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl"
          >
            Structured delivery without the drag of over-engineered process.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            Every engagement moves through a clear technical rhythm so your team always knows what is being solved, what is live, and what gets measured next.
          </motion.p>
        </div>

        <div className="relative grid gap-6 lg:grid-cols-4">
          <div className="absolute left-6 right-6 top-8 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl border border-border/80 bg-black/30 p-6 backdrop-blur-md"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-lg font-semibold text-primary">
                {step.label}
              </div>
              <h3 className="mb-3 text-2xl font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Contact", href: "#contact" },
];

interface TabProps {
  item: NavItem;
  setPosition: (position: { left: number; width: number; opacity: number }) => void;
}

function NavHeader() {
  const [position, setPosition] = useState({ left: 0, width: 0, opacity: 0 });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
          : "border-transparent bg-background/40 backdrop-blur"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          aria-label="Data Dynamo home"
          className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-lg font-bold tracking-tight text-transparent sm:text-xl"
        >
          DATA DYNAMO
        </Link>

        <ul
          className="relative hidden w-fit rounded-full border border-primary/40 bg-background/70 p-1 backdrop-blur md:flex"
          onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
        >
          {NAV_ITEMS.map((item) => (
            <Tab key={item.href} item={item} setPosition={setPosition} />
          ))}
          <Cursor position={position} />
        </ul>

        <Link
          href="#contact"
          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-105 hover:bg-primary/90"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}

const Tab = ({ item, setPosition }: TabProps) => {
  const ref = useRef<HTMLLIElement>(null);
  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({ width, opacity: 1, left: ref.current.offsetLeft });
      }}
      className="relative z-10 block"
    >
      <a
        href={item.href}
        className="block cursor-pointer px-4 py-2 text-xs font-medium uppercase tracking-wide text-foreground mix-blend-difference md:px-5 md:text-sm"
      >
        {item.label}
      </a>
    </li>
  );
};

const Cursor = ({ position }: { position: { left: number; width: number; opacity: number } }) => {
  return (
    <motion.li
      animate={position}
      className="absolute z-0 h-9 rounded-full bg-gradient-to-r from-primary to-secondary md:h-10"
    />
  );
};

export default NavHeader;

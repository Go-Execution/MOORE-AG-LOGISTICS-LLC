import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";

/* ─── Single Card ─────────────────────────────────────────── */
function Card({ item, i, total, stepX, stepY, stepZ, mouseX, mouseY, containerRef }) {
  const ref = useRef(null);

  const distance = useTransform(
    [mouseX, mouseY],
    ([mx, my]) => {
      if (!ref.current) return 999;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return Math.sqrt(Math.pow(mx - cx, 2) + Math.pow(my - cy, 2));
    }
  );

  const targetUplift = useTransform(distance, [0, 320], [-60, 0]);
  const uplift = useSpring(targetUplift, { mass: 0.4, stiffness: 280, damping: 22 });

  const cardTransform = useTransform(uplift, (u) =>
    `translate3d(${i * stepX}px, ${i * stepY + u}px, ${i * stepZ}px) rotateY(-38deg)`
  );

  return (
    <motion.div
      ref={ref}
      style={{
        position: "absolute",
        width: "200px",
        height: "270px",
        overflow: "hidden",
        boxShadow: "4px 8px 30px rgba(0,0,0,0.25), 0 0 0 1px rgba(4,16,33,0.08)",
        transform: cardTransform,
        transformStyle: "preserve-3d",
        cursor: "pointer",
        borderRadius: "1px",
        border: "1px solid var(--line)",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transition: "transform 0.5s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      />

      {/* subtle gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(160deg, transparent 55%, rgba(4,16,33,0.4) 100%)",
        pointerEvents: "none",
      }} />

      {/* index badge */}
      <div style={{
        position: "absolute",
        top: "0.6rem",
        left: "0.6rem",
        color: "rgba(252,248,240,0.7)",
        fontFamily: "'Lora', serif",
        fontSize: "0.6rem",
        letterSpacing: "0.1em",
      }}>
        {String((i % total) + 1).padStart(2, "0")}
      </div>

      {/* title */}
      <div style={{
        position: "absolute",
        bottom: "0.6rem",
        left: "0.6rem",
        right: "0.6rem",
        color: "rgba(252,248,240,0.85)",
        fontFamily: "'Lora', serif",
        fontSize: "0.6rem",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}>
        {item.title}
      </div>
    </motion.div>
  );
}

/* ─── CollectionSurfer (Contained) ───────────────────────── */
export function CollectionSurfer({ items, height = "520px" }) {
  const containerRef = useRef(null);
  const duplicated = [...items, ...items];

  const scrollPerItem = 300;
  const loopDistance = items.length * scrollPerItem;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const stepX = 160;
  const stepY = -50;
  const stepZ = -180;

  const startOffsetX = -260;
  const startOffsetY = 80;

  const rawX = useTransform(scrollYProgress, [0, 1], [startOffsetX + 200, startOffsetX - items.length * stepX * 0.6]);
  const rawY = useTransform(scrollYProgress, [0, 1], [startOffsetY, startOffsetY + items.length * 20]);
  const rawZ = useTransform(scrollYProgress, [0, 1], [0, items.length * 30]);

  const tx = useSpring(rawX, { mass: 0.1, stiffness: 80, damping: 18 });
  const ty = useSpring(rawY, { mass: 0.1, stiffness: 80, damping: 18 });

  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: height,
        overflow: "hidden",
        background: "var(--canvas)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
      onMouseMove={(e) => { mouseX.set(e.clientX); mouseY.set(e.clientY); }}
      onMouseLeave={() => { mouseX.set(-9999); mouseY.set(-9999); }}
    >
      {/* 3D scene */}
      <div style={{
        position: "absolute",
        inset: 0,
        perspective: "1400px",
        perspectiveOrigin: "30% 60%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}>
        <motion.div style={{
          position: "relative",
          width: 0,
          height: 0,
          x: tx,
          y: ty,
          transformStyle: "preserve-3d",
        }}>
          {duplicated.map((item, i) => (
            <Card
              key={`${item.id}-${i}`}
              item={item}
              i={i}
              total={items.length}
              stepX={stepX}
              stepY={stepY}
              stepZ={stepZ}
              mouseX={mouseX}
              mouseY={mouseY}
              containerRef={containerRef}
            />
          ))}
        </motion.div>
      </div>

      {/* left fade mask */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, bottom: 0,
        width: "120px",
        background: "linear-gradient(to right, var(--canvas), transparent)",
        pointerEvents: "none",
        zIndex: 10,
      }} />

      {/* right fade mask */}
      <div style={{
        position: "absolute",
        top: 0, right: 0, bottom: 0,
        width: "120px",
        background: "linear-gradient(to left, var(--canvas), transparent)",
        pointerEvents: "none",
        zIndex: 10,
      }} />

      {/* scroll hint */}
      <div style={{
        position: "absolute",
        bottom: "1rem",
        right: "1.5rem",
        fontFamily: "'Lora', serif",
        fontSize: "0.65rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "var(--ink)",
        opacity: 0.35,
        zIndex: 20,
      }}>
        scroll to pan ↓
      </div>
    </div>
  );
}

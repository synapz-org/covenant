import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useTransition } from "@/lib/transitionStore";

export default function FadeIn({
  children,
  viewport = 25,
  duration = 0.6,
  delay = 0,
}) {
  const { isTransitioning } = useTransition();
  let ref = useRef(null);

  let isInview = useInView(ref, {
    once: true,
    margin: `0px 0px -${viewport}% 0px`,
  });

  const variants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInview && isTransitioning ? "hidden" : "visible"}
      variants={variants}
      transition={{ duration: duration, delay: delay }}
    >
      {children}
    </motion.div>
  );
}

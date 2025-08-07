import SVG from "@/objects/SVG";
import { motion } from "motion/react";
import { useTransition } from "@/lib/transitionStore";

export default function Section({ data }) {
  const { isTransitioning } = useTransition();

  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.4,
        ease: "easeOut",
        delay: 0.4,
        when: "beforeChildren",
      },
    },
  };

  const opacityVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 0 },
    },
  };

  const blurVariants = {
    hidden: { filter: "blur(6px)", opacity: 0 },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 0.1 },
    },
  };

  const sizeVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        type: "tween",
        duration: 0.6,
        ease: [0.87, 0, 0.13, 1.0],
        delay: 0.1,
      },
    },
  };

  const arrowVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.4,
        ease: "easeOut",
        delay: 0.45,
      },
    },
  };

  return (
    <motion.div
      className="relative flex h-[100svh] w-[100vw] flex-shrink-0 items-center justify-center border-r-[1px] border-[black]/10 transition-colors duration-250 dark:border-[white]/10 md:w-[50vw]"
      initial="hidden"
      animate={isTransitioning ? "hidden" : "visible"}
      variants={variants}
    >
      <motion.div variants={opacityVariants}>
        <SVG
          src={data.logo}
          className="h-full max-h-[14.6rem] w-full max-w-[13rem]"
        />
      </motion.div>

      <div className="group absolute bottom-[2rem] right-[2.4rem] flex items-end gap-[0.9rem]">
        <motion.p
          variants={blurVariants}
          className="flex-shrink-0 font-aeonik text-[1.2rem] uppercase transition-opacity duration-350 group-hover:!opacity-80"
        >
          Explore {data.title}
        </motion.p>
        <motion.a
          className="flex h-[5.5rem] w-[5.5rem] origin-bottom-left items-start justify-end bg-red-light p-[0.6rem]"
          href={data.link.src}
          target={data.link.target}
          variants={sizeVariants}
        >
          <div className="relative h-[1.95rem] w-[1.95rem] overflow-hidden">
            <motion.div variants={arrowVariants}>
              <SVG
                src="/svg/arrow.svg"
                className="ease-custom absolute right-0 top-0 h-full w-full transition-transform duration-650 group-hover:translate-x-[100%] group-hover:translate-y-[-100%]"
              />
              <SVG
                src="/svg/arrow.svg"
                className="ease-custom absolute right-0 top-0 h-full w-full translate-x-[-100%] translate-y-[100%] transition-transform duration-650 group-hover:translate-x-[0%] group-hover:translate-y-[0%]"
              />
            </motion.div>
          </div>
        </motion.a>
      </div>
    </motion.div>
  );
}

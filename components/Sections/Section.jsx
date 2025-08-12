import SVG from "@/objects/SVG";
import { motion } from "motion/react";
import { useTransition } from "@/lib/transitionStore";
import { useEffect, useState } from "react";
import Figure from "@/objects/Figure";
import Video from "@/components/Video";

export default function Section({ data }) {
  const { isTransitioning } = useTransition();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 1400);
  }, []);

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
      className={`relative mt-[5rem] grid h-[65svh] w-[100vw] place-items-center border-b-[1px] border-[black]/10 transition-colors duration-250 dark:border-[white]/10 sm:border-b-[0] sm:border-r-[1px] md:mt-0 md:h-[100svh] md:w-[45vw] ${data.active && "group cursor-pointer"} ${!data.active && "pointer-events-none"}`}
      initial="hidden"
      animate={isTransitioning ? "hidden" : "visible"}
      variants={variants}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={() => window.open(data.link.src, "_blank")}
    >
      <motion.div
        variants={opacityVariants}
        className="grid-area-1 relative z-10"
      >
        <SVG
          src={data.logo}
          className="relative z-10 h-full max-h-[11.2rem] w-full max-w-[15.5rem] sm:max-h-[15rem] sm:max-w-[19rem]"
        />
      </motion.div>

      <div
        className={`absolute bottom-[2rem] right-[2.4rem] z-10 flex items-end gap-[0.9rem]`}
      >
        <motion.p
          variants={blurVariants}
          className={`flex-shrink-0 font-aeonik text-[1.2rem] uppercase transition-opacity duration-350 group-hover:!opacity-80 ${!data.active && "!opacity-50"}`}
        >
          {data.active ? `Explore ${data.title}` : `${data.title}`}
        </motion.p>
        <motion.a
          className={`flex h-[5.5rem] w-[5.5rem] origin-bottom-left items-start justify-end bg-red-light p-[0.6rem] ${!data.active && "pointer-events-none !bg-black-500 !opacity-30"}`}
          href={data.link.src}
          target={data.link.target}
          variants={sizeVariants}
        >
          <div className="relative h-[1.95rem] w-[1.95rem] overflow-hidden">
            <motion.div variants={arrowVariants}>
              <SVG
                src="/svg/arrow.svg"
                className="absolute right-0 top-0 h-full w-full transition-transform duration-650 ease-custom group-hover:translate-x-[100%] group-hover:translate-y-[-100%]"
              />
              <SVG
                src="/svg/arrow.svg"
                className="absolute right-0 top-0 h-full w-full translate-x-[-100%] translate-y-[100%] transition-transform duration-650 ease-custom group-hover:translate-x-[0%] group-hover:translate-y-[0%]"
              />
            </motion.div>
          </div>
        </motion.a>
      </div>
      {isLoaded && data.active && <Video data={data} playing={isHovering} />}
      {!data.active && (
        <Figure
          ratio="1/1"
          image={data.background}
          className="!absolute left-1/2 top-1/2 !z-0 h-auto w-full -translate-x-1/2 -translate-y-1/2 scale-[0.75] opacity-100 transition-opacity duration-250 dark:opacity-20 sm:scale-[0.65]"
          width={438}
          height={438}
          alt={data.title}
        />
      )}
      {/* <Noise isLoaded={isLoaded} /> */}
    </motion.div>
  );
}

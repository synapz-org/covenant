import Container from "@/objects/Container";
import { motion } from "framer-motion";
import Logo from "@/objects/SVG/Logo";
import { useTheme } from "@/lib/themeStore";
import SVG from "@/objects/SVG";

export default function HeaderDesktop({ data, isTransitioning }) {
  const { theme, setTheme } = useTheme();

  const variants = {
    hidden: { filter: "blur(6px)", opacity: 0 },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 0.4 },
    },
  };

  return (
    <Container
      className="cHeader !fixed left-0 top-0 z-[2000] w-full"
      tag="header"
      padding
    >
      <motion.div
        initial="hidden"
        animate={isTransitioning ? "hidden" : "visible"}
        variants={variants}
        className="flex items-start justify-between py-[1.2rem] sm:py-[2rem]"
      >
        <Logo className="h-auto w-[24rem] flex-shrink-0 text-red-light transition-colors duration-250 sm:w-[32.5rem]" />

        <div className="flex items-center gap-[3rem]">
          {/* Theme toggle */}
          <div className="flex items-center gap-[0.4rem] rounded-[0.3rem] bg-red-light p-[0.3rem]">
            <button
              className="relative rounded-[0.3rem] p-[0.3rem]"
              onClick={() => {
                setTheme("light");
              }}
            >
              {theme === "light" && (
                <motion.div
                  className="absolute inset-0 rounded-[0.3rem] bg-white-0 transition-colors duration-250 dark:bg-black-1000"
                  layoutId="theme-toggle"
                />
              )}
              <SVG
                src="/svg/sun.svg"
                className="relative z-10 h-[1.2rem] w-[1.2rem] invert transition-all duration-250 dark:invert-0"
              />
            </button>
            <button
              className="relative rounded-[0.3rem] p-[0.3rem]"
              onClick={() => {
                setTheme("dark");
              }}
            >
              {theme === "dark" && (
                <motion.div
                  className="absolute inset-0 rounded-[0.3rem] bg-white-0 transition-colors duration-250 dark:bg-black-1000"
                  layoutId="theme-toggle"
                />
              )}
              <SVG
                src="/svg/moon.svg"
                className="relative z-10 h-[1.2rem] w-[1.2rem]"
              />
            </button>
          </div>

          {/* Menu items */}
          <div className="flex items-center gap-[3rem] text-[1.8rem] font-medium tracking-[-0.02em]">
            {data.items.map((item) => (
              <a href={item.src} target={item.target} key={item.label}>
                <div className="group">
                  <span className="hover:text-red-light group-hover:transition-colors group-hover:duration-350">
                    {item.label}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-[1.8rem]">
            {data.socials.map((item) => (
              <a
                href={item.src}
                target={item.target}
                key={item.label}
                className="group relative"
              >
                <SVG
                  src={item.icon}
                  className="relative z-10 h-[2.4rem] w-[2.4rem] transition-all duration-250 group-hover:invert dark:invert dark:group-hover:invert-0"
                />
                <div className="absolute inset-[-0.4rem] z-0 scale-[0.6] rounded-[0.3rem] bg-red-light opacity-0 transition-all duration-250 group-hover:scale-100 group-hover:opacity-100"></div>
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </Container>
  );
}

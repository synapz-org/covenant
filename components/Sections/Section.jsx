import SVG from "@/objects/SVG";

export default function Section({ data }) {
  return (
    <div className="relative flex h-[100svh] w-[50vw] flex-shrink-0 items-center justify-center border-r-[1px] border-[black]/10 transition-colors duration-250 dark:border-[white]/10">
      <SVG
        src={data.logo}
        className="h-full max-h-[14.6rem] w-full max-w-[13rem]"
      />

      <div className="group absolute bottom-[2rem] right-[2.4rem] flex items-end gap-[0.9rem]">
        <p className="flex-shrink-0 font-aeonik text-[1.2rem] uppercase transition-opacity duration-350 group-hover:opacity-80">
          Explore {data.title}
        </p>
        <a
          className="flex h-[5.5rem] w-[5.5rem] items-start justify-end bg-red-light p-[0.6rem]"
          href={data.link.src}
          target={data.link.target}
        >
          <div className="relative h-[1.95rem] w-[1.95rem] overflow-hidden">
            <SVG
              src="/svg/arrow.svg"
              className="ease-custom absolute right-0 top-0 h-full w-full transition-transform duration-650 group-hover:translate-x-[100%] group-hover:translate-y-[-100%]"
            />
            <SVG
              src="/svg/arrow.svg"
              className="ease-custom absolute right-0 top-0 h-full w-full translate-x-[-100%] translate-y-[100%] transition-transform duration-650 group-hover:translate-x-[0%] group-hover:translate-y-[0%]"
            />
          </div>
        </a>
      </div>
    </div>
  );
}

import { data } from "@/data/data";

import Headings from "@/components/Headings";
import Noise from "@/components/Noise";
import Sections from "@/components/Sections/Sections";

export default async function HomePage() {
  return (
    <>
      {/* <Noise /> */}
      <Headings data={data} />
      <Sections data={data} />
      <Noise />
    </>
  );
}

import { data } from "@/data/data";
import Headings from "@/components/Headings";
import Infinite from "@/components/Sections/Infinite";
import Noise from "@/components/Noise";

export default async function HomePage() {
  return (
    <>
      <Noise />
      <Headings data={data} />
      <Infinite data={data} />
    </>
  );
}

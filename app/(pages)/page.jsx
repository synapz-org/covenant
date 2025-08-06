import { data } from "@/data/data";
import Headings from "@/components/Headings";
import Sections from "@/components/Sections/Sections";
import Noise from "@/components/Noise";

export default async function HomePage() {
  return (
    <>
      <Noise />
      <Headings data={data} />
      <Sections data={data} />
    </>
  );
}

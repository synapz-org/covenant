import { data } from "@/data/data";
import Headings from "@/components/Headings";

export default async function HomePage() {
  return (
    <>
      <Headings data={data} />
    </>
  );
}

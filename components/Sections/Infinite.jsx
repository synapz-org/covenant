"use client";
import Sections from "./Sections";

export default function Infinite({ data }) {
  return (
    <>
      <Sections data={data} />
      <Sections data={data} />
      <Sections data={data} />
    </>
  );
}

import Link from "next/link";

import { getTeamSession } from "@/lib/teamAuth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Covenant Comms Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function TeamCommsPage() {
  const session = await getTeamSession();

  return (
    <section className="min-h-[100svh] bg-black-1000 text-white-0">
      <div className="flex items-center justify-between gap-4 border-b border-white-0/10 px-6 py-4">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[1.2rem] uppercase tracking-[0.18em] text-red-dark">
            Team only
          </p>
          <h1 className="font-title leading-none text-[2.4rem] uppercase">
            Covenant comms dashboard
          </h1>
        </div>
        <div className="flex items-center gap-4 font-mono text-[1.2rem] uppercase tracking-[0.14em] text-white-0/60">
          <span className="hidden sm:inline">{session?.email}</span>
          <Link
            className="text-red-dark hover:opacity-80"
            href="/team/comms/auth/signout"
          >
            Sign out
          </Link>
        </div>
      </div>
      <iframe
        className="h-[calc(100svh-7.2rem)] w-full border-0"
        src="/team/comms/raw"
        title="Covenant comms dashboard"
      />
    </section>
  );
}

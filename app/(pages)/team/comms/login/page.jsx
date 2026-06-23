import Link from "next/link";

import { hasAccessPolicy } from "@/lib/teamAuth";

export const metadata = {
  title: "Covenant Comms Login",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function TeamCommsLogin({ searchParams }) {
  const params = await searchParams;
  const returnTo = params?.returnTo || "/team/comms";
  const missing = [
    !process.env.GOOGLE_CLIENT_ID && "GOOGLE_CLIENT_ID",
    !process.env.GOOGLE_CLIENT_SECRET && "GOOGLE_CLIENT_SECRET",
    !process.env.COVENANT_AUTH_SECRET && "COVENANT_AUTH_SECRET",
    !hasAccessPolicy() && "COVENANT_ALLOWED_EMAILS or COVENANT_ALLOWED_DOMAINS",
  ].filter(Boolean);

  return (
    <section className="min-h-[100svh] bg-black-1000 px-6 py-40 text-white-0">
      <div className="mx-auto flex max-w-[72rem] flex-col gap-8 rounded-[2rem] border border-red-dark/40 bg-black-900 p-10">
        <p className="font-mono text-[1.4rem] uppercase tracking-[0.2em] text-red-dark">
          Team only
        </p>
        <div className="flex flex-col gap-4">
          <h1 className="font-title text-[6rem] uppercase leading-[0.9]">
            Covenant comms dashboard
          </h1>
          <p className="max-w-[56rem] text-[2rem] leading-[1.35] text-white-0/70">
            Sign in with an approved Covenant Google account to view the
            internal comms dashboard.
          </p>
        </div>

        {missing.length > 0 ? (
          <div className="rounded-[1.2rem] border border-red-dark/50 bg-red-dark/10 p-5 text-[1.6rem] leading-[1.4] text-white-0/80">
            This page is protected, but deployment is missing:
            <ul className="mt-3 list-disc pl-7">
              {missing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : (
          <Link
            className="w-fit rounded-full bg-red-dark px-8 py-4 font-mono text-[1.4rem] uppercase tracking-[0.16em] text-white-0 transition-opacity hover:opacity-80"
            href={`/team/comms/auth/start?returnTo=${encodeURIComponent(returnTo)}`}
          >
            Sign in with Google
          </Link>
        )}
      </div>
    </section>
  );
}

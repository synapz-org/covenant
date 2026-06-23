import { requireTeamSession } from "@/lib/teamAuth";

export default async function TeamCommsProtectedLayout({ children }) {
  await requireTeamSession();

  return children;
}

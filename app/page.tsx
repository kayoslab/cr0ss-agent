import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AgentChat } from "@/app/_components/agent-chat";
import { auth } from "@/auth";

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return <AgentChat />;
}

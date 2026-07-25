import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { DashboardNav } from "@/components/layout/dashboard-nav";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { TrialBanner } from "@/components/layout/trial-banner";
import { Chatbot } from "@/components/chat/chatbot";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const org = await prisma.organization.findFirst({
    where: { users: { some: { id: session.user.id } } },
    include: { subscription: true },
  });

  const sub = org?.subscription;
  const isExpired =
    sub?.status === "trialing" &&
    sub.trialEndsAt &&
    new Date(sub.trialEndsAt) < new Date();

  return (
    <div className="flex min-h-screen bg-[#f8f7fc]">
      <DashboardNav />
      <div className="flex flex-1 flex-col lg:pl-64">
        <DashboardHeader user={session.user} />
        {isExpired && <TrialBanner />}
        <main className="flex-1 p-6 lg:p-8 bg-gradient-to-b from-[#f8f7fc] to-white">{children}</main>
        <Chatbot />
      </div>
    </div>
  );
}

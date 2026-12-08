import { getAdminAccountInfo } from "@/actions/accountAction";
import { redirect } from "next/navigation";
import AccountManager from "./_components/AccountManager";

export default async function DashboardAccountPage() {
  const account = await getAdminAccountInfo();
  if (!account) redirect("/login");
  return <AccountManager account={account} />;
}

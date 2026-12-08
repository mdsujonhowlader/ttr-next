import { getSubscribers } from "@/actions/newsletterAction";
import SubscribersManager from "./_components/SubscribersManager";

export default async function DashboardSubscribersPage() {
  const subscribers = await getSubscribers();
  return <SubscribersManager initialSubscribers={subscribers} />;
}

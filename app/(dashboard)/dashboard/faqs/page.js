import { getFaqs } from "@/actions/faqAction";
import FaqsManager from "./_components/FaqsManager";

export default async function DashboardFaqsPage() {
  const faqs = await getFaqs();
  return <FaqsManager initialFaqs={faqs} />;
}

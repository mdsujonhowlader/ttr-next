import { getContacts } from "@/actions/contactAction";
import ContactsInbox from "./_components/ContactsInbox";

export default async function DashboardContactsPage() {
  const contacts = await getContacts();
  return <ContactsInbox initialContacts={contacts} />;
}

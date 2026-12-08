import AccordionList from "@/components/general-questions/AccordionList";
import { question as defaultQuestions } from "@/utils/question";

export default function Accordion({ faqs = null }) {
  const items =
    Array.isArray(faqs) && faqs.length > 0 ? faqs : defaultQuestions;
  return <AccordionList question={items} />;
}

import type { Metadata } from "next";
import InfoPage from "@/components/extras/InfoPage";

export const metadata: Metadata = { title: "FAQ | NEYDRIX", description: "Common questions about working with NEYDRIX." };

const faqs = [
  ["What does NEYDRIX build?", "Websites and web apps, mobile app experiences, and UI/UX design including prototypes and design systems."],
  ["How do I start a project?", "Press “Start a Project”, choose a scope and timeline, and describe your idea. The site prepares a brief that you send by WhatsApp or email."],
  ["Is my brief sent automatically?", "No. Nothing is sent until you choose WhatsApp or email and send it yourself."],
  ["How much does a project cost?", "It depends on the scope. Send us a brief and we will agree on goals and scope with you first."],
  ["Will I see progress while you build?", "Yes. You try the prototype during design and see regular demos during the build."],
  ["What happens after launch?", "We ship and support it. Tell us what kind of support you need in your brief."],
] as const;

export default function Faq() {
  return <InfoPage kicker="Good to know" title="Questions." intro="Short answers about working with us.">
    {faqs.map(([q, a]) => <details key={q} className="card max-w-3xl">
      <summary className="cursor-pointer text-lg font-bold">{q}</summary>
      <p className="mt-3 leading-relaxed">{a}</p>
    </details>)}
  </InfoPage>;
}

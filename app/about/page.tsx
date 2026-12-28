import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { Block } from "@/components/extras/InfoPage";

export const metadata: Metadata = { title: "About | NEYDRIX", description: "NEYDRIX is a three-founder studio for web, mobile and UI/UX." };

export default function About() {
  return <InfoPage kicker="Who we are" title="About us." intro="A three-founder studio for web, mobile and UI/UX. We build things people enjoy using.">
    <Block title="One team, the whole product"><p>Backend engineering, interface design and mobile development sit on the same team. One team ships the whole thing, so nothing gets lost in handover.</p></Block>
    <Block title="How we work"><ol className="list-decimal space-y-1 pl-5">
      <li><b>Idea:</b> we agree on goals and scope.</li>
      <li><b>Design:</b> you try the prototype.</li>
      <li><b>Build:</b> you see regular demos.</li>
      <li><b>Launch:</b> we ship and support it.</li>
    </ol></Block>
    <Block title="Meet us"><p><Link className="font-semibold underline" href="/founders">See the three founders</Link> or <Link className="font-semibold underline" href="/work">browse our work</Link>.</p></Block>
  </InfoPage>;
}

import type { Metadata } from "next";
import InfoPage, { Block } from "@/components/extras/InfoPage";

export const metadata: Metadata = { title: "Terms | NEYDRIX", description: "Terms for using the NEYDRIX website." };

export default function Terms() {
  return <InfoPage kicker="Last updated 28 December 2026" title="Terms." intro="Simple terms for using this website.">
    <Block title="Information on this site"><p>This site describes our services and projects. It is general information and is not an offer or a contract.</p></Block>
    <Block title="Projects"><p>Scope, price, timeline, ownership and support are agreed in writing between you and us before work starts.</p></Block>
    <Block title="Content and marks"><p>Third-party names, logos and screenshots belong to their owners. Please do not reuse NEYDRIX content without permission.</p></Block>
    <Block title="Contact"><p>Questions go to <a className="underline" href="mailto:neydrix3@gmail.com">neydrix3@gmail.com</a>.</p></Block>
  </InfoPage>;
}

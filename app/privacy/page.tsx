import type { Metadata } from "next";
import InfoPage, { Block } from "@/components/extras/InfoPage";

export const metadata: Metadata = { title: "Privacy | NEYDRIX", description: "How the NEYDRIX website handles your information." };

export default function Privacy() {
  return <InfoPage kicker="Last updated 28 December 2026" title="Privacy." intro="What this website does, and does not do, with your information.">
    <Block title="Project briefs"><p>What you type into the project form stays in your browser. This website does not upload or store it. It reaches us only if you send it yourself by WhatsApp or email, and those services apply their own privacy policies.</p></Block>
    <Block title="Cookies and storage"><p>The site sets no advertising or analytics cookies. It saves your theme and background motion choices in your browser’s local storage.</p></Block>
    <Block title="Hosting"><p>Our hosting provider may keep standard server logs, such as IP address and browser type, to run and protect the site.</p></Block>
    <Block title="Messages you send us"><p>We use your name, contact details and message to reply about your enquiry. To ask us to delete them, email <a className="underline" href="mailto:neydrix3@gmail.com">neydrix3@gmail.com</a>.</p></Block>
  </InfoPage>;
}

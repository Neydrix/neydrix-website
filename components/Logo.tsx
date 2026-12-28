/* eslint-disable @next/next/no-img-element */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return <img src="/logo.png" alt="NEYDRIX" width={701} height={640} className={compact ? "h-8 w-auto shrink-0 object-contain sm:h-10" : "h-14 w-auto"} />;
}

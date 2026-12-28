import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-[80dvh] place-items-center px-4 text-center">
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-studio">Error 404</p>
      <h1 className="mt-3 text-5xl font-extrabold tracking-tighter sm:text-7xl">Lost in space.</h1>
      <p className="mt-4 text-lg">That page does not exist.</p>
      <Link href="/" className="pill cta mt-6 inline-flex min-h-11 items-center">Back to home</Link>
    </div>
  </main>;
}

"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <main className="grid min-h-[80dvh] place-items-center px-4 text-center">
    <div>
      <h1 className="text-4xl font-extrabold tracking-tighter">Something went wrong.</h1>
      <button type="button" className="pill cta mt-6 min-h-11" onClick={reset}>Try again</button>
    </div>
  </main>;
}

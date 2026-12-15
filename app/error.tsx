"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] unhandled error:", error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f7f9] px-6 py-16 text-[#1c1a22]">
      <div className="w-full max-w-md rounded-2xl border border-[#e6e4eb] bg-white p-7 text-center shadow-[0_16px_40px_rgba(23,21,28,0.08)]">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-[#fef3e2] text-[#9a6510]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          </svg>
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-[-0.03em]">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#67626f]">
          The estimate could not be displayed. Your data has not been changed.
        </p>
        <button type="button" onClick={reset} className="btn btn-primary mt-6">
          Try again
        </button>
      </div>
    </main>
  );
}

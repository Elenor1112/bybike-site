"use client";

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="rounded-full px-6 py-3 font-semibold underline underline-offset-4">
      {label}
    </button>
  );
}

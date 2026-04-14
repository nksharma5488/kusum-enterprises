"use client";

import { useEffect, useRef, useState } from "react";

export function ContactSubmitButton() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const form = buttonRef.current?.closest("form");
    if (!form) return;

    const handleSubmit = () => setIsSubmitting(true);
    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, []);

  return (
    <div className="space-y-3">
      <button
        ref={buttonRef}
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="w-full rounded-full bg-orange-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-orange-400"
      >
        {isSubmitting ? "Submitting enquiry..." : "Submit enquiry"}
      </button>
      {isSubmitting && (
        <div role="status" aria-live="polite" className="space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-2/5 rounded-full bg-teal-600 animate-pulse" />
          </div>
          <p className="text-xs text-slate-500">Sending your details, please wait...</p>
        </div>
      )}
    </div>
  );
}

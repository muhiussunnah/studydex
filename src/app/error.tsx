"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-h2 font-display">Something went wrong.</h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          An unexpected error occurred. Try again — if it keeps happening, let us
          know.
        </p>
        <div className="mt-8">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
        </div>
      </div>
    </section>
  );
}

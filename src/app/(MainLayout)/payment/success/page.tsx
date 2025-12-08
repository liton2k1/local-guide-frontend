import { Suspense } from "react";
import Success from "./_components/Success";
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          </div>
        </div>
      }
    >
      <Success />
    </Suspense>
  );
}

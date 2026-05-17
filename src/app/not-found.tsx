import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center">
      <h1 className="text-6xl font-bold gradient-text">404</h1>
      <p className="mt-4 text-xl text-muted-foreground">This page doesn&apos;t exist.</p>
      <Link href="/" className="inline-block mt-8">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}

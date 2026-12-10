import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center bg-page px-4 py-20">
      <div className="max-w-md text-center">
        <p className="display-title text-[64px] leading-none text-brand">404</p>
        <h1 className="mt-2 font-display text-xl font-bold">This plate is empty</h1>
        <p className="mt-2 text-sm text-ink-soft">
          The page you are looking for has been eaten. Head back to the menu and pick something
          fresh.
        </p>
        <Link href="/" className="btn-primary mt-6 h-11 gap-2 px-6 text-sm">
          Back to menu
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

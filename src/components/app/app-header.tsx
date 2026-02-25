"use client";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export const AppHeader = () => (
  <header className="h-16 flex items-center justify-between px-6 md:px-12 lg:px-20 shadow-sm">
    <Link href="/dashboard" className="flex items-center gap-2">
      <span className="text-xl font-bold text-primary">AI Medical Voice</span>
    </Link>
    <nav className="flex items-center gap-6">
      <Link href="/dashboard" className="text-sm font-medium hover:text-primary">
        Dashboard
      </Link>
      <Link href="/dashboard/history" className="text-sm font-medium hover:text-primary">
        History
      </Link>
      <Link href="/dashboard/billing" className="text-sm font-medium hover:text-primary">
        Billing
      </Link>
      <UserButton afterSignOutUrl="/" />
    </nav>
  </header>
);

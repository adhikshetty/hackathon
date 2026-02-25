"use client";
import { PricingTable } from "@clerk/nextjs";

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Billing & Subscription</h1>
      <PricingTable />
    </div>
  );
}

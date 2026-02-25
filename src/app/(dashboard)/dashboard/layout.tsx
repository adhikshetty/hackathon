import { AppHeader } from "@/components/app/app-header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <AppHeader />
      <main className="container mx-auto py-8 px-4">
        {children}
      </main>
    </div>
  );
}

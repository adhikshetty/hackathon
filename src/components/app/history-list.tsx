"use client";
import { HistoryTable } from "./history-table";

export function HistoryList({ history }: { history: any[] }) {
  if (!history || history.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No sessions yet. Start a consultation with a doctor.</p>
      </div>
    );
  }

  return <HistoryTable rows={history} />;
}

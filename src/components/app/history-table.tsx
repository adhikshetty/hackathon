"use client";
import { Button } from "@/components/ui/button";
import { ViewReportDialog } from "./view-report-dialog";

export function HistoryTable({ rows }: { rows: any[] }) {
  return (
    <div className="rounded-md border">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Doctor Type</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t">
              <td className="px-4 py-3 text-sm">
                {row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-"}
              </td>
              <td className="px-4 py-3 text-sm">{row.doctorType}</td>
              <td className="px-4 py-3 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  row.status === "completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <ViewReportDialog record={row} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ViewReportDialog({ record }: { record: any }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">View Report</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Medical Report</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div>
            <h4 className="font-semibold">Doctor</h4>
            <p className="text-gray-600">{record.doctorType}</p>
          </div>
          {record.summary && (
            <div>
              <h4 className="font-semibold">Summary</h4>
              <p className="text-gray-600">{record.summary}</p>
            </div>
          )}
          {!record.summary && (
            <p className="text-gray-500 italic">No report available yet.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

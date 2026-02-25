"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { useRouter } from "next/navigation";

export function AddSessionDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [symptoms, setSymptoms] = useState("");

  const handleStartSession = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/api/session-chart", {
        doctorType: "General Practitioner",
        symptoms
      });
      router.push(`/dashboard/conversation/${response.data.sessionId}`);
      setOpen(false);
    } catch (error) {
      console.error("Error starting session:", error);
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>New Session</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start New Consultation</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div>
            <label className="text-sm font-medium">Describe your symptoms</label>
            <Textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Enter your symptoms or reason for consultation..."
              className="mt-2"
            />
          </div>
          <Button onClick={handleStartSession} disabled={loading} className="w-full">
            {loading ? "Starting..." : "Start Voice Consultation"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";
import { DoctorAgent } from "@/lib/wapi";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DoctorCard({ doctor }: { doctor: DoctorAgent }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleStartSession = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/api/session-chart", {
        doctorType: doctor.specialist
      });
      router.push(`/dashboard/conversation/${response.data.sessionId}`);
    } catch (error) {
      console.error("Error starting session:", error);
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
        <span className="text-gray-400">Doctor Image</span>
      </div>
      <h3 className="font-semibold text-lg mb-2">{doctor.specialist}</h3>
      <p className="text-gray-600 text-sm mb-4">{doctor.description}</p>
      <Button onClick={handleStartSession} disabled={loading} className="w-full">
        {loading ? "Starting..." : "Start Consultation"}
      </Button>
    </div>
  );
}

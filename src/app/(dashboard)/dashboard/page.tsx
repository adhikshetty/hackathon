"use client";
import { useEffect, useState } from "react";
import { HistoryList } from "@/components/app/history-list";
import { DoctorGrid } from "@/components/app/doctor-grid";
import { AddSessionDialog } from "@/components/app/add-session-dialog";
import axios from "axios";

export default function DashboardPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get("/api/session-chart");
        setHistory(response.data);
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome to AI Medical Voice Agent</h1>
        <p className="text-gray-600">Select a doctor to start a consultation</p>
      </div>
      
      <div>
        <h2 className="text-xl font-semibold mb-4">Choose a Doctor</h2>
        <DoctorGrid />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Sessions</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <HistoryList history={history} />
        )}
      </div>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import { HistoryList } from "@/components/app/history-list";
import axios from "axios";

export default function HistoryPage() {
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
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Session History</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <HistoryList history={history} />
      )}
    </div>
  );
}

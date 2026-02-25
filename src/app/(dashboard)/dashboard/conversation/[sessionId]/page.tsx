"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Phone, PhoneOff } from "lucide-react";

export default function ConversationPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.sessionId as string;
  const [isConnected, setIsConnected] = useState(false);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await axios.get(`/api/session-chart?sessionId=${sessionId}`);
        setSession(response.data);
      } catch (error) {
        console.error("Error fetching session:", error);
      }
    };
    if (sessionId) {
      fetchSession();
    }
  }, [sessionId]);

  const handleCall = () => {
    setIsConnected(true);
  };

  const handleEndCall = () => {
    setIsConnected(false);
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
      <h1 className="text-2xl font-bold">Voice Consultation</h1>
      
      {session && (
        <div className="text-center space-y-2">
          <p className="text-lg">Doctor: {session.doctorType}</p>
          <p className="text-gray-600">Session ID: {session.sessionId}</p>
        </div>
      )}

      <div className="flex items-center gap-4">
        {isConnected ? (
          <Button onClick={handleEndCall} variant="destructive" size="lg">
            <PhoneOff className="mr-2 h-4 w-4" />
            End Call
          </Button>
        ) : (
          <Button onClick={handleCall} size="lg">
            <Phone className="mr-2 h-4 w-4" />
            Start Call
          </Button>
        )}
      </div>

      {isConnected && (
        <div className="w-full max-w-2xl p-4 bg-gray-100 rounded-lg">
          <p className="text-center text-gray-600">
            Voice connection active. Speak with the doctor...
          </p>
        </div>
      )}
    </div>
  );
}

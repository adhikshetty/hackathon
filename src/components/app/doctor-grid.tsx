"use client";
import { doctorAgents } from "@/lib/wapi";
import { DoctorCard } from "./doctor-card";

export function DoctorGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {doctorAgents.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </div>
  );
}

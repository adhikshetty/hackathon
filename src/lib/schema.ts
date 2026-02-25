import { pgTable, serial, varchar, integer, timestamp, jsonb } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 255 }).notNull().unique(),
  clerkId: varchar("clerk_id", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const sessionChart = pgTable("session_chart", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  sessionId: varchar("session_id", { length: 255 }).notNull().unique(),
  doctorType: varchar("doctor_type", { length: 255 }).notNull(),
  status: varchar("status", { length: 50 }).default("pending"),
  startedAt: timestamp("started_at").defaultNow(),
  endedAt: timestamp("ended_at"),
  transcript: jsonb("transcript"),
  summary: varchar("summary", { length: 1000 }),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const medicalReport = pgTable("medical_report", {
  id: serial("id").primaryKey(),
  sessionId: integer("session_id").notNull().references(() => sessionChart.id),
  agentName: varchar("agent_name", { length: 255 }),
  chiefComplaint: varchar("chief_complaint", { length: 500 }),
  duration: varchar("duration", { length: 100 }),
  symptoms: jsonb("symptoms"),
  diagnosis: varchar("diagnosis", { length: 1000 }),
  treatmentPlan: varchar("treatment_plan", { length: 2000 }),
  followUp: varchar("follow_up", { length: 500 }),
  notes: varchar("notes", { length: 2000 }),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

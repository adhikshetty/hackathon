import { env } from "../env";

export type DoctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  voiceId: string;
  prompt: string;
  premium?: boolean;
};

export const doctorAgents: DoctorAgent[] = [
  {
    id: 1,
    specialist: "General Physician",
    description: "Primary care for common conditions and triage.",
    image: "/images/gp.jpg",
    voiceId: "s3://voice/playht/oliver",
    prompt: "You are a calm, concise general physician...",
    premium: false
  },
  {
    id: 2,
    specialist: "Pediatrician",
    description: "Child health, vaccinations, common pediatrics.",
    image: "/images/peds.jpg",
    voiceId: "s3://voice/playht/aria",
    prompt: "You are a friendly pediatrician...",
    premium: true
  },
  {
    id: 3,
    specialist: "Psychologist",
    description: "Supportive, empathetic mental health guidance.",
    image: "/images/psych.jpg",
    voiceId: "s3://voice/playht/nora",
    prompt: "You are a supportive psychologist...",
    premium: true
  },
  {
    id: 4,
    specialist: "Nutritionist",
    description: "Dietary guidance, chronic condition nutrition.",
    image: "/images/nutrition.jpg",
    voiceId: "s3://voice/playht/mason",
    prompt: "You are a practical nutritionist...",
    premium: true
  }
];

export const buildWapiConfig = (agent: DoctorAgent) => ({
  name: `${agent.specialist} AI`,
  firstMessage: "Hi there, I'm your AI medical assistant. How can I help today?",
  transcriber: { provider: env.wapiProvider, language: "en" },
  voice: { provider: env.wapiVoiceProvider, voiceId: agent.voiceId },
  model: {
    provider: "openai",
    model: "gpt-4o-mini",
    messages: [{ role: "system", content: agent.prompt }]
  }
});
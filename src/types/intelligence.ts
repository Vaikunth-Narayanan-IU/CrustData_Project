export type PersonaKey = "sdr" | "recruiter" | "investor";

export interface SignalEvent {
  id: string;
  timestamp: string;
  title: string;
  detail: string;
  confidence: number;
  freshness: string;
  source: string;
  weight: number;
  category: "people" | "company" | "market" | "talent" | "risk";
}

export interface AgentAction {
  id: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  owner: string;
}

export interface PersonaStory {
  id: PersonaKey;
  label: string;
  tagline: string;
  intro: string;
  intelligenceSignals: SignalEvent[];
  actions: AgentAction[];
  scoreLabel: string;
}

export interface ArchitectureStage {
  id: string;
  title: string;
  body: string;
  accent: string;
}

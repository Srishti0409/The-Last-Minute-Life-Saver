export interface ExecutionStep {
  id: string;
  title: string;
  completed: boolean;
  code_snippet?: string;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  durationMinutes: number; // strictly 15
  execution_steps: ExecutionStep[]; // 3 actionable items
}

export type PriorityLevel = 'extreme' | 'high' | 'moderate';

export interface Task {
  id: string;
  title: string;
  deadline: string; // e.g. "15:30" or "Tomorrow 10:00"
  description: string;
  urgency_vector: number; // 1 to 10
  category: string; // e.g., "Engineering", "Deliverable", "Compliance", "Administrative"
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  estimatedTimeMinutes: number;
  milestones: Milestone[];
  timeBlock?: {
    start: string; // e.g. "14:00"
    end: string;   // e.g. "15:30"
  };
  location?: {
    address: string;
    distance: string;
    trafficDelay: string;
    hardDepartureTime: string;
  };
  source?: string; // e.g. "GOOGLE WORKSPACE"
}

export interface Briefing {
  id: string;
  title: string;
  timestamp: string;
  text: string;
  urgencyLevel: 'calm' | 'alert' | 'panic';
  actionSteps: string[];
}

export interface Habit {
  id: string;
  title: string;
  streak: number;
  completedToday: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

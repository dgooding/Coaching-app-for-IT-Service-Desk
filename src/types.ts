export type CoachingType = 
  | 'Call Monitoring'
  | 'Ticket Quality Audit'
  | 'Side-by-Side (Live)'
  | 'Escalation Review'
  | 'Behavioral/Soft Skills'
  | 'Process Knowledge'
  | 'QA Review';

export type Rating = 'Exceeds' | 'Meets' | 'Needs Improvement' | 'Does Not Meet';

export type GoalStatus = 'Not Started' | 'In Progress' | 'Completed' | 'Overdue' | 'Needs Attention';

export interface FrontlineTech {
  id: string;
  name: string;
  role: string;
  shift: string;
  timezone: string;
  email: string;
  supervisor: string;
  startDate: string;
}

export interface CoachingSession {
  id: string;
  technicianId: string;
  date: string;
  type: CoachingType;
  format: 'STAR' | 'FREEFORM';
  interactionRef?: string;
  situation?: string;
  task?: string;
  action?: string;
  result?: string;
  freeFormNotes?: string;
  strengths: string[];
  improvements: string[];
  rating: Rating;
  actionItems: string;
  followUpDate: string;
  coachNotes: string;
}

export interface SMARTGoal {
  id: string;
  technicianId: string;
  title: string;
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timeBound: string;
  status: GoalStatus;
  targetDate: string;
  completionDate?: string;
  progressNotes: { date: string; text: string }[];
}

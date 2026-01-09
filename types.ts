
export enum TaskStatus {
  DONE = 'Done',
  PENDING = 'Pending',
  FOLLOW_UP = 'Follow-up',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  UPLOADED = 'Uploaded',
  DELAYED = 'Delayed'
}

export interface DailyLogEntry {
  id: string;
  date: string;
  timeBlock: string;
  taskTitle: string;
  workDone: string;
  status: TaskStatus;
  remarks: string;
}

export interface MonthlyTask {
  id: string;
  month: string;
  taskTitle: string;
  status: TaskStatus;
  completionDate: string;
  proofLink?: string;
}

export interface YearlyTask {
  id: string;
  taskTitle: string;
  status: TaskStatus;
  remarks: string;
}

export interface TeacherObservation {
  id: string;
  observationDate: string;
  teacherName: string;
  classSection: string;
  linkedTask: string;
  observationNotes: string;
  strengths: string;
  areasForImprovement: string;
  feedbackShared: boolean;
  followUpRequired: boolean;
}

export interface SocialMediaCoordination {
  id: string;
  taskTitle: string;
  contentName: string;
  platform: string;
  scheduledDate: string;
  status: TaskStatus;
  followUpCount: number;
  remarks: string;
}

export interface InfrastructureReview {
  id: string;
  taskTitle: string;
  area: 'Website' | 'Lab' | 'Studio' | 'Other';
  issueNoted: string;
  status: string;
  reportedTo: string;
  remarks: string;
}

export type AppView = 'DASHBOARD' | 'DAILY' | 'MONTHLY' | 'YEARLY' | 'TEACHER' | 'SOCIAL' | 'INFRA' | 'REPORTS';

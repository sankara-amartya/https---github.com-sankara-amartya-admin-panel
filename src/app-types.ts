export interface UserProfile {
  id: string;
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  role: "admin" | "teacher" | "student";
  teacherId?: string;
  currentLevel?: string;
  createdAt: any;
}

export interface Exam {
  id: string;
  title: string;
  score: number;
  passed: boolean;
  takenAt: any;
}

export interface Session {
  id: string;
  date: any;
  durationMinutes: number;
  activitiesCompleted: number;
  pronunciationScore: number;
  gamingScore: number;
}

export interface Batch {
  id: string;
  teacherId: string;
  batchName: string;
  studentIds: string[];
  createdAt: any;
}

export interface Update {
  id: string;
  message: string;
  postedAt: any;
  teacherId?: string;
  studentId?: string;
}

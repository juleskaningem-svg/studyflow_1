export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  due_at: string | null;
  course_id: number;
  created_at: string;
  updated_at: string;
}

export interface TaskList {
  items: Task[];
  total: number;
  limit: number;
  offset: number;
}

export interface TaskCreate {
  title: string;
  course_id: number;
  description?: string | null;
  due_at?: string | null;
  status?: "todo" | "in_progress" | "done";
}

export interface Course {
  id: number;
  title: string;
  code: string;
}
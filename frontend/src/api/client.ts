import type { Course, Task, TaskCreate, TaskList } from "./types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, init);
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const j = await res.json();
      detail = j.detail ?? detail;
    } catch {}
    throw new Error(detail);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export function getTasks(params?: { course_id?: number; status?: string; limit?: number; offset?: number }): Promise<TaskList> {
  const q = new URLSearchParams();
  if (params?.course_id) q.set("course_id", String(params.course_id));
  if (params?.status) q.set("status", params.status);
  if (params?.limit) q.set("limit", String(params.limit));
  if (params?.offset) q.set("offset", String(params.offset));
  return request(`/api/tasks?${q.toString()}`);
}

export function createTask(data: TaskCreate): Promise<Task> {
  return request("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function updateTask(id: number, data: Partial<TaskCreate>): Promise<Task> {
  return request(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function deleteTask(id: number): Promise<void> {
  return request(`/api/tasks/${id}`, { method: "DELETE" });
}

export function getCourses(): Promise<Course[]> {
  return request("/api/courses");
}
export function createCourse(data: { title: string; code: string }): Promise<Course> {
  return request("/api/courses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
import { useState } from "react";
import type { Course, Task, TaskCreate } from "../api/types";

interface Props {
  task: Task | null;
  courses: Course[];
  onSubmit: (data: TaskCreate) => void;
  onClose: () => void;
}

export function TaskFormModal({ task, courses, onSubmit, onClose }: Props) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [dueAt, setDueAt] = useState(task?.due_at ? task.due_at.slice(0, 16) : "");
  const [status, setStatus] = useState<Task["status"]>(task?.status ?? "todo");
  const [courseId, setCourseId] = useState<number>(task?.course_id ?? courses[0]?.id ?? 1);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Название обязательно");
      return;
    }
    onSubmit({
      title: title.trim(),
      course_id: courseId,
      description: description.trim() || null,
      due_at: dueAt || null,
      status,
    });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{task ? "Редактировать задачу" : "Новая задача"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="m-title">Название</label>
            <input id="m-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, Лаба 6" />
            {error && <span className="form-error">{error}</span>}
          </div>
          <div className="field">
            <label htmlFor="m-desc">Описание</label>
            <input id="m-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Необязательно" />
          </div>
          <div className="field">
            <label htmlFor="m-course">Дисциплина</label>
            <select id="m-course" value={courseId} onChange={(e) => setCourseId(Number(e.target.value))}>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="m-due">Срок</label>
            <input id="m-due" type="datetime-local" value={dueAt} onChange={(e) => setDueAt(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="m-status">Статус</label>
            <select id="m-status" value={status} onChange={(e) => setStatus(e.target.value as Task["status"])}>
              <option value="todo">К выполнению</option>
              <option value="in_progress">В работе</option>
              <option value="done">Выполнено</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn btn-primary">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  );
}
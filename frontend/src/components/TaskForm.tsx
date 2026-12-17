import { useState } from "react";
import type { TaskCreate } from "../api/types";

export function TaskForm({ onSubmit }: { onSubmit: (data: TaskCreate) => void }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) { setError("Название обязательно"); return; }
    setError(null);
    onSubmit({ title: title.trim(), course_id: 1 });
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ flex: 1, minWidth: 260 }}>
      <div className="field">
        <label htmlFor="task-title">Новая задача</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input id="task-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, Лаба 6" style={{ flex: 1 }} />
          <button className="btn btn-primary" type="submit">Сохранить</button>
        </div>
        {error && <span className="form-error">{error}</span>}
      </div>
    </form>
  );
}

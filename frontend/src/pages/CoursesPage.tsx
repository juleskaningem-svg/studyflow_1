import { useEffect, useState } from "react";
import { createCourse, getCourses } from "../api/client";
import type { Course } from "../api/types";

interface Props {
  onOpenCourse: (courseId: number) => void;
}

export function CoursesPage({ onOpenCourse }: Props) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setCourses(await getCourses());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !code.trim()) {
      setFormError("Название и код обязательны");
      return;
    }
    setFormError(null);
    try {
      await createCourse({ title: title.trim(), code: code.trim().toUpperCase() });
      setTitle("");
      setCode("");
      await load();
    } catch (e) {
      setFormError((e as Error).message);
    }
  }

  return (
    <div>
      <h1 className="page-title">Дисциплины</h1>

      <section className="panel" style={{ marginBottom: 24 }}>
        <h2 className="panel-title">Новая дисциплина</h2>
        <form onSubmit={handleCreate} className="filters" style={{ alignItems: "end" }}>
          <div className="field">
            <label htmlFor="c-title">Название</label>
            <input id="c-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, Математический анализ" />
          </div>
          <div className="field">
            <label htmlFor="c-code">Код</label>
            <input id="c-code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="MATH" />
          </div>
          <div>
            <button className="btn btn-primary" type="submit">Добавить</button>
          </div>
          {formError && <span className="form-error" style={{ gridColumn: "1 / -1" }}>{formError}</span>}
        </form>
      </section>

      <section className="panel">
        <h2 className="panel-title">Список дисциплин</h2>
        {loading && (<div className="loading-state"><span className="spinner" /> Загрузка…</div>)}
        {!loading && error && (<div className="error-state"><span>Ошибка: {error}</span><button className="btn btn-secondary" onClick={load}>Повторить</button></div>)}
        {!loading && !error && courses.length === 0 && (<div className="task-empty">Дисциплин пока нет.</div>)}
        {!loading && !error && courses.length > 0 && (
          <table className="task-table">
            <thead><tr><th>Название</th><th>Код</th><th>Действия</th></tr></thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td className="task-title">{c.title}</td>
                  <td>{c.code}</td>
                  <td>
                    <button className="btn btn-secondary" onClick={() => onOpenCourse(c.id)}>Задачи курса</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
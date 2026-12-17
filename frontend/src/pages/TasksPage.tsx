import { useEffect, useMemo, useState } from "react";
import { createTask, deleteTask, getCourses, getTasks, updateTask } from "../api/client";
import type { Course, Task, TaskCreate } from "../api/types";
import { TaskFormModal } from "../components/TaskFormModal";

function formatDate(iso: string | null): string {
  if (!iso) return "Без срока";
  return new Date(iso).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
}
function formatTime(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}

interface Props {
  initialCourseId?: number;
}

export function TasksPage({ initialCourseId }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [courseId, setCourseId] = useState<number | "">(initialCourseId ?? "");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  useEffect(() => {
    if (initialCourseId !== undefined) setCourseId(initialCourseId);
  }, [initialCourseId]);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [tasksData, coursesData] = await Promise.all([
        getTasks({ status: status || undefined, course_id: courseId === "" ? undefined : Number(courseId) }),
        getCourses(),
      ]);
      setTasks(tasksData.items);
      setCourses(coursesData);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, courseId]);

  const metrics = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter((t) => t.status === "todo").length;
    const inProgress = tasks.filter((t) => t.status === "in_progress").length;
    const done = tasks.filter((t) => t.status === "done").length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, todo, inProgress, done, percent };
  }, [tasks]);

  const nearest = useMemo(() => {
    return [...tasks]
      .filter((t) => t.due_at && t.status !== "done")
      .sort((a, b) => new Date(a.due_at!).getTime() - new Date(b.due_at!).getTime())
      .slice(0, 3);
  }, [tasks]);

  function courseTitle(id: number): string {
    return courses.find((c) => c.id === id)?.title ?? `Курс ${id}`;
  }

  async function handleCreate(data: TaskCreate) { await createTask(data); setModalOpen(false); await load(); }
  async function handleUpdate(data: TaskCreate) { if (!editing) return; await updateTask(editing.id, data); setEditing(null); setModalOpen(false); await load(); }
  async function handleDelete(id: number) { if (!confirm("Удалить задачу?")) return; await deleteTask(id); await load(); }
  async function handleStatusChange(id: number, newStatus: Task["status"]) { await updateTask(id, { status: newStatus }); await load(); }

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h1 className="page-title" style={{ margin: 0 }}>Учебный трекер</h1>
        <button className="btn btn-primary" onClick={() => { setEditing(null); setModalOpen(true); }}>+ Новая задача</button>
      </div>

      <div className="metrics">
        <div className="metric-card"><div><div className="metric-label">Всего задач</div><div className="metric-value">{metrics.total}</div></div><div className="metric-icon" style={{ background: "#eef2ff", color: "#3730a3" }}>☰</div></div>
        <div className="metric-card"><div><div className="metric-label">К выполнению</div><div className="metric-value">{metrics.todo}</div></div><div className="metric-icon" style={{ background: "#e0e7ff", color: "#3730a3" }}>○</div></div>
        <div className="metric-card"><div><div className="metric-label">В работе</div><div className="metric-value">{metrics.inProgress}</div></div><div className="metric-icon" style={{ background: "#fef3c7", color: "#92400e" }}>◔</div></div>
        <div className="metric-card"><div><div className="metric-label">Выполнено</div><div className="metric-value">{metrics.done}</div></div><div className="metric-icon" style={{ background: "#dcfce7", color: "#166534" }}>✓</div></div>
      </div>

      <div className="content-grid">
        <section className="panel">
          <h2 className="panel-title">Список задач</h2>
          <div className="filters">
            <div className="field">
              <label htmlFor="status-filter">Статус</label>
              <select id="status-filter" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">Все статусы</option>
                <option value="todo">К выполнению</option>
                <option value="in_progress">В работе</option>
                <option value="done">Выполнено</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="course-filter">Дисциплина</label>
              <select id="course-filter" value={courseId} onChange={(e) => setCourseId(e.target.value === "" ? "" : Number(e.target.value))}>
                <option value="">Все дисциплины</option>
                {courses.map((c) => (<option key={c.id} value={c.id}>{c.title}</option>))}
              </select>
            </div>
          </div>

          {loading && (<div className="loading-state"><span className="spinner" /> Загрузка…</div>)}
          {!loading && error && (<div className="error-state"><span>Ошибка: {error}</span><button className="btn btn-secondary" onClick={load}>Повторить</button></div>)}
          {!loading && !error && tasks.length === 0 && (<div className="task-empty">Задач пока нет. Добавьте первую.</div>)}

          {!loading && !error && tasks.length > 0 && (
            <table className="task-table">
              <thead><tr><th>Задача</th><th>Дисциплина</th><th>Срок</th><th>Статус</th><th>Действия</th></tr></thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id}>
                    <td className="task-title">{t.title}</td>
                    <td>{courseTitle(t.course_id)}</td>
                    <td><div className="task-due">{formatDate(t.due_at)}</div><div className="task-due">{formatTime(t.due_at)}</div></td>
                    <td>
                      <select className="badge" value={t.status} onChange={(e) => handleStatusChange(t.id, e.target.value as Task["status"])} style={{ border: "none", cursor: "pointer" }}>
                        <option value="todo">К выполнению</option>
                        <option value="in_progress">В работе</option>
                        <option value="done">Выполнено</option>
                      </select>
                    </td>
                    <td>
                      <button className="icon-btn" title="Редактировать" onClick={() => { setEditing(t); setModalOpen(true); }}>✎</button>
                      <button className="icon-btn icon-btn-danger" title="Удалить" onClick={() => handleDelete(t.id)}>🗑</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <aside>
          <section className="panel">
            <h2 className="panel-title">📅 Ближайшие сроки</h2>
            {nearest.length === 0 ? (<div className="task-empty">Нет задач с дедлайном</div>) : (
              <ul className="nearest-list">
                {nearest.map((t) => (
                  <li key={t.id} className="nearest-item">
                    <div className="date-badge">{new Date(t.due_at!).toLocaleDateString("ru-RU", { day: "numeric", month: "short" })}</div>
                    <div><div style={{ fontWeight: 700 }}>{t.title}</div><div style={{ color: "var(--color-muted)", fontSize: 12 }}>{courseTitle(t.course_id)} · {formatTime(t.due_at)}</div></div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="progress-card">
            <div className="metric-label">Прогресс</div>
            <div className="progress-percent">{metrics.percent}%</div>
            <div style={{ fontSize: 13, color: "#cbd5e1" }}>{metrics.done} из {metrics.total} задач</div>
            <div className="progress-bar"><div style={{ width: `${metrics.percent}%` }} /></div>
          </section>
        </aside>
      </div>

      {modalOpen && (
        <TaskFormModal
          task={editing}
          courses={courses}
          onSubmit={editing ? handleUpdate : handleCreate}
          onClose={() => { setModalOpen(false); setEditing(null); }}
        />
      )}
    </>
  );
}
import type { Task } from "../api/types";

export interface TaskTableProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Task["status"]) => void;
}

export function TaskTable({ tasks, onDelete, onStatusChange }: TaskTableProps) {
  return (
    <table className="task-table">
      <thead><tr><th>Название</th><th>Статус</th><th>Дедлайн</th><th></th></tr></thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t.id}>
            <td>{t.title}</td>
            <td>
              <select value={t.status} onChange={(e) => onStatusChange(t.id, e.target.value as Task["status"])}>
                <option value="todo">К выполнению</option>
                <option value="in_progress">В работе</option>
                <option value="done">Выполнено</option>
              </select>
            </td>
            <td>{t.due_at ? new Date(t.due_at).toLocaleDateString("ru-RU") : "—"}</td>
            <td><button className="btn-link" onClick={() => onDelete(t.id)}>Удалить</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

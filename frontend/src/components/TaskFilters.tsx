export interface TaskFiltersProps { status: string; onChange: (status: string) => void; }

export function TaskFilters({ status, onChange }: TaskFiltersProps) {
  return (
    <div className="field">
      <label htmlFor="status-filter">Статус</label>
      <select id="status-filter" value={status} onChange={(e) => onChange(e.target.value)}>
        <option value="">Все</option>
        <option value="todo">К выполнению</option>
        <option value="in_progress">В работе</option>
        <option value="done">Выполнено</option>
      </select>
    </div>
  );
}

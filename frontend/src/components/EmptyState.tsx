export function EmptyState({ onAction }: { onAction?: () => void }) {
  return (
    <div className="empty-state">
      <p>Задач пока нет. Добавьте первую задачу в форме выше.</p>
      {onAction && <button className="btn btn-secondary" onClick={onAction}>К форме</button>}
    </div>
  );
}

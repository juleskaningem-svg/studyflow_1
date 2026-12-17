export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="error-state" role="alert">
      <p>Ошибка: {message}</p>
      <button className="btn btn-secondary" onClick={onRetry}>Повторить</button>
    </div>
  );
}

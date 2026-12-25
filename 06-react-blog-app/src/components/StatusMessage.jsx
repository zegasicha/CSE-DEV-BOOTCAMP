function StatusMessage({ type, title, message, actionLabel, onAction }) {
  return (
    <div
      className={`status-box status-${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      {type === "loading" && <span className="spinner" aria-hidden="true" />}
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {actionLabel && onAction && (
        <button type="button" className="btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default StatusMessage;

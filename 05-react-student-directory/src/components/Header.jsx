function Header({ totalCount, visibleCount }) {
  return (
    <header className="app-header">
      <div>
        <span className="eyebrow">CSE Dev Bootcamp · React 1</span>
        <h1>Bootcamp Directory</h1>
        <p className="subtitle">
          Browse enrolled students and filter live by name or course.
        </p>
      </div>
      <div className="count-badge" aria-live="polite">
        Showing <strong>{visibleCount}</strong> of {totalCount} students
      </div>
    </header>
  );
}

export default Header;

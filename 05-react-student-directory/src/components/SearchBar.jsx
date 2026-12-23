function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-wrapper">
      <label htmlFor="student-search" className="sr-only">
        Search students by name or course
      </label>
      <span className="search-icon" aria-hidden="true">
        ⌕
      </span>
      <input
        id="student-search"
        type="search"
        className="search-input"
        placeholder="Search by student name or course (e.g., Hana, React)..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        autoComplete="off"
      />
      {searchTerm && (
        <button
          type="button"
          className="clear-btn"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;

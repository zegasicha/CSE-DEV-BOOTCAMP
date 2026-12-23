import StudentCard from "./StudentCard";

function StudentList({ students, searchTerm, onResetSearch }) {
  if (students.length === 0) {
    return (
      <div className="empty-state" role="status">
        <h2>No matching students</h2>
        <p>
          No records match <strong>&ldquo;{searchTerm}&rdquo;</strong>. Try
          another name or course.
        </p>
        <button type="button" className="reset-btn" onClick={onResetSearch}>
          Show all students
        </button>
      </div>
    );
  }

  return (
    <section className="student-grid" aria-label="Student directory">
      {students.map(({ id, name, email, course, avatar }) => (
        <StudentCard
          key={id}
          studentId={id}
          name={name}
          email={email}
          course={course}
          avatar={avatar}
        />
      ))}
    </section>
  );
}

export default StudentList;

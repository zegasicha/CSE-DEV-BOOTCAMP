import { useMemo, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import { INITIAL_STUDENTS } from "./data/students";

function App() {
  const [students] = useState(INITIAL_STUDENTS);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return students;

    return students.filter(
      ({ name, course }) =>
        name.toLowerCase().includes(query) ||
        course.toLowerCase().includes(query)
    );
  }, [students, searchTerm]);

  return (
    <main className="app-shell">
      <Header
        totalCount={students.length}
        visibleCount={filteredStudents.length}
      />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <StudentList
        students={filteredStudents}
        searchTerm={searchTerm}
        onResetSearch={() => setSearchTerm("")}
      />
    </main>
  );
}

export default App;

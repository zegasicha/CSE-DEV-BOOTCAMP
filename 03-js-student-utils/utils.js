const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];

// 1. Returns letter grade based on numeric score
const calculateGrade = (score) => {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
};

// 2. Filters students whose score is at or above minScore
const filterStudents = (students, minScore) => {
  return students.filter((student) => student.score >= minScore);
};

// 3. Calculates average score rounded to 2 decimals (0 if empty)
const averageScore = (students) => {
  if (students.length === 0) return 0;

  const totalScore = students.reduce((sum, student) => sum + student.score, 0);
  const average = totalScore / students.length;
  return Number(average.toFixed(2));
};

// 4. Case-insensitive search by student name
const searchByName = (students, query) => {
  const normalizedQuery = query.toLowerCase();
  return students.filter((student) =>
    student.name.toLowerCase().includes(normalizedQuery)
  );
};

// 5. Summarizes total, average, highest, lowest, and passRate (stretch goal)
const getSummary = (students) => {
  if (students.length === 0) {
    return { total: 0, average: 0, highest: 0, lowest: 0, passRate: 0 };
  }

  const scores = students.map((student) => student.score);
  const passedCount = students.filter((student) => student.score >= 70).length;
  const passRate = Number(((passedCount / students.length) * 100).toFixed(2));

  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
    passRate
  };
};

// Test outputs
console.log("1. calculateGrade(85):", calculateGrade(85));
console.log("2. filterStudents(students, 80):", filterStudents(students, 80));
console.log("3. averageScore(students):", averageScore(students));
console.log("4. searchByName(students, 'sam'):", searchByName(students, "sam"));
console.log("5. getSummary(students):", getSummary(students));
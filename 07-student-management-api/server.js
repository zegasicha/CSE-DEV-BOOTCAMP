const express = require("express");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// In-memory store (resets when server restarts)
let students = [
  {
    id: 1,
    name: "Hana Bekele",
    email: "hana.bekele@example.com",
    department: "CSE",
    year: 3,
    gpa: 3.85,
  },
  {
    id: 2,
    name: "Dawit Tesfaye",
    email: "dawit.tesfaye@example.com",
    department: "Software Engineering",
    year: 2,
    gpa: 3.6,
  },
  {
    id: 3,
    name: "Sara Mohammed",
    email: "sara.mohammed@example.com",
    department: "CSE",
    year: 4,
    gpa: 3.92,
  },
];
let nextId = 4;

// Helpers
function parseId(rawId) {
  if (!/^\d+$/.test(rawId)) return null;
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStudent(body, { isPartial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      errors: ["Request body must be a valid JSON object."],
      data: null,
    };
  }

  const errors = [];
  const data = {};

  // name
  if (!isPartial || body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim().length < 2) {
      errors.push("name is required and must be at least 2 characters.");
    } else {
      data.name = body.name.trim();
    }
  }

  // email
  if (!isPartial || body.email !== undefined) {
    if (typeof body.email !== "string" || !emailRegex.test(body.email.trim())) {
      errors.push("email is required and must be a valid email address.");
    } else {
      data.email = body.email.trim().toLowerCase();
    }
  }

  // department
  if (!isPartial || body.department !== undefined) {
    if (
      typeof body.department !== "string" ||
      body.department.trim().length < 2
    ) {
      errors.push("department is required and must be at least 2 characters.");
    } else {
      data.department = body.department.trim();
    }
  }

  // year
  if (!isPartial || body.year !== undefined) {
    const yearNum =
      typeof body.year === "boolean" || body.year === "" || body.year === null
        ? NaN
        : Number(body.year);
    if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 6) {
      errors.push("year is required and must be an integer between 1 and 6.");
    } else {
      data.year = yearNum;
    }
  }

  // gpa (optional)
  if (body.gpa !== undefined) {
    if (body.gpa === null) {
      data.gpa = null;
    } else {
      const gpaNum =
        typeof body.gpa === "boolean" || body.gpa === "" ? NaN : Number(body.gpa);
      if (!Number.isFinite(gpaNum) || gpaNum < 0 || gpaNum > 4) {
        errors.push("gpa must be a number between 0 and 4.");
      } else {
        data.gpa = Number(gpaNum.toFixed(2));
      }
    }
  }

  if (isPartial && Object.keys(data).length === 0 && errors.length === 0) {
    errors.push(
      "Provide at least one field to update: name, email, department, year, or gpa."
    );
  }

  return { errors, data };
}

// Root health/info endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Management REST API is running",
    endpoints: {
      listStudents: "GET /api/students",
      filterExample: "GET /api/students?department=CSE&year=3&search=hana",
      getStudent: "GET /api/students/:id",
      createStudent: "POST /api/students",
      replaceStudent: "PUT /api/students/:id",
      updateStudent: "PATCH /api/students/:id",
      deleteStudent: "DELETE /api/students/:id",
    },
  });
});

// READ all students (with optional ?department=, ?year=, ?search= filters)
app.get("/api/students", (req, res) => {
  let result = [...students];
  const { department, year, search } = req.query;

  if (department) {
    const deptQuery = String(department).trim().toLowerCase();
    result = result.filter((s) => s.department.toLowerCase().includes(deptQuery));
  }

  if (year !== undefined) {
    const yearNum = Number(year);
    if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 6) {
      return res.status(400).json({
        success: false,
        message: "Query parameter 'year' must be an integer between 1 and 6.",
      });
    }
    result = result.filter((s) => s.year === yearNum);
  }

  if (search) {
    const q = String(search).trim().toLowerCase();
    result = result.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q)
    );
  }

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
});

// READ one student by ID
app.get("/api/students/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID. ID must be a positive integer.",
    });
  }

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found.`,
    });
  }

  res.status(200).json({
    success: true,
    data: student,
  });
});

// CREATE a new student
app.post("/api/students", (req, res) => {
  const { errors, data } = validateStudent(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  const exists = students.some((s) => s.email === data.email);
  if (exists) {
    return res.status(409).json({
      success: false,
      message: `A student with email '${data.email}' already exists.`,
    });
  }

  const newStudent = {
    id: nextId++,
    name: data.name,
    email: data.email,
    department: data.department,
    year: data.year,
    gpa: data.gpa !== undefined ? data.gpa : null,
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student created successfully.",
    data: newStudent,
  });
});

// UPDATE (full replace) a student
app.put("/api/students/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID. ID must be a positive integer.",
    });
  }

  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found.`,
    });
  }

  const { errors, data } = validateStudent(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  const duplicate = students.some((s) => s.email === data.email && s.id !== id);
  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: `Another student already uses email '${data.email}'.`,
    });
  }

  const updatedStudent = {
    id,
    name: data.name,
    email: data.email,
    department: data.department,
    year: data.year,
    gpa: data.gpa !== undefined ? data.gpa : null,
  };

  students[index] = updatedStudent;

  res.status(200).json({
    success: true,
    message: "Student updated successfully.",
    data: updatedStudent,
  });
});

// UPDATE (partial) a student
app.patch("/api/students/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID. ID must be a positive integer.",
    });
  }

  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found.`,
    });
  }

  const { errors, data } = validateStudent(req.body, { isPartial: true });
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  if (data.email) {
    const duplicate = students.some(
      (s) => s.email === data.email && s.id !== id
    );
    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: `Another student already uses email '${data.email}'.`,
      });
    }
  }

  students[index] = { ...students[index], ...data };

  res.status(200).json({
    success: true,
    message: "Student updated successfully.",
    data: students[index],
  });
});

// DELETE a student
app.delete("/api/students/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID. ID must be a positive integer.",
    });
  }

  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found.`,
    });
  }

  const [deletedStudent] = students.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Student deleted successfully.",
    data: deletedStudent,
  });
});

// 404 handler for unknown routes (Express 4 & 5 compatible)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.method} ${req.originalUrl}' not found.`,
  });
});

// Global error handler (including malformed JSON payloads)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload. Check your request body syntax.",
    });
  }

  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
});

app.listen(PORT, () => {
  console.log(`Student Management API running at http://localhost:${PORT}`);
});

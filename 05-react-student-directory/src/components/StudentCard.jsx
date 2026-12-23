import { memo } from "react";

const StudentCard = memo(function StudentCard({
  studentId,
  name,
  email,
  course,
  avatar,
}) {
  return (
    <article className="student-card">
      <div className="card-top">
        <img
          src={avatar}
          alt={`${name} avatar`}
          className="student-avatar"
          width="60"
          height="60"
          loading="lazy"
          decoding="async"
        />
        <span className="student-id">{studentId}</span>
      </div>

      <h2 className="student-name">{name}</h2>
      <p className="student-course">{course}</p>

      <a href={`mailto:${email}`} className="student-email">
        {email}
      </a>
    </article>
  );
});

export default StudentCard;

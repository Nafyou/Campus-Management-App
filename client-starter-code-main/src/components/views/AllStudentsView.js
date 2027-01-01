import { useState } from "react";
import { Link } from "react-router-dom";

const fullName = student => [student.firstname, student.lastname].filter(Boolean).join(" ");

const AllStudentsView = ({ students, deleteStudent }) => {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = students.filter(student => {
    const name = fullName(student).toLowerCase();
    return terms.every(term => name.includes(term));
  });

  return (
    <div>
      <h1>All Students</h1>
      <label htmlFor="student-search">Find a student by name</label>{" "}
      <input
        id="student-search"
        type="search"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      {query && <button type="button" onClick={() => setQuery("")}>Clear search</button>}
      <p role="status">
        {!students.length ? "No students enrolled." :
          matches.length ? `Showing ${matches.length} of ${students.length}` :
          "No students match this search."}
      </p>
      {matches.map(student => {
        const name = fullName(student) || `Student ${student.id}`;
        return (
          <div key={student.id}>
            <Link to={`/student/${student.id}`}><h2>{name}</h2></Link>
            <img src={student.imageUrl} alt="" loading="lazy" />
            <button
              type="button"
              aria-label={`Delete ${name}`}
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>
            <hr />
          </div>
        );
      })}
      <Link to="/newstudent">Add New Student</Link>
    </div>
  );
};

export default AllStudentsView;

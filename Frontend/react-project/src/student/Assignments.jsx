import { useEffect, useState } from "react";
import API from "../services/api";
import "./../styles/assignments.css";

function Assignments() {

  const [assignments, setAssignments] =
    useState([]);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {

      const res =
        await API.get("/assignments");

      setAssignments(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="assignments-page">

      <div className="page-header">
        <h1>Assignments</h1>

        <input
          type="text"
          placeholder="Search assignments..."
          className="search-box"
        />
      </div>

      <div className="assignment-grid">

        {assignments.map((item) => (

          <div
            className="assignment-card"
            key={item._id}
          >

            <h3>{item.title}</h3>

            <p>{item.course}</p>

            <div className="assignment-info">

              <span>
                📅 {item.dueDate}
              </span>

              <span
                className={
                  item.status === "Submitted"
                    ? "status submitted"
                    : "status pending"
                }
              >
                {item.status}
              </span>

            </div>

            <button className="submit-btn">
              Submit Assignment
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Assignments;
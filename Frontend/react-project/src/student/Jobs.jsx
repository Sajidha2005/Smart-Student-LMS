import { useEffect, useState } from "react";
import API from "../services/api";
import "./../styles/jobs.css";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {

      const res = await API.get("/jobs");

      setJobs(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="jobs-page">

      <div className="jobs-header">

        <h1>💼 Placement Opportunities</h1>

        <p>
          Explore the latest job openings and
          apply for your dream role.
        </p>

      </div>

      <div className="jobs-grid">

        {jobs.map((job) => (

          <div
            className="job-card"
            key={job._id}
          >

            <div className="job-top">

              <h2>{job.company}</h2>

              <span className="job-badge">
                {job.status}
              </span>

            </div>

            <div className="job-info">

              <p>💻 {job.role}</p>

              <p>💰 {job.package}</p>

              <p>📍 {job.location}</p>

            </div>

            <button className="apply-btn">
              Apply Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Jobs;
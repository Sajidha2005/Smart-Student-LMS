function JobCard({
  company,
  role,
  packageValue,
  deadline,
  location
}) {
  return (
    <div className="job-card">

      <div className="job-top">
        <h2>{company}</h2>
        <span className="job-badge">
          Hiring
        </span>
      </div>

      <div className="job-info">

        <p>
          💼 <strong>Role:</strong> {role}
        </p>

        <p>
          📍 <strong>Location:</strong> {location}
        </p>

        <p>
          💰 <strong>Package:</strong> {packageValue}
        </p>

        <p>
          ⏳ <strong>Deadline:</strong> {deadline}
        </p>

      </div>

      <button className="apply-btn">
        Apply Now →
      </button>

    </div>
  );
}

export default JobCard;
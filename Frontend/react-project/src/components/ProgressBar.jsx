function ProgressBar({ course, percentage }) {
  return (
    <div className="progress-card">

      <div className="progress-header">
        <h4>{course}</h4>
        <span>{percentage}%</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`
          }}
        ></div>
      </div>

    </div>
  );
}

export default ProgressBar;
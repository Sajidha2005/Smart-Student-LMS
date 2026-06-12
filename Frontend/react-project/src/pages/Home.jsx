import Navbar from "../components/Navbar";
import "./home.css";

function Home() {
  return (
    <div className="home-page">

      <Navbar />

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <h1>
            Smart Student Learning & Placement Management System
          </h1>

          <p>
            Learn, Track Progress, Complete Assignments
            and Get Placed from a single platform.
          </p>

          <div className="hero-buttons">
            <button className="btn">Get Started</button>
            <button className="btn btn-outline">
              Explore Courses
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Students Learning"
          />
        </div>

      </section>

      {/* Features */}
      <section id="features" className="features-section">

        <h2>Platform Features</h2>

        <div className="features-grid">

          <div className="feature-box">
            <h3>📚 Courses</h3>
            <p>Access learning resources.</p>
          </div>

          <div className="feature-box">
            <h3>📝 Assignments</h3>
            <p>Submit and track assignments.</p>
          </div>

          <div className="feature-box">
            <h3>📈 Progress</h3>
            <p>Track your performance.</p>
          </div>

          <div className="feature-box">
            <h3>💼 Placements</h3>
            <p>Apply for jobs easily.</p>
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section id="stats" className="stats-section">

        <div className="stat-card">
          <h2>500+</h2>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Courses</p>
        </div>

        <div className="stat-card">
          <h2>30+</h2>
          <p>Trainers</p>
        </div>

        <div className="stat-card">
          <h2>200+</h2>
          <p>Placements</p>
        </div>

      </section>

    </div>
  );
}

export default Home;
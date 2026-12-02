
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* Navbar */}
      <header className="home-navbar">
        <Link to="/" className="school-brand">
          <span className="brand-icon">🏫</span>
          <span>Swami Dayanand Public School</span>
        </Link>

        <nav className="home-nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">Log in</Link>
          <Link to="/signup" className="nav-start">
            Get Started <span>→</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="home-hero" id="about">

        <section className="hero-content">
          <div className="hero-label">
            ✦ SMART SCHOOL MANAGEMENT
          </div>

          <h1>
            Smarter School.
            <br />
            Better <span>Management.</span>
          </h1>

          <p className="hero-description">
            A simple and smart digital platform to manage student
            attendance, records and school activities — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-btn">
              Login to Your Account <span>→</span>
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-highlights">
            <span>✓ Easy Attendance</span>
            <span>✓ Smart Management</span>
            <span>✓ Role-Based Access</span>
          </div>
        </section>

        {/* Dashboard Preview */}
        <section className="hero-preview">
          <div className="preview-glow"></div>

          <div className="dashboard-window">
            <div className="dashboard-topbar">
              <div className="dashboard-brand">
                🏫 <strong>School Portal</strong>
              </div>
              <span className="profile-circle">SD</span>
            </div>

            <div className="dashboard-body">
              <aside className="dashboard-sidebar">
                <div className="sidebar-active">▦ Dashboard</div>
                <div>♙ Students</div>
                <div>✓ Attendance</div>
                <div>▤ Reports</div>
                <div>▣ Timetable</div>
              </aside>

              <div className="dashboard-main">
                <h3>Welcome to School Portal! 👋</h3>
                <p className="dashboard-subtitle">
                  Manage your school activities in one place.
                </p>

                <div className="dashboard-stats">
                  <div className="stat-card stat-blue">
                    <strong>Students</strong>
                    <span>Records</span>
                  </div>
                  <div className="stat-card stat-green">
                    <strong>Attendance</strong>
                    <span>Tracking</span>
                  </div>
                  <div className="stat-card stat-yellow">
                    <strong>Reports</strong>
                    <span>Overview</span>
                  </div>
                </div>

                <div className="dashboard-lower">
                  <div className="preview-panel">
                    <strong>Attendance Overview</strong>
                    <div className="fake-chart">
                      <span style={{ height: "55%" }}></span>
                      <span style={{ height: "80%" }}></span>
                      <span style={{ height: "65%" }}></span>
                      <span style={{ height: "95%" }}></span>
                      <span style={{ height: "72%" }}></span>
                      <span style={{ height: "88%" }}></span>
                    </div>
                  </div>

                  <div className="preview-panel quick-panel">
                    <strong>Quick Access</strong>
                    <div>Student Records</div>
                    <div>Mark Attendance</div>
                    <div>View Reports</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Features Section */}
      <section className="home-features" id="features">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything You Need in One Place</h2>
          <p>Making everyday school activities simpler and organized.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">👨‍🎓</div>
            <h3>Student Management</h3>
            <p>Manage and access student records easily.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Attendance Tracking</h3>
            <p>Record and monitor student attendance.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Reports</h3>
            <p>View attendance information and reports.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Timetable</h3>
            <p>Access school timetable information.</p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="how-section" id="how-it-works">
        <span>HOW IT WORKS</span>
        <h2>One Platform. Three Roles.</h2>

        <div className="role-grid">
          <div className="role-card">
            <div>🛡️</div>
            <h3>Admin</h3>
            <p>Manage students, staff and school activities.</p>
          </div>

          <div className="role-card">
            <div>👩‍🏫</div>
            <h3>Staff</h3>
            <p>Manage student records and attendance.</p>
          </div>

          <div className="role-card">
            <div>🎓</div>
            <h3>Student</h3>
            <p>Access profile, attendance and timetable.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>Swami Dayanand Public School</h3>
        <p>Student Attendance Management System</p>
        <span>Community Service Project</span>
      </footer>

    </div>
  );
}

export default Home;

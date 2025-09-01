import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if userId cookie exists to determine authorization
    const cookies = document.cookie.split(";").map(c => c.trim());
    const userId = cookies.find(row => row.startsWith("userId="));
    const username = cookies.find(row => row.startsWith("username="));
    if (userId && username) {
      setUser({ username: username.split('=')[1] });
    }
  }, []);

  if (!user) {
    return (
      <div>
        {/* Hero Section */}
        <div className="hero bg-primary text-white py-5">
          <div className="container text-center">
            <h1 className="display-4 fw-bold mb-4">School Management System</h1>
            <p className="lead mb-4">
              Streamline school administration with our comprehensive management
              platform. Register schools, track information, and manage
              educational institutions efficiently.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Link to="/login" className="btn btn-light btn-lg">
                Login
              </Link>
              <Link to="/register" className="btn btn-outline-light btn-lg">
                Register
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-5 bg-light">
          <div className="container">
            <div className="row text-center mb-5">
              <h2 className="display-5 fw-bold">Why Choose Our Platform?</h2>
              <p className="lead text-muted">
                Comprehensive tools for effective school management
              </p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mb-3">
                      <i className="bi bi-building fs-1 text-primary"></i>
                    </div>
                    <h5 className="card-title">School Registration</h5>
                    <p className="card-text">
                      Easily register and manage multiple schools with detailed
                      information including contact details, addresses, and
                      images.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mb-3">
                      <i className="bi bi-search fs-1 text-success"></i>
                    </div>
                    <h5 className="card-title">Quick Search & View</h5>
                    <p className="card-text">
                      Browse and search through registered schools with an
                      intuitive interface. View detailed information and school
                      images.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mb-3">
                      <i className="bi bi-shield-check fs-1 text-warning"></i>
                    </div>
                    <h5 className="card-title">Secure & Reliable</h5>
                    <p className="card-text">
                      Your data is protected with secure authentication and
                      reliable database management for all school information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="py-5 bg-primary text-white">
          <div className="container">
            <div className="row text-center">
              <div className="col-md-4">
                <div className="mb-3">
                  <i className="bi bi-building fs-1"></i>
                </div>
                <h3 className="display-4 fw-bold">100+</h3>
                <p className="mb-0">Schools Registered</p>
              </div>
              <div className="col-md-4">
                <div className="mb-3">
                  <i className="bi bi-people fs-1"></i>
                </div>
                <h3 className="display-4 fw-bold">1000+</h3>
                <p className="mb-0">Students Managed</p>
              </div>
              <div className="col-md-4">
                <div className="mb-3">
                  <i className="bi bi-geo-alt fs-1"></i>
                </div>
                <h3 className="display-4 fw-bold">50+</h3>
                <p className="mb-0">Locations Covered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-5 bg-light">
          <div className="container text-center">
            <h2 className="display-5 fw-bold mb-4">Ready to Get Started?</h2>
            <p className="lead mb-4">
              Join thousands of educational institutions using our platform for
              efficient school management.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Link to="/register" className="btn btn-primary btn-lg">
                Create Account
              </Link>
              <Link to="/about" className="btn btn-outline-primary btn-lg">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section for Logged-in Users */}
      <div className="hero bg-success text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-4">
            Welcome back, {user.username}!
          </h1>
          <p className="lead mb-4">
            Manage schools efficiently with our easy-to-use platform.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/addSchool" className="btn btn-light btn-lg">
              Add School
            </Link>
            <Link to="/showSchools" className="btn btn-outline-light btn-lg">
              Show Schools
            </Link>
          </div>
        </div>
      </div>

      {/* Dashboard Overview */}
      <div className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm mb-4 custom-quick-actions-card">
                <div className="card-body">
                  <h5 className="card-title custom-card-title">Quick Actions</h5>
                  <div className="d-grid gap-3">
                    <Link to="/addSchool" className="btn custom-btn-primary">
                      <i className="bi bi-plus-circle me-2"></i>Add New School
                    </Link>
                    <Link to="/showSchools" className="btn custom-btn-outline-primary">
                      <i className="bi bi-eye me-2"></i>View All Schools
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="card-title">Recent Activity</h5>
                  <p className="text-muted mb-0">
                    Your school management dashboard is ready. Start by adding
                    schools or browsing existing ones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

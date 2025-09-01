import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Navigation = () => {
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const cookies = document.cookie.split(";").map(c => c.trim());
    const cookieUserId = cookies.find(row => row.startsWith('userId='));
    setUserId(cookieUserId ? cookieUserId.split('=')[1] : null);
  }, [location]);

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    }
    document.cookie = 'userId=; path=/; max-age=0';
    document.cookie = 'username=; path=/; max-age=0';
    setUserId(null);
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand fw-bold">School Management</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link custom-nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link custom-nav-link">About</Link>
            </li>
            {!userId ? (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link custom-nav-link">Login</Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className="nav-link custom-nav-link">Register</Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/addSchool" className="nav-link custom-nav-link">Add School</Link>
                </li>
                <li className="nav-item">
                  <Link to="/showSchools" className="nav-link custom-nav-link">Show Schools</Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-link nav-link custom-nav-link" onClick={handleLogout}>Logout</button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

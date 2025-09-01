import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ShowSchools = () => {
  const [schools, setSchools] = useState([]);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // Check if userId cookie exists to determine authorization
    const userId = document.cookie.split('; ').find(row => row.startsWith('userId='));
    setIsAuthorized(!!userId);
  }, []);

  useEffect(() => {
    if (isAuthorized) {
      fetch('/api/getSchools')
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setSchools(data);
          } else {
            setSchools([]);
            console.error('API returned non-array data:', data);
          }
        })
        .catch(err => {
          setSchools([]);
          console.error('Fetch error:', err);
        });
    }
  }, [isAuthorized]);

  if (!isAuthorized) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning">
          You must be logged in to view schools. Please <Link to="/login">login</Link>.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">Schools</h1>
      <div className="row">
        {schools.length > 0 ? (
          schools.map(school => (
            <div key={school.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <img src={school.image} alt={school.name} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body">
                  <h5 className="card-title">{school.name}</h5>
                  <p className="card-text">{school.address}</p>
                  <p className="card-text">{school.city}, {school.state}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No schools found.</p>
        )}
      </div>
    </div>
  );
};

export default ShowSchools;

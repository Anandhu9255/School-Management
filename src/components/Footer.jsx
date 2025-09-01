import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="custom-footer bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row">
          {/* Quick Access */}
          <div className="col-md-4 mb-4">
            <h5 className="custom-footer-title mb-3">Quick Access</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/add-school" className="footer-link">Add School</Link>
              </li>
              <li className="mb-2">
                <Link to="/view-schools" className="footer-link">View Schools</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="footer-link">About</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="footer-link">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="custom-footer-title mb-3">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2">Email: <a href="mailto:support@schoolmgmt.com" className="footer-link">support@schoolmgmt.com</a></li>
              <li className="mb-2">Phone: <a href="tel:+15551234567" className="footer-link">+1 (555) 123-4567</a></li>
              <li className="mb-2">Address: 123 Education Street, Learning City, LC 12345</li>
              <li className="mb-2">Hours: Mon-Fri: 9AM-6PM</li>
            </ul>
          </div>

          {/* About / Copyright */}
          <div className="col-md-4 mb-4">
            <h5 className="custom-footer-title mb-3">About</h5>
            <p>© 2025 School Management System. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

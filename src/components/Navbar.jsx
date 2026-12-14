import { Link } from 'react-router';

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary shadow-sm mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          FindMySpace • Juja & Thika
        </Link>
        <Link className="btn btn-light btn-sm fw-semibold" to="/add-property">
          + List a Property
        </Link>
      </div>
    </nav>
  );
}

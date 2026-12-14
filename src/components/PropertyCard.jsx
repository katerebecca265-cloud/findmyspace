import { Link } from 'react-router';

const API_BASE = 'http://127.0.0.1:8000';

export default function PropertyCard({ prop }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        {prop.images && prop.images.length > 0 ? (
          <img
            src={`${API_BASE}${prop.images[0].image}`}
            className="card-img-top"
            alt={prop.title}
            style={{ height: '200px', objectFit: 'cover' }}
          />
        ) : (
          <div
            className="bg-secondary text-white d-flex align-items-center justify-content-center"
            style={{ height: '200px' }}
          >
            No Photo Uploaded
          </div>
        )}

        <div className="card-body">
          <span className="badge bg-dark me-1">
            {prop.town} • {prop.neighborhood}
          </span>
          <span className="badge bg-info text-dark">{prop.property_type}</span>
          <h5 className="card-title mt-2">{prop.title}</h5>
          <h6 className="text-primary fw-bold">
            KES {Number(prop.rent).toLocaleString()} / mo
          </h6>
          <p className="card-text small text-muted">
            {prop.description.slice(0, 90)}...
          </p>
        </div>

        <div className="card-footer bg-white d-flex justify-content-between align-items-center">
          <small className="text-muted">{prop.images.length} photo(s)</small>
          <Link to={`/properties/${prop.id}`} className="btn btn-outline-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

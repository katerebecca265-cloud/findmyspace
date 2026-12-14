import { useState, useEffect } from 'react';
import { Link } from 'react-router';

const API_BASE = 'http://127.0.0.1:8000';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [town, setTown] = useState('');
  const [searchNeighborhood, setSearchNeighborhood] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [maxRent, setMaxRent] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/properties`)
      .then((res) => res.json())
      .then((data) => setProperties(data))
      .catch((err) => console.error(err));
  }, []);

  // Filter properties live by Town, Gate/Neighborhood, House Type, and Max Budget
  const filteredProperties = properties.filter((prop) => {
    const matchesTown = town === '' || prop.town.toLowerCase() === town.toLowerCase();
    const matchesNeighborhood =
      searchNeighborhood === '' ||
      prop.neighborhood.toLowerCase().includes(searchNeighborhood.toLowerCase()) ||
      prop.title.toLowerCase().includes(searchNeighborhood.toLowerCase());
    const matchesType = propertyType === '' || prop.property_type === propertyType;
    const matchesRent = maxRent === '' || Number(prop.rent) <= Number(maxRent);

    return matchesTown && matchesNeighborhood && matchesType && matchesRent;
  });

  return (
    <div>
      {/* SEARCH & AFFORDABILITY FILTER BAR */}
      <div className="card shadow-sm p-3 mb-4 bg-white">
        <div className="row g-2 align-items-end">
          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Town</label>
            <select className="form-select form-select-sm" value={town} onChange={(e) => setTown(e.target.value)}>
              <option value="">All Towns</option>
              <option value="Juja">Juja</option>
              <option value="Thika">Thika</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label small fw-semibold mb-1">Gate / Estate</label>
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="e.g. Gate C, Makongeni..."
              value={searchNeighborhood}
              onChange={(e) => setSearchNeighborhood(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label small fw-semibold mb-1">House Type</label>
            <select className="form-select form-select-sm" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
              <option value="">All Types</option>
              <option value="Bedsitter">Bedsitter</option>
              <option value="Single Room">Single Room</option>
              <option value="One Bedroom">One Bedroom</option>
              <option value="Two Bedroom">Two Bedroom</option>
              <option value="Three Bedroom">Three Bedroom</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label small fw-semibold mb-1">Max Budget (KES)</label>
            <input
              type="number"
              className="form-control form-control-sm"
              placeholder="e.g. 8000"
              value={maxRent}
              onChange={(e) => setMaxRent(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <button
              className="btn btn-outline-secondary btn-sm w-100"
              onClick={() => {
                setTown('');
                setSearchNeighborhood('');
                setPropertyType('');
                setMaxRent('');
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      <h4 className="mb-3">Available Student Rentals ({filteredProperties.length})</h4>

      <div className="row">
        {filteredProperties.map((prop) => (
          <div className="col-md-4 mb-4" key={prop.id}>
            <div className="card h-100 shadow-sm">
              {prop.images && prop.images.length > 0 ? (
                <img
                  src={`${API_BASE}${prop.images[0].image}`}
                  className="card-img-top"
                  alt={prop.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              ) : (
                <div className="bg-secondary text-white d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
                  No Photo Uploaded
                </div>
              )}

              <div className="card-body">
                <div className="mb-2">
                  <span className="badge bg-dark me-1">{prop.town} • {prop.neighborhood}</span>
                  <span className="badge bg-info text-dark me-1">{prop.property_type}</span>
                  {prop.is_verified && <span className="badge bg-success me-1">✓ Verified</span>}
                  {!prop.is_available && <span className="badge bg-danger">Occupied</span>}
                </div>

                <h5 className="card-title">{prop.title}</h5>
                <h6 className="text-primary fw-bold">KES {Number(prop.rent).toLocaleString()} / mo</h6>
                <p className="card-text small text-muted">{prop.description.slice(0, 85)}...</p>

                <div className="mt-2">
                  {prop.has_wifi && <span className="badge bg-light text-dark border me-1">Wi-Fi</span>}
                  {prop.has_water_24_7 && <span className="badge bg-light text-dark border me-1">24/7 Water</span>}
                  {prop.has_security && <span className="badge bg-light text-dark border">Security</span>}
                </div>
              </div>

              <div className="card-footer bg-white d-flex justify-content-between align-items-center">
                <small className="text-muted">{prop.images ? prop.images.length : 0} photo(s)</small>
                <Link to={`/properties/${prop.id}`} className="btn btn-primary btn-sm">
                  View / Manage
                </Link>
              </div>
            </div>
          </div>
        ))}

        {filteredProperties.length === 0 && (
          <p className="text-muted">No rentals match your current filter. Click <strong>Reset Filters</strong> to see all listings.</p>
        )}
      </div>
    </div>
  );
}

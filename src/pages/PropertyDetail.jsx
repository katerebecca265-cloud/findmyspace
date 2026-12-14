import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';

const API_BASE = 'http://127.0.0.1:8000';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);

  const [mpesaPhone, setMpesaPhone] = useState('');
  const [mpesaAmount, setMpesaAmount] = useState('500');
  const [mpesaStatus, setMpesaStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => setProperty(data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    const res = await fetch(`${API_BASE}/api/properties/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      navigate('/');
    }
  };

  const handleMpesaPay = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setMpesaStatus('');

    try {
      const res = await fetch(`${API_BASE}/api/mpesa/stkpush`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: mpesaPhone,
          amount: mpesaAmount,
          property_title: property.title,
        }),
      });
      const data = await res.json();

      if (res.ok && data.ResponseCode === '0') {
        setMpesaStatus('STK Push sent! Check your phone to enter your M-Pesa PIN.');
      } else {
        setMpesaStatus('Payment failed: ' + (data.errorMessage || data.error || JSON.stringify(data)));
      }
    } catch (err) {
      setMpesaStatus('Network error connecting to M-Pesa server.');
    } finally {
      setIsSending(false);
    }
  };

  if (!property) return <p>Loading property details...</p>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <Link to="/" className="btn btn-outline-secondary btn-sm">← Back to Listings</Link>
        <div>
          <Link to={`/edit-property/${property.id}`} className="btn btn-warning btn-sm me-2">
            Edit Property
          </Link>
          <button onClick={handleDelete} className="btn btn-danger btn-sm">
            Delete Property
          </button>
        </div>
      </div>

      <div className="card shadow-sm p-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap">
          <div>
            <span className="badge bg-dark me-2">{property.town} • {property.neighborhood}</span>
            <span className="badge bg-info text-dark me-2">{property.property_type}</span>
            {property.is_verified && <span className="badge bg-success">✓ Verified</span>}
            <h2 className="mt-2">{property.title}</h2>
          </div>
          <div className="text-end">
            <h3 className="text-primary fw-bold mb-0">KES {Number(property.rent).toLocaleString()} / mo</h3>
            <small className="text-muted">Deposit: KES {Number(property.deposit).toLocaleString()}</small>
          </div>
        </div>

        <hr />

        <h5>Property Gallery ({property.images?.length || 0} Photos)</h5>
        <div className="row mb-4">
          {property.images && property.images.length > 0 ? (
            property.images.map((img) => (
              <div className="col-md-4 mb-3" key={img.id}>
                <img
                  src={`${API_BASE}${img.image}`}
                  alt={property.title}
                  className="img-fluid rounded shadow-sm"
                  style={{ height: '220px', width: '100%', objectFit: 'cover' }}
                />
              </div>
            ))
          ) : (
            <p className="text-muted">No photos uploaded.</p>
          )}
        </div>

        <h5>Description</h5>
        <p>{property.description}</p>

        <div className="mb-4">
          {property.has_wifi && <span className="badge bg-success me-2">Wi-Fi</span>}
          {property.has_water_24_7 && <span className="badge bg-success me-2">24/7 Water</span>}
          {property.has_security && <span className="badge bg-success">Security</span>}
        </div>

        <div className="alert alert-light border mb-4">
          <strong>Caretaker / Landlord:</strong> {property.landlord_name} —{' '}
          <a href={`tel:${property.landlord_phone}`}>{property.landlord_phone}</a>
        </div>

        <div className="card border-success p-3 bg-light">
          <h5 className="text-success fw-bold mb-2">Reserve House / Pay Viewing Fee via M-Pesa</h5>
          <p className="small text-muted mb-3">
            Enter your Safaricom M-Pesa number below to receive an instant payment prompt on your phone.
          </p>

          {mpesaStatus && <div className="alert alert-info py-2">{mpesaStatus}</div>}

          <form onSubmit={handleMpesaPay} className="row g-2 align-items-end">
            <div className="col-md-5">
              <label className="form-label small fw-semibold">M-Pesa Phone Number</label>
              <input
                type="text"
                className="form-control"
                placeholder="0712345678"
                value={mpesaPhone}
                onChange={(e) => setMpesaPhone(e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Amount (KES)</label>
              <input
                type="number"
                className="form-control"
                value={mpesaAmount}
                onChange={(e) => setMpesaAmount(e.target.value)}
                min="1"
                required
              />
            </div>
            <div className="col-md-3">
              <button type="submit" className="btn btn-success w-100 fw-semibold" disabled={isSending}>
                {isSending ? 'Sending...' : 'Pay with M-Pesa'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router';

const API_BASE = 'http://127.0.0.1:8000';

export default function AddProperty() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    town: 'Juja',
    neighborhood: '',
    property_type: 'Bedsitter',
    rent: '',
    deposit: '0',
    description: '',
    has_wifi: false,
    has_water_24_7: true,
    has_security: true,
    landlord_name: '',
    landlord_phone: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (key === 'deposit' && formData.deposit === '') {
        data.append(key, '0');
      } else {
        data.append(key, formData[key]);
      }
    });

    for (let i = 0; i < images.length; i++) {
      data.append('images', images[i]);
    }

    try {
      const res = await fetch(`${API_BASE}/api/properties`, {
        method: 'POST',
        body: data,
      });

      if (res.ok) {
        navigate('/');
      } else {
        const errData = await res.json();
        setError('Server Error: ' + JSON.stringify(errData));
      }
    } catch (err) {
      setError('Cannot reach Django server. Check that python manage.py runserver is running.');
    }
  };

  return (
    <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '650px' }}>
      <h3 className="mb-3">List a Student Rental</h3>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Apartment / Hostel Name</label>
          <input type="text" name="title" className="form-control" placeholder="e.g. Sunrise Bedsitters" onChange={handleChange} required />
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Town</label>
            <select name="town" className="form-select" value={formData.town} onChange={handleChange}>
              <option value="Juja">Juja</option>
              <option value="Thika">Thika</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Neighborhood / Gate</label>
            <input type="text" name="neighborhood" className="form-control" placeholder="e.g. Gate C, Highpoint, Makongeni" onChange={handleChange} required />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">House Type</label>
            <select name="property_type" className="form-select" value={formData.property_type} onChange={handleChange}>
              <option value="Bedsitter">Bedsitter</option>
              <option value="Single Room">Single Room</option>
              <option value="One Bedroom">One Bedroom</option>
              <option value="Two Bedroom">Two Bedroom</option>
              <option value="Three Bedroom">Three Bedroom</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Monthly Rent (KES)</label>
            <input type="number" name="rent" className="form-control" placeholder="7500" onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Deposit (KES)</label>
            <input type="number" name="deposit" className="form-control" value={formData.deposit} onChange={handleChange} />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Upload Photos (Hold Ctrl to select multiple)</label>
          <input type="file" className="form-control" accept="image/*" multiple onChange={(e) => setImages(e.target.files)} />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea name="description" className="form-control" rows="3" onChange={handleChange} required></textarea>
        </div>

        <div className="d-flex gap-4 mb-3">
          <div className="form-check">
            <input type="checkbox" name="has_wifi" className="form-check-input" checked={formData.has_wifi} onChange={handleChange} />
            <label className="form-check-label">Free Wi-Fi</label>
          </div>
          <div className="form-check">
            <input type="checkbox" name="has_water_24_7" className="form-check-input" checked={formData.has_water_24_7} onChange={handleChange} />
            <label className="form-check-label">24/7 Water</label>
          </div>
          <div className="form-check">
            <input type="checkbox" name="has_security" className="form-check-input" checked={formData.has_security} onChange={handleChange} />
            <label className="form-check-label">24/7 Security</label>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label">Landlord / Caretaker Name</label>
            <input type="text" name="landlord_name" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Phone / WhatsApp Number</label>
            <input type="text" name="landlord_phone" className="form-control" placeholder="0712345678" onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-100">Publish Property</button>
      </form>
    </div>
  );
}

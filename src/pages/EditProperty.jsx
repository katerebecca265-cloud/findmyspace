import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';

const API_BASE = 'http://127.0.0.1:8000';

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    town: 'Juja',
    neighborhood: '',
    property_type: 'Bedsitter',
    rent: '',
    deposit: '',
    description: '',
    has_wifi: false,
    has_water_24_7: true,
    has_security: true,
    is_available: true,
    landlord_name: '',
    landlord_phone: '',
  });

  useEffect(() => {
    fetch(`${API_BASE}/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          title: data.title,
          town: data.town,
          neighborhood: data.neighborhood,
          property_type: data.property_type,
          rent: data.rent,
          deposit: data.deposit,
          description: data.description,
          has_wifi: data.has_wifi,
          has_water_24_7: data.has_water_24_7,
          has_security: data.has_security,
          is_available: data.is_available,
          landlord_name: data.landlord_name,
          landlord_phone: data.landlord_phone,
        });
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    for (let i = 0; i < images.length; i++) {
      data.append('images', images[i]);
    }

    const res = await fetch(`${API_BASE}/api/properties/${id}`, {
      method: 'PUT',
      body: data,
    });

    if (res.ok) {
      navigate(`/properties/${id}`);
    }
  };

  return (
    <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '650px' }}>
      <h3 className="mb-3">Edit Property</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Apartment / Hostel Name</label>
          <input type="text" name="title" className="form-control" value={formData.title} onChange={handleChange} required />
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
            <input type="text" name="neighborhood" className="form-control" value={formData.neighborhood} onChange={handleChange} required />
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
            <input type="number" name="rent" className="form-control" value={formData.rent} onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Deposit (KES)</label>
            <input type="number" name="deposit" className="form-control" value={formData.deposit} onChange={handleChange} />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Add More Photos (Hold Ctrl to select multiple)</label>
          <input type="file" className="form-control" accept="image/*" multiple onChange={(e) => setImages(e.target.files)} />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea name="description" className="form-control" rows="3" value={formData.description} onChange={handleChange} required></textarea>
        </div>

        <div className="d-flex flex-wrap gap-4 mb-3">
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
          <div className="form-check">
            <input type="checkbox" name="is_available" className="form-check-input" checked={formData.is_available} onChange={handleChange} />
            <label className="form-check-label fw-bold text-success">Currently Vacant / Available</label>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-6">
            <label className="form-label">Caretaker Name</label>
            <input type="text" name="landlord_name" className="form-control" value={formData.landlord_name} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Phone Number</label>
            <input type="text" name="landlord_phone" className="form-control" value={formData.landlord_phone} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" className="btn btn-success w-100">Save Changes</button>
      </form>
    </div>
  );
}

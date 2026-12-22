import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const districtsOfGujarat = [
  "Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udepur", "Dahod", "Dang", "Devbhoomi Dwarka",
  "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan",
  "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"
];

const SupplierConnectivity = () => {
  const [showForm, setShowForm] = useState(false);
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({ firstName: "", lastName: "", phone: "", email: "", address: "", city: "", termsAccepted: false });
  const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    const storedSuppliers = JSON.parse(localStorage.getItem("suppliers")) || [];
    setSuppliers(storedSuppliers);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
      alert("You must accept the terms and conditions.");
      return;
    }
    const updatedSuppliers = [...suppliers, formData];
    setSuppliers(updatedSuppliers);
    localStorage.setItem("suppliers", JSON.stringify(updatedSuppliers));
    setShowForm(false);
    setFormData({ firstName: "", lastName: "", phone: "", email: "", address: "", city: "", termsAccepted: false });
  };

  const handleDelete = (index) => {
    const updatedSuppliers = suppliers.filter((_, i) => i !== index);
    setSuppliers(updatedSuppliers);
    localStorage.setItem("suppliers", JSON.stringify(updatedSuppliers));
  };

  return (
    <div className="container mt-4 p-4 shadow-lg bg-light rounded" style={{ maxWidth: "700px" }}>
      <h2 className="text-center text-primary mb-3">Farmers & Supplier Connectivity</h2>
      <button className="btn btn-lg btn-outline-primary w-100" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close Form" : " Register as Supplier"}
      </button>

      {showForm && (
        <form className="mt-3 p-3 border rounded bg-white shadow-sm" onSubmit={handleSubmit}>
          <input type="text" name="firstName" placeholder="First Name" className="form-control mb-2" value={formData.firstName} onChange={handleChange} required />
          <input type="text" name="lastName" placeholder="Last Name" className="form-control mb-2" value={formData.lastName} onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone Number" className="form-control mb-2" value={formData.phone} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" className="form-control mb-2" value={formData.email} onChange={handleChange} required />
          <input type="text" name="address" placeholder="Address" className="form-control mb-2" value={formData.address} onChange={handleChange} required />
          <select name="city" className="form-control mb-2" value={formData.city} onChange={handleChange} required>
            <option value="">Select City</option>
            {districtsOfGujarat.map((district, index) => (
              <option key={index} value={district}>{district}</option>
            ))}
          </select>
          <div className="form-check mb-2">
            <input type="checkbox" name="termsAccepted" className="form-check-input" checked={formData.termsAccepted} onChange={handleChange} required />
            <label className="form-check-label">I accept the terms and conditions</label>
          </div>
          <button type="submit" className="btn btn-success w-100"> Submit</button>
        </form>
      )}

      <div className="mt-4">
        <label className="fw-bold">Filter by City:</label>
        <select className="form-select" onChange={(e) => setSelectedCity(e.target.value)}>
          <option value="">All</option>
          {[...new Set(suppliers.map((s) => s.city))].map((city, index) => (
            <option key={index} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="mt-3">
        <h3 className="text-success text-center"> Registered Suppliers</h3>
        <div className="row">
          {suppliers.filter((s) => !selectedCity || s.city === selectedCity).map((supplier, index) => (
            <div key={index} className="col-md-6">
              <div className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary">{supplier.firstName} {supplier.lastName}</h5>
                  <p className="card-text"><strong> Phone:</strong> {supplier.phone}</p>
                  <p className="card-text"><strong> Email:</strong> {supplier.email}</p>
                  <p className="card-text"><strong> Address:</strong> {supplier.address}</p>
                  <p className="card-text"><strong>City:</strong> {supplier.city}</p>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(index)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SupplierConnectivity;

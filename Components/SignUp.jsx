import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./firebase";
import { setDoc, doc } from "firebase/firestore";
import { ToastContainer, toast } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 

const Signup = () => {
  const navigate = useNavigate();
  const [val, setValues] = useState({
    Fullname: "",
    Username: "",
    Email: "",
    Password: "",
    Address: "",
    City: "",
  });

  const handleChange = (e) => {
    setValues({ ...val, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      
      const userCredential = await createUserWithEmailAndPassword(auth, val.Email, val.Password);
      const user = userCredential.user;
      console.log(user);

      
      await setDoc(doc(db, "Users", user.uid), {
        Email: user.email,
        Fullname: val.Fullname,
        Username: val.Username,
        Address: val.Address,
        City: val.City,
      });

      
      toast.success("User Registered Successfully!", {
        position: "top-center",
        autoClose: 2000, 
      });


      setTimeout(() => {
        navigate("/");
      }, 2000);
      
    } catch (error) {
      console.log(error.message);
      toast.error(error.message); 
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "28rem" }}>
        <div className="card-body text-center">
          <h3 className="mb-3 fw-bold text-primary">Sign Up</h3>
          <form onSubmit={handleRegister}>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Full Name</label>
              <input type="text" className="form-control" placeholder="Full Name" name="Fullname" value={val.Fullname} onChange={handleChange} required />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Username</label>
              <input type="text" className="form-control" placeholder="Username" name="Username" value={val.Username} onChange={handleChange} required />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Email</label>
              <input type="email" className="form-control" placeholder="Email" name="Email" value={val.Email} onChange={handleChange} required />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Password</label>
              <input type="password" className="form-control" placeholder="Password" name="Password" value={val.Password} onChange={handleChange} required />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Address</label>
              <textarea className="form-control" placeholder="Address" name="Address" value={val.Address} onChange={handleChange} required></textarea>
            </div>
            <div className="row">
              <div className="col-md-6">
                <label className="form-label fw-semibold">City</label>
                <input type="text" className="form-control" placeholder="City" name="City" value={val.City} onChange={handleChange} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100 mt-3">Sign Up</button>
            <button type="button" className="btn btn-outline-secondary w-100 mt-2" onClick={() => navigate("/Login")}>Already have an account? Login</button>
          </form>
        </div>
      </div>

      
      <ToastContainer />
    </div>
  );
};

export default Signup;

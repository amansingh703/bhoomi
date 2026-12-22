import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { ToastContainer, toast } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 
import { FaUserCircle } from "react-icons/fa"; 

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null); 

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      toast.success("Logged in successfully!");
  
      navigate("/");
    } catch (error) {
      console.log("Login Error:", error.message);
      toast.error(error.message);
    }
  };
  

 
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      toast.success("Logged out successfully!");
    } catch (error) {
      console.log("Logout Error:", error.message);
      toast.error(error.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "28rem" }}>
        <div className="card-body text-center">
          {user ? (
            
            <>
              <FaUserCircle size={50} className="text-primary mb-3" />
              <h4 className="fw-bold">Welcome, {user.email}</h4>
              <button onClick={handleLogout} className="btn btn-danger w-100 mt-3">
                Logout
              </button>
            </>
          ) : (
            
            <>
              <h3 className="mb-3 fw-bold text-primary">Login</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3 text-start">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3 text-start">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">Login</button>
                <button type="button" className="btn btn-outline-secondary w-100 mt-2" onClick={() => navigate("/Signup")}>
                  Create an Account
                </button>
              </form>
            </>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;

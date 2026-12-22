import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./Footer";
import Navbar from "./Navbar";

function Feedback() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !message) return toast.error("Please fill in all fields");

    try {
      await addDoc(collection(db, "feedback"), { email, message });
      toast.success("Feedback submitted!");
      setTimeout(() => {
        setEmail("");
        setMessage("");
      }, 1000);
    } catch {
      toast.error("Submission failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card shadow-lg p-4 bg-white" style={{ width: "30rem" }}>
          <h3 className="text-center text-primary mb-3">Feedback Form</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input type="email" className="form-control" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea className="form-control" rows="4" placeholder="Enter your feedback" value={message} onChange={(e) => setMessage(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-success w-100">Submit Feedback</button>
          </form>
        </div>
      </div>
      <Footer />
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default Feedback;

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/Login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-lg py-3">
            <div className="container-fluid">
                <Link to="/" className="navbar-brand">
                    <h1 className="h4 m-0">FarmConnect</h1>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        {[, "About", "Contact", "Feedback"].map((label) => (
                            <li className="nav-item" key={label}>
                                <Link className={`nav-link ${location.pathname === `/${label}` ? "active-link" : "text-white"}`} to={`/${label}`}>
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="d-flex">
                        {user ? (
                            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
                        ) : (
                            <>
                                <Link to="/Login" className="btn btn-warning me-2">Login</Link>
                                <Link to="/SignUp" className="btn btn-light">Sign-Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

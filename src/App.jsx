
import MultiCarousel from "../Components/MultiCarousel";
import Navbar from "../Components/Navbar";

import HomePage from "../Components/HomePage.JSX";
import AboutPage from "../Components/About";
 import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

import Contact from "../Components/Contact";
import Feedback from "../Components/Feedback";
import Signup from "../Components/SignUp";
import Login from "../Components/Login";
import WeatherGuard from "../Components/WeatherGuard";
import FarmCare from "../Components/Farmcare";
import SupplierConnectivity from "../Components/SupplierConnectiivity";
import GovAid from "../Components/GovAid";
import MarketTracker from "../Components/MarketTracker";

function App() {
  return (
  <Router><div>
    <Routes>
   {/* <Navbar/> */}
   
    {/* <MultiCarousel/> */}
    <Route path="/" element={<HomePage/>}/>
    
    <Route path="/About" element={<AboutPage/>}/>
    <Route path="/Contact" element={<Contact/>}/>
    <Route path="/Feedback" element={<Feedback/>}/>
    <Route path="/SignUp" element={<Signup/>}/>
    <Route path="/Login" element={<Login/>}/>
    <Route path="/WeatherGuard" element={<WeatherGuard/>}/>
    <Route path="/Farmcare" element={<FarmCare/>}/>
    <Route path="/GovAid" element={<GovAid/>}/>
    <Route path="/SupplierConnectivity" element={<SupplierConnectivity/>}/>
    <Route path="/MarketTracker" element={<MarketTracker/>}/>
    
    

    
    </Routes>

  </div>
  </Router>
    
  
)}

export default App;

import MultiCarousel from "./MultiCarousel"
import Footer from "./Footer";
import Navbar from "./Navbar"

function HomePage() {
    return (
      <div >
      <div className="text-center" >
  
        <Navbar/>
        <h1 className="m-4">"Modern Farming Starts Here!"</h1>
      
        <div className="container bg-light p-5 mt-3 mb-3 rounded text-dark border border-black">
      

        Welcome to FarmConnect, your one-stop solution for modern farming! We understand the challenges you face, and we are here to help you thrive. With features like  weather updates, market price tracking, direct connections to suppliers, and access to government schemes, we provide the tools you need to make informed decisions for your farm. Whether you're looking to solve crop issues or find affordable equipment, our platform is designed with your needs in mind. Join us today and take your farming business to the next level! Together, let’s cultivate a brighter future for agriculture.
        </div>
  
  <h2 className="m-5">Online Services</h2>
        <MultiCarousel/>
  
        <Footer/>
        </div>
        </div>
  
)}

export default HomePage;
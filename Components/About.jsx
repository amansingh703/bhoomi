import Footer from "./Footer"
import Navbar from "./Navbar"

function AboutPage() {
  return (
    <div className="text-center">

<Navbar/>
   
      <div className="card text-black bg-light border border-black mb-5 mx-auto mt-5 bg-warning.bg-gradient" style={{width:"70rem"}}>
  
  <div className="card-body">
    <h4 className="card-title">About Us</h4>
    <p>
            At <strong>FarmConnect</strong>, we are committed to transforming the lives of Indian farmers by providing a platform that connects them with essential resources and information. We understand the challenges faced by farmers today, from unpredictable weather to fluctuating market prices, and our goal is to equip them with the tools they need to thrive.
          </p>
          <p>
            Our website features a range of services designed to support modern farming practices. With real-time weather updates, market tracking, and direct connections to suppliers, we make it easy for farmers to make informed decisions. Additionally, we provide valuable insights into government schemes that can help boost your farming efforts, expert advice for solving crop problems, and a locator for affordable agricultural resources.
          </p>
          <p>
            We believe that together, we can cultivate a brighter future for agriculture. Our mission is to create a community where farmers can share knowledge, access vital information, and grow their businesses sustainably. Join us on this journey to empower and modernize farming in India!
          </p>
          <p className="text-center">
            Thank you for visiting <strong>Framconnect</strong>. Together, let’s grow and succeed!
          </p>
  </div>
</div>



<Footer/>
    </div>
  )
}

export default AboutPage

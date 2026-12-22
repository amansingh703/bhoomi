import Footer from "./Footer"
import Navbar from "./Navbar"

function Contact() {
  return (

    <div className="text-center">
      <Navbar/>
      
      <div className="card text-black bg-light mb-3 mx-auto border border-black m-3" style={{width:"70rem"}}>
  <div className="card-body m-4">
    <h4 className="card-title">Contact Us</h4>
    

    <h6 className="card-text"><i className="bi bi-person-fill">Name: </i> FarmConnect</h6>
    <h6 className="card-text"><i className="bi bi-envelope">Email: </i> FarmConnect@gmail.com</h6>
    <h6 className="card-text"><i className="bi bi-telephone-fill">Contact: </i> +91  9714251325</h6>

    
  </div>
</div>



<Footer/>
    </div>
  )
}

export default Contact;

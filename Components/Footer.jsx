import {Link} from 'react-router-dom'

function Footer() {
  return (
    <div>
 
<footer class="text-center text-lg-start bg-dark  text-light">

  <section class="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
   
    <div class="me-5 d-none d-lg-block">
      <span>Get connected with us :</span>
    </div>

    <div>
      <a href="" class="me-4 text-reset">
      <i class="bi bi-facebook"></i>
      </a>
      <a href="" class="me-4 text-reset">
      <i class="bi bi-twitter"></i>
      </a>
      <a href="" class="me-4 text-reset">
      <i class="bi bi-google"></i>
      </a>
      <a href="" class="me-4 text-reset">
      <i class="bi bi-instagram"></i>
      </a>
      <a href="" class="me-4 text-reset">
      <i class="bi bi-whatsapp"></i>
      </a>
     
    </div>
   
  </section>
  
  <section class="bg-dark">
    <div class="container text-center text-md-start mt-5 bg-dark">
     
      <div class="row mt-3">
      
        <div class="col-md-3 col-lg-4 col-xl-3 mx-auto ">
         
          <h6 class="text-uppercase fw-bold mb-4">
          <i class="bi bi-gem me-2"></i>FARMCONNECT
          </h6>
          <p>
          We are dedicated to empowering Indian farmers by providing essential tools and information to modernize their farming practices. Our platform offers features like weather updates, market prices, direct supplier connections, government schemes, videos for solving farmig related problems, and a locator for agricultural resources. Together, we aim to support your journey towards sustainable and successful farming. Thank you for being a part of our community!
          </p>
        </div>
       
        <div class="col-md-2 col-lg-2 col-xl-2 mx-auto ">
          
          <h6 class="text-uppercase fw-bold mb-4">
            Features
          </h6>
          <p>
            <a href="/WeatherGuard" class="text-reset">Weather Guard</a>
          </p>
          <p>
            <a href="/MarketTracker" class="text-reset">Market Tracker</a>
          </p>
          <p>
            <a href="/SupplierConnectivity" class="text-reset"> Farmer and Supplier Connectivity</a>
          </p>
          <p>
            <a href="/GovAid" class="text-reset">Gov Aid</a>
          </p>
          <p>
            <a href="/FarmCare" class="text-reset">Farm Care</a>
          </p>
          
        </div>
       
        <div class="col-md-3 col-lg-2 col-xl-2 mx-auto">
         
          <h6 class="text-uppercase fw-bold mb-4">
            Useful links
          </h6>
          <p>
            <Link  class="text-reset" to="/About">About</Link>
            
          </p>
          <p>
            <a href="#!" class="text-reset">Privacy Policy</a>
          </p>
          <p>
            <a href="#!" class="text-reset"></a>
          </p>
          <p>
            <a href="#!" class="text-reset"></a>
          </p>
        </div>
        
        <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 ">
         
          <h6 class="text-uppercase fw-bold mb-4">Contact</h6>
          <p>
          <i class="bi bi-envelope-fill me-2"></i>
            FarmConnect@gmail.com
          </p>
          <p><i class="bi bi-telephone-fill me-2"></i> + 91 9714251325</p>

        </div>
       
      </div>

    </div>
  </section>


 
  <div class="text-center p-3" >
    © 2024 Copyright:
    <a class="text-reset fw-bold" href="#">FarmConnect@gmail.com</a>
  </div>

</footer>

    </div>
  )
}

export default Footer;

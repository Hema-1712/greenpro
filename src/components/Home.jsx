import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import feature1 from '../assets/images/f1.jpg';
import feature2 from '../assets/images/f2.jpg';
import feature3 from '../assets/images/f3.jpg';
import heroImg from '../assets/images/h.jpg';
import aimage1 from '../assets/images/h1.webp';
import aimage2 from '../assets/images/h2.webp';
import aimage3 from '../assets/images/h3.webp';
import aimage4 from '../assets/images/h4.webp';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   return (
        <>
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'olivedrab' }} data-aos="fade-right">
            <div className="container-fluid justify-content-center">
              <Link className="navbar-brand text-white" to="/">GREENPRO</Link>
              <Link to="/">
                                      <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                      </Link>
              <button className="navbar-toggler bg-black mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>
    
              <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                <ul className="navbar-nav">
                  <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                  <li className="nav-item mx-2"><Link to="/shop" className="nav-link text-white">SHOP</Link></li>
                  <li className="nav-item mx-2"><Link to="/guide" className="nav-link text-white">LEARN</Link></li>
  
                   <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                  <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                   <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
  
  
                  <li className="nav-item mx-2"><Link to="/signin" className="nav-link text-white">SIGN IN</Link></li>
                                  <li className="nav-item mx-2"><Link to="/login" className="nav-link text-white">LOG IN</Link></li>
  
  
                </ul>
                  
              </div>
            
            </div>
             
        </nav>


   
      {/* Hero Section */}
      <section id="hero" className="container-fluid bg-light py-5 mt-5">
        <div className="container d-flex align-items-center">
          <div className="row">
            <div className="col-md-6 d-flex flex-column justify-content-center">
              <h1 className="fw-bold">
                TURN <span className="text-success">WASTE</span> INTO{" "}
                <span className="text-success">WEALTH</span>
              </h1>
              <p className="lead mt-3">
                Compost your kitchen and garden scraps with zero odour and zero
                fuss. Dual-chamber, FRP-built, ready for homes, apartments, and
                institutions.
              </p>
              
              
            </div>
            <div className="col-md-6">
            <img
              src={heroImg}
              alt="Composting"
              className="img-fluid rounded shadow" style={{borderRadius:"50%"}}
            />
          </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-5">
        <h2 className="fw-bold text-center mb-4">
          Why Choose <span className="text-success">GreenPro?</span>
        </h2>
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <img src={feature1} alt="feature" className="img-fluid mb-3" />
            <h5>GREENPRO Certified</h5>
            <p>Our products meet stringent environmental standards.</p>
          </div>
          <div className="col-md-4 mb-4">
            <img src={feature2} alt="feature" className="img-fluid mb-3" />
            <h5>Proven Technology</h5>
            <p>ISO, CE, GREENPRO; municipal empanelments.</p>
          </div>
          <div className="col-md-4 mb-4">
            <img src={feature3} alt="feature" className="img-fluid mb-3" />
            <h5>Odour-Free & Hygienic</h5>
            <p>Aerobic, zero-electricity options, low maintenance.</p>
          </div>
        </div>
      </section>

     <div className="container mt-5 mb-5">
      <div className="row" style={{gap:'100px'}}>
        <div className="col-md-5">
            <img src={aimage1} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
        </div>
        <div className="col-md-5">
<h6>
  Managing organic waste at home is no longer a challenge—it’s an opportunity. A Home Composter empowers you to convert daily kitchen scraps, garden clippings, and biodegradable waste into nutrient-rich compost effortlessly. Designed for modern eco-conscious families, home composters are compact, odor-free, and easy to use.

By adopting a home composter, you are not only reducing landfill waste but also creating organic fertilizer for your garden, improving soil health, and contributing to a zero-waste lifestyle.
</h6>
        </div>
      </div>
     </div>
     <div className="container mt-5 mb-5">
      <div className="row" style={{gap:'100px'}}>
        
        <div className="col-md-5">
<h6>
Welcome to Community Composter, your local hub for eco-conscious living. We believe waste should never be wasted. By composting as a community, we not only reduce landfill pollution but also create a cycle of renewal where everyone benefits.
<br/>
Reduce Waste<br/>

Keep food scraps and organic materials out of overflowing landfills.<br/>


Regenerate Soil<br/>

Transform waste into rich compost that nourishes gardens, parks, and farms.<br/>


Reimagine Community<br/>

Strengthen neighborhood bonds through collective eco-a<br/>

</h6>
        </div>
        <div className="col-md-5">
            <img src={aimage2} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
        </div>
      </div>
     </div>
 <div className="container mt-5 mb-5">
      <div className="row" style={{gap:'100px'}}>
        <div className="col-md-5">
            <img src={aimage3} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
        </div>
        <div className="col-md-5">
<h6>
  MyGreenpro Bulk Composter is a high-capacity, modular system designed for institutions, hotels, markets, and municipalities to manage large volumes of organic waste. With capacities ranging from 250 kg to multiple tons per day.The system produces both solid compost and bio booster, reducing landfill dependency and supporting large-scale sustainability goals,it’s ideal for zero-waste infrastructure.

A compact and efficient composting solution for 5000–2000 families or bulk waste generators
<br/>

Sizes Available<br/>

MGB250, MGB500, MGB750, MGB100-(FRP)<br/>


Waste Capacity<br/>

250kg-1 ton /day<br/>


Output<br/>

2000–7500 kg solid compost | 250-750L liquid compost per month<br/>

</h6>
        </div>
      </div>
     </div>
<div className="container mt-5 mb-5">
      <div className="row" style={{gap:'100px'}}>
        
        <div className="col-md-5">
<h6>
  
The MyGreenpro Shredder is a heavy-duty machine engineered to chop and shred organic waste—including food scraps, garden clippings, and fibrous materials—into uniform particles. This significantly accelerates the composting process, enhances compost quality, and reduces overall waste volume.
<br/>

Ideal for hotels, canteens, gated communities, markets, agri-processing units, and composting facilities.
<br/>

Organic & Garden Waste<br/>

3–10 HP | 250–750 kg/hr<br/>


Plastic Waste<br/>

5–20 HP | 250–1000 kg/hr<br/>


MSW Shredders<br/>

5–20 HP | 300–1100 kg/hr<br/>

</h6>
        </div>
        <div className="col-md-5">
            <img src={aimage4} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
        </div>
      </div>
     </div>
      {/* Blog Preview */}
      <section id="blog" className="container py-5">
        <h2 className="fw-bold text-center mb-4">Latest from Our Blog</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Why Composting Matters</h5>
                <p className="card-text">
                  Learn how composting helps reduce waste and improves soil.
                </p>
                <Link to="/blog" className="btn btn-success">
                  Read More
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Tips for Home Composting</h5>
                <p className="card-text">
                  Easy ways to compost at home with GreenPro bins.
                </p>
               <Link to="/blog" className="btn btn-success">
                  Read More
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Soil Health & Sustainability</h5>
                <p className="card-text">
                  Compost improves soil fertility and reduces chemical use.
                </p>
               <Link to="/blog" className="btn btn-success">
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container py-5 text-center">
        <h2 className="fw-bold mb-3">Get in Touch</h2>
        <p>
          Want to know more about GreenPro composting solutions? Reach out to
          us today!
        </p>
        <Link to="/contact" className='btn btn-success'>GREEN PRO</Link>
      </section>

    


    <section id="faq" className="container py-5">
      <h2 className="fw-bold text-center mb-4">
        Frequently Asked <span className="text-success">Questions</span>
      </h2>
      <div className="accordion" id="faqAccordion">

        {/* Q1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq1">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse1"
              aria-expanded="true"
              aria-controls="collapse1"
            >
              What is composting and why is it important?
            </button>
          </h2>
          <div
            id="collapse1"
            className="accordion-collapse collapse show"
            aria-labelledby="faq1"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Composting is a natural process that turns organic waste into
              nutrient-rich compost. It reduces landfill waste, lowers methane
              emissions, and improves soil health.
            </div>
          </div>
        </div>

        {/* Q2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq2">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse2"
              aria-expanded="false"
              aria-controls="collapse2"
            >
              How long does it take to get compost?
            </button>
          </h2>
          <div
            id="collapse2"
            className="accordion-collapse collapse"
            aria-labelledby="faq2"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Typically, compost is ready in about <strong>50–60 days</strong>,
              depending on waste type, moisture, and aeration.
            </div>
          </div>
        </div>

        {/* Q3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq3">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse3"
              aria-expanded="false"
              aria-controls="collapse3"
            >
              Does the composter need electricity?
            </button>
          </h2>
          <div
            id="collapse3"
            className="accordion-collapse collapse"
            aria-labelledby="faq3"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              No electricity is required. Our aerobic composters work naturally
              with airflow and microbial activity.
            </div>
          </div>
        </div>

        {/* Q4 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="faq4">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse4"
              aria-expanded="false"
              aria-controls="collapse4"
            >
              Is composting odour-free and hygienic?
            </button>
          </h2>
          <div
            id="collapse4"
            className="accordion-collapse collapse"
            aria-labelledby="faq4"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Yes, our system ensures <strong>odour-free</strong> and{" "}
              <strong>low-maintenance</strong> composting with proper aeration
              and microbial balance.
            </div>
          </div>
        </div>

      </div>
    </section>
  

        
                <footer>
                  <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
                    
                                  <div className="footer-links">
        <h3>GREENPRO</h3>
                      <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                        <li><Link to="/about">About us</Link></li>
                        <li><Link to="/contact">Get In Touch</Link></li>
                       <li><Link to="/guide">Learn</Link></li>
        
                      </ul>
                    </div>
                       
          
                    <div className="footer-links">
                      <h3>SUPPORT</h3>
                      <ul>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Terms</a></li>
                        <li><a href="#">Help and Support</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                          <li><a href="#">No Refund Policy</a></li>
        
                      </ul>
                    </div>
          
                    <div className="footer-links">
                      <h3>DEVELOPERS</h3>
                      <ul>
                        <li><a href="#">Support</a></li>
                        <li><a href="#">Press</a></li>
                        <li><a href="#">Legal</a></li>
                        <li><a href="#">FAQs</a></li>
                                        <li><a href="#">Career</a></li>
        
                                        <li><a href="#">Terms And Conditions</a></li>
        
                      </ul>
                    </div>
        
                    <div className="footer-links">
                      <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
                      <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
                      <form className="d-flex flex-column flex-sm-row gap-2">
                        <input type="email" className="form-control" placeholder="Enter your email" required />
                        <button className="btn btn-danger">Subscribe</button>
                      </form>
                    </div>
                  </div>
                 <div className="footer-bottom"data-aos="flip-right">
                               <div className="icons"data-aos="flip-right">
                                <i className="bi bi-facebook"></i>
                                <i className="bi bi-linkedin"></i>
                                <i className="bi bi-pinterest"></i>
                                <i className="bi bi-whatsapp"></i>
                                <i className="bi bi-instagram"></i>
                              </div>
                                 <p>GREENPRO &copy; 2025 All rights reserved.</p>
                                 </div>
                </footer>
              </>
            );
          }
          
          export default Home;
          
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import bimage from '../assets/images/l1.webp';
import { FaArrowUp, FaRecycle, FaPowerOff } from "react-icons/fa";
import aimage from '../assets/images/aa.jpg';
import image1 from '../assets/images/be1.webp';
import image2 from '../assets/images/be2.webp';
import image3 from '../assets/images/be3.webp';
import image4 from '../assets/images/be4.webp';

function Guide() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

const benefits = [
    {
      img: image1, // replace with soil fertility img
      title: "IMPROVES SOIL FERTILITY & STRUCTURE",
    },
    {
      img: image2, // replace with nutrients img
      title: "BALANCED NUTRIENTS (N-P-K)",
    },
    {
      img: image3, // replace with water img
      title: "RETAINS WATER, REDUCES IRRIGATION",
    },
    {
      img: image4, // replace with microbes img
      title: "BOOSTS SOIL MICROBES & RESILIENCE",
    },
  ];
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

  
<div className="container mt-5 mb-5">
  <img src={bimage} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
</div>
        

       


    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Content */}
        <div className="col-lg-6">
          <h1 className="fw-bold">
            TURN <span className="text-success">WASTE</span> INTO <br />
            <span className="text-success">WEALTH</span>
          </h1>
          <p className="mt-3 text-dark">
            Compost your kitchen and garden scraps with zero odour and zero fuss. 
            Dual-chamber, FRP-built, and ready for homes, apartments, and institutions.
          </p>
          <button className="btn btn-success rounded-pill px-4 py-2 fw-bold">
            GET GREENPRO →
          </button>

          {/* Features */}
          <div className="d-flex mt-4 flex-wrap gap-4">
            <div className="text-center">
              <FaArrowUp size={40} className="text-success mb-2" />
              <p className="fw-semibold mb-0">Organic Waste</p>
              <small className="text-muted">50–60% daily</small>
            </div>
            <div className="text-center">
              <FaRecycle size={40} className="text-success mb-2" />
              <p className="fw-semibold mb-0">Compost Ready</p>
              <small className="text-muted">~50–60 days</small>
            </div>
            <div className="text-center">
              <FaPowerOff size={40} className="text-success mb-2" />
              <p className="fw-semibold mb-0">Power Needed</p>
              <small className="text-muted">None</small>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="col-lg-6 text-center">
          <img
            src={aimage} // Replace with your compost/plant image
            alt="Composting"
            className="img-fluid rounded-4 shadow"
          />
        </div>
      </div>
    </div>
  

  
  

    <div className="container py-5 text-center">
      <h2 className="fw-bold mb-2">
        BENEFITS <span className="text-success">& ADVANTAGES</span>
      </h2>
      <p className="text-muted mb-4">Better soil, lower costs, healthier plants.</p>
      <div className="row g-4 justify-content-center">
        {benefits.map((item, index) => (
          <div className="col-12 col-sm-6 col-md-3" key={index}>
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="img-fluid" 
                style={{ height: "200px", objectFit: "cover" }}
              />
                <h6 className="text-white fw-bold">{item.title}</h6>
              </div>
            </div>
        ))}
      </div>
      </div>
  
    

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
          
          export default Guide;
          
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import cimage from '../assets/images/c1.webp';
import { FaMapMarkerAlt, FaPhoneAlt, FaHeadset, FaEnvelope } from "react-icons/fa";
function Contact() {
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

<div className="container mt-5 mb-5">
  <img src={cimage} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
</div>
         <div className="container py-5">
                <h1 className="text-center text-success fw-bold mb-4">
GET IN TOUCH
</h1>
      <h2 className="text-center fw-bold mb-4">

        Get Started with Sustainable Waste Management Today
      </h2>
      <div className="row g-4">
        {/* Contact Form */}
        <div className="col-md-6">
          <div className="p-4 shadow rounded-4 bg-white">
            <form>
              <div className="mb-3">
                <label className="form-label fw-semibold">Your name</label>
                <input type="text" className="form-control" placeholder="Enter your name" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Your email</label>
                <input type="email" className="form-control" placeholder="Enter your email" />
              </div>
              <div className="mb-3">
                <select className="form-select">
                  <option>HOME COMPOSTER</option>
                  <option>COMMUNITY COMPOSTER</option>
                  <option>ORGANIC COMPOSTER</option>
                  <option>BULK DIGESTOR </option>

                </select>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Subject</label>
                <input type="text" className="form-control" placeholder="Enter subject" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Your message (optional)</label>
                <textarea rows="4" className="form-control" placeholder="Type your message" />
              </div>
              <button type="submit" className="btn btn-success w-100 fw-bold">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Details */}
        <div className="col-md-6">
          <div className="p-4 shadow rounded-4 bg-white h-100">
            <h5 className="fw-bold mb-4">Contact Information</h5>
            <p>
              <FaMapMarkerAlt className="text-success me-2" />
              <strong>Our Location</strong><br />
              22/7 Velacherry, Near phoneix mall Chennai, Tamil Nadu 600095
            </p>
            <p>
              <FaPhoneAlt className="text-success me-2" />
              <strong>Phone Number</strong><br />
              95000 90999 | 95000 91949 
            </p>
            <p>
              <FaHeadset className="text-success me-2" />
              <strong>Customer Support</strong><br />
              9442482810
            </p>
            <p>
              <FaEnvelope className="text-success me-2" />
              <strong>Email</strong><br />
              admin@greenpro.in
            </p>
          </div>
        </div>
      </div>
      <div className="mt-5">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086126956853!2d-122.42177838468124!3d37.77492977975944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808d4f0d7d13%3A0x8eec4cf0a2b0dbd3!2sBookstore!5e0!3m2!1sen!2sin!4v1692888888888"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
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
          
          export default Contact;
          
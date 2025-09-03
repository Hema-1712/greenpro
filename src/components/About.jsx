import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/a.webp';
import aimage1 from '../assets/images/aa.jpg';
import image1 from '../assets/images/w1.webp';
import image2 from '../assets/images/w2.webp';
import image3 from '../assets/images/w3.webp';
import image4 from '../assets/images/w4.webp';
import image5 from '../assets/images/w5.webp';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const features = [
    {
      img: image1, // Replace with actual GREENPRO logo
      title: "GREENPRO Certified",
      desc: "Our products meet stringent environmental standards across their lifecycle."
    },
    {
      img: image2, // Replace with actual icon
      title: "Proven Technology",
      desc: "ISO, CE, GREENPRO; municipal empanelments."
    },
    {
      img: image3, // Replace with actual icon
      title: "Odour-Free & Hygienic",
      desc: "Aerobic, zero-electricity options; low maintenance."
    },
    {
      img: image4, // Replace with actual icon
      title: "Scalable & Affordable",
      desc: "Suitable for homes to municipalities."
    },
    {
      img: image5, // Replace with actual icon
      title: "End-to-End Support",
      desc: "From segregation to energy—one accountable provider."
    }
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
  <img src={aimage} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>
</div>
        <div className="container mt-5 mb-5">
          <div className="row">
            <div className="col-md-5">
                <img src={aimage1} className='img-fluid' alt='green pro' style={{borderRadius:'12px'}}/>

            </div>
            <div className="col-md-5">
              <h2 className='text-success'>
ABOUT US  🌱

              </h2>
              <h6>
                At Green Pro, we believe that sustainability is more than a choice—it’s a responsibility. Our mission is to create eco-friendly solutions that not only protect the planet but also add value to the lives of our customers and communities.

With a strong commitment to innovation and green practices, we provide products and services designed to reduce environmental impact, conserve resources, and promote a healthier future. Whether it’s through sustainable materials, energy-efficient processes, or community initiatives, Green Pro is dedicated to driving positive change.
<br/>
We’re more than a company—we’re a movement towards a greener tomorrow. By partnering with individuals, businesses, and organizations, we aim to inspire action and make sustainability accessible to all.
<br/>

Together, let’s build a cleaner, greener, and better world. 🌍


              </h6>
            </div>
          </div>
        </div>
        <div className="container mt-5 mb-5">
          <div className="row mb-5" style={{gap:'50px',borderRadius:'12px'}}>
            <div className="col-md-5 bg-info mb-5 mx-1">
              <h3 className='text-danger fw-bold'>
                OUR VISION
              </h3>
              <h6 >
                To create a zero-waste, sustainable world by transforming everyday waste into valuable resources.
              </h6>
            </div>
            <div className="col-md-5 bg-primary mb-5">
              <h3 className='text-danger fw-bold'>
  OUR MISSION
</h3>
            <h6>To deliver innovative, eco-friendly waste management solutions that empower communities and protect the planet.
</h6>
          </div>
                      </div>

        </div>
       

    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Why Choose Us</h2>
      <div className="row g-4 justify-content-center">
        {features.map((item, index) => (
          <div className="col-12 col-md-6 col-lg-2 text-center" key={index}>
            <div className="card h-100 shadow-sm border-0 p-3 rounded-4">
              <img
                src={item.img}
                alt={item.title}
                className="img-fluid rounded shadow mb-3"
                style={{ width: "60px", height: "60px" }}
              />
              <h6 className="fw-bold">{item.title}</h6>
              <p className="text-dark">{item.desc}</p>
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
          
          export default About;
          
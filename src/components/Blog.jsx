import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import bimage from '../assets/images/b1.webp';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const blogs = [
    {
      title: "5 Easy Steps to Start Composting at Home",
      date: "August 25, 2025",
      desc: "Learn how to turn kitchen waste into nutrient-rich compost for your garden in just a few simple steps.",
    },
    {
      title: "Why Composting is the Future of Waste Management",
      date: "August 18, 2025",
      desc: "Discover how composting helps reduce landfill waste, cut methane emissions, and build a greener planet.",
    },
    {
      title: "Community Composting – A Sustainable Solution",
      date: "August 10, 2025",
      desc: "See how local communities are coming together to manage waste and create compost for shared gardens.",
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
      <h2 className="fw-bold text-center mb-4">Our Blog</h2>
      <div className="row">
        {/* Blog Posts */}
        <div className="col-lg-8">
          <div className="row g-4">
            {blogs.map((post, index) => (
              <div className="col-md-6" key={index}>
                <div className="card h-100 shadow-sm border-0 rounded-4">
                 
                  <div className="card-body">
                    <small className="text-dark">{post.date}</small>
                    <h5 className="fw-bold mt-2">{post.title}</h5>
                    <p className="text-dark">{post.desc}</p>
                    <button className="btn btn-success btn-sm">Read More</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <div className="p-4 shadow rounded-4 bg-white mb-4">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-unstyled">
              <li>🌱 Home Composting</li>
              <li>🏢 Community Composting</li>
              <li>♻️ Waste Management</li>
              <li>🌍 Eco-Friendly Tips</li>
            </ul>
          </div>

          <div className="p-4 shadow rounded-4 bg-white">
            <h5 className="fw-bold mb-3">Recent Posts</h5>
            <ul className="list-unstyled">
              {blogs.map((post, i) => (
                <li key={i} className="mb-2">
                  👉 {post.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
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
          
          export default Blog;
          
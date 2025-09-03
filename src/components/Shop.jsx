import React, { useEffect } from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Images
import bimage from '../assets/images/s1.webp';
import pimage1 from '../assets/images/p1.webp';
import pimage2 from '../assets/images/p2.webp';
import pimage3 from '../assets/images/p3.webp';
import pimage4 from '../assets/images/p4.webp';
import pimage5 from '../assets/images/p5.webp';
import pimage6 from '../assets/images/p6.webp';
import pimage7 from '../assets/images/p7.webp';
import pimage8 from '../assets/images/p8.webp';
import pimage9 from '../assets/images/p9.webp';
import pimage10 from '../assets/images/p10.webp';
import pimage11 from '../assets/images/p11.webp';
import pimage12 from '../assets/images/p12.webp';
import pimage13 from '../assets/images/p13.webp';
import pimage14 from '../assets/images/p14.webp';
import pimage15 from '../assets/images/p15.webp';
import pimage16 from '../assets/images/p16.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const productData = [
    { name: "1000 ltrs Bulk Digestor (1 set / 2 nos)", img: pimage1, link: "#" },
    { name: "1000 ltrs Community Composter", img: pimage2, link: "#" },
    { name: "2000 Ltr Institutional Composter with Shredder", img: pimage3, link: "#" },
    { name: "2000 ltr Institutional Composter (1 set / 2 Nos)", img: pimage4, link: "#" },
    { name: "250 ltrs Community Composter", img: pimage5, link: "#" },
    { name: "3HP Shredder-Single Shaft", img: pimage6, link: "#" },
    { name: "400 Ltr Community Composter 1Set/2Nos", img: pimage7, link: "#" },
    { name: "600 Ltr Community Composter 1Set/2Nos", img: pimage8, link: "#" },
    { name: "Greenrich Liquid Grow Booster", img: pimage9, link: "#" },
    { name: "Greenrich Liquid Microbes", img: pimage10, link: "#" },
    { name: "Greenrich 120Ltr Wastage Collection Bin", img: pimage11, link: "#" },
    { name: "Greenrich 2in1 Segregation Collection Bin", img: pimage12, link: "#" },
    { name: "Greenrich 240 Ltr Wastage Bin", img: pimage13, link: "#" },
    { name: "Greenrich Grow More Manure", img: pimage14, link: "#" },
    { name: "Home Composter 50Ltr ", img: pimage15, link: "#" },
    { name: "10 Ltr Greenrich Micobes Wet Waste", img: pimage16, link: "#" },
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'olivedrab' }} data-aos="fade-right">
        <div className="container-fluid justify-content-center">
          <Link className="navbar-brand text-white" to="/">GREENPRO</Link>
          <Link to="/">
            <img src={icon} alt="bdrop" className='img-fluid' loading='eager'
              style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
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

      {/* Hero Image */}
      <div className="container mt-5 mb-5">
        <img src={bimage} className='img-fluid' alt='green pro' style={{ borderRadius: '12px' }} />
      </div>

      {/* Products */}
      <section id="products" className="container py-5">
        <h2 className="fw-bold text-center mb-4">
          Our <span className="text-success">Products</span>
        </h2>
        <div className="row g-4">
          {productData.map((product, index) => (
            <div key={index} className="col-md-4 col-lg-3 col-sm-6">
              <div className="card shadow-sm h-100 text-center">
                <img
                  src={product.img}
                  className="img-fluid p-3"
                  alt={product.name}
                  style={{ borderRadius:'12px' }}
                />
                <div className="card-body">
                  <h6 className="card-title">{product.name}</h6>
                  <a href={product.link} className="btn btn-success mt-2">
                    ENQUIRE NOW
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="bg-success text-white py-5">
        <div className="container text-center text-white">
          <h2 className="fw-bold mb-4">Our Impact</h2>
          <div className="row g-4">
            <div className="col-md-3 col-6">
              <h1 className="fw-bold text-white">10K+</h1>
              <p>Happy Customers</p>
            </div>
            <div className="col-md-3 col-6">
              <h1 className="fw-bold text-white">5000+ Tons</h1>
              <p>Waste Composted</p>
            </div>
            <div className="col-md-3 col-6">
              <h1 className="fw-bold text-white">100+</h1>
              <p>Cities Covered</p>
            </div>
            <div className="col-md-3 col-6">
              <h1 className="fw-bold text-white">15 Years</h1>
              <p>Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="slide-right">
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
        <div className="footer-bottom" data-aos="flip-right">
          <div className="icons" data-aos="flip-right">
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

export default Shop;

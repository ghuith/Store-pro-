import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row py-4">
          {/* Company Info */}
          <div className="col-md-3 mb-4 mb-md-0">
            <h5 style={{ fontWeight: '700', marginBottom: '15px' }}>Store Pro</h5>
            <p>Your one-stop destination for premium quality products at unbeatable prices.</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4 mb-md-0">
            <h5 style={{ fontWeight: '700', marginBottom: '15px' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>About Us</a></li>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Contact</a></li>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>FAQ</a></li>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Blog</a></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="col-md-3 mb-4 mb-md-0">
            <h5 style={{ fontWeight: '700', marginBottom: '15px' }}>Policies</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Privacy Policy</a></li>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Terms & Conditions</a></li>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Shipping Info</a></li>
              <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Returns</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-3">
            <h5 style={{ fontWeight: '700', marginBottom: '15px' }}>Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" style={{ color: '#ccc', fontSize: '1.5rem' }}>
                <FaFacebook />
              </a>
              <a href="#" style={{ color: '#ccc', fontSize: '1.5rem' }}>
                <FaTwitter />
              </a>
              <a href="#" style={{ color: '#ccc', fontSize: '1.5rem' }}>
                <FaInstagram />
              </a>
              <a href="#" style={{ color: '#ccc', fontSize: '1.5rem' }}>
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <hr style={{ borderColor: '#555', margin: '20px 0' }} />
        <div className="row">
          <div className="col-md-6">
            <p style={{ margin: 0 }}>&copy; 2024 Store Pro. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-end">
            <p style={{ margin: 0 }}>Made with ❤️ for amazing shoppers</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

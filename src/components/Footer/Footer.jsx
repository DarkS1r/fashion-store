import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with email: ${email}`);
      setEmail('');
    }
  };

  return (
    <footer>
      <section className="subscribe">
        <div className="subscribe_left">
          <img src="/img/user_.jpg" alt="User" className="subscribe_img" />
          <p className="subscribe_desc">
            "Vestibulum quis porttitor dui! Quisque <br /> viverra nunc mi,{" "}
            <span className="subscribe_italic">a pulvinar purus <br /> condimentum"</span>
          </p>
        </div>

        <div className="subscribe_right">
          <div className="subscribe_text">
            <h2 className="subscribe_title">Subscribe</h2>
            <p className="subscribe_desc">FOR OUR NEWLETTER AND PROMOTION</p>
          </div>
          <form onSubmit={handleSubmit} className="subscribe_form">
            <input
              type="email"
              className="subscribe_input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="subscribe_btn">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <div className="footer_bottom">
        <p className="footer_copy">© 2022 Brand All Rights Reserved.</p>
        <div className="footer_socials">
          <a href="#" className="footer_social-link">
            <img src="/icon/facebook.png" alt="Facebook" />
          </a>
          <a href="#" className="footer_social-link">
            <img src="/icon/instagram.png" alt="Instagram" />
          </a>
          <a href="#" className="footer_social-link">
            <img src="/icon/pinterest.png" alt="Pinterest" />
          </a>
          <a href="#" className="footer_social-link">
            <img src="/icon/twiter.png" alt="Twitter" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
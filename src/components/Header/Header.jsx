import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header_man">
        <img src="/img/BG.png" alt="men's jacket" className="header_img" />
        <div className="header_text">
          <div className="header_line"></div>
          <div className="header_brand">
            <h1 className="header_title">THE BRAND</h1>
            <h2 className="header_subtitle">OF LUXERIOUS <span className="header_fashion">FASHION</span></h2>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
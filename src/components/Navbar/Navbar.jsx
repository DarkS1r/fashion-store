import React from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../../hooks/useModal';
import SearchOverlay from '../SearchOverlay/SearchOverlay';
import MenuSidebar from '../MenuSidebar/MenuSidebar';

const Navbar = ({ cartCount }) => {
  const searchModal = useModal();
  const menuModal = useModal();

  const handleUserClick = () => {
    alert('User account clicked!');
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo">
            <img src="/icon/logo.png" alt="Brand Logo" />
          </div>
          <button className="search-btn" onClick={searchModal.open}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
        <div className="nav-right">
          <button className="nav-icon" onClick={menuModal.open}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button className="nav-icon" onClick={handleUserClick}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
          <Link to="/cart" className="nav-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </nav>

      <SearchOverlay isOpen={searchModal.isOpen} onClose={searchModal.close} />
      <MenuSidebar isOpen={menuModal.isOpen} onClose={menuModal.close} />
    </>
  );
};

export default Navbar;
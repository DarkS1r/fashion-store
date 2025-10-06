import React, { useEffect, useRef } from 'react';

const SearchOverlay = ({ isOpen, onClose }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      inputRef.current?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Search submitted');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="search-overlay active" onClick={handleOverlayClick}>
      <div className="search-box">
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="What are you looking for?"
          />
          <button type="submit" style={{ display: 'none' }}>Search</button>
        </form>
        <button className="close-search" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default SearchOverlay;
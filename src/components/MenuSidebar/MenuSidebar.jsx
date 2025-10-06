import React, { useEffect } from 'react';

const MenuSidebar = ({ isOpen, onClose }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    const menuItems = [
        'Home',
        'Catalog',
        'Women',
        'Men',
        'Kids',
        'Accessories',
        'Sale',
        'About Us',
        'Contact'
    ];

    if (!isOpen) return null;

    return (
        <>
            <div className="menu-overlay active" onClick={onClose} />
            <div className="menu-sidebar active">
                <div className="menu-header">
                    <h2 className="menu-title">Menu</h2>
                    <button className="close-menu" onClick={onClose}>
                        ×
                    </button>
                </div>
                <ul className="menu-items">
                    {menuItems.map((item, index) => (
                        <li key={index} onClick={onClose}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default MenuSidebar;
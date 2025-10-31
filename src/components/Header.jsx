import React, {useState} from 'react';
import { phone, Clock, Menu as MenuIcon, X} from 'lucid-react';
import { RESTAURANT_PHONE, DINE_IN_HOURS} from '../data';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on link click
  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar navbar-expand-md navbar-dark bg-dark sticky-top shadow-lg
    border-bottom border-warning border-opacity-25">
      <div className="container">
        <a href="#home" className="navbar-brand fs-3 fw-bold text-warning font-serif">
          Bismillah Restaurant
        </a>

        {/* Mobile Menu Button */}
        <button
        className="navbar-toggler"
        type="button"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-controls="navbarNav"
        aria-expanded={isMobileMenuOpen}
        aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu (Desktop & Mobile Collapse) */}
        <div className={'collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}'} id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item"><a href="#home" className="nav-link text-white"
           onClick={handleMobileLinkClick}>Home</a> </li>
           <li className="nav-item"><a href="#menu" clasName="nav-link text-white"
           onClick={habdleMobileLinkClick}>Menu</a> </li>
          </ul>
      </div>
    </header>
      
  
  )
}

export default Header

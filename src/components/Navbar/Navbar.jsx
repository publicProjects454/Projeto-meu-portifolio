import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };


  const handleScroll = (id) => {
    const element = document.getElementById(id);

    if (element && window.lenis) {
      window.lenis.scrollTo(element, {
        offset: -100, 
        duration: 1.2
      });
    }

    closeMenu();
  };

  return (
    <nav className="navbar">
      <div className='nav-container'>
        
        <div className="logo">
  
          <img src="/Images/logo.png" alt="Logo" />

        </div>

        <div className={`menu ${isOpen ? 'active' : ''}`}>
          
          <a href="#h" onClick={(e) => { e.preventDefault(); handleScroll("hero"); }}>
            Início
          </a>

          <a href="#about" onClick={(e) => { e.preventDefault(); handleScroll("about"); }}>
            Sobre
          </a>

          <a href="#skills" onClick={(e) => { e.preventDefault(); handleScroll("skills"); }}>
            Habilidades
          </a>

          <a href="#project" onClick={(e) => { e.preventDefault(); handleScroll("project"); }}>
            Projetos
          </a>

          <a href="#contact" onClick={(e) => { e.preventDefault(); handleScroll("contact"); }}>
            Contato
          </a>

        </div>

        <div className="cta">
          <button className="botao">Conversar</button>
        </div>

        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
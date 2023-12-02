import React, {useState} from 'react';
import MenuStyles from './Menu.css'
import {Offcanvas} from 'react-bootstrap';
import {AiOutlineMenuUnfold, AiOutlineClose} from "react-icons/ai";
import {FaDatabase, FaEdit, FaCog} from "react-icons/fa";
import {Link} from 'react-router-dom'

const Menu = () => {
  const [show, setShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState(1)

  const handleClose = () => setShow(false);
  const toggleShow = () => setShow((show) => !show);
  const handleItemClick = (index) => {
    setSelectedItem(index)
    handleClose();
  }

  return (
    <section>
      <div className="menu-bar d-flex justify-content-center">
        <AiOutlineMenuUnfold className="menu-button" size={35} onClick={toggleShow}/>
      </div>

      <Offcanvas className="admin-panel" show={show} onHide={handleClose} scroll={true} backdrop={false}>
        <Offcanvas.Header className="mb-5">
          <Offcanvas.Title>Admin Panou</Offcanvas.Title>
          <AiOutlineClose className="admin-panel-close" onClick={handleClose} size={20}/>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <nav className="menu">
            <ul className="menu-list p-0">
              <Link to="/" className={`mb-4 menu-item p-3 d-flex align-items-center ${selectedItem === 1 ? 'active' : ''}`}
                  onClick={() => handleItemClick(1)}>
                <FaDatabase className="me-3"/>
                Baza de comenzi
              </Link>
              <Link to="create-order" className={`mb-4 menu-item p-3 d-flex align-items-center ${selectedItem === 2 ? 'active' : ''}`}
                  onClick={() => handleItemClick(2)}>
                <FaEdit className="me-3"/>
                Crează comanda
              </Link>
              <Link to="edit" className={`menu-item p-3 d-flex align-items-center ${selectedItem === 3 ? 'active' : ''}`}
                  onClick={() => handleItemClick(3)}>
                <FaCog className="me-3"/>
                Editează materiale
              </Link>
            </ul>
          </nav>
        </Offcanvas.Body>
      </Offcanvas>
    </section>
  );
};

export default Menu;

import React, {useEffect, useState} from 'react';
import MenuStyles from './Menu.css'
import {Offcanvas} from 'react-bootstrap';
import {AiOutlineMenuUnfold, AiOutlineClose} from "react-icons/ai";
import {FaDatabase, FaEdit, FaCog, FaPlus} from "react-icons/fa";
import {Link, useLocation} from 'react-router-dom'

const Menu = () => {
  const [show, setShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState(1);
  const location = useLocation();

  useEffect(() => {
    switch (location.pathname) {
      case '/':
        setSelectedItem(1);
        break;
      case '/create-order':
        setSelectedItem(2);
        break;
      case '/edit':
        setSelectedItem(3);
        break;
      case '/add':
        setSelectedItem(4);
        break;
      default:
        setSelectedItem(1);
        break;
    }
  }, [location.pathname]);

  const handleClose = () => setShow(false);
  const toggleShow = () => setShow((show) => !show);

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
              <Link to="/"
                    className={`mb-4 menu-item p-3 d-flex align-items-center ${selectedItem === 1 ? 'active' : ''}`}
                    onClick={() => handleClose()}>
                <FaDatabase className="me-3"/>
                Baza de comenzi
              </Link>
              <Link to="create-order"
                    className={`mb-4 menu-item p-3 d-flex align-items-center ${selectedItem === 2 ? 'active' : ''}`}
                    onClick={() => handleClose()}>
                <FaEdit className="me-3"/>
                Crează comanda
              </Link>
              <Link to="edit"
                    className={`mb-4 menu-item p-3 d-flex align-items-center ${selectedItem === 3 ? 'active' : ''}`}
                    onClick={() => handleClose()}>
                <FaCog className="me-3"/>
                Editează produse
              </Link>
              <Link to="add"
                    className={`mb-4 menu-item p-3 d-flex align-items-center ${selectedItem === 4 ? 'active' : ''}`}
                    onClick={() => handleClose()}>
                <FaPlus className="me-3"/>
                Adaugă produse
              </Link>
            </ul>
          </nav>
        </Offcanvas.Body>
      </Offcanvas>
    </section>
  );
};

export default Menu;

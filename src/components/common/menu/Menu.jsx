import React, { useEffect, useState } from 'react';
import MenuPageStyles from './Menu.css';
import { Offcanvas } from 'react-bootstrap';
import { AiOutlineMenuUnfold, AiOutlineClose } from 'react-icons/ai';
import { FaDatabase, FaEdit, FaTools, FaToolbox, FaWallet } from 'react-icons/fa';
import { MdOutlineMiscellaneousServices } from 'react-icons/md';
import { Link, useLocation } from 'react-router-dom';

const Menu = () => {
  const [show, setShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState(1);
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    if (path.startsWith('/materials')) {
      setSelectedItem(3);
    } else if (path.startsWith('/details')) {
      setSelectedItem(4);
    } else if (path.startsWith('/services')) {
      setSelectedItem(5);
    } else if (path.startsWith('/costs')) {
      setSelectedItem(6);
    } else {
      switch (path) {
        case '/':
          setSelectedItem(1);
          break;
        case '/orders/create':
          setSelectedItem(2);
          break;
        default:
          setSelectedItem(1);
          break;
      }
    }
  }, [location.pathname]);

  const handleClose = () => setShow(false);
  const toggleShow = () => setShow((show) => !show);

  const generateMenuItem = (toPath, icon, text, index) => (
    <Link
      to={toPath}
      key={index}
      className={`mb-4 menu-item p-3 d-flex align-items-center ${
        selectedItem === index ? 'active' : ''
      }`}
      onClick={handleClose}
    >
      {icon && <span className='me-3'>{icon}</span>}
      {text}
    </Link>
  );

  return (
    <section>
      <div className='menu-bar d-flex justify-content-center'>
        <AiOutlineMenuUnfold className='menu-button' size={35} onClick={toggleShow} />
      </div>

      <Offcanvas
        className='admin-panel'
        show={show}
        onHide={handleClose}
        scroll={true}
        backdrop={false}
      >
        <Offcanvas.Header className='mb-5'>
          <Offcanvas.Title>Admin Panou</Offcanvas.Title>
          <AiOutlineClose className='admin-panel-close' onClick={handleClose} size={20} />
        </Offcanvas.Header>
        <Offcanvas.Body className='p-0'>
          <nav className='menu'>
            <ul className='menu-list p-0'>
              {generateMenuItem('/', <FaDatabase />, 'Baza de comenzi', 1)}
              {generateMenuItem('/orders/create', <FaEdit />, 'Crează comanda', 2)}
              {generateMenuItem('/materials', <FaToolbox />, 'Materiale', 3)}
              {generateMenuItem(
                '/services',
                <MdOutlineMiscellaneousServices />,
                'Servicii',
                5,
              )}
              {generateMenuItem('/costs', <FaWallet />, 'Cheltuieli', 6)}
              {generateMenuItem('/details', <FaTools />, 'Detalii', 4)}
            </ul>
          </nav>
        </Offcanvas.Body>
      </Offcanvas>
    </section>
  );
};

export default Menu;

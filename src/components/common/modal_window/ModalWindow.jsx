import React, { cloneElement } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function ModalWindow(props) {
  return (
    <>
      <Modal show={props.show} onHide={props.handleClose} backdrop={'static'}>
        <Modal.Header closeButton>
          <Modal.Title>{props.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {props.message ?
            <div>{props.message}</div> : cloneElement(props.form)}
        </Modal.Body>
        {
          props.message &&
          <Modal.Footer>
            <Button variant='secondary' onClick={props.handleClose}>
              Închide
            </Button>
            <Button className='d-flex align-items-center' variant='success' onClick={props.handleClose}>
              Da, sunt sigur />
            </Button>
          </Modal.Footer>
        }
      </Modal>
    </>
  );
}

export default ModalWindow;
